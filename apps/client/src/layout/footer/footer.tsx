import { FOOTER_CONSTANTS } from '../../constants/footerConstants';
import './footerStyle.scss';

const Footer = () => {
    return (
        <footer className='footer-container'>
            <div className='footer-description'>
                <h1>{FOOTER_CONSTANTS.title}</h1>
                <span className='footer-accent' />
                <p>{FOOTER_CONSTANTS.description}</p>
            </div>
            <div className='footer-bottom'>
                <p>{FOOTER_CONSTANTS.copyright}</p>
            </div>
        </footer>
    )
}

export default Footer
