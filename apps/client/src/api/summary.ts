import { api } from "./axios";
import type { DailySummary } from "@fit/types";

/** Today's profile, meals, workouts and computed calorie budget */
export const getDailySummary = async (): Promise<DailySummary> => {
    try {
        const response = await api.get(`/summary/today`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
