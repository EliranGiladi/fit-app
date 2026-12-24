import { IoIosClose } from "react-icons/io";
import { useLanguage } from "../../context/LanguageContext";
import './popupStyle.scss'

interface Iprops {
    children: React.ReactNode;
    open: boolean;
    onClose: () => void;
    className?: string;
}

const Popup = ({ children, open, onClose, className }: Iprops) => {
    const { t } = useLanguage();

    return (
        <dialog open={open} className={className}>
            <button className='close-btn' onClick={onClose} aria-label={t.popup.close}>
                <IoIosClose size={26} />
            </button>
            <div className='content'>
                {children}
            </div>
        </dialog>
    )
}

export default Popup
