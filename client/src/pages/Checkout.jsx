
import { useNavigate } from "react-router-dom";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { useState } from "react";

import PageBackground from "../components/PageBackground";
import { createOrder } from "../services/orderService";

function Checkout({
    orderConfiguration,
    artworkElements = [],
    onBack,
    onOrderCreated,
}) {
    const navigate = useNavigate();

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [savedOrder, setSavedOrder] = useState(null);

    if (!orderConfiguration) {
        return (
            <PageBackground>
                <div className="text-center">
                    <h2 className="text-xl font-semibold">
                        No order found.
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

    const pricing = orderConfiguration.pricing;

    const handlePlaceOrder = async () => {
        try {
            setSaving(true);
            setError("");

            const orderData = {
                product: orderConfiguration.product,
                dimensions: orderConfiguration.dimensions,
                quantity: orderConfiguration.quantity,
                selectedOptions: orderConfiguration.selectedOptions,
                artworkElements,
                pricing: orderConfiguration.pricing,
            };

            const response = await createOrder(orderData);

            if (response.success) {
                if (onOrderCreated) {
                    onOrderCreated(response.order);
                } else {
                    navigate("/order-confirmation", {
                        state: {
                            order: response.order,
                        },
                    });
                }
            } else {
                setError("Unable to save your order. Please try again.");
            }
        } catch (err) {
            console.error("Order submission error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <PageBackground>
            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-8 text-center">
                    <CheckCircle2
                        size={55}
                        className="mx-auto mb-4 text-green-400"
                    />

                    <h1 className="text-3xl font-semibold">
                        Proof Approved!
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Your artwork has been approved. Review your final order.
                    </p>
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">
                    <h2 className="mb-5 text-xl font-semibold">
                        Order Summary
                    </h2>

                    <div className="space-y-4 text-sm">

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Product</span>
                            <span>
                                {orderConfiguration.product?.name || "Product"}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Dimensions</span>
                            <span>
                                {orderConfiguration.dimensions?.width} ×{" "}
                                {orderConfiguration.dimensions?.height}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">Quantity</span>
                            <span>{orderConfiguration.quantity}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">Subtotal</span>
                            <span>
                                ₹{Number(pricing?.subtotal || 0).toFixed(2)}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">Discount</span>
                            <span>
                                - ₹{Number(pricing?.discountAmount || 0).toFixed(2)}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">GST</span>
                            <span>
                                ₹{Number(pricing?.gstAmount || 0).toFixed(2)}
                            </span>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                            <div className="flex justify-between text-lg font-semibold">
                                <span>Grand Total</span>

                                <span className="text-[#FF642F]">
                                    ₹{Number(pricing?.grandTotal || 0).toFixed(2)}
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                        <p className="text-sm text-red-400">
                            {error}
                        </p>
                    </div>
                )}

                {/* Success Message */}
                {savedOrder && (
                    <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-5">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="text-green-400" size={24} />

                            <h3 className="font-semibold text-green-400">
                                Order Saved Successfully!
                            </h3>
                        </div>

                        <p className="mt-3 text-sm text-gray-300">
                            Your Order ID: #{savedOrder.id}
                        </p>

                        <p className="mt-2 text-sm text-gray-400">
                            Your order has been submitted successfully.
                        </p>
                    </div>
                )}

                {/* Actions */}
                <div className="mt-8 flex flex-wrap justify-between gap-4">

                    <button
                        onClick={() =>
                            onBack ? onBack() : navigate("/proof")
                        }
                        disabled={saving || !!savedOrder}
                        className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ArrowLeft size={18} />
                        Back to Proof
                    </button>

                    <button
                        onClick={handlePlaceOrder}
                        disabled={saving || !!savedOrder}
                        className="rounded-xl bg-[#FF642F] px-6 py-3 font-semibold text-white transition hover:bg-[#e95425] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {saving
                            ? "Saving Order..."
                            : savedOrder
                                ? "Order Saved"
                                : "Place Order"}
                    </button>

                </div>

            </div>
        </PageBackground>
    );
}

export default Checkout;
