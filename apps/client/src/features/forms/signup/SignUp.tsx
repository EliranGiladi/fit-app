import { useForm, type SubmitHandler } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { IoMailOutline, IoLockClosedOutline, IoArrowForward } from 'react-icons/io5'
import { toast } from 'react-toastify';
import { addNewUser } from '../../../api/users';
import Popup from "../../../components/popup/Popup";
import { useLanguage } from '../../../context/LanguageContext';
import '../authStyle.scss'

interface IFormFields {
    email: string;
    password: string;
}

const SignUp = () => {

    const navigate = useNavigate();
    const { t } = useLanguage();
    const { register, handleSubmit, reset } = useForm<IFormFields>();

    const onSubmit: SubmitHandler<IFormFields> = async (data) => {
        try {
            await addNewUser({
                email: data.email,
                password: data.password
            });
            toast.success(t.signup.created);
            reset();
            navigate('/login');
        } catch (error) {
            console.error(error);
            const message = (error as { response?: { data?: { message?: string | string[] } } })
                .response?.data?.message;
            toast.error(Array.isArray(message) ? message.join('. ') : message ?? t.generic.toast.error);
        }
    }

    return (
        <Popup className='auth-popup' open={true} onClose={() => navigate('/')}>
            <div className='auth-card'>
                <h1 className='auth-title'>{t.signup.title}</h1>
                <p className='auth-subtitle'>{t.signup.subtitle}</p>
                <form className='auth-form' onSubmit={handleSubmit(onSubmit)}>
                    <div className='input-group'>
                        <IoMailOutline className='input-icon' />
                        <input
                            {...register('email')}
                            type='email'
                            placeholder={t.signup.form.emailPlaceholder}
                            autoComplete='email'
                            required
                        />
                    </div>

                    <div className='input-group'>
                        <IoLockClosedOutline className='input-icon' />
                        <input
                            {...register('password')}
                            type='password'
                            placeholder={t.signup.form.passwordPlaceholder}
                            autoComplete='new-password'
                            required
                        />
                    </div>

                    <p className='auth-hint'>{t.signup.passwordHint}</p>

                    <button className='auth-submit' type='submit'>
                        <span>{t.signup.title}</span>
                        <IoArrowForward className='btn-icon' />
                    </button>
                </form>
            </div>
        </Popup>
    )
}

export default SignUp
