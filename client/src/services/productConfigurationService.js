
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getProductConfiguration = async (productId) => {
  try {
    const response = await axios.get(
      `${API_URL}/api/products/${productId}/configuration`
    );

    if (!response.data.success) {
      throw new Error("Unable to fetch product configuration");
    }

    return response.data;
  } catch (error) {
    console.error("Configuration API error:", error);
    throw error;
  }
};
