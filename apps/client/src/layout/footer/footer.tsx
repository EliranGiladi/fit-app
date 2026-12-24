import { useLanguage } from '../../context/LanguageContext';
import './footerStyle.scss';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className='footer-container'>
            <div className='footer-description'>
                <h1>{t.footer.title}</h1>
                <span className='footer-accent' />
                <p>{t.footer.description}</p>
            </div>
            <div className='footer-bottom'>
                <p>{t.footer.copyright(new Date().getFullYear())}</p>
            </div>
        </footer>
    )
}

export default Footer
