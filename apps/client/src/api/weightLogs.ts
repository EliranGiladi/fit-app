import { api } from "./axios";
import type { IWeightLog, WeightLogOut } from "@fit/types";

export const getWeightLogs = async (): Promise<WeightLogOut[]> => {
    try {
        const response = await api.get(`/weight-logs`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const logWeight = async (data: IWeightLog): Promise<WeightLogOut> => {
    try {
        const response = await api.post(`/weight-logs`, data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};
