
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    UserRound,
    Mail,
    CalendarDays,
    ShoppingBag,
    CreditCard,
    Package,
    LoaderCircle,
    AlertCircle,
    CheckCircle2,
    Clock3,
    XCircle,
    Hash,
    IndianRupee,
    RefreshCw,
} from "lucide-react";

import { getAdminCustomerById } from "../../services/adminCustomerService";

function AdminCustomerDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCustomer = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAdminCustomerById(id);
            setCustomer(data);
        } catch (err) {
            console.error("Customer details error:", err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to load customer details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomer();
    }, [id]);

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const formatCurrency = (amount) => {
        return `₹${Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    const getOrderStatusStyle = (status) => {
        const styles = {
            awaiting_payment:
                "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",
            processing:
                "border-blue-500/20 bg-blue-500/10 text-blue-400",
            completed:
                "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
            cancelled:
                "border-red-500/20 bg-red-500/10 text-red-400",
        };

        return styles[status] ||
            "border-white/10 bg-white/5 text-gray-400";
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "completed":
                return <CheckCircle2 size={13} />;
            case "cancelled":
                return <XCircle size={13} />;
            case "processing":
                return <Clock3 size={13} />;
            default:
                return <Package size={13} />;
        }
    };

    const totalSpent = (customer?.orders || []).reduce(
        (total, order) => {
            if (order.payment_status !== "paid") return total;

            return total + Number(
                order.pricing?.grandTotal ??
                order.pricing?.total ??
                order.total_amount ??
                0
            );
        },
        0
    );

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center gap-3 text-gray-400">
                <LoaderCircle size={24} className="animate-spin" />
                Loading customer details...
            </div>
        );
    }

    if (error || !customer) {
        return (
            <div className="space-y-5">
                <button
                    onClick={() => navigate("/admin/customers")}
                    className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
                >
                    <ArrowLeft size={17} />
                    Back to Customers
                </button>

                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                    <div className="flex items-center gap-3">
                        <AlertCircle size={20} />
                        {error || "Customer not found."}
                    </div>

                    <button
                        onClick={fetchCustomer}
                        className="mt-4 flex items-center gap-2 text-sm font-semibold text-white hover:text-orange-400"
                    >
                        <RefreshCw size={15} />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const orders = customer.orders || [];

    return (
        <div className="space-y-8 pb-10">

            {/* Back Button */}
            <button
                onClick={() => navigate("/admin/customers")}
                className="group flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-orange-400"
            >
                <ArrowLeft
                    size={18}
                    className="transition group-hover:-translate-x-1"
                />
                Back to Customers
            </button>

            {/* Hero */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#202020] via-[#151515] to-[#101010] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-purple-500/[0.08] blur-[90px]" />

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-orange-500/30 bg-gradient-to-br from-orange-500/20 to-orange-500/5 text-3xl font-black text-orange-400 shadow-lg shadow-orange-500/10">
                        {(customer.full_name || "U")
                            .charAt(0)
                            .toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-400">
                            <UserRound size={12} />
                            Customer Profile
                        </div>

                        <h1 className="break-words text-2xl font-black text-white sm:text-3xl">
                            {customer.full_name || "Unknown Customer"}
                        </h1>

                        <p className="mt-2 flex items-center gap-2 break-all text-sm text-gray-400">
                            <Mail size={15} className="shrink-0" />
                            {customer.email || "No email available"}
                        </p>

                        <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                            <CalendarDays size={14} />
                            Joined {formatDate(customer.created_at)}
                        </p>
                    </div>

                    <button
                        onClick={fetchCustomer}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-orange-500/30 hover:text-orange-300"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-[#151515] p-5">
                    <ShoppingBag className="text-orange-400" size={23} />
                    <p className="mt-5 text-3xl font-black text-white">
                        {orders.length}
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                        Total Orders
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#151515] p-5">
                    <CreditCard className="text-emerald-400" size={23} />
                    <p className="mt-5 text-3xl font-black text-white">
                        {formatCurrency(totalSpent)}
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                        Total Paid
                    </p>
                </div>

                <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-[#151515] p-5 sm:col-span-2 xl:col-span-1">
                    <Package className="text-purple-400" size={23} />
                    <p className="mt-5 text-3xl font-black text-white">
                        {orders.filter(
                            (order) => order.status === "completed"
                        ).length}
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                        Completed Orders
                    </p>
                </div>
            </div>

            {/* Account Information */}
            <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#191919] to-[#101010] p-6 sm:p-7">
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-white">
                        Account Information
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Customer registration details
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                        <p className="text-xs text-gray-500">Full Name</p>
                        <p className="mt-2 font-semibold text-white">
                            {customer.full_name || "Not available"}
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                        <p className="text-xs text-gray-500">Email Address</p>
                        <p className="mt-2 break-all font-semibold text-white">
                            {customer.email || "Not available"}
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                        <p className="text-xs text-gray-500">Customer ID</p>
                        <p className="mt-2 break-all font-mono text-sm text-gray-300">
                            {customer.id}
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                        <p className="text-xs text-gray-500">Registration Date</p>
                        <p className="mt-2 font-semibold text-white">
                            {formatDate(customer.created_at)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Order History */}
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#191919] to-[#101010]">

                <div className="border-b border-white/[0.07] p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                Order History
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                All orders placed by this customer
                            </p>
                        </div>

                        <span className="w-fit rounded-lg border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-300">
                            {orders.length} Orders
                        </span>
                    </div>
                </div>

                {orders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                    <th className="px-6 py-4">Order</th>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Payment</th>
                                    <th className="px-6 py-4">Order Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        onClick={() =>
                                            navigate(`/admin/orders/${order.id}`)
                                        }
                                        className="cursor-pointer border-b border-white/[0.045] transition hover:bg-white/[0.035]"
                                        title="View order details"
                                    >
                                        <td className="px-6 py-5">
                                            <span className="flex items-center gap-2 text-xs font-semibold text-orange-300">
                                                <Hash size={13} />
                                                {String(order.id).slice(0, 8)}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <p className="min-w-36 text-sm font-semibold text-white">
                                                {order.product_name || "Product"}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Qty: {order.quantity || 1}
                                            </p>
                                        </td>

                                        <td className="px-6 py-5 text-xs text-gray-400">
                                            {formatDate(order.created_at)}
                                        </td>

                                        <td className="px-6 py-5 text-sm font-bold text-white">
                                            {formatCurrency(
                                                order.pricing?.grandTotal ??
                                                order.pricing?.total ??
                                                order.total_amount ??
                                                0
                                            )}
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase ${
                                                order.payment_status === "paid"
                                                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                                    : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                                            }`}>
                                                {order.payment_status || "Unknown"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase ${getOrderStatusStyle(order.status)}`}>
                                                {getStatusIcon(order.status)}
                                                {(order.status || "unknown").replaceAll("_", " ")}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-16 text-center">
                        <ShoppingBag
                            size={36}
                            className="mx-auto text-gray-600"
                        />

                        <h3 className="mt-4 font-semibold text-white">
                            No orders yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            This customer has not placed any orders.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminCustomerDetails;
