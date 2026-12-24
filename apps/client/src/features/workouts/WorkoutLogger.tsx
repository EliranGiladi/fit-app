import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { IoAddCircleOutline, IoFitnessOutline, IoTrashOutline } from "react-icons/io5";
import type { IWorkout, WorkoutOut, WorkoutType } from "@fit/types";
import { addWorkout, removeWorkout } from "../../api/workouts";
import { DASHBOARD_CONSTANTS, WORKOUT_TYPE_OPTIONS } from "../../constants/dashboardConstants";
import './workoutLoggerStyle.scss'

interface IProps {
    workouts: WorkoutOut[];
    onChanged: () => Promise<void>;
}

const WorkoutLogger = ({ workouts, onChanged }: IProps) => {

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
            toast.success(DASHBOARD_CONSTANTS.workouts.added);
            reset({ workout_type: data.workout_type, duration_minutes: 30 });
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error('Could not log workout');
        }
    }

    const handleRemove = async (id: number) => {
        try {
            await removeWorkout(id);
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error(DASHBOARD_CONSTANTS.workouts.removeError);
        }
    }

    const total = workouts.reduce((sum, workout) => sum + workout.calories_burned, 0);

    return (
        <section className='panel workout-logger'>
            <header className='panel-header'>
                <h2 className='panel-title'><IoFitnessOutline /> {DASHBOARD_CONSTANTS.workouts.title}</h2>
                <p className='panel-subtitle'>{DASHBOARD_CONSTANTS.workouts.subtitle}</p>
            </header>
            <form className='panel-form' onSubmit={handleSubmit(onSubmit)}>
                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='workout-type'>{DASHBOARD_CONSTANTS.workouts.typeLabel}</label>
                        <select id='workout-type' {...register('workout_type')}>
                            {WORKOUT_TYPE_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='workout-duration'>{DASHBOARD_CONSTANTS.workouts.durationLabel}</label>
                        <input
                            id='workout-duration'
                            type='number'
                            min={1}
                            max={1440}
                            placeholder={DASHBOARD_CONSTANTS.workouts.durationPlaceholder}
                            {...register('duration_minutes', { required: true, valueAsNumber: true, min: 1, max: 1440 })}
                        />
                    </div>
                </div>
                <button className='panel-submit' type='submit' disabled={isSubmitting}>
                    <IoAddCircleOutline /> {DASHBOARD_CONSTANTS.workouts.add}
                </button>
            </form>

            {workouts.length === 0 ? (
                <p className='panel-empty'>{DASHBOARD_CONSTANTS.workouts.empty}</p>
            ) : (
                <ul className='panel-list'>
                    {workouts.map((workout) => (
                        <li key={workout.id} className='panel-list-item'>
                            <span className='panel-list-name'>
                                {DASHBOARD_CONSTANTS.workoutTypeLabel(workout.workout_type)} · {workout.duration_minutes} min
                            </span>
                            <span className='panel-list-value'>-{workout.calories_burned.toLocaleString()} kcal</span>
                            <button
                                type='button'
                                className='panel-icon-button'
                                aria-label={`Remove ${workout.workout_type} workout`}
                                onClick={() => handleRemove(workout.id)}
                            >
                                <IoTrashOutline />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <footer className='panel-total'>
                <span>{DASHBOARD_CONSTANTS.workouts.total}</span>
                <strong>{total.toLocaleString()} kcal</strong>
            </footer>
        </section>
    )
}

export default WorkoutLogger
