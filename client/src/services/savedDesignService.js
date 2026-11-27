
import axios from "axios";
import { supabase } from "./supabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get authentication token
const getAuthHeaders = async () => {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Please log in to manage your saved designs.");
    }

    return {
        Authorization: `Bearer ${session.access_token}`,
    };
};

// Fetch saved designs
export const getSavedDesigns = async () => {
    const headers = await getAuthHeaders();

    const response = await axios.get(
        `${API_URL}/api/saved-designs`,
        { headers }
    );

    if (!response.data.success) {
        throw new Error("Unable to fetch saved designs.");
    }

    return response.data.designs;
};

// Save a new design
export const createSavedDesign = async (designData) => {
    const headers = await getAuthHeaders();

    const response = await axios.post(
        `${API_URL}/api/saved-designs`,
        designData,
        { headers }
    );

    if (!response.data.success) {
        throw new Error("Unable to save design.");
    }

    return response.data.design;
};
export const updateSavedDesign = async (designId, designData) => {
  const headers = await getAuthHeaders();

  const response = await axios.put(
    `${API_URL}/api/saved-designs/${designId}`,
    designData,
    { headers }
  );

  if (!response.data.success) {
    throw new Error("Unable to update saved design.");
  }

  return response.data.design;
};
export const deleteSavedDesign = async (designId) => {
  const headers = await getAuthHeaders();

  const response = await axios.delete(
    `${API_URL}/api/saved-designs/${designId}`,
    { headers }
  );

  if (!response.data.success) {
    throw new Error("Unable to delete saved design.");
  }

  return response.data;
};