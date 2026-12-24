import { Link } from "react-router-dom";
import Header from "../../../layout/header/Header";
import { useLanguage } from "../../../context/LanguageContext";
import './adminPanelStyle.scss'

const AdminPanel = () => {
  const { t } = useLanguage();

  return (
    <>
      <Header />
      <main className='admin-panel-container'>
        <h1 className='admin-panel-title'>{t.admin.title}</h1>
        <p>{t.admin.description}</p>
        <Link to='/usersTable' className='admin-panel-link'>{t.admin.usersLink}</Link>
      </main>
    </>
  )
}

export default AdminPanel
