
const supabase = require("../config/supabase");
const supabaseAdmin = require("../config/supabaseAdmin");
const PDFDocument = require("pdfkit");
const os = require("os");
const fs = require("fs");
const path = require("path");

const {
  generateProductionPdf,
} = require("../services/productionFileService");


const generateAndUploadProductionFile = async (order) => {
  let outputPath;

  try {
    // Fetch product-specific bleed configuration
    const { data: product, error: productError } = await supabaseAdmin
      .from("products")
      .select("bleed_mm")
      .eq("id", order.product_id)
      .single();

    if (productError || !product) {
      throw new Error("Unable to fetch product bleed configuration");
    }

    // Create a temporary PDF on the server
    outputPath = path.join(
      os.tmpdir(),
      `production-order-${order.id}-${Date.now()}.pdf`
    );

    await generateProductionPdf(
      {
        ...order,
        bleed_mm: product.bleed_mm,
      },
      outputPath
    );

    // Read generated PDF
    const pdfBuffer = await fs.promises.readFile(outputPath);

    // Upload PDF to private Supabase Storage
    const filePath = `${order.id}/production-${order.id}.pdf`;

    const { error: uploadError } = await supabaseAdmin.storage
      .from("production-files")
      .upload(filePath, pdfBuffer, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) throw uploadError;

    return filePath;
  } finally {
    // Remove temporary server file
    if (outputPath) {
      await fs.promises.unlink(outputPath).catch(() => { });
    }
  }
};

const createOrder = async (req, res) => {
  try {
    const {
      product,
      dimensions,
      quantity,
      selectedOptions,
      artworkElements = [],
      pricing,
    } = req.body;

    // Authenticated customer ID
    const userId = req.user.id;

    // Validate product
    if (!product?.id || !product?.name) {
      return res.status(400).json({
        success: false,
        message: "Valid product details are required",
      });
    }

    // Validate quantity
    if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid quantity is required",
      });
    }

    // Validate artwork elements
    if (!Array.isArray(artworkElements)) {
      return res.status(400).json({
        success: false,
        message: "Invalid artwork elements",
      });
    }
    // Validate dimensions
    if (
      !dimensions ||
      !Number.isFinite(Number(dimensions.width)) ||
      !Number.isFinite(Number(dimensions.height)) ||
      Number(dimensions.width) <= 0 ||
      Number(dimensions.height) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid product dimensions are required",
      });
    }

    // Validate pricing
    if (!pricing || !Number.isFinite(Number(pricing.grandTotal)) ||
      Number(pricing.grandTotal) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid pricing details are required",
      });
    }

    // Save order
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          user_id: userId,
          product_id: product.id,
          product_name: product.name,
          dimensions,
          quantity: Number(quantity),
          selected_options: selectedOptions || {},
          artwork_elements: artworkElements,
          pricing,
          status: "awaiting_payment",
          payment_status: "unpaid",
          proof_approved: false,
          proof_status: "not_uploaded",
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: data,
    });

  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create order",
    });
  }
};


const getCustomerOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      count: data.length,
      orders: data,
    });

  } catch (error) {
    console.error("Get customer orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer orders",
    });
  }
};


const getCustomerOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Fetch only the order belonging to the logged-in customer
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Get customer order details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order details",
    });
  }
};



const respondToProof = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, feedback } = req.body;
    const userId = req.user.id;

    // Validate action
    if (!["approve", "request_changes"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Invalid proof response action",
      });
    }

    // Validate feedback when requesting changes
    if (
      action === "request_changes" &&
      (!feedback || !feedback.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide feedback for the requested changes",
      });
    }

    // Find order belonging to logged-in customer
    const { data: order, error: fetchError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    if (fetchError || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Ensure admin has uploaded a proof
    if (
      !order.proof_image_url ||
      order.proof_status !== "awaiting_customer"
    ) {
      return res.status(400).json({
        success: false,
        message: "This proof is not available for review",
      });
    }

    // Prepare customer response
    const updateData =
      action === "approve"
        ? {
          proof_status: "approved",
          proof_approved: true,
          proof_feedback: null,
        }
        : {
          proof_status: "changes_requested",
          proof_approved: false,
          proof_feedback: feedback.trim(),
        };

    const { data, error: updateError } = await supabase
      .from("orders")
      .update(updateData)
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Generate production PDF only after customer approval
    if (action === "approve") {
      try {
        const productionFilePath =
          await generateAndUploadProductionFile(order);

        const { data: productionOrder, error: productionUpdateError } =
          await supabaseAdmin
            .from("orders")
            .update({
              production_file_path: productionFilePath,
              production_file_generated_at: new Date().toISOString(),
            })
            .eq("id", id)
            .select()
            .single();

        if (productionUpdateError) {
          throw productionUpdateError;
        }



        console.log(
          `Production PDF generated for order ${id}`
        );

        return res.status(200).json({
          success: true,
          message: "Proof approved and production file generated successfully",
          productionFileGenerated: true,
          order: productionOrder,
        });
      } catch (productionError) {
        console.error(
          `Production file generation failed for order ${id}:`,
          productionError
        );

        return res.status(200).json({
          success: true,
          message:
            "Proof approved successfully. Production file generation is pending.",
          productionFileGenerated: false,
          order: data,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Changes requested successfully",
      order: data,
    });
  } catch (error) {
    console.error("Respond to proof error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit proof response",
    });
  }
};




const getAllOrders = async (req, res) => {
  try {
    // Verify admin role
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", req.user.id)
      .single();

    if (profileError) {
      console.error("Admin profile lookup error:", profileError);
      return res.status(403).json({
        success: false,
        message: "Unable to verify admin profile",
      });
    }

    if (profile?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access denied",
      });
    }

    // Fetch all orders
    const { data, error } = await supabaseAdmin
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Get unique customer IDs from orders
    const userIds = [
      ...new Set(data.map((order) => order.user_id).filter(Boolean)),
    ];

    // Fetch customer names from profiles
    let customerMap = {};

    if (userIds.length > 0) {
      const { data: profiles, error: profilesError } = await supabaseAdmin
        .from("profiles")
        .select("id, full_name")
        .in("id", userIds);

      if (profilesError) throw profilesError;

      // Create customer lookup map
      profiles.forEach((customer) => {
        customerMap[customer.id] = customer.full_name;
      });
    }

    // Attach customer name to each order
    const ordersWithCustomer = data.map((order) => ({
      ...order,
      customer_name:
        customerMap[order.user_id] || "Unknown Customer",
    }));

    return res.status(200).json({
      success: true,
      count: ordersWithCustomer.length,
      orders: ordersWithCustomer,
    });

  } catch (error) {
    console.error("Get all orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch all orders",
    });
  }
};




const getAdminOrderById = async (req, res) => {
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

    const { id } = req.params;

    // Fetch selected order
    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Fetch customer profile
    const { data: customerProfile, error: customerProfileError } =
      await supabaseAdmin
        .from("profiles")
        .select("full_name, phone")
        .eq("id", order.user_id)
        .single();

    if (customerProfileError) {
      console.error("Customer profile lookup error:", customerProfileError);
    }

    // Fetch customer email from Supabase Auth
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.getUserById(order.user_id);

    if (authError) {
      console.error("Customer auth lookup error:", authError);
    }

    // Add customer details to order response
    const orderWithCustomer = {
      ...order,
      customer_full_name:
        customerProfile?.full_name || order.customer_name || null,
      customer_email: authData?.user?.email || null,
      customer_phone: customerProfile?.phone || null,
    };

    return res.status(200).json({
      success: true,
      order: orderWithCustomer,
    });

  } catch (error) {
    console.error("Get admin order details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order details",
    });
  }
};



const updateOrderStatus = async (req, res) => {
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

    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "awaiting_payment",
      "processing",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    // Fetch current order
    const { data: existingOrder, error: fetchError } =
      await supabaseAdmin
        .from("orders")
        .select(
          "id, status, payment_status, proof_approved, production_file_path"
        )
        .eq("id", id)
        .single();

    if (fetchError || !existingOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Processing requires payment only.
    // This allows admin to upload the production proof.
    if (
      status === "processing" &&
      existingOrder.payment_status !== "paid"
    ) {
      return res.status(400).json({
        success: false,
        message: "Order must be paid before processing",
      });
    }

    // Completion requires customer approval and production PDF.
    if (status === "completed") {
      if (existingOrder.payment_status !== "paid") {
        return res.status(400).json({
          success: false,
          message: "Order must be paid before completion",
        });
      }

      if (!existingOrder.proof_approved) {
        return res.status(400).json({
          success: false,
          message: "Customer must approve the proof before completion",
        });
      }

      if (!existingOrder.production_file_path) {
        return res.status(400).json({
          success: false,
          message: "Production PDF must be generated before completion",
        });
      }
    }

    const { data: order, error: updateError } = await supabaseAdmin
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (updateError) throw updateError;

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update order status",
    });
  }
};



const uploadOrderProof = async (req, res) => {
  try {
    const { id } = req.params;
    const { proofImageUrl } = req.body;

    const expectedPrefix = `${id}/`;

    if (
      !proofImageUrl ||
      typeof proofImageUrl !== "string" ||
      !proofImageUrl.startsWith(expectedPrefix) ||
      proofImageUrl.includes("..") ||
      proofImageUrl.includes("\\")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid proof image path",
      });
    }

    // Fetch order
    const { data: order, error: fetchError } = await supabaseAdmin
      .from("orders")
      .select("id, status, payment_status, proof_revision, proof_status")
      .eq("id", id)
      .single();

    if (fetchError || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Only paid and processing orders can receive a proof
    if (
      order.payment_status !== "paid" ||
      order.status !== "processing"
    ) {
      return res.status(400).json({
        success: false,
        message: "Proof can only be uploaded for paid orders in processing",
      });
    }

    // Do not replace an approved proof
    if (order.proof_status === "approved") {
      return res.status(400).json({
        success: false,
        message: "This proof has already been approved",
      });
    }

    const nextRevision = (order.proof_revision || 0) + 1;

    const { data, error } = await supabaseAdmin
      .from("orders")
      .update({
        proof_image_url: proofImageUrl,
        proof_status: "awaiting_customer",
        proof_revision: nextRevision,
        proof_uploaded_at: new Date().toISOString(),
        proof_feedback: null,
        proof_approved: false,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "Proof uploaded successfully",
      order: data,
    });
  } catch (error) {
    console.error("Upload order proof error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload proof",
    });
  }
};

const downloadInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Fetch only the logged-in customer's order
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    const { data: authUser, error: authError } =
      await supabaseAdmin.auth.admin.getUserById(userId);

    if (authError) throw authError;

    const customerName =
      authUser?.user?.user_metadata?.full_name ||
      authUser?.user?.email ||
      "Customer";

    if (error || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Invoice is available only for paid orders
    if (order.payment_status !== "paid") {
      return res.status(400).json({
        success: false,
        message: "Invoice is available only for paid orders",
      });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", userId)
      .maybeSingle();

    if (profileError) throw profileError;

    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
    });

    const fileName = `Digital-Heroes-Invoice-${order.id}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${fileName}"`
    );

    doc.pipe(res);



    const formatAmount = (amount) =>
      `Rs. ${Number(amount || 0).toFixed(2)}`;

    const pricing = order.pricing || {};

    const subtotal = Number(pricing.subtotal || 0);
    const discount = Number(pricing.discountAmount || 0);
    const taxableAmount = subtotal - discount;
    const gstAmount = Number(pricing.gstAmount || 0);
    const grandTotal = Number(pricing.grandTotal || 0);

    const invoiceDate = new Date(order.created_at).toLocaleDateString("en-IN");

    // Header
    doc
      .fontSize(21)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("DIGITAL HEROES");

    doc
      .fontSize(9)
      .fillColor("#666666")
      .font("Helvetica")
      .text("PRINTING & CREATIVE SOLUTIONS");

    doc
      .moveUp(2)
      .fontSize(19)
      .fillColor("#222222")
      .font("Helvetica-Bold")
      .text("INVOICE", { align: "right" });

    doc
      .fontSize(9)
      .font("Helvetica")
      .fillColor("#555555")
      .text(`Invoice: DH-${order.id}`, { align: "right" })
      .text(`Date: ${invoiceDate}`, { align: "right" });

    doc.moveDown(1.5);

    // Divider
    doc
      .moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .strokeColor("#DDDDDD")
      .stroke();

    // Customer and order information
    doc.moveDown(1);

    const infoY = doc.y;

    doc
      .fontSize(9)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("BILL TO", 50, infoY);

    doc
      .fontSize(10)
      .fillColor("#222222")
      .font("Helvetica")
      .text(customerName, 50, infoY + 16, {
        width: 220,
      });

    doc
      .fontSize(9)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("ORDER INFORMATION", 320, infoY);

    doc
      .fontSize(10)
      .fillColor("#222222")
      .font("Helvetica")
      .text(`Order #${order.id}`, 320, infoY + 16)
      .text(`Payment: PAID`, 320, infoY + 31);

    doc.y = infoY + 55;
    doc.moveDown(0.5);

    // Order details table
    doc
      .fontSize(11)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("ORDER DETAILS");

    doc.moveDown(0.5);

    const tableX = 50;
    const tableWidth = 495;
    const col = {
      item: 50,
      dimensions: 300,
      quantity: 420,
    };

    let y = doc.y;

    // Table header
    doc.rect(tableX, y, tableWidth, 22).fill("#F3F4F6");

    doc
      .fontSize(9)
      .fillColor("#333333")
      .font("Helvetica-Bold")
      .text("Product", col.item + 8, y + 7)
      .text("Dimensions", col.dimensions, y + 7)
      .text("Qty", col.quantity, y + 7);

    y += 22;

    // Table row
    doc
      .font("Helvetica")
      .fontSize(9)
      .fillColor("#222222")
      .text(order.product_name || "-", col.item + 8, y + 8)
      .text(
        `${order.dimensions?.width || "-"} x ${order.dimensions?.height || "-"}`,
        col.dimensions,
        y + 8
      )
      .text(String(order.quantity || 0), col.quantity, y + 8);

    y += 29;

    doc
      .moveTo(tableX, y)
      .lineTo(tableX + tableWidth, y)
      .strokeColor("#DDDDDD")
      .stroke();

    doc.y = y + 12;

    // Selected options
    doc
      .fontSize(10)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("SELECTED OPTIONS");

    doc.moveDown(0.4);

    if (Array.isArray(order.selected_options) && order.selected_options.length) {
      order.selected_options.forEach((option) => {
        doc
          .fontSize(9)
          .fillColor("#333333")
          .font("Helvetica")
          .text(
            `${option.name}: ${option.value}  (+${formatAmount(option.additionalPrice)})`
          );
      });
    } else {
      doc
        .fontSize(9)
        .fillColor("#666666")
        .font("Helvetica")
        .text("No additional options");
    }

    doc.moveDown(1);

    // Payment summary
    doc
      .fontSize(11)
      .fillColor("#F97316")
      .font("Helvetica-Bold")
      .text("PAYMENT SUMMARY");

    doc.moveDown(0.5);

    const summaryX = 300;
    const amountX = 430;
    let summaryY = doc.y;

    const addSummaryRow = (label, amount, bold = false) => {
      doc
        .fontSize(9)
        .fillColor("#333333")
        .font(bold ? "Helvetica-Bold" : "Helvetica")
        .text(label, summaryX, summaryY, { width: 125 })
        .text(amount, amountX, summaryY, {
          width: 115,
          align: "right",
        });

      summaryY += 17;
    };

    addSummaryRow("Unit Price", formatAmount(pricing.unitPrice));
    addSummaryRow("Subtotal", formatAmount(subtotal));
    addSummaryRow(
      `Discount (${pricing.discountPercentage || 0}%)`,
      `-${formatAmount(discount)}`
    );
    addSummaryRow("Taxable Amount", formatAmount(taxableAmount));
    addSummaryRow(
      `GST (${pricing.gstRate || 0}%)`,
      formatAmount(gstAmount)
    );

    doc
      .moveTo(summaryX, summaryY)
      .lineTo(545, summaryY)
      .strokeColor("#CCCCCC")
      .stroke();

    summaryY += 8;

    doc
      .rect(summaryX, summaryY - 3, 245, 30)
      .fill("#FFF1E8");

    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#C2410C")
      .text("TOTAL PAID", summaryX + 8, summaryY + 6)
      .text(formatAmount(grandTotal), amountX, summaryY + 6, {
        width: 115,
        align: "right",
      });

    // Footer
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor("#777777")
      .text(
        "Thank you for choosing Digital Heroes!",
        50,
        770,
        { width: 495, align: "center" }
      );

    doc
      .fontSize(8)
      .text("This is a computer-generated invoice.", {
        align: "center",
      });

    doc.end();



  } catch (error) {
    console.error("Download invoice error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate invoice",
      });
    }

    res.destroy(error);
  }
};


const downloadProductionFile = async (req, res) => {
  try {
    const { id } = req.params;

    // Find production file path
    const { data: order, error: fetchError } = await supabaseAdmin
      .from("orders")
      .select("id, production_file_path")
      .eq("id", id)
      .single();

    if (fetchError || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (!order.production_file_path) {
      return res.status(404).json({
        success: false,
        message: "Production file is not available yet",
      });
    }

    // Download PDF from private Supabase Storage
    const { data: file, error: downloadError } =
      await supabaseAdmin.storage
        .from("production-files")
        .download(order.production_file_path);

    if (downloadError || !file) {
      throw downloadError || new Error("Unable to download production file");
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="production-order-${order.id}.pdf"`
    );

    return res.status(200).send(buffer);
  } catch (error) {
    console.error("Production file download error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to download production file",
    });
  }
};

module.exports = {
  generateAndUploadProductionFile,
  createOrder,
  getCustomerOrders,
  getCustomerOrderById,
  respondToProof,
  getAllOrders,
  getAdminOrderById,
  updateOrderStatus,
  uploadOrderProof,
  downloadInvoice,
  downloadProductionFile
};
