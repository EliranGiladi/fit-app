import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { IoAddCircleOutline, IoRestaurantOutline, IoTrashOutline } from "react-icons/io5";
import type { FoodLogOut, IFoodLog } from "@fit/types";
import { addMeal, removeMeal } from "../../api/foodLogs";
import { useLanguage } from "../../context/LanguageContext";
import './mealLoggerStyle.scss'

interface IProps {
    meals: FoodLogOut[];
    onChanged: () => Promise<void>;
}

const MealLogger = ({ meals, onChanged }: IProps) => {

    const { t, lang } = useLanguage();
    const locale = lang === 'he' ? 'he-IL' : 'en-US';
    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<IFoodLog>();

    const onSubmit: SubmitHandler<IFoodLog> = async (data) => {
        try {
            await addMeal({ name: data.name, calories: Number(data.calories) });
            toast.success(t.dashboard.meals.added);
            reset();
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error(t.dashboard.meals.addError);
        }
    }

    const handleRemove = async (id: number) => {
        try {
            await removeMeal(id);
            await onChanged();
        } catch (error) {
            console.error(error);
            toast.error(t.dashboard.meals.removeError);
        }
    }

    const total = meals.reduce((sum, meal) => sum + meal.calories, 0);
    const unit = t.dashboard.summary.unit;

    return (
        <section className='panel meal-logger'>
            <header className='panel-header'>
                <h2 className='panel-title'><IoRestaurantOutline /> {t.dashboard.meals.title}</h2>
                <p className='panel-subtitle'>{t.dashboard.meals.subtitle}</p>
            </header>
            <form className='panel-form' onSubmit={handleSubmit(onSubmit)}>
                <div className='panel-row'>
                    <div className='panel-field'>
                        <label htmlFor='meal-name'>{t.dashboard.meals.nameLabel}</label>
                        <input
                            id='meal-name'
                            type='text'
                            placeholder={t.dashboard.meals.namePlaceholder}
                            autoComplete='off'
                            {...register('name', { required: true, maxLength: 120 })}
                        />
                    </div>
                    <div className='panel-field panel-field-narrow'>
                        <label htmlFor='meal-calories'>{t.dashboard.meals.caloriesLabel}</label>
                        <input
                            id='meal-calories'
                            type='number'
                            min={0}
                            max={10000}
                            placeholder={t.dashboard.meals.caloriesPlaceholder}
                            {...register('calories', { required: true, valueAsNumber: true, min: 0, max: 10000 })}
                        />
                    </div>
                </div>
                <button className='panel-submit' type='submit' disabled={isSubmitting}>
                    <IoAddCircleOutline /> {t.dashboard.meals.add}
                </button>
            </form>

            {meals.length === 0 ? (
                <p className='panel-empty'>{t.dashboard.meals.empty}</p>
            ) : (
                <ul className='panel-list'>
                    {meals.map((meal) => (
                        <li key={meal.id} className='panel-list-item'>
                            <span className='panel-list-name'>{meal.name}</span>
                            <span className='panel-list-value'>{meal.calories.toLocaleString(locale)} {unit}</span>
                            <button
                                type='button'
                                className='panel-icon-button'
                                aria-label={t.dashboard.meals.removeAria(meal.name)}
                                onClick={() => handleRemove(meal.id)}
                            >
                                <IoTrashOutline />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <footer className='panel-total'>
                <span>{t.dashboard.meals.total}</span>
                <strong>{total.toLocaleString(locale)} {unit}</strong>
            </footer>
        </section>
    )
}

export default MealLogger
