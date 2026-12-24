import axios from "axios";
import { ENV } from "../config/envConfig";

/**
 * Single axios instance for the whole app: every request goes to the API base
 * URL and sends the auth cookie (access_token / refresh_token) with it.
 */
export const api = axios.create({
    baseURL: ENV.backend,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});
