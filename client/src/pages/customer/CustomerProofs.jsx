
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FileCheck,
    Clock3,
    CheckCircle2,
    RefreshCw,
    Eye,
    MessageSquare,
} from "lucide-react";

import { getCustomerOrders } from "../../services/orderService";

function CustomerProofs() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getCustomerOrders();
            setOrders(data || []);
        } catch (error) {
            console.error("Fetch proofs error:", error);
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to load proofs."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const proofOrders = orders.filter(
        (order) => order.proof_status && order.proof_status !== "not_uploaded"
    );

    const awaitingReview = proofOrders.filter(
        (order) => order.proof_status === "awaiting_customer"
    );

    const approved = proofOrders.filter(
        (order) => order.proof_status === "approved"
    );

    const changesRequested = proofOrders.filter(
        (order) => order.proof_status === "changes_requested"
    );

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

    return (
        <div className="space-y-8">

            {/* Heading */}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
                        DESIGN REVIEW CENTER
                    </p>

                    <h1 className="text-3xl font-semibold text-white md:text-4xl">
                        Proof Approval
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        Review your production proofs and approve them before printing.
                    </p>
                </div>

                <button
                    onClick={fetchOrders}
                    className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:border-[#FF642F]/40 hover:text-[#FF754B]"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <Clock3 className="mb-4 text-yellow-400" size={24} />
                    <p className="text-sm text-gray-400">Awaiting Review</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {awaitingReview.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <CheckCircle2 className="mb-4 text-green-400" size={24} />
                    <p className="text-sm text-gray-400">Approved</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {approved.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <MessageSquare className="mb-4 text-orange-400" size={24} />
                    <p className="text-sm text-gray-400">Changes Requested</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {changesRequested.length}
                    </h2>
                </div>

            </div>

            {/* Proof List */}
            <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">

                <h2 className="mb-6 text-lg font-semibold text-white">
                    Your Production Proofs
                </h2>

                {loading ? (
                    <div className="py-12 text-center text-gray-400">
                        Loading proofs...
                    </div>
                ) : error ? (
                    <div className="py-12 text-center text-red-400">
                        {error}
                    </div>
                ) : proofOrders.length === 0 ? (
                    <div className="py-16 text-center">
                        <FileCheck
                            size={45}
                            className="mx-auto mb-4 text-gray-500"
                        />

                        <h3 className="text-lg font-semibold text-white">
                            No proofs available yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Production proofs will appear here once they are uploaded for your orders.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {proofOrders.map((order) => (
                            <div
                                key={order.id}
                                className="rounded-xl border border-white/10 p-5 transition hover:border-white/20"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4">

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            ORDER #{order.id}
                                        </p>

                                        <h3 className="mt-2 font-semibold text-white">
                                            {order.product_name}
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Quantity: {order.quantity}
                                        </p>

                                        <p className="mt-2 text-xs text-gray-500">
                                            Proof revision: {order.proof_revision || 1}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-start gap-3 sm:items-end">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs ${getStatusStyle(order.proof_status)}`}
                                        >
                                            {order.proof_status.replaceAll("_", " ")}
                                        </span>

                                        <button
                                            onClick={() =>
                                                navigate(`/dashboard/proofs/${order.id}`)
                                            }
                                            className="flex items-center gap-2 rounded-lg bg-[#FF642F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff8155]"
                                        >
                                            <Eye size={15} />
                                            {order.proof_status === "approved"
                                                ? "View Approved Proof"
                                                : order.proof_status === "changes_requested"
                                                    ? "View Updated Proof"
                                                    : "Review Proof"}
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default CustomerProofs;
