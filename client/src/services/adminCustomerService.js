
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get all customers for admin
export const getAdminCustomers = async () => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in to access customers.");
        }

        const response = await axios.get(
            `${API_URL}/api/admin/customers`,
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to fetch customers.");
        }

        return response.data.customers;
    } catch (error) {
        console.error("Admin customers API error:", error);
        throw error;
    }
};

export const getAdminCustomerById = async (customerId) => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in to access customer details.");
        }

        const response = await axios.get(
            `${API_URL}/api/admin/customers/${customerId}`,
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to fetch customer details.");
        }

        return response.data.customer;
    } catch (error) {
        console.error("Customer details API error:", error);
        throw error;
    }
};
