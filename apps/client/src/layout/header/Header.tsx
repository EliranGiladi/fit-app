import { Link, useNavigate } from 'react-router-dom';
import logo from './../../assets/logo.svg'
import { useAuth } from '../../context/Context';
import { useLanguage } from '../../context/LanguageContext';
import { logOut } from '../../api/users';
import './headerStyle.scss'

const Header = () => {

  const { userRole, setUserRole } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();

  const isLogIn = userRole !== null && userRole !== undefined;

  const handleLogout = async () => {
    await logOut();
    setUserRole(null);
    navigate('/');
  }

  const toggleLanguage = () => {
    setLang(lang === 'he' ? 'en' : 'he');
  }

  return (
    <header className='header-container'>
      <nav className='header-nav-bar'>
        <Link to='/' className='brand'>
          <img src={logo} alt='Fit logo' />
          <span className='brand-title'>{t.header.title}</span>
        </Link>
        <div className='nav-links'>
          <button
            type='button'
            className='nav-link nav-link-button nav-link-lang'
            onClick={toggleLanguage}
            aria-label={t.header.language}
            title={t.header.language}
          >
            {lang === 'he' ? 'EN' : 'עב'}
          </button>
          {!isLogIn
            ?
            <>
              <Link to='/signup' className='nav-link nav-link-cta'>{t.header.signUp}</Link>
              <Link to='/login' className='nav-link'>{t.header.login}</Link>
            </>
            :
            <>
              <Link to='/dashboard' className='nav-link'>{t.header.dashboard}</Link>
              <Link to='/progress' className='nav-link'>{t.header.progress}</Link>
              {userRole === 'admin' &&
                <Link to='/adminPanel' className='nav-link'>{t.header.managementPage}</Link>
              }
              <button type='button' className='nav-link nav-link-button' onClick={handleLogout}>
                {t.header.signout}
              </button>
            </>
          }
        </div>
      </nav>
    </header>
  )
}

export default Header
