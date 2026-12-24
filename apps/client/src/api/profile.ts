import { api } from "./axios";
import type { IProfile, ProfileOut } from "@fit/types";

export const updateProfile = async (data: IProfile): Promise<ProfileOut> => {
    try {
        const response = await api.put(`/profile`, data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
