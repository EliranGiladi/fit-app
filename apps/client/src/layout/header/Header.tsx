import { HEADER_CONSTANTS } from '../../constants/headerConstants'
import { Link, useNavigate } from 'react-router-dom';
import logo from './../../assets/logo.svg'
import { useAuth } from '../../context/Context';
import { logOut } from '../../api/users';
import './headerStyle.scss'

const Header = () => {

  const { userRole, setUserRole } = useAuth();
  const navigate = useNavigate();

  const isLogIn = userRole !== null && userRole !== undefined;

  const handleLogout = async () => {
    await logOut();
    setUserRole(null);
    navigate('/');
  }

  return (
    <header className='header-container'>
      <nav className='header-nav-bar'>
        <Link to='/' className='brand'>
          <img src={logo} alt='Fit logo' />
          <span className='brand-title'>{HEADER_CONSTANTS.title}</span>
        </Link>
        <div className='nav-links'>
          {!isLogIn
            ?
            <>
              <Link to='/signup' className='nav-link nav-link-cta'>{HEADER_CONSTANTS.signUp}</Link>
              <Link to='/login' className='nav-link'>{HEADER_CONSTANTS.login}</Link>
            </>
            :
            <>
              <Link to='/dashboard' className='nav-link'>{HEADER_CONSTANTS.dashboard}</Link>
              {userRole === 'admin' &&
                <Link to='/adminPanel' className='nav-link'>{HEADER_CONSTANTS.managementPage}</Link>
              }
              <button type='button' className='nav-link nav-link-button' onClick={handleLogout}>
                {HEADER_CONSTANTS.signout}
              </button>
            </>
          }
        </div>
      </nav>
    </header>
  )
}

export default Header
