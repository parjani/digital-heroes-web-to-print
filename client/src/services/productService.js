
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get all active products
export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/products`);

    if (!response.data.success) {
      throw new Error("Unable to fetch products");
    }

    return response.data.products;
  } catch (error) {
    console.error("Product API error:", error);
    throw error;
  }
};

// Create product (admin only)
export const createProduct = async (productData) => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
      throw new Error("Please log in to create a product.");
    }

    const response = await axios.post(
      `${API_URL}/api/products`,
      productData,
      {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      }
    );

    if (!response.data.success) {
      throw new Error("Unable to create product.");
    }

    return response.data.product;
  } catch (error) {
    console.error("Create product API error:", error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/categories`);

    if (!response.data.success) {
      throw new Error("Unable to fetch categories");
    }

    return response.data.categories;
  } catch (error) {
    console.error("Category API error:", error);
    throw error;
  }
};

export const updateProduct = async (productId, productData) => {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error || !session?.access_token) {
            throw new Error("Please log in to update products.");
        }

        const response = await axios.put(
            `${API_URL}/api/products/${productId}`,
            productData,
            {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            }
        );

        if (!response.data.success) {
            throw new Error("Unable to update product.");
        }

        return response.data.product;
    } catch (error) {
        console.error("Update product API error:", error);
        throw error;
    }
};
