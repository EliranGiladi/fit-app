import { useNavigate } from "react-router-dom";
import Popup from "../../../components/popup/Popup"
import { useForm, type SubmitHandler } from 'react-hook-form'
import { toast } from "react-toastify";
import { IoMailOutline, IoLockClosedOutline, IoArrowForward } from 'react-icons/io5'
import { login, indentifyUserRole } from "../../../api/users";
import { useAuth } from "../../../context/Context";
import { useLanguage } from "../../../context/LanguageContext";
import '../authStyle.scss'

interface IFormFields {
    email: string;
    password: string;
}

const Login = () => {

    const { setUserRole } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm<IFormFields>();

    const onSubmit: SubmitHandler<IFormFields> = async (data) => {
        try {
            await login({
                email: data.email,
                password: data.password
            });
            // Cookie-based auth: the login response is just a message;
            // the role comes from the authenticated identify endpoint.
            const role = await indentifyUserRole();
            setUserRole(role);
            toast.success(t.login.welcome);
            reset();
            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            toast.error(t.generic.toast.error);
        }
    }

    return (
        <Popup className='auth-popup' open={true} onClose={() => navigate('/')}>
            <div className='auth-card'>
                <h1 className='auth-title'>{t.login.identification}</h1>
                <p className='auth-subtitle'>{t.login.subtitle}</p>
                <form className='auth-form' onSubmit={handleSubmit(onSubmit)}>
                    <div className='input-group'>
                        <IoMailOutline className='input-icon' />
                        <input
                            {...register('email')}
                            type='email'
                            placeholder={t.login.emailPlaceholder}
                            autoComplete='email'
                            required
                        />
                    </div>

                    <div className='input-group'>
                        <IoLockClosedOutline className='input-icon' />
                        <input
                            {...register('password')}
                            type='password'
                            placeholder={t.login.passwordPlaceholder}
                            autoComplete='current-password'
                            required
                        />
                    </div>

                    <button className='auth-submit' type='submit'>
                        <span>{t.login.connect}</span>
                        <IoArrowForward className='btn-icon' />
                    </button>
                </form>
            </div>
        </Popup>
    )
}

export default Login
