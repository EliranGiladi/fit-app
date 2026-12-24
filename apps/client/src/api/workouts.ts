import { api } from "./axios";
import type { IWorkout, WorkoutOut } from "@fit/types";

export const addWorkout = async (data: IWorkout): Promise<WorkoutOut> => {
    try {
        const response = await api.post(`/workouts`, data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const removeWorkout = async (id: number): Promise<void> => {
    try {
        await api.delete(`/workouts/${id}`);
    } catch (error) {
        console.error(error);
        throw error;
    }
}
