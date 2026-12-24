import { Link } from "react-router-dom"
import { NOTFOUND_CONSTANTS } from "../../constants/notFoundConstants";
import './notFound.scss'

const NotFound = () => {
    return (
        <div className='not-found-container'>
            <h1 className='not-found-title'>{NOTFOUND_CONSTANTS.title}</h1>
            <p className='not-found-description'>{NOTFOUND_CONSTANTS.description}</p>
            <Link className="button-text" to="/">
                {NOTFOUND_CONSTANTS.buttonText}
            </Link>
        </div>
    )
}

export default NotFound
