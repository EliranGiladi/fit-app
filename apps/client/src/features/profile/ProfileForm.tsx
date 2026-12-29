import { useEffect, useMemo } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { IoSaveOutline, IoScaleOutline } from "react-icons/io5";
import type { IProfile, ProfileOut, WeightUnit } from "@fit/types";
import { updateProfile } from "../../api/profile";
import { useLanguage } from "../../context/LanguageContext";
import './profileFormStyle.scss'

interface IProps {
    profile: ProfileOut;
    onSaved: () => Promise<void>;
}

const toKg = (weight: number, unit: WeightUnit) => unit === 'kg' ? weight : weight * 0.45359237;

const calcDailyAllowance = (values: IProfile): number => {
    const currentKg = toKg(Number(values.weight) || 0, values.weight_unit);
    const targetKg = toKg(Number(values.target_weight) || 0, values.target_weight_unit);
    const paceKg = Math.abs(toKg(Number(values.weekly_change) || 0, values.weekly_change_unit));
    let direction = 0;
    if (targetKg > currentKg + 0.001) direction = 1;
    else if (targetKg < currentKg - 0.001) direction = -1;
    const maintenance = currentKg * 30;
    const adjustment = direction * ((paceKg * 7700) / 7);
    return Math.max(1000, Math.round(maintenance + adjustment));
};

const ProfileForm = ({ profile, onSaved }: IProps) => {

    const { t } = useLanguage();
    const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm<IProfile>({
        defaultValues: {
            weight: profile.weight,
            weight_unit: profile.weight_unit,
            target_weight: profile.target_weight,
            target_weight_unit: profile.target_weight_unit,
            weekly_change: profile.weekly_change,
            weekly_change_unit: profile.weekly_change_unit,
        }
    });

    const values = watch();
    const dailyNeed = useMemo(() => calcDailyAllowance(values), [values]);

    // Keep the form in sync when the summary is reloaded after a save
    useEffect(() => {
        reset({
            weight: profile.weight,
            weight_unit: profile.weight_unit,
            target_weight: profile.target_weight,
            target_weight_unit: profile.target_weight_unit,
            weekly_change: profile.weekly_change,
            weekly_change_unit: profile.weekly_change_unit,
        });
    }, [profile, reset]);

    const onSubmit: SubmitHandler<IProfile> = async (data) => {
        try {
            const payload: IProfile = {
                weight: Number(data.weight),
                weight_unit: data.weight_unit as WeightUnit,
                target_weight: Number(data.target_weight),
                target_weight_unit: data.target_weight_unit as WeightUnit,
                weekly_change: Number(data.weekly_change),
                weekly_change_unit: data.weekly_change_unit as WeightUnit,
            };
            await updateProfile(payload);
            const calories = calcDailyAllowance(payload);
            toast.success(t.dashboard.profile.saved);
            toast.info(`${t.dashboard.profile.dailyNeed} ${calories} ${t.dashboard.profile.perDay}`);
            await onSaved();
        } catch (error) {
            console.error(error);
            toast.error(t.dashboard.profile.saveError);
        }
    }

    return (
        <section className='panel profile-form'>
            <header className='panel-header'>
                <h2 className='panel-title'><IoScaleOutline /> {t.dashboard.profile.title}</h2>
                <p className='panel-subtitle'>{t.dashboard.profile.subtitle}</p>
            </header>
            <form className='panel-form' onSubmit={handleSubmit(onSubmit)}>
                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='profile-weight'>{t.dashboard.profile.weightLabel}</label>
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
                        <label htmlFor='profile-unit'>{t.dashboard.profile.unitLabel}</label>
                        <select id='profile-unit' {...register('weight_unit')}>
                            <option value='kg'>kg</option>
                            <option value='lbs'>lbs</option>
                        </select>
                    </div>
                </div>

                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='target-weight'>{t.dashboard.profile.targetWeightLabel}</label>
                        <input
                            id='target-weight'
                            type='number'
                            step='0.1'
                            min={20}
                            max={500}
                            {...register('target_weight', { required: true, valueAsNumber: true, min: 20, max: 500 })}
                        />
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='target-unit'>{t.dashboard.profile.unitLabel}</label>
                        <select id='target-unit' {...register('target_weight_unit')}>
                            <option value='kg'>kg</option>
                            <option value='lbs'>lbs</option>
                        </select>
                    </div>
                </div>

                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='weekly-change'>{t.dashboard.profile.weeklyChangeLabel}</label>
                        <input
                            id='weekly-change'
                            type='number'
                            step='0.1'
                            min={0}
                            max={3}
                            {...register('weekly_change', { required: true, valueAsNumber: true, min: 0, max: 3 })}
                        />
                        <small className='panel-hint'>{t.dashboard.profile.weeklyChangeHint}</small>
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='weekly-change-unit'>{t.dashboard.profile.unitLabel}</label>
                        <select id='weekly-change-unit' {...register('weekly_change_unit')}>
                            <option value='kg'>kg</option>
                            <option value='lbs'>lbs</option>
                        </select>
                    </div>
                </div>

                <div className='daily-need-preview'>
                    <span>{t.dashboard.profile.dailyNeed}</span>
                    <strong>{Number.isFinite(dailyNeed) ? dailyNeed : '—'}</strong>
                    <span>{t.dashboard.profile.perDay}</span>
                </div>

                <button className='panel-submit' type='submit' disabled={isSubmitting}>
                    <IoSaveOutline /> {t.dashboard.profile.save}
                </button>
            </form>
        </section>
    )
}

export default ProfileForm