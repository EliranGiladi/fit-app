import { Link } from "react-router-dom"
import { useLanguage } from "../../context/LanguageContext";
import './notFound.scss'

const NotFound = () => {
    const { t } = useLanguage();

    return (
        <div className='not-found-container'>
            <h1 className='not-found-title'>{t.notFound.title}</h1>
            <p className='not-found-description'>{t.notFound.description}</p>
            <Link className="button-text" to="/">
                {t.notFound.buttonText}
            </Link>
        </div>
    )
}

export default NotFound
