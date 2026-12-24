import { api } from "./axios";
import type { FoodLogOut, IFoodLog } from "@fit/types";

export const addMeal = async (data: IFoodLog): Promise<FoodLogOut> => {
    try {
        const response = await api.post(`/food-logs`, data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const estimateMeal = async (description: string): Promise<FoodLogOut[]> => {
    try {
        const response = await api.post(`/food-logs/ai`, { description });
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const removeMeal = async (id: number): Promise<void> => {
    try {
        await api.delete(`/food-logs/${id}`);
    } catch (error) {
        console.error(error);
        throw error;
    }
}
