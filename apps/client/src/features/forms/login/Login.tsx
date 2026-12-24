import { useNavigate } from "react-router-dom";
import Popup from "../../../components/popup/Popup"
import { useForm, type SubmitHandler } from 'react-hook-form'
import { toast } from "react-toastify";
import { IoMailOutline, IoLockClosedOutline, IoArrowForward } from 'react-icons/io5'
import { GENERIC_CONSTANTS } from "../../../constants/genericConstants";
import { login, indentifyUserRole } from "../../../api/users";
import { LOGIN_CONSTANTS } from "../../../constants/loginConstants";
import { useAuth } from "../../../context/Context";
import '../authStyle.scss'

interface IFormFields {
    email: string;
    password: string;
}

const Login = () => {

    const { setUserRole } = useAuth();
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
            toast.success(LOGIN_CONSTANTS.welcome);
            reset();
            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            toast.error(GENERIC_CONSTANTS.toast.error);
        }
    }

    return (
        <Popup className='auth-popup' open={true} onClose={() => navigate('/')}>
            <div className='auth-card'>
                <h1 className='auth-title'>{LOGIN_CONSTANTS.identification}</h1>
                <p className='auth-subtitle'>{LOGIN_CONSTANTS.subtitle}</p>
                <form className='auth-form' onSubmit={handleSubmit(onSubmit)}>
                    <div className='input-group'>
                        <IoMailOutline className='input-icon' />
                        <input
                            {...register('email')}
                            type='email'
                            placeholder='email'
                            autoComplete='email'
                            required
                        />
                    </div>

                    <div className='input-group'>
                        <IoLockClosedOutline className='input-icon' />
                        <input
                            {...register('password')}
                            type='password'
                            placeholder='password'
                            autoComplete='current-password'
                            required
                        />
                    </div>

                    <button className='auth-submit' type='submit'>
                        <span>{LOGIN_CONSTANTS.connect}</span>
                        <IoArrowForward className='btn-icon' />
                    </button>
                </form>
            </div>
        </Popup>
    )
}

export default Login
