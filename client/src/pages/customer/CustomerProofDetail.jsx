
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    FileCheck,
    Image as ImageIcon,
    Package,
    CalendarDays,
    RefreshCw,
} from "lucide-react";

import {
    getCustomerOrders,
    respondToProof,
    getProofSignedUrl,
} from "../../services/orderService";

function CustomerProofDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [proofImageUrl, setProofImageUrl] = useState("");
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [feedback, setFeedback] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [actionMessage, setActionMessage] = useState("");

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);
                setError("");

                const orders = await getCustomerOrders();

                const selectedOrder = orders.find(
                    (item) => String(item.id) === String(id)
                );

                if (!selectedOrder) {
                    throw new Error("Order not found.");
                }

                setOrder(selectedOrder);

if (selectedOrder.proof_image_url) {
    const signedUrl = await getProofSignedUrl(
        selectedOrder.proof_image_url
    );

    setProofImageUrl(signedUrl);
}
            } catch (error) {
                console.error("Fetch proof detail error:", error);
                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load proof details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    const handleApprove = async () => {
        try {
            setSubmitting(true);
            setActionMessage("");

            const response = await respondToProof(order.id, {
                action: "approve",
            });

            setOrder(response.order);
            setActionMessage("Proof approved successfully!");
        } catch (error) {
            setActionMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to approve proof."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleRequestChanges = async () => {
        if (!feedback.trim()) {
            setActionMessage("Please enter your requested changes.");
            return;
        }

        try {
            setSubmitting(true);
            setActionMessage("");

            const response = await respondToProof(order.id, {
                action: "request_changes",
                feedback: feedback.trim(),
            });

            setOrder(response.order);
            setFeedback("");
            setActionMessage("Your change request has been submitted!");
        } catch (error) {
            setActionMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to submit change request."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "awaiting_customer":
                return "bg-yellow-500/10 text-yellow-400";

            case "approved":
                return "bg-green-500/10 text-green-400";

            case "changes_requested":
                return "bg-orange-500/10 text-orange-400";

            default:
                return "bg-gray-500/10 text-gray-400";
        }
    };

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-400">
                Loading proof details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-[#1B211D] p-10 text-center">
                <p className="text-red-400">
                    {error || "Order not found."}
                </p>

                <button
                    onClick={() => navigate("/dashboard/proofs")}
                    className="mt-5 text-sm text-[#FF754B] hover:text-white"
                >
                    Back to Proofs
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Header */}
            <div>
                <button
                    onClick={() => navigate("/dashboard/proofs")}
                    className="mb-6 flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#FF754B]"
                >
                    <ArrowLeft size={17} />
                    Back to Proofs
                </button>

                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
                    PRODUCTION REVIEW
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold text-white md:text-4xl">
                            Review Your Proof
                        </h1>

                        <p className="mt-3 text-sm text-gray-400">
                            Order #{order.id} · {order.product_name}
                        </p>
                    </div>

                    <span
                        className={`rounded-full px-4 py-2 text-xs font-medium ${getStatusStyle(order.proof_status)}`}
                    >
                        {order.proof_status?.replaceAll("_", " ")}
                    </span>
                </div>
            </div>

            {/* Proof Preview */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B211D]">
                <div className="flex items-center justify-between border-b border-white/10 p-5">
                    <div>
                        <h2 className="font-semibold text-white">
                            Production Proof
                        </h2>

                        <p className="mt-1 text-xs text-gray-400">
                            Revision {order.proof_revision || 1}
                        </p>
                    </div>

                    <FileCheck className="text-[#FF754B]" size={22} />
                </div>

                <div className="flex min-h-[300px] items-center justify-center bg-[#0d100e] p-5 md:min-h-[450px]">
                    {proofImageUrl  ? (
                        <img
                            src={proofImageUrl }
                            alt={`Production proof for order ${order.id}`}
                            className="max-h-[650px] max-w-full rounded-lg object-contain"
                        />
                    ) : (
                        <div className="text-center">
                            <ImageIcon
                                size={45}
                                className="mx-auto mb-4 text-gray-600"
                            />

                            <p className="text-sm text-gray-400">
                                No proof image has been uploaded yet.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Order Information */}
            <div className="grid gap-5 md:grid-cols-2">

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Package className="text-[#FF754B]" size={20} />
                        <h2 className="font-semibold text-white">
                            Order Information
                        </h2>
                    </div>

                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Product</span>
                            <span className="text-right text-white">
                                {order.product_name}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Quantity</span>
                            <span className="text-white">
                                {order.quantity}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Payment</span>
                            <span className="text-white">
                                {order.payment_status}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Order Total</span>
                            <span className="font-semibold text-[#FF754B]">
                                ₹{Number(order.pricing?.grandTotal || 0).toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <CalendarDays className="text-[#FF754B]" size={20} />
                        <h2 className="font-semibold text-white">
                            Proof Information
                        </h2>
                    </div>

                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Revision</span>
                            <span className="text-white">
                                {order.proof_revision || 1}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Uploaded</span>
                            <span className="text-right text-white">
                                {order.proof_uploaded_at
                                    ? new Date(order.proof_uploaded_at).toLocaleDateString()
                                    : "Not available"}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-400">Status</span>
                            <span className="text-right text-white">
                                {order.proof_status?.replaceAll("_", " ") || "Not uploaded"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Previous Feedback */}
            {order.proof_feedback && (
                <div className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-6">
                    <h2 className="font-semibold text-white">
                        Your Previous Feedback
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-300">
                        {order.proof_feedback}
                    </p>
                </div>
            )}

            {/* Customer Proof Response */}
            {order.proof_status === "awaiting_customer" &&
                order.proof_image_url && (
                    <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">
                        <h2 className="text-lg font-semibold text-white">
                            Your Decision
                        </h2>

                        <p className="mt-2 text-sm text-gray-400">
                            Please review the production proof carefully.
                            You can approve it or request changes.
                        </p>

                        <textarea
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Describe the changes you would like..."
                            rows={4}
                            className="mt-5 w-full resize-none rounded-xl border border-white/10 bg-[#101411] p-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#FF754B]"
                        />

                        {actionMessage && (
                            <p className="mt-3 text-sm text-[#FF754B]">
                                {actionMessage}
                            </p>
                        )}

                        <div className="mt-5 flex flex-wrap gap-3">
                            <button
                                onClick={handleApprove}
                                disabled={submitting}
                                className="rounded-xl bg-[#FF642F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e95727] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting ? "Submitting..." : "Approve Proof"}
                            </button>

                            <button
                                onClick={handleRequestChanges}
                                disabled={submitting || !feedback.trim()}
                                className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:border-[#FF754B] hover:text-[#FF754B] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Request Changes
                            </button>
                        </div>
                    </div>
                )}

            {actionMessage && order.proof_status !== "awaiting_customer" && (
                <p className="text-sm text-[#FF754B]">
                    {actionMessage}
                </p>
            )}


        </div>
    );
}

export default CustomerProofDetail;
