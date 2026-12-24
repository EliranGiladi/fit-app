import { Link } from "react-router-dom";
import Header from "../../../layout/header/Header";
import { ADMIN_PANEL_CONSTANTS } from "../../../constants/adminPanelConstants";
import './adminPanelStyle.scss'

const AdminPanel = () => {
  return (
    <>
      <Header />
      <main className='admin-panel-container'>
        <h1 className='admin-panel-title'>{ADMIN_PANEL_CONSTANTS.title}</h1>
        <p>{ADMIN_PANEL_CONSTANTS.description}</p>
        <Link to='/usersTable' className='admin-panel-link'>{ADMIN_PANEL_CONSTANTS.usersLink}</Link>
      </main>
    </>
  )
}

export default AdminPanel
