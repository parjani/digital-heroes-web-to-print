
import { useEffect, useMemo, useState } from "react";
import {
    Users,
    Search,
    RefreshCw,
    LoaderCircle,
    AlertCircle,
    Mail,
    ShoppingBag,
    CalendarDays,
    ArrowUpRight,
    UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getAdminCustomers } from "../../services/adminCustomerService";

function AdminCustomers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    // Fetch customers
    const fetchCustomers = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAdminCustomers();
            setCustomers(data || []);
        } catch (err) {
            console.error("Admin customers error:", err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to load customers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // Search customers
    const filteredCustomers = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return customers.filter((customer) => {
            return (
                (customer.full_name || "").toLowerCase().includes(search) ||
                (customer.email || "").toLowerCase().includes(search) ||
                String(customer.id || "").toLowerCase().includes(search)
            );
        });
    }, [customers, searchTerm]);

    // Statistics
    const totalOrders = customers.reduce(
        (total, customer) => total + Number(customer.order_count || 0),
        0
    );

    const activeCustomers = customers.filter(
        (customer) => Number(customer.order_count || 0) > 0
    ).length;

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="space-y-8 pb-10">

            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#202020] via-[#141414] to-[#101010] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-purple-500/[0.07] blur-[90px]" />

                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                            <Users size={13} />
                            Customer Management
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Customers
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                            View registered customers and monitor their activity across your platform.
                        </p>
                    </div>

                    <button
                        onClick={fetchCustomers}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-300 transition hover:bg-orange-500/20 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Customers
                    </button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="group relative overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-[#151515] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl" />

                    <div className="relative">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-400">
                                Total Customers
                            </p>
                            <Users className="text-orange-400" size={22} />
                        </div>

                        <p className="mt-5 text-3xl font-black text-white">
                            {customers.length}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Registered accounts
                        </p>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-[#151515] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl" />

                    <div className="relative">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-400">
                                Customers With Orders
                            </p>
                            <UserRound className="text-cyan-400" size={22} />
                        </div>

                        <p className="mt-5 text-3xl font-black text-white">
                            {activeCustomers}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Have placed at least one order
                        </p>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-[#151515] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 sm:col-span-2 xl:col-span-1">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl" />

                    <div className="relative">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-400">
                                Total Customer Orders
                            </p>
                            <ShoppingBag className="text-purple-400" size={22} />
                        </div>

                        <p className="mt-5 text-3xl font-black text-white">
                            {totalOrders}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Orders across all customers
                        </p>
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {/* Customer List */}
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#191919] to-[#101010]">

                {/* List Header */}
                <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] p-5 sm:flex-row sm:items-center sm:p-6">
                    <div>
                        <h2 className="text-lg font-bold text-white">
                            Registered Customers
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            {filteredCustomers.length} customers found
                        </p>
                    </div>

                    <div className="relative w-full sm:max-w-xs">
                        <Search
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search name, email or ID..."
                            className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50"
                        />
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex min-h-64 items-center justify-center gap-3 text-gray-400">
                        <LoaderCircle size={22} className="animate-spin" />
                        Loading customers...
                    </div>
                ) : filteredCustomers.length > 0 ? (
                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Registration Date</th>
                                        <th className="px-6 py-4">Orders</th>
                                        <th className="px-6 py-4">Customer ID</th>
                                        <th className="px-6 py-4">Activity</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredCustomers.map((customer, index) => (
                                        <tr
                                            key={customer.id}
                                            onClick={() => navigate(`/admin/customers/${customer.id}`)}
                                            title="View customer details"
                                            style={{
                                                animationDelay: `${index * 40}ms`,
                                            }}
                                            className="cursor-pointer border-b border-white/[0.045] transition-colors duration-300 hover:bg-orange-500/[0.05] animate-[fadeIn_0.4s_ease-out_both]"
                                        >
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-sm font-black text-orange-400">
                                                        {(customer.full_name || "U")
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="font-semibold text-white">
                                                            {customer.full_name || "Unknown Customer"}
                                                        </p>

                                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                                                            <Mail size={12} />
                                                            {customer.email || "No email"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-400">
                                                <span className="flex items-center gap-2">
                                                    <CalendarDays size={14} className="text-gray-500" />
                                                    {formatDate(customer.created_at)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-2 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-bold text-purple-300">
                                                    <ShoppingBag size={13} />
                                                    {customer.order_count || 0}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5 text-xs text-gray-500">
                                                {String(customer.id).slice(0, 8)}...
                                            </td>

                                            <td className="px-6 py-5">
                                                {Number(customer.order_count || 0) > 0 ? (
                                                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                                        Has Orders
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500" />
                                                        No Orders
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="grid gap-3 p-4 md:hidden">
                            {filteredCustomers.map((customer) => (
                                <div
                                    key={customer.id}
                                    onClick={() => navigate(`/admin/customers/${customer.id}`)}
                                    title="View customer details"
                                    className="cursor-pointer rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition duration-300 hover:border-orange-500/30 hover:bg-orange-500/[0.04]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 font-black text-orange-400">
                                            {(customer.full_name || "U")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate font-semibold text-white">
                                                {customer.full_name || "Unknown Customer"}
                                            </h3>

                                            <p className="mt-1 truncate text-xs text-gray-500">
                                                {customer.email || "No email"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider text-gray-500">
                                                Joined
                                            </p>
                                            <p className="mt-1 text-xs text-gray-300">
                                                {formatDate(customer.created_at)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider text-gray-500">
                                                Total Orders
                                            </p>
                                            <p className="mt-1 text-xs font-semibold text-purple-300">
                                                {customer.order_count || 0}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-3 truncate text-[10px] text-gray-600">
                                        ID: {customer.id}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="py-16 text-center">
                        <Users size={36} className="mx-auto text-gray-600" />

                        <h3 className="mt-4 font-semibold text-white">
                            No customers found
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Try another search term.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminCustomers;
