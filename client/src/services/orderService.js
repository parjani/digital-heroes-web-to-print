
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Create a new order
export const createOrder = async (orderData) => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to place an order.");
    }

    const response = await axios.post(
      `${API_URL}/api/orders`,
      orderData,
      {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      }
    );

    if (!response.data.success) {
      throw new Error("Unable to create order");
    }

    return response.data;
  } catch (error) {
    console.error("Order API error:", error);
    throw error;
  }
};
export const getCustomerOrders = async () => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to view your orders.");
    }

    const response = await axios.get(`${API_URL}/api/orders`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    if (!response.data.success) {
      throw new Error("Unable to fetch orders.");
    }

    return response.data.orders;
  } catch (error) {
    console.error("Get customer orders error:", error);
    throw error;
  }
};


export const respondToProof = async (orderId, responseData) => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to respond to the proof.");
    }

    const response = await axios.patch(
      `${API_URL}/api/orders/${orderId}/proof-response`,
      responseData,
      {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      }
    );

    if (!response.data.success) {
      throw new Error("Unable to submit proof response.");
    }

    return response.data;
  } catch (error) {
    console.error("Proof response API error:", error);
    throw error;
  }
};

// Generate a temporary URL for a private proof image
export const getProofSignedUrl = async (proofPath) => {
  if (!proofPath) {
    throw new Error("Proof image path is missing.");
  }

  const { data, error } = await supabase.storage
    .from("proofs")
    .createSignedUrl(proofPath, 60 * 60);

  if (error) {
    console.error("Generate proof URL error:", error);
    throw new Error("Unable to load proof image.");
  }

  const signedUrl = data.signedUrl || data.signedURL;

  if (!signedUrl) {
    throw new Error("Signed proof URL was not returned.");
  }

  // Convert relative URL into an absolute URL
  return new URL(signedUrl, import.meta.env.VITE_SUPABASE_URL).href;
};

export const downloadInvoice = async (orderId) => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to download the invoice.");
    }

    const response = await axios.get(
      `${API_URL}/api/orders/${orderId}/invoice`,
      {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
        responseType: "blob",
      }
    );

    // Create a temporary download link
    const blob = new Blob([response.data], {
      type: "application/pdf",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `Digital-Heroes-Invoice-${orderId}.pdf`;

    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);

  } catch (error) {
    console.error("Invoice download error:", error);

    throw new Error(
      "Unable to download invoice. Please try again."
    );
  }
};
export const getCustomerOrderById = async (orderId) => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to view your order.");
    }

    const response = await axios.get(`${API_URL}/api/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    if (!response.data.success) {
      throw new Error("Unable to fetch order details.");
    }

    return response.data.order;
  } catch (error) {
    console.error("Get customer order details error:", error);
    throw error;
  }
};