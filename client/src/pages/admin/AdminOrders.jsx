
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Package,
    Search,
    RefreshCw,
    CalendarDays,
    ArrowUpRight,
    LoaderCircle,
    AlertCircle,
    ShoppingBag,
    CreditCard,
    TrendingUp,
    Sparkles,
    SlidersHorizontal,
    Boxes,
} from "lucide-react";

import { getAllOrders } from "../../services/adminOrderService";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const navigate = useNavigate();

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllOrders();
            setOrders(data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (order.product_name || "").toLowerCase().includes(searchText) ||
                String(order.id || "").toLowerCase().includes(searchText) ||
                (order.status || "").toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "all" || order.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [orders, search, statusFilter]);

    const paidOrders = orders.filter(
        (order) => order.payment_status === "paid"
    ).length;

    const pendingOrders = orders.filter(
        (order) => order.status === "awaiting_payment"
    ).length;

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const formatAmount = (order) => {
        const amount = Number(order.pricing?.grandTotal || 0);

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(amount);
    };

    const statusStyle = (status) => {
        const styles = {
            awaiting_payment:
                "bg-amber-400/10 text-amber-300 border-amber-400/20",
            paid:
                "bg-blue-400/10 text-blue-300 border-blue-400/20",
            processing:
                "bg-purple-400/10 text-purple-300 border-purple-400/20",
            completed:
                "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
            cancelled:
                "bg-red-400/10 text-red-300 border-red-400/20",
        };

        return styles[status] || "bg-white/5 text-gray-400 border-white/10";
    };

    const statCards = [
        {
            label: "Total Orders",
            value: orders.length,
            icon: Package,
            color: "orange",
            description: "All customer orders",
        },
        {
            label: "Awaiting Payment",
            value: pendingOrders,
            icon: ShoppingBag,
            color: "amber",
            description: "Payment not completed",
        },
        {
            label: "Paid Orders",
            value: paidOrders,
            icon: CreditCard,
            color: "cyan",
            description: "Successfully paid",
        },
        {
            label: "Other Orders",
            value: orders.length - pendingOrders - paidOrders,
            icon: TrendingUp,
            color: "purple",
            description: "Other order statuses",
        },
    ];

    const colorStyles = {
        orange: {
            icon: "text-orange-400",
            glow: "bg-orange-500/15",
            border: "hover:border-orange-500/40",
            shadow: "hover:shadow-[0_15px_45px_-20px_rgba(249,115,22,0.45)]",
        },
        amber: {
            icon: "text-amber-400",
            glow: "bg-amber-500/15",
            border: "hover:border-amber-500/40",
            shadow: "hover:shadow-[0_15px_45px_-20px_rgba(245,158,11,0.4)]",
        },
        cyan: {
            icon: "text-cyan-400",
            glow: "bg-cyan-500/15",
            border: "hover:border-cyan-500/40",
            shadow: "hover:shadow-[0_15px_45px_-20px_rgba(6,182,212,0.4)]",
        },
        purple: {
            icon: "text-purple-400",
            glow: "bg-purple-500/15",
            border: "hover:border-purple-500/40",
            shadow: "hover:shadow-[0_15px_45px_-20px_rgba(168,85,247,0.4)]",
        },
    };

    return (
        <div className="relative isolate space-y-8 pb-10">

            {/* Background effects */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[120px] animate-pulse" />
                <div className="absolute -left-40 top-[45%] h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[130px] animate-pulse" />
            </div>

            {/* Hero section */}
            <section className="group relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#21130e] via-[#111111] to-[#10191b] p-6 shadow-[0_25px_80px_-35px_rgba(0,0,0,0.9)] sm:p-9">

                <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-orange-400/[0.08] transition-transform duration-1000 group-hover:scale-125">
                    <div className="absolute inset-8 rounded-full border border-orange-400/[0.08]" />
                    <div className="absolute inset-16 rounded-full border border-orange-400/[0.08]" />
                </div>

                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/10 blur-[90px] transition duration-700 group-hover:bg-orange-500/20" />
                <div className="absolute bottom-0 left-1/3 h-40 w-60 rounded-full bg-cyan-500/[0.08] blur-[80px]" />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                    <div className="max-w-xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-3 py-1.5">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-300">
                                Admin Control Center
                            </span>
                        </div>

                        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                            Order
                            <span className="ml-3 bg-gradient-to-r from-orange-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                                Command.
                            </span>
                        </h1>

                        <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">
                            Manage customer orders, monitor payments and keep your
                            production workflow moving smoothly.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                                onClick={fetchOrders}
                                disabled={loading}
                                className="group/btn flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_25px_-8px_rgba(249,115,22,0.7)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_-8px_rgba(249,115,22,0.8)] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={16}
                                    className={`transition-transform duration-500 group-hover/btn:rotate-180 ${loading ? "animate-spin" : ""
                                        }`}
                                />
                                Refresh Orders
                            </button>

                            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-gray-400 backdrop-blur-xl">
                                <Sparkles size={15} className="text-cyan-400" />
                                Live order overview
                            </div>
                        </div>
                    </div>

                    {/* Decorative 3D illustration */}
                    <div className="relative hidden h-48 w-48 shrink-0 items-center justify-center lg:flex">
                        <div className="absolute inset-0 rounded-full border border-orange-400/10 animate-[spin_25s_linear_infinite]" />
                        <div className="absolute inset-5 rounded-full border border-dashed border-cyan-400/20 animate-[spin_35s_linear_infinite_reverse]" />
                        <div className="absolute h-28 w-28 rotate-45 rounded-3xl border border-orange-400/20 bg-gradient-to-br from-orange-500/20 to-transparent shadow-[0_0_55px_rgba(249,115,22,0.15)] backdrop-blur-xl transition duration-500 group-hover:rotate-[55deg] group-hover:scale-110" />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#29201b] to-[#101010] shadow-2xl">
                            <Boxes size={39} className="text-orange-400 drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
                        </div>
                        <div className="absolute right-4 top-7 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)] animate-pulse" />
                        <div className="absolute bottom-7 left-5 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.9)] animate-ping" />
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
                            Performance
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-white">
                            Order Analytics
                        </h2>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                        All time
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        const style = colorStyles[stat.color];

                        return (
                            <div
                                key={stat.label}
                                style={{ animationDelay: `${index * 100}ms` }}
                                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#191919] to-[#101010] p-5 shadow-xl transition-all duration-500 hover:-translate-y-2 ${style.border} ${style.shadow} animate-[fadeIn_0.6s_ease-out_both]`}
                            >
                                <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${style.glow} blur-[45px] transition duration-500 group-hover:scale-150`} />

                                <div className="relative flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-gray-400">
                                            {stat.label}
                                        </p>
                                        <p className="mt-4 text-4xl font-black tracking-tight text-white tabular-nums">
                                            {stat.value}
                                        </p>
                                        <p className="mt-2 text-[11px] text-gray-600">
                                            {stat.description}
                                        </p>
                                    </div>

                                    <div className={`rounded-xl border border-white/10 bg-white/[0.04] p-3 transition duration-500 group-hover:rotate-6 group-hover:scale-110 ${style.icon}`}>
                                        <Icon size={22} />
                                    </div>
                                </div>

                                <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-current transition-all duration-700 group-hover:w-full ${style.icon}`} />
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Search and filters */}
            <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121212]/90 p-5 shadow-xl backdrop-blur-xl">
                <div className="mb-5 flex items-center gap-2">
                    <SlidersHorizontal size={17} className="text-orange-400" />
                    <h2 className="text-sm font-bold text-white">
                        Find Your Orders
                    </h2>
                </div>

                <div className="flex flex-col gap-3 lg:flex-row">
                    <div className="group relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition group-focus-within:text-orange-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by product, order ID or status..."
                            className="w-full rounded-xl border border-white/10 bg-black/30 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition duration-300 placeholder:text-gray-600 hover:border-white/20 focus:border-orange-500/60 focus:bg-black/50 focus:shadow-[0_0_25px_rgba(249,115,22,0.07)]"
                        />
                    </div>

                    <div className="relative lg:w-64">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-[#171717] px-4 py-3.5 pr-10 text-sm text-gray-300 outline-none transition hover:border-orange-500/30 focus:border-orange-500/60"
                        >
                            <option value="all">All Statuses</option>
                            <option value="awaiting_payment">Awaiting Payment</option>
                            <option value="paid">Paid</option>
                            <option value="processing">Processing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <ArrowUpRight size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-45 text-gray-500" />
                    </div>
                </div>
            </section>

            {/* Orders table */}
            <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#151515] to-[#0d0d0d] shadow-[0_25px_70px_-35px_rgba(0,0,0,0.9)]">

                <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] p-5 sm:flex-row sm:items-center sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl border border-orange-400/20 bg-orange-400/10 p-2.5 text-orange-400">
                            <Package size={20} />
                        </div>

                        <div>
                            <h2 className="font-bold text-white">Order Records</h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Showing {filteredOrders.length} of {orders.length} orders
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 self-start rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5 sm:self-auto">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                            Data connected
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-24">
                        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/[0.06]">
                            <LoaderCircle size={30} className="animate-spin text-orange-400" />
                            <div className="absolute inset-0 rounded-2xl bg-orange-400/10 blur-xl" />
                        </div>
                        <p className="text-sm font-medium text-gray-400">
                            Loading your order records...
                        </p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center gap-4 px-5 py-20 text-center">
                        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                            <AlertCircle size={30} className="text-red-400" />
                        </div>
                        <div>
                            <p className="font-bold text-white">Something went wrong</p>
                            <p className="mt-2 text-sm text-red-400">{error}</p>
                        </div>
                        <button
                            onClick={fetchOrders}
                            className="rounded-xl border border-white/10 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-orange-500/30 hover:bg-orange-500/10"
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 px-5 py-20 text-center">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                            <Package size={35} className="text-gray-500" />
                        </div>
                        <div>
                            <p className="font-bold text-gray-200">No orders found</p>
                            <p className="mt-2 max-w-xs text-sm text-gray-500">
                                {search || statusFilter !== "all"
                                    ? "Try changing your search or filter."
                                    : "Customer orders will appear here when they are placed."}
                            </p>
                        </div>
                    </div>
                ) : (

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1100px] text-left">
                            <thead>
                                <tr className="border-b border-white/[0.07] bg-white/[0.025] text-[10px] font-bold uppercase tracking-[0.17em] text-gray-500">
                                    <th className="px-6 py-5">Order Details</th>
                                    <th className="px-6 py-5">Customer</th>
                                    <th className="px-6 py-5">Product</th>
                                    <th className="px-6 py-5">Quantity</th>
                                    <th className="px-6 py-5">Total Amount</th>
                                    <th className="px-6 py-5">Payment</th>
                                    <th className="px-6 py-5">Order Status</th>
                                    <th className="px-6 py-5">Created</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.map((order, index) => (
                                    <tr
                                        key={order.id}
                                        onClick={() => navigate(`/admin/orders/${order.id}`)}
                                        title="View order details"
                                        style={{ animationDelay: `${index * 45}ms` }}
                                        className="group cursor-pointer border-b border-white/[0.045] transition-all duration-300 hover:bg-gradient-to-r hover:from-orange-500/[0.08] hover:to-transparent animate-[fadeIn_0.45s_ease-out_both]"
                                    >
                                        {/* Order Details */}
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#29211d] to-[#151515] text-orange-400 transition duration-300 group-hover:scale-110 group-hover:border-orange-500/30">
                                                    <Package size={18} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-bold text-gray-200 transition group-hover:text-orange-300">
                                                        #{String(order.id).slice(0, 8)}
                                                    </p>
                                                    <p className="mt-1 text-[10px] text-gray-600">
                                                        {String(order.id).slice(8, 16)}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Customer */}
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-semibold text-gray-200">
                                                {order.customer_name || "Unknown Customer"}
                                            </p>
                                        </td>

                                        {/* Product */}
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-semibold text-gray-200">
                                                {order.product_name || "Product"}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {order.dimensions?.width || "—"} ×{" "}
                                                {order.dimensions?.height || "—"}
                                            </p>
                                        </td>

                                        {/* Quantity */}
                                        <td className="px-6 py-5">
                                            <span className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-gray-300">
                                                {order.quantity}
                                            </span>
                                        </td>

                                        {/* Total Amount */}
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-bold text-white">
                                                {formatAmount(order)}
                                            </p>
                                        </td>

                                        {/* Payment */}
                                        <td className="px-6 py-5">
                                            <span className="text-xs capitalize text-gray-400">
                                                {order.payment_status || "—"}
                                            </span>
                                        </td>

                                        {/* Order Status */}
                                        <td className="px-6 py-5">
                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize tracking-wide ${statusStyle(order.status)}`}
                                            >
                                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                {(order.status || "unknown").replaceAll("_", " ")}
                                            </span>
                                        </td>

                                        {/* Created */}
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                                <CalendarDays size={14} className="text-gray-600" />
                                                {formatDate(order.created_at)}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                )}

                {!loading && !error && filteredOrders.length > 0 && (
                    <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-4 sm:px-6">
                        <p className="text-xs text-gray-500">
                            {filteredOrders.length} order records displayed
                        </p>
                        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-orange-400">
                            <Sparkles size={13} />
                            Digital Heroes
                        </span>
                    </div>
                )}
            </section>
        </div>
    );
}

export default AdminOrders;
