import { api } from "./axios";
import type { IWeightLog, WeightLogOut } from "@fit/types";

export const getWeightLogs = async (): Promise<WeightLogOut[]> => {
    const response = await api.get(`/weight-logs`);
    return response.data;
};

export const logWeight = async (data: IWeightLog): Promise<WeightLogOut> => {
    const response = await api.post(`/weight-logs`, data);
    return response.data;
};
