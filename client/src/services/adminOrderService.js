
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Fetch all orders for admin
export const getAllOrders = async () => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in to access admin orders.");
        }

        const response = await axios.get(
            `${API_URL}/api/orders/admin`,
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to fetch all orders.");
        }

        return response.data.orders;

    } catch (error) {
        console.error("Get all admin orders error:", error);
        throw error;
    }
};


export const getAdminOrderById = async (orderId) => {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Please log in to access order details.");
    }

    const response = await axios.get(
        `${API_URL}/api/orders/admin/${orderId}`,
        {
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
        }
    );

    if (!response.data.success) {
        throw new Error("Unable to fetch order details.");
    }

    return response.data.order;
};

export const updateOrderStatus = async (orderId, status) => {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Please log in to update order status.");
    }

    const response = await axios.patch(
        `${API_URL}/api/orders/admin/${orderId}/status`,
        { status },
        {
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
        }
    );

    if (!response.data.success) {
        throw new Error("Unable to update order status.");
    }

    return response.data.order;
};

export const uploadOrderProof = async (orderId, file, currentRevision = 0) => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in as admin.");
        }

        const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

        if (!file || !allowedTypes.includes(file.type)) {
            throw new Error("Please select a PNG, JPG, or WebP image.");
        }

        const extension = file.name.split(".").pop().toLowerCase();

        const filePath = `${orderId}/proof-revision-${currentRevision + 1}-${Date.now()}.${extension}`;

        // Upload proof image to private Supabase Storage
        const { error: uploadError } = await supabase.storage
            .from("proofs")
            .upload(filePath, file, {
                contentType: file.type,
                upsert: false,
            });

        if (uploadError) {
            throw uploadError;
        }

        // Save the uploaded file path in the order
        const response = await axios.patch(
            `${API_URL}/api/orders/admin/${orderId}/proof`,
            {
                proofImageUrl: filePath,
            },
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to save proof details.");
        }

        return response.data.order;
    } catch (error) {
        console.error("Upload order proof error:", error);
        throw error;
    }
};

export const downloadProductionFile = async (orderId) => {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Please log in as admin.");
    }

    const response = await axios.get(
        `${API_URL}/api/orders/admin/${orderId}/production-file`,
        {
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
            responseType: "blob",
        }
    );

    const blob = new Blob([response.data], {
        type: "application/pdf",
    });

    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = `production-order-${orderId}.pdf`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(downloadUrl);
};
