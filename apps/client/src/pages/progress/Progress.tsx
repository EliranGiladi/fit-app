import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { IoTrendingDownOutline } from "react-icons/io5";
import type { IWeightLog, ProfileOut, WeightLogOut, WeightUnit } from "@fit/types";
import Header from "../../layout/header/Header";
import Footer from "../../layout/footer/footer";
import { getDailySummary } from "../../api/summary";
import { getWeightLogs, logWeight } from "../../api/weightLogs";
import { useLanguage } from "../../context/LanguageContext";
import "../../styles/panel.scss";
import "../dashboard/dashboardStyle.scss";
import "./progressStyle.scss";

const toDisplay = (weight: number, from: WeightUnit, to: WeightUnit): number => {
    const kg = from === "kg" ? weight : weight * 0.45359237;
    return to === "kg" ? kg : kg / 0.45359237;
};

const round1 = (n: number) => Math.round(n * 10) / 10;

interface Point {
    x: number;
    y: number;
    label: string;
    value: number;
}

const ProgressGraph = ({
    logs,
    target,
    unit,
}: {
    logs: WeightLogOut[];
    target: number;
    unit: WeightUnit;
}) => {
    const { t } = useLanguage();

    const values = logs.map((l) => toDisplay(l.weight, l.weight_unit, unit));
    const all = [...values, target];
    const rawMin = Math.min(...all);
    const rawMax = Math.max(...all);
    const pad = Math.max(1, (rawMax - rawMin) * 0.2);
    const yMin = Math.floor((rawMin - pad) * 2) / 2;
    const yMax = Math.ceil((rawMax + pad) * 2) / 2;
    const range = yMax - yMin || 1;

    const W = 720;
    const H = 340;
    const m = { top: 20, right: 24, bottom: 44, left: 52 };
    const iw = W - m.left - m.right;
    const ih = H - m.top - m.bottom;

    const parseDay = (day: string) => Date.parse(`${day}T00:00:00Z`);
    const firstDay = logs.length > 0 ? parseDay(logs[0].logged_on) : 0;
    const lastDay = logs.length > 0 ? parseDay(logs[logs.length - 1].logged_on) : 0;
    const span = lastDay - firstDay;

    // Space points by actual date so gaps between entries are visible.
    const xFor = (i: number) => {
        if (logs.length <= 1 || span <= 0) return m.left + iw / 2;
        return m.left + ((parseDay(logs[i].logged_on) - firstDay) / span) * iw;
    };
    const yFor = (v: number) => m.top + (1 - (v - yMin) / range) * ih;

    const points: Point[] = values.map((v, i) => ({
        x: xFor(i),
        y: yFor(v),
        label: logs[i].logged_on.slice(5),
        value: round1(v),
    }));

    const linePath = points
        .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(" ");

    const targetY = yFor(target);

    // Y-axis ticks (5 ticks)
    const ticks = Array.from({ length: 5 }, (_, i) => {
        const v = yMin + (range * i) / 4;
        return { v, y: yFor(v) };
    });

    // X labels: show a sensible subset
    const maxLabels = 7;
    const step = Math.max(1, Math.ceil(points.length / maxLabels));

    if (logs.length === 0) {
        return <p className="progress-empty-graph">{t.progress.noData}</p>;
    }

    return (
        <div className="progress-graph">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.progress.graphAria}>
                {/* grid */}
                {ticks.map((tk) => (
                    <g key={tk.v}>
                        <line
                            x1={m.left}
                            y1={tk.y}
                            x2={W - m.right}
                            y2={tk.y}
                            className="pg-grid"
                        />
                        <text x={m.left - 8} y={tk.y + 4} className="pg-axis pg-axis-y">
                            {round1(tk.v)}
                        </text>
                    </g>
                ))}

                {/* target line */}
                <line
                    x1={m.left}
                    y1={targetY}
                    x2={W - m.right}
                    y2={targetY}
                    className="pg-target"
                />
                <text x={W - m.right} y={targetY - 6} className="pg-target-label">
                    {t.progress.targetLabel} {round1(target)} {unit}
                </text>

                {/* line */}
                {points.length > 1 && <path d={linePath} className="pg-line" />}

                {/* points */}
                {points.map((p, i) => (
                    <g key={logs[i].id}>
                        <circle cx={p.x} cy={p.y} r={4} className="pg-point" />
                        {(points.length <= 12 || i % step === 0 || i === points.length - 1) && (
                            <text x={p.x} y={H - 10} className="pg-axis pg-axis-x">
                                {p.label}
                            </text>
                        )}
                        {(points.length <= 10 || i === points.length - 1 || i === 0) && (
                            <text x={p.x} y={p.y - 10} className="pg-value">
                                {p.value}
                            </text>
                        )}
                    </g>
                ))}
            </svg>
        </div>
    );
};

const Progress = () => {
    const { t } = useLanguage();
    const [profile, setProfile] = useState<ProfileOut | null>(null);
    const [logs, setLogs] = useState<WeightLogOut[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [weight, setWeight] = useState<string>("");
    const [unit, setUnit] = useState<WeightUnit>("kg");

    const load = useCallback(async () => {
        let summary;
        try {
            summary = await getDailySummary();
        } catch (error) {
            console.error(error);
            toast.error(t.progress.loadError);
            setLoading(false);
            return;
        }

        setProfile(summary.profile);
        setWeight(String(summary.profile.weight));
        setUnit(summary.profile.weight_unit);

        // The page stays usable even if the weight history request fails.
        try {
            setLogs(await getWeightLogs());
        } catch (error) {
            console.error(error);
            toast.error(t.progress.loadError);
        } finally {
            setLoading(false);
        }
    }, [t.progress.loadError]);

    useEffect(() => {
        void load();
    }, [load]);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const value = Number(weight);
        if (!Number.isFinite(value) || value < 20 || value > 500) {
            toast.error(t.progress.invalidWeight);
            return;
        }
        setSaving(true);
        try {
            const payload: IWeightLog = { weight: value, weight_unit: unit };
            await logWeight(payload);
            toast.success(t.progress.saved);
            await load();
        } catch (error) {
            console.error(error);
            toast.error(t.progress.saveError);
        } finally {
            setSaving(false);
        }
    };

    const displayUnit: WeightUnit = profile?.weight_unit ?? unit;

    const currentWeight = useMemo(() => {
        if (logs.length > 0) {
            const last = logs[logs.length - 1];
            return round1(toDisplay(last.weight, last.weight_unit, displayUnit));
        }
        if (profile) return round1(toDisplay(profile.weight, profile.weight_unit, displayUnit));
        return null;
    }, [logs, profile, displayUnit]);

    const targetWeight = useMemo(() => {
        if (!profile) return null;
        return round1(toDisplay(profile.target_weight, profile.target_weight_unit, displayUnit));
    }, [profile, displayUnit]);

    const diff = useMemo(() => {
        if (currentWeight === null || targetWeight === null) return null;
        return round1(currentWeight - targetWeight);
    }, [currentWeight, targetWeight]);

    return (
        <>
            <Header />
            <main className="progress-page">
                <section className="dashboard-heading">
                    <h1>{t.progress.title}</h1>
                    <p>{t.progress.subtitle}</p>
                </section>

                {loading ? (
                    <p className="dashboard-message">{t.dashboard.loading}</p>
                ) : profile ? (
                    <>
                        <div className="progress-stats">
                            <div className="progress-stat">
                                <span className="progress-stat-label">{t.progress.current}</span>
                                <strong className="progress-stat-value">
                                    {currentWeight ?? "—"} <small>{displayUnit}</small>
                                </strong>
                            </div>
                            <div className="progress-stat">
                                <span className="progress-stat-label">{t.progress.target}</span>
                                <strong className="progress-stat-value">
                                    {targetWeight ?? "—"} <small>{displayUnit}</small>
                                </strong>
                            </div>
                            <div className="progress-stat">
                                <span className="progress-stat-label">{t.progress.toGo}</span>
                                <strong className="progress-stat-value">
                                    {diff === null ? "—" : diff === 0 ? t.progress.atGoal : `${Math.abs(diff)} ${displayUnit}`}
                                    {diff !== null && diff !== 0 && (
                                        <small>{diff > 0 ? ` ${t.progress.above}` : ` ${t.progress.below}`}</small>
                                    )}
                                </strong>
                            </div>
                        </div>

                        <div className="progress-layout">
                            <section className="panel progress-log-panel">
                                <header className="panel-header">
                                    <h2 className="panel-title"><IoTrendingDownOutline /> {t.progress.logTitle}</h2>
                                    <p className="panel-subtitle">{t.progress.logSubtitle}</p>
                                </header>
                                <form className="panel-form" onSubmit={onSubmit}>
                                    <div className="panel-row">
                                        <div className="panel-field">
                                            <label htmlFor="progress-weight">{t.progress.weightLabel}</label>
                                            <input
                                                id="progress-weight"
                                                type="number"
                                                step="0.1"
                                                min={20}
                                                max={500}
                                                value={weight}
                                                onChange={(e) => setWeight(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="panel-field panel-field-narrow">
                                            <label htmlFor="progress-unit">{t.dashboard.profile.unitLabel}</label>
                                            <select
                                                id="progress-unit"
                                                value={unit}
                                                onChange={(e) => setUnit(e.target.value as WeightUnit)}
                                            >
                                                <option value="kg">kg</option>
                                                <option value="lbs">lbs</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button className="panel-submit" type="submit" disabled={saving}>
                                        {saving ? t.progress.saving : t.progress.save}
                                    </button>
                                </form>

                                <div className="progress-history">
                                    <h3 className="progress-history-title">{t.progress.historyTitle}</h3>
                                    {logs.length === 0 ? (
                                        <p className="panel-empty">{t.progress.noData}</p>
                                    ) : (
                                        <ul className="panel-list">
                                            {[...logs].reverse().slice(0, 10).map((log) => (
                                                <li key={log.id} className="panel-list-item">
                                                    <span className="panel-list-name">{log.logged_on}</span>
                                                    <span className="panel-list-value">
                                                        {log.weight} {log.weight_unit}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </section>

                            <section className="panel progress-chart-panel">
                                <header className="panel-header">
                                    <h2 className="panel-title">{t.progress.chartTitle}</h2>
                                    <p className="panel-subtitle">{t.progress.chartSubtitle}</p>
                                </header>
                                <ProgressGraph
                                    logs={logs}
                                    target={toDisplay(profile.target_weight, profile.target_weight_unit, displayUnit)}
                                    unit={displayUnit}
                                />
                                <p className="progress-chart-note">
                                    {t.progress.goalNote}: {round1(toDisplay(profile.target_weight, profile.target_weight_unit, displayUnit))} {displayUnit}
                                    {" · "}
                                    {t.progress.weeklyPace}: {profile.weekly_change} {profile.weekly_change_unit}
                                </p>
                            </section>
                        </div>
                    </>
                ) : (
                    <p className="dashboard-message">{t.progress.loadError}</p>
                )}
            </main>
            <Footer />
        </>
    );
};

export default Progress;