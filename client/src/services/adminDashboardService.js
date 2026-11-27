
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getAdminDashboard = async () => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in to access the admin dashboard.");
        }

        const response = await axios.get(
            `${API_URL}/api/admin/dashboard`,
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to fetch dashboard data.");
        }

        return response.data.dashboard;
    } catch (error) {
        console.error("Admin dashboard API error:", error);
        throw error;
    }
};
