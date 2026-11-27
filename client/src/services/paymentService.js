
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// Create Razorpay order
export const createRazorpayOrder = async (orderId) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/payments/create-order`,
      { orderId }
    );

    if (!response.data.success) {
      throw new Error("Unable to create payment order");
    }

    return response.data;
  } catch (error) {
    console.error(
      "Payment order creation error:",
      error.response?.data || error.message
    );

    throw error;
  }
};


export const verifyRazorpayPayment = async (paymentData) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/payments/verify`,
      paymentData
    );

    if (!response.data.success) {
      throw new Error("Payment verification failed");
    }

    return response.data;
  } catch (error) {
    console.error(
      "Payment verification error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
