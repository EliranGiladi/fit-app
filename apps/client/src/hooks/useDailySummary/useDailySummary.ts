import { useCallback, useEffect, useState } from "react";
import type { DailySummary } from "@fit/types";
import { getDailySummary } from "../../api/summary";

/** Loads today's calorie summary and exposes a reload for after mutations. */
const useDailySummary = () => {
    const [summary, setSummary] = useState<DailySummary | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const reload = useCallback(async () => {
        try {
            const data = await getDailySummary();
            setSummary(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const data = await getDailySummary();
                if (active) {
                    setSummary(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };
        void load();
        return () => {
            active = false;
        };
    }, []);

    return { summary, loading, reload };
}

export default useDailySummary;
