
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  LoaderCircle,
} from "lucide-react";

import PageBackground from "../components/PageBackground";

import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../services/paymentService";

function OrderConfirmation({ order: orderProp, isCustomerFlow = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  const order = orderProp || location.state?.order;

  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(
    order?.payment_status === "paid"
  );

  // Load Razorpay Checkout script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // Handle payment
  const handlePayment = async () => {
    if (!order?.id) {
      setPaymentError("Order information is missing.");
      return;
    }

    try {
      setPaymentLoading(true);
      setPaymentError("");

      // Step 1: Load Razorpay
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      // Step 2: Create Razorpay order through backend
      const paymentData = await createRazorpayOrder(order.id);

      // Step 3: Configure Razorpay Checkout
      const options = {
        key: paymentData.keyId,
        amount: paymentData.razorpayOrder.amount,
        currency: paymentData.razorpayOrder.currency,
        name: "Custom Print Platform",
        description: `Payment for Order #${order.id}`,
        order_id: paymentData.razorpayOrder.id,

        handler: async function (response) {
          try {
            setPaymentLoading(true);

            // Step 4: Verify payment through backend
            const verification = await verifyRazorpayPayment({
              orderId: order.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verification.success) {
              setPaymentSuccess(true);
              setPaymentError("");
            } else {
              throw new Error("Payment verification failed.");
            }
          } catch (error) {
            setPaymentError(
              error.response?.data?.message ||
              error.message ||
              "Payment verification failed. Please contact support before retrying."
            );
          } finally {
            setPaymentLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setPaymentLoading(false);
          },
        },

        theme: {
          color: "#FF642F",
        },
      };

      // Step 5: Open Razorpay popup
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        setPaymentError(
          response.error?.description ||
          "Payment failed. Please try again."
        );

        setPaymentLoading(false);
      });

      razorpay.open();
    } catch (error) {
      setPaymentError(
        error.response?.data?.message ||
        error.message ||
        "Unable to start payment."
      );

      setPaymentLoading(false);
    }
  };

  // Missing order
  if (!order) {
    return isCustomerFlow ? (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold text-white">
          No order confirmation found.
        </h2>

        <button
          onClick={() => navigate("/dashboard/configure")}
          className="mt-5 rounded-xl bg-[#FF642F] px-5 py-3 font-semibold text-white"
        >
          Configure Product
        </button>
      </div>
    ) : (
      <PageBackground>
        <div className="text-center">
          <h2 className="text-xl font-semibold">
            No order confirmation found.
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-xl bg-[#FF642F] px-5 py-3 font-semibold text-white"
          >
            Back to Home
          </button>
        </div>
      </PageBackground>
    );
  }

  const content = (
    <div className="mx-auto max-w-3xl text-center">

      <CheckCircle2
        size={65}
        className={`mx-auto mb-5 ${
          paymentSuccess ? "text-green-400" : "text-yellow-400"
        }`}
      />

      <p className="text-xs font-bold tracking-[0.3em] text-[#FF754B]">
        {paymentSuccess ? "PAYMENT SUCCESSFUL" : "ORDER CONFIRMED"}
      </p>

      <h1 className="mt-3 text-3xl font-semibold text-white">
        {paymentSuccess
          ? "Your payment was successful!"
          : "Your order has been placed!"}
      </h1>

      <p className="mt-3 text-sm text-gray-400">
        {paymentSuccess
          ? "Your payment has been verified successfully."
          : "Your order has been saved. Complete your payment to proceed."}
      </p>

      {/* Order Details */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-[#1B211D] p-7 text-left">

        <div className="mb-6 flex items-center gap-3">
          <Package size={28} className="text-[#FF642F]" />

          <div>
            <p className="text-xs text-gray-400">
              ORDER ID
            </p>

            <h2 className="text-xl font-semibold text-white">
              #{order.id}
            </h2>
          </div>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-5 text-sm">

          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Product</span>
            <span className="text-white">
              {order.product_name || "Custom Product"}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Quantity</span>
            <span className="text-white">{order.quantity}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Payment Status</span>

            <span
              className={
                paymentSuccess ? "text-green-400" : "text-yellow-400"
              }
            >
              {paymentSuccess ? "Paid" : "Awaiting Payment"}
            </span>
          </div>

          <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
            <span className="font-semibold text-white">Grand Total</span>

            <span className="text-lg font-semibold text-[#FF642F]">
              ₹{Number(order.pricing?.grandTotal || 0).toFixed(2)}
            </span>
          </div>

        </div>
      </div>

      {/* Payment Error */}
      {paymentError && (
        <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {paymentError}
        </p>
      )}

      {/* Payment / Continue Button */}
      {paymentSuccess ? (
        <button
          onClick={() =>
            navigate(
              isCustomerFlow ? "/dashboard/configure" : "/"
            )
          }
          className="mt-8 w-full rounded-xl bg-[#FF642F] px-6 py-4 font-semibold text-white transition hover:bg-[#e95425]"
        >
          {isCustomerFlow ? "Continue Shopping" : "Back to Home"}
        </button>
      ) : (
        <button
          onClick={handlePayment}
          disabled={paymentLoading}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF642F] px-6 py-4 font-semibold text-white transition hover:bg-[#e95425] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {paymentLoading ? (
            <>
              <LoaderCircle size={20} className="animate-spin" />
              Processing...
            </>
          ) : (
            "Proceed to Secure Payment"
          )}
        </button>
      )}

    </div>
  );

  // Customer pages render inside CustomerLayout
  if (isCustomerFlow) {
    return (
      <div className="w-full py-6">
        {content}
      </div>
    );
  }

  // Public homepage flow keeps its original background
  return (
    <PageBackground>
      {content}
    </PageBackground>
  );
}

export default OrderConfirmation;
