import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { IoAddCircleOutline, IoFitnessOutline, IoTrashOutline } from "react-icons/io5";
import type { IWorkout, WorkoutOut, WorkoutType } from "@fit/types";
import { addWorkout, removeWorkout } from "../../api/workouts";
import { useLanguage } from "../../context/LanguageContext";
import './workoutLoggerStyle.scss'

interface IProps {
    workouts: WorkoutOut[];
    onChanged: () => Promise<void>;
}

const WORKOUT_VALUES: WorkoutType[] = ['walking', 'cardio', 'strength', 'hiit', 'yoga'];

const WorkoutLogger = ({ workouts, onChanged }: IProps) => {

    const { t, lang } = useLanguage();
    const locale = lang === 'he' ? 'he-IL' : 'en-US';
    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<IWorkout>({
        defaultValues: {
            workout_type: 'walking',
            duration_minutes: 30
        }
    });

    const onSubmit: SubmitHandler<IWorkout> = async (data) => {
        try {
            await addWorkout({
                workout_type: data.workout_type as WorkoutType,
                duration_minutes: Number(data.duration_minutes)
            });
            toast.success(t.dashboard.workouts.added);
            reset({ workout_type: data.workout_type, duration_minutes: 30 });
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error(t.dashboard.workouts.addError);
        }
    }

    const handleRemove = async (id: number) => {
        try {
            await removeWorkout(id);
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error(t.dashboard.workouts.removeError);
        }
    }

    const total = workouts.reduce((sum, workout) => sum + workout.calories_burned, 0);
    const unit = t.dashboard.summary.unit;

    return (
        <section className='panel workout-logger'>
            <header className='panel-header'>
                <h2 className='panel-title'><IoFitnessOutline /> {t.dashboard.workouts.title}</h2>
                <p className='panel-subtitle'>{t.dashboard.workouts.subtitle}</p>
            </header>
            <form className='panel-form' onSubmit={handleSubmit(onSubmit)}>
                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='workout-type'>{t.dashboard.workouts.typeLabel}</label>
                        <select id='workout-type' {...register('workout_type')}>
                            {WORKOUT_VALUES.map((value) => (
                                <option key={value} value={value}>{t.dashboard.workoutTypes[value]}</option>
                            ))}
                        </select>
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='workout-duration'>{t.dashboard.workouts.durationLabel}</label>
                        <input
                            id='workout-duration'
                            type='number'
                            min={1}
                            max={1440}
                            placeholder={t.dashboard.workouts.durationPlaceholder}
                            {...register('duration_minutes', { required: true, valueAsNumber: true, min: 1, max: 1440 })}
                        />
                    </div>
                </div>
                <button className='panel-submit' type='submit' disabled={isSubmitting}>
                    <IoAddCircleOutline /> {t.dashboard.workouts.add}
                </button>
            </form>

            {workouts.length === 0 ? (
                <p className='panel-empty'>{t.dashboard.workouts.empty}</p>
            ) : (
                <ul className='panel-list'>
                    {workouts.map((workout) => (
                        <li key={workout.id} className='panel-list-item'>
                            <span className='panel-list-name'>
                                {t.dashboard.workoutTypes[workout.workout_type]} · {workout.duration_minutes} {t.dashboard.workouts.minutesShort}
                            </span>
                            <span className='panel-list-value'>-{workout.calories_burned.toLocaleString(locale)} {unit}</span>
                            <button
                                type='button'
                                className='panel-icon-button'
                                aria-label={t.dashboard.workouts.removeAria(t.dashboard.workoutTypes[workout.workout_type])}
                                onClick={() => handleRemove(workout.id)}
                            >
                                <IoTrashOutline />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <footer className='panel-total'>
                <span>{t.dashboard.workouts.total}</span>
                <strong>{total.toLocaleString(locale)} {unit}</strong>
            </footer>
        </section>
    )
}

export default WorkoutLogger
