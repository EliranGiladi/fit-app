import Header from "../../layout/header/Header";
import Footer from "../../layout/footer/footer";
import SummaryCards from "../../features/summary/SummaryCards";
import ProfileForm from "../../features/profile/ProfileForm";
import MealLogger from "../../features/meals/MealLogger";
import WorkoutLogger from "../../features/workouts/WorkoutLogger";
import useDailySummary from "../../hooks/useDailySummary/useDailySummary";
import { useLanguage } from "../../context/LanguageContext";
import '../../styles/panel.scss'
import './dashboardStyle.scss'

const Dashboard = () => {

  const { summary, loading, reload } = useDailySummary();
  const { t } = useLanguage();

  return (
    <>
      <Header />
      <main className='dashboard'>
        <section className='dashboard-heading'>
          <h1>{t.dashboard.title}</h1>
          <p>{t.dashboard.subtitle}</p>
          {summary && <span className='dashboard-date'>{summary.date}</span>}
        </section>

        {loading && !summary ? (
          <p className='dashboard-message'>{t.dashboard.loading}</p>
        ) : summary ? (
          <>
            <SummaryCards summary={summary} />
            <div className='dashboard-grid'>
              <ProfileForm profile={summary.profile} onSaved={reload} />
              <MealLogger meals={summary.meals} onChanged={reload} />
              <WorkoutLogger workouts={summary.workouts} onChanged={reload} />
            </div>
          </>
        ) : (
          <p className='dashboard-message'>{t.dashboard.loadError}</p>
        )}
      </main>
      <Footer />
    </>
  )
}

export default Dashboard
