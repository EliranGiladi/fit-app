import type { DailySummary } from "@fit/types";
import { useLanguage } from "../../context/LanguageContext";
import './summaryCardsStyle.scss'

interface IProps {
    summary: DailySummary;
}

const SummaryCards = ({ summary }: IProps) => {

    const { t, lang } = useLanguage();
    const labels = t.dashboard.summary;
    const isOverBudget = summary.remaining_calories < 0;
    const locale = lang === 'he' ? 'he-IL' : 'en-US';

    const cards = [
        { label: labels.allowance, value: summary.daily_allowance, tone: 'allowance' },
        { label: labels.consumed, value: summary.calories_consumed, tone: 'consumed' },
        { label: labels.burned, value: summary.calories_burned, tone: 'burned' },
    ];

    return (
        <section className='summary-grid'>
            {cards.map((card) => (
                <div key={card.tone} className={`summary-card summary-card-${card.tone}`}>
                    <span className='summary-label'>{card.label}</span>
                    <strong className='summary-value'>
                        {card.value.toLocaleString(locale)} <small>{labels.unit}</small>
                    </strong>
                </div>
            ))}
            <div className={`summary-card summary-card-remaining ${isOverBudget ? 'summary-card-over' : ''}`}>
                <span className='summary-label'>{isOverBudget ? labels.over : labels.remaining}</span>
                <strong className='summary-value'>
                    {Math.abs(summary.remaining_calories).toLocaleString(locale)} <small>{labels.unit}</small>
                </strong>
            </div>
        </section>
    )
}

export default SummaryCards
