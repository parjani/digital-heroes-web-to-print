
const supabase = require("../config/supabase");

// Get logged-in customer's saved designs
const getSavedDesigns = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("saved_designs")
            .select("*")
            .eq("user_id", req.user.id)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.status(200).json({
            success: true,
            count: data.length,
            designs: data,
        });
    } catch (error) {
        console.error("Get saved designs error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch saved designs.",
        });
    }
};

// Save a new design
const createSavedDesign = async (req, res) => {
    try {
        const {
            name,
            product_id,
            product_name,
            dimensions,
            quantity,
            selected_options,
            artwork_text,
            artwork_image_url,
        } = req.body;

        if (!name || !product_name) {
            return res.status(400).json({
                success: false,
                message: "Design name and product name are required.",
            });
        }

        const { data, error } = await supabase
            .from("saved_designs")
            .insert({
                user_id: req.user.id,
                name,
                product_id: product_id || null,
                product_name,
                dimensions: dimensions || {},
                quantity: Number(quantity) || 100,
                selected_options: selected_options || {},
                artwork_text: artwork_text || null,
                artwork_image_url: artwork_image_url || null,
            })
            .select()
            .single();

        if (error) throw error;

        return res.status(201).json({
            success: true,
            message: "Design saved successfully.",
            design: data,
        });
    } catch (error) {
        console.error("Create saved design error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to save design.",
        });
    }
};

const updateSavedDesign = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      product_id,
      product_name,
      dimensions,
      quantity,
      selected_options,
      artwork_text,
      artwork_image_url,
    } = req.body;

    if (!name?.trim() || !product_name) {
      return res.status(400).json({
        success: false,
        message: "Design name and product name are required.",
      });
    }

    const { data, error } = await supabase
      .from("saved_designs")
      .update({
        name: name.trim(),
        product_id,
        product_name,
        dimensions,
        quantity,
        selected_options,
        artwork_text,
        artwork_image_url,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("user_id", req.user.id)
      .select()
      .single();

    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "Design updated successfully.",
      design: data,
    });
  } catch (error) {
    console.error("Update saved design error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update saved design.",
    });
  }
};
const deleteSavedDesign = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("saved_designs")
      .delete()
      .eq("id", id)
      .eq("user_id", req.user.id)
      .select()
      .single();

    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "Saved design deleted successfully.",
      design: data,
    });
  } catch (error) {
    console.error("Delete saved design error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete saved design.",
    });
  }
};

module.exports = {
    getSavedDesigns,
    createSavedDesign,
    updateSavedDesign,
    deleteSavedDesign
};
