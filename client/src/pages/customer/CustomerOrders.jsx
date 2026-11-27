
import { useEffect, useState } from "react";
import { getCustomerOrders, downloadInvoice } from "../../services/orderService";
import {
    Package,
    Clock3,
    CheckCircle2,
    Truck,
    RefreshCw,
    FileDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function CustomerOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [downloadingId, setDownloadingId] = useState(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getCustomerOrders();

            setOrders(data || []);
        } catch (error) {
            console.error("Fetch orders error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to load orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);
    const getStatusStyle = (status) => {
        switch (status) {
            case "completed":
                return "bg-green-500/10 text-green-400";

            case "processing":
                return "bg-blue-500/10 text-blue-400";

            case "awaiting_payment":
                return "bg-yellow-500/10 text-yellow-400";

            default:
                return "bg-gray-500/10 text-gray-400";
        }
    };

    const handleDownloadInvoice = async (orderId) => {
        try {
            setDownloadingId(orderId);

            await downloadInvoice(orderId);
        } catch (error) {
            alert(error.message || "Failed to download invoice.");
        } finally {
            setDownloadingId(null);
        }
    };
    return (
        <div className="space-y-8">

            {/* Heading */}
            <div>
                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
                    YOUR PURCHASES
                </p>

                <h1 className="text-3xl font-semibold text-white md:text-4xl">
                    Order History
                </h1>

                <p className="mt-3 text-sm text-gray-400">
                    Track your orders, review previous purchases and reorder anytime.
                </p>
            </div>

            {/* Order Stats */}
            <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <Package className="mb-4 text-[#FF642F]" size={24} />
                    <p className="text-sm text-gray-400">Total Orders</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {orders.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <Clock3 className="mb-4 text-yellow-400" size={24} />
                    <p className="text-sm text-gray-400">In Progress</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {orders.filter((order) =>
                            ["processing", "awaiting_payment"].includes(order.status)
                        ).length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                    <CheckCircle2 className="mb-4 text-green-400" size={24} />
                    <p className="text-sm text-gray-400">Completed</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                        {orders.filter((order) => order.status === "completed").length}
                    </h2>
                </div>

            </div>


            {/* Orders */}
            <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">

                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Recent Orders
                        </h2>
                        <p className="mt-1 text-xs text-gray-400">
                            View and manage your purchases
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#FF642F]"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <div className="py-12 text-center text-gray-400">
                        Loading orders...
                    </div>
                ) : error ? (
                    <div className="py-12 text-center text-red-400">
                        {error}
                    </div>
                ) : orders.length === 0 ? (
                    <div className="py-16 text-center">
                        <Package size={45} className="mx-auto mb-4 text-gray-500" />

                        <h3 className="text-lg font-semibold text-white">
                            No orders yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Your previous purchases will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="rounded-xl border border-white/10 bg-[#222923] p-5 transition hover:border-white/20"
                            >
                                {/* Top section */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                    <div className="flex items-start gap-3">
                                        <div className="rounded-xl bg-[#FF642F]/10 p-3">
                                            <Package size={23} className="text-[#FF642F]" />
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                ORDER #{order.id}
                                            </p>

                                            <h3 className="mt-1 text-base font-semibold text-white">
                                                {order.product_name || "Custom Product"}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Quantity: {order.quantity}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 sm:justify-end">
                                        <span className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}>
                                            {order.status?.replaceAll("_", " ")}
                                        </span>

                                        <span className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize ${order.payment_status === "paid"
                                                ? "bg-green-500/10 text-green-400"
                                                : "bg-yellow-500/10 text-yellow-400"
                                            }`}>
                                            Payment: {order.payment_status?.replaceAll("_", " ")}
                                        </span>
                                    </div>

                                </div>

                                {/* Order summary */}
                                <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-white/5 bg-black/10 p-4">

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Order Quantity
                                        </p>
                                        <p className="mt-1 font-semibold text-white">
                                            {order.quantity}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Grand Total
                                        </p>
                                        <p className="mt-1 text-lg font-semibold text-[#FF754B]">
                                            ₹{Number(order.pricing?.grandTotal || 0).toFixed(2)}
                                        </p>
                                    </div>

                                </div>

                                {/* Actions */}
                                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">

                                    {order.payment_status !== "paid" && (
                                        <button
                                            onClick={() =>
                                                navigate("/dashboard/payment", {
                                                    state: { order },
                                                })
                                            }
                                            className="rounded-lg bg-[#FF642F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e95425]"
                                        >
                                            Complete Payment
                                        </button>
                                    )}

                                    <button
                                        onClick={() => navigate(`/dashboard/orders/${order.id}`)}
                                        className="rounded-lg border border-cyan-500/30 px-4 py-2.5 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
                                    >
                                        View Details
                                    </button>

                                    {order.payment_status === "paid" && (
                                        <button
                                            onClick={() => handleDownloadInvoice(order.id)}
                                            disabled={downloadingId === order.id}
                                            className="flex items-center gap-2 rounded-lg border border-green-500/30 px-4 py-2.5 text-xs font-semibold text-green-400 transition hover:bg-green-500/10 disabled:opacity-50"
                                        >
                                            <FileDown size={14} />
                                            {downloadingId === order.id
                                                ? "Downloading..."
                                                : "Download Invoice"}
                                        </button>
                                    )}

                                    <button
                                        onClick={() =>
                                            navigate("/dashboard/configure", {
                                                state: { reorderOrder: order },
                                            })
                                        }
                                        className="rounded-lg border border-white/10 px-4 py-2.5 text-xs font-semibold text-gray-300 transition hover:bg-white/5"
                                    >
                                        Reorder
                                    </button>

                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>


        </div>
    );
}

export default CustomerOrders;
