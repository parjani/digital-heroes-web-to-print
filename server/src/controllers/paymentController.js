
const Razorpay = require("razorpay");
const crypto = require("crypto");
const supabase = require("../config/supabase");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order
const createRazorpayOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    // Get existing order from Supabase
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "awaiting_payment") {
      return res.status(400).json({
        success: false,
        message: "This order is not awaiting payment",
      });
    }

    if (order.payment_status === "paid") {
      return res.status(400).json({
        success: false,
        message: "This order is already paid",
      });
    }

    const amount = Math.round(Number(order.pricing?.grandTotal) * 100);

    if (!Number.isFinite(amount) || amount < 100) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment amount. Minimum payment is ₹1.",
      });
    }

    // Reuse existing Razorpay order if one was already created
    if (order.razorpay_order_id) {
      return res.status(200).json({
        success: true,
        keyId: process.env.RAZORPAY_KEY_ID,
        razorpayOrder: {
          id: order.razorpay_order_id,
          amount,
          currency: "INR",
        },
      });
    }

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `order_${order.id}`,
      notes: {
        internal_order_id: String(order.id),
      },
    });

    // Save Razorpay order ID in Supabase
    const { error: updateError } = await supabase
      .from("orders")
      .update({
        razorpay_order_id: razorpayOrder.id,
      })
      .eq("id", order.id);

    if (updateError) {
      throw updateError;
    }

    return res.status(201).json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrder: {
        id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
      },
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create Razorpay order",
    });
  }
};


const verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !orderId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are incomplete",
      });
    }

    // Find the internal order
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error || !order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Confirm that this Razorpay order belongs to this internal order
    if (order.razorpay_order_id !== razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay order ID",
      });
    }

    if (order.payment_status === "paid") {
      return res.json({
        success: true,
        message: "Payment already verified",
        order,
      });
    }

    // Generate expected signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signaturesMatch =
      expectedSignature.length === razorpay_signature.length &&
      crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(razorpay_signature)
      );

    if (!signaturesMatch) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // Update order only after signature verification
    const { data: updatedOrder, error: updateError } = await supabase
      .from("orders")
      .update({
        razorpay_payment_id,
        payment_status: "paid",
        status: "processing",
      })
      .eq("id", order.id)
      .select()
      .single();

    if (updateError) {
      throw updateError;
    }

    return res.json({
      success: true,
      message: "Payment verified successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify payment",
    });
  }
};


module.exports = {
  createRazorpayOrder, verifyPayment
};
