
const supabase = require("../config/supabase");
const supabaseAdmin = require("../config/supabaseAdmin");
// Get all active products
const getProducts = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select(`
        *,
        categories (
          id,
          name,
          slug
        )
      `)
      .eq("is_active", true);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      products: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// Get product configuration
const getProductConfiguration = async (req, res) => {
  try {
    const productId = Number(req.params.id);

    // Validate product ID
    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    // Fetch product
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("*")
      .eq("id", productId)
      .eq("is_active", true)
      .maybeSingle();

    if (productError) {
      return res.status(400).json({
        success: false,
        message: productError.message
      });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Fetch product options
    const { data: options, error: optionsError } = await supabase
      .from("product_options")
      .select("*")
      .eq("product_id", productId)
      .order("id", { ascending: true });

    if (optionsError) {
      return res.status(400).json({
        success: false,
        message: optionsError.message
      });
    }

    // Fetch pricing rules
    const { data: pricingRules, error: pricingError } = await supabase
      .from("pricing_rules")
      .select("*")
      .eq("product_id", productId)
      .order("min_quantity", { ascending: true });

    if (pricingError) {
      return res.status(400).json({
        success: false,
        message: pricingError.message
      });
    }

    res.status(200).json({
      success: true,
      product,
      options,
      pricingRules
    });

  } catch (error) {
    console.error("Product configuration error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

const createProduct = async (req, res) => {
  try {
    // Verify admin role
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", req.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access denied",
      });
    }

    const { name, description, category_id, base_price } = req.body;

    // Validate required fields
    if (!name?.trim() || base_price === undefined || base_price === "") {
      return res.status(400).json({
        success: false,
        message: "Product name and base price are required",
      });
    }

    const price = Number(base_price);

    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid base price",
      });
    }

    // Validate category if provided
    if (category_id !== undefined && category_id !== null && category_id !== "") {
      const { data: category, error: categoryError } = await supabaseAdmin
        .from("categories")
        .select("id")
        .eq("id", category_id)
        .eq("is_active", true)
        .maybeSingle();

      if (categoryError || !category) {
        return res.status(400).json({
          success: false,
          message: "Invalid or inactive category",
        });
      }
    }

    const { data: product, error } = await supabaseAdmin
      .from("products")
      .insert({
        name: name.trim(),
        description: description?.trim() || null,
        category_id: category_id || null,
        base_price: price,
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    // Verify admin role
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", req.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access denied",
      });
    }

    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const { name, description, category_id, base_price } = req.body;

    if (!name?.trim() || base_price === undefined || base_price === "") {
      return res.status(400).json({
        success: false,
        message: "Product name and base price are required",
      });
    }

    const price = Number(base_price);

    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid base price",
      });
    }

    // Validate category if provided
    if (category_id !== undefined && category_id !== null && category_id !== "") {
      const { data: category, error: categoryError } = await supabaseAdmin
        .from("categories")
        .select("id")
        .eq("id", category_id)
        .eq("is_active", true)
        .maybeSingle();

      if (categoryError || !category) {
        return res.status(400).json({
          success: false,
          message: "Invalid or inactive category",
        });
      }
    }

    const { data: product, error } = await supabaseAdmin
      .from("products")
      .update({
        name: name.trim(),
        description: description?.trim() || null,
        category_id: category_id || null,
        base_price: price,
      })
      .eq("id", productId)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};


module.exports = {
  getProducts,
  getProductConfiguration,
  createProduct,
  updateProduct
};
