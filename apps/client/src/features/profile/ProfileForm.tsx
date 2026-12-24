import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { IoSaveOutline, IoScaleOutline } from "react-icons/io5";
import type { FitnessGoal, IProfile, ProfileOut, WeightUnit } from "@fit/types";
import { updateProfile } from "../../api/profile";
import { DASHBOARD_CONSTANTS, GOAL_OPTIONS } from "../../constants/dashboardConstants";
import './profileFormStyle.scss'

interface IProps {
    profile: ProfileOut;
    onSaved: () => Promise<void>;
}

const ProfileForm = ({ profile, onSaved }: IProps) => {

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<IProfile>({
        defaultValues: {
            weight: profile.weight,
            weight_unit: profile.weight_unit,
            goal: profile.goal
        }
    });

    // Keep the form in sync when the summary is reloaded after a save
    useEffect(() => {
        reset({
            weight: profile.weight,
            weight_unit: profile.weight_unit,
            goal: profile.goal
        });
    }, [profile, reset]);

    const onSubmit: SubmitHandler<IProfile> = async (data) => {
        try {
            await updateProfile({
                weight: Number(data.weight),
                weight_unit: data.weight_unit as WeightUnit,
                goal: data.goal as FitnessGoal
            });
            toast.success(DASHBOARD_CONSTANTS.profile.saved);
            await onSaved();
        } catch (error) {
            console.error(error);
            toast.error('Could not update profile');
        }
    }

    return (
        <section className='panel profile-form'>
            <header className='panel-header'>
                <h2 className='panel-title'><IoScaleOutline /> {DASHBOARD_CONSTANTS.profile.title}</h2>
                <p className='panel-subtitle'>{DASHBOARD_CONSTANTS.profile.subtitle}</p>
            </header>
            <form className='panel-form' onSubmit={handleSubmit(onSubmit)}>
                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='profile-weight'>{DASHBOARD_CONSTANTS.profile.weightLabel}</label>
                        <input
                            id='profile-weight'
                            type='number'
                            step='0.1'
                            min={20}
                            max={500}
                            {...register('weight', { required: true, valueAsNumber: true, min: 20, max: 500 })}
                        />
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='profile-unit'>{DASHBOARD_CONSTANTS.profile.unitLabel}</label>
                        <select id='profile-unit' {...register('weight_unit')}>
                            <option value='kg'>kg</option>
                            <option value='lbs'>lbs</option>
                        </select>
                    </div>
                </div>
                <div className='panel-field'>
                    <label htmlFor='profile-goal'>{DASHBOARD_CONSTANTS.profile.goalLabel}</label>
                    <select id='profile-goal' {...register('goal')}>
                        {GOAL_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                </div>
                <button className='panel-submit' type='submit' disabled={isSubmitting}>
                    <IoSaveOutline /> {DASHBOARD_CONSTANTS.profile.save}
                </button>
            </form>
        </section>
    )
}

export default ProfileForm
