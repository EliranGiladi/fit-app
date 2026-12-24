import { api } from "./axios";

export const getAiStatus = async (): Promise<{ enabled: boolean }> => {
    try {
        const response = await api.get(`/ai/status`);
        return response.data;
    } catch (error) {
        console.error(error);
        return { enabled: false };
    }
}
