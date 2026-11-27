
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Boxes,
    RefreshCw,
    LoaderCircle,
    AlertCircle,
    Package,
    CheckCircle2,
    CreditCard,
    XCircle,
    Search,
    SlidersHorizontal,
    ArrowUpRight,
    Factory,
} from "lucide-react";

import { getAllOrders } from "../../services/adminOrderService";

function AdminProduction() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const navigate = useNavigate();

    // Fetch all orders
    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllOrders();
            setOrders(data || []);
        } catch (err) {
            console.error("Production orders error:", err);
            setError(err.message || "Failed to load production orders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Production stages
    const awaitingOrders = orders.filter(
        (order) =>
            order.status === "awaiting_payment" &&
            order.payment_status !== "paid"
    );

    const productionOrders = orders.filter(
        (order) =>
            order.status === "processing" &&
            order.payment_status === "paid"
    );

    const completedOrders = orders.filter(
        (order) => order.status === "completed"
    );

    const cancelledOrders = orders.filter(
        (order) => order.status === "cancelled"
    );

    // Search and status filtering
    const filterOrders = (items) =>
        items.filter((order) => {
            const search = searchTerm.trim().toLowerCase();

            const matchesSearch =
                String(order.id).toLowerCase().includes(search) ||
                (order.product_name || "").toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "all" ||
                order.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

    // Open order details
    const openOrder = (orderId) => {
        navigate(`/admin/orders/${orderId}`);
    };

    // Order card
    const renderOrderCard = (order) => (
        <div
            key={order.id}
            onClick={() => openOrder(order.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openOrder(order.id);
                }
            }}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1d1d1d] via-[#151515] to-[#101010] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_15px_40px_rgba(249,115,22,0.08)] focus:outline-none focus:ring-2 focus:ring-orange-500/50"
        >
            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-500/[0.07] blur-3xl transition-all duration-500 group-hover:bg-orange-500/[0.16]" />

            <div className="relative">
                <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold tracking-wider text-gray-400">
                        ORDER #{String(order.id).slice(0, 8)}
                    </span>

                    <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            order.status === "completed"
                                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                : order.status === "cancelled"
                                ? "border-red-500/20 bg-red-500/10 text-red-400"
                                : order.status === "awaiting_payment"
                                ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                                : "border-orange-500/20 bg-orange-500/10 text-orange-400"
                        }`}
                    >
                        {order.status?.replaceAll("_", " ") || "Unknown"}
                    </span>
                </div>

                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-orange-300">
                    {order.product_name || "Product"}
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-gray-500">
                            Quantity
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-200">
                            {order.quantity || 0} Units
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-gray-500">
                            Dimensions
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-200">
                            {order.dimensions?.width || "-"} ×{" "}
                            {order.dimensions?.height || "-"}
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <div>
                        <p className="text-[10px] uppercase tracking-wider text-gray-500">
                            Payment
                        </p>
                        <p
                            className={`mt-1 text-xs font-semibold ${
                                order.payment_status === "paid"
                                    ? "text-emerald-400"
                                    : "text-yellow-400"
                            }`}
                        >
                            {order.payment_status || "Unknown"}
                        </p>
                    </div>

                    <span className="flex items-center gap-2 text-xs font-semibold text-orange-400 transition-all group-hover:gap-3">
                        View Details
                        <ArrowUpRight size={15} />
                    </span>
                </div>
            </div>
        </div>
    );

    // Production column
    const renderColumn = (title, items, icon, color, description) => (
        <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#191919] to-[#101010] p-4 shadow-xl shadow-black/20 sm:p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <div className={`rounded-xl border border-white/10 bg-white/[0.04] p-3 ${color}`}>
                        {icon}
                    </div>

                    <div className="min-w-0">
                        <h2 className="truncate font-semibold text-white">
                            {title}
                        </h2>
                        <p className="mt-1 text-[11px] text-gray-500">
                            {description}
                        </p>
                    </div>
                </div>

                <span className="flex h-8 min-w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-2 text-xs font-bold text-white">
                    {items.length}
                </span>
            </div>

            <div className="space-y-4">
                {items.length > 0 ? (
                    items.map(renderOrderCard)
                ) : (
                    <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-black/10 px-4 text-center">
                        <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-gray-600">
                            <Boxes size={23} />
                        </div>
                        <p className="text-sm font-medium text-gray-400">
                            No orders found
                        </p>
                        <p className="mt-1 text-xs text-gray-600">
                            Orders will appear here when available.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );

    const stats = [
        {
            label: "Awaiting Payment",
            count: awaitingOrders.length,
            icon: <CreditCard size={22} />,
            color: "text-yellow-400",
            border: "border-yellow-500/20",
            glow: "from-yellow-500/10",
        },
        {
            label: "In Production",
            count: productionOrders.length,
            icon: <Package size={22} />,
            color: "text-orange-400",
            border: "border-orange-500/20",
            glow: "from-orange-500/10",
        },
        {
            label: "Completed",
            count: completedOrders.length,
            icon: <CheckCircle2 size={22} />,
            color: "text-emerald-400",
            border: "border-emerald-500/20",
            glow: "from-emerald-500/10",
        },
        {
            label: "Cancelled",
            count: cancelledOrders.length,
            icon: <XCircle size={22} />,
            color: "text-red-400",
            border: "border-red-500/20",
            glow: "from-red-500/10",
        },
    ];

    return (
        <div className="space-y-8 pb-10">

            {/* Page heading */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#202020] via-[#141414] to-[#101010] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-purple-500/[0.07] blur-[90px]" />

                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                            <Factory size={13} />
                            Operations Center
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Production Control
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                            Monitor orders, track production stages and manage your order workflow from one place.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        disabled={loading}
                        className="relative flex shrink-0 items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-300 transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Orders
                    </button>
                </div>

                <div className="relative mt-7 flex flex-wrap gap-5 border-t border-white/[0.07] pt-5">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                            Total Orders
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                            {orders.length}
                        </p>
                    </div>

                    <div className="hidden h-10 w-px bg-white/10 sm:block" />

                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                            Active Production
                        </p>
                        <p className="mt-1 text-xl font-bold text-orange-400">
                            {productionOrders.length}
                        </p>
                    </div>

                    <div className="hidden h-10 w-px bg-white/10 sm:block" />

                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                            Finished Orders
                        </p>
                        <p className="mt-1 text-xl font-bold text-emerald-400">
                            {completedOrders.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Error message */}
            {error && (
                <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex min-h-64 items-center justify-center gap-3 text-gray-400">
                    <LoaderCircle className="animate-spin" size={22} />
                    Loading production orders...
                </div>
            ) : (
                <>
                    {/* Summary cards */}
                    <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className={`group relative overflow-hidden rounded-2xl border ${stat.border} bg-gradient-to-br ${stat.glow} to-transparent p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`rounded-xl border border-white/10 bg-black/20 p-3 ${stat.color}`}>
                                        {stat.icon}
                                    </div>

                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                                        Live Status
                                    </span>
                                </div>

                                <p className="mt-5 text-3xl font-bold text-white">
                                    {stat.count}
                                </p>

                                <p className="mt-1 text-sm text-gray-400">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Search and filter */}
                    <div className="rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5">
                        <div className="mb-4">
                            <h2 className="font-semibold text-white">
                                Find Orders
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Search orders or filter by production stage.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 lg:flex-row">
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search by order ID or product name..."
                                    className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50"
                                />
                            </div>

                            <div className="relative lg:w-64">
                                <SlidersHorizontal
                                    size={17}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#1b1b1b] py-3 pl-11 pr-4 text-sm text-gray-300 outline-none transition focus:border-orange-500/50"
                                >
                                    <option value="all">All Production Stages</option>
                                    <option value="awaiting_payment">Awaiting Payment</option>
                                    <option value="processing">In Production</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Production columns */}
                    <div className="grid items-start gap-5 xl:grid-cols-2 2xl:grid-cols-4">
                        {renderColumn(
                            "In Production",
                            filterOrders(productionOrders),
                            <Boxes size={20} />,
                            "text-orange-400",
                            "Orders being processed"
                        )}

                        {renderColumn(
                            "Awaiting Payment",
                            filterOrders(awaitingOrders),
                            <CreditCard size={20} />,
                            "text-yellow-400",
                            "Payment not received"
                        )}

                        {renderColumn(
                            "Completed",
                            filterOrders(completedOrders),
                            <CheckCircle2 size={20} />,
                            "text-emerald-400",
                            "Successfully completed"
                        )}

                        {renderColumn(
                            "Cancelled",
                            filterOrders(cancelledOrders),
                            <XCircle size={20} />,
                            "text-red-400",
                            "Cancelled orders"
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default AdminProduction;


