import { api } from "./axios";
import type { IUser, UserOut } from "@fit/types";

export const addNewUser = async (data: IUser) => {
    try {
        const response = await api.post(`/users`, data);
        console.log(response.data);

        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const login = async (data: IUser) => {
    try {
        const response = await api.post(`/users/login`, data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const deleteAccount = async () => {
    try {
        const response = await api.delete(`/users/me`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const logOut = async () => {
    try {
        const response = await api.delete(`/users/logout`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

/** Returns the authenticated user's role ("admin" | "user") or null */
export const indentifyUserRole = async (): Promise<string | null> => {
    try {
        const response = await api.get(`/users/identify`);
        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export const getAllUsers = async (): Promise<UserOut[]> => {
    try {
        const response = await api.get(`/users`);
        return response.data;
    } catch (error) {
        console.error(error);
        return [];
    }
}
