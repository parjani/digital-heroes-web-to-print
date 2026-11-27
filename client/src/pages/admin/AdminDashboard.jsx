
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShoppingBag,
  Users,
  IndianRupee,
  Clock3,
  ArrowUpRight,
  Package,
  TrendingUp,
  Activity,
  Sparkles,
  Boxes,
  CircleDot,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  CalendarDays,
} from "lucide-react";

import { getAdminDashboard } from "../../services/adminDashboardService";

const colorStyles = {
  orange: {
    icon: "text-[#FF642F]",
    border: "group-hover:border-orange-400/30",
    shadow: "group-hover:shadow-[0_15px_40px_rgba(255,100,47,0.09)]",
  },
  teal: {
    icon: "text-teal-300",
    border: "group-hover:border-teal-400/30",
    shadow: "group-hover:shadow-[0_15px_40px_rgba(45,212,191,0.09)]",
  },
  purple: {
    icon: "text-purple-300",
    border: "group-hover:border-purple-400/30",
    shadow: "group-hover:shadow-[0_15px_40px_rgba(168,85,247,0.09)]",
  },
  yellow: {
    icon: "text-yellow-300",
    border: "group-hover:border-yellow-400/30",
    shadow: "group-hover:shadow-[0_15px_40px_rgba(250,204,21,0.09)]",
  },
};

const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getOrderAmount = (order) => {
  return (
    order.pricing?.grandTotal ??
    order.pricing?.total ??
    order.total_amount ??
    0
  );
};

const getStatusStyle = (status) => {
  switch (status) {
    case "completed":
      return "border-teal-400/20 bg-teal-400/10 text-teal-300";

    case "processing":
      return "border-blue-400/20 bg-blue-400/10 text-blue-300";

    case "awaiting_payment":
      return "border-yellow-400/20 bg-yellow-400/10 text-yellow-300";

    case "cancelled":
      return "border-red-400/20 bg-red-400/10 text-red-300";

    default:
      return "border-white/10 bg-white/5 text-gray-400";
  }
};

const formatStatus = (status) => {
  if (!status) return "Unknown";

  return status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminDashboard();
      setDashboard(data);
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "Total Orders",
      value: dashboard?.totalOrders ?? 0,
      note: "All orders received",
      icon: ShoppingBag,
      color: "orange",
      gradient: "from-orange-500/20 to-transparent",
      glow: "bg-orange-500/20",
    },
    {
      title: "Total Customers",
      value: dashboard?.totalCustomers ?? 0,
      note: "Registered customers",
      icon: Users,
      color: "teal",
      gradient: "from-teal-400/20 to-transparent",
      glow: "bg-teal-400/20",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(dashboard?.totalRevenue),
      note: "Revenue from paid orders",
      icon: IndianRupee,
      color: "purple",
      gradient: "from-purple-500/20 to-transparent",
      glow: "bg-purple-500/20",
    },
    {
      title: "Pending Orders",
      value: dashboard?.pendingOrders ?? 0,
      note: "Awaiting payment",
      icon: Clock3,
      color: "yellow",
      gradient: "from-yellow-400/20 to-transparent",
      glow: "bg-yellow-400/20",
    },
  ];

  const productionItems = [
    {
      name: "Pending",
      value: dashboard?.pendingOrders ?? 0,
      color: "bg-yellow-400",
      glow: "shadow-[0_0_10px_rgba(250,204,21,0.5)]",
    },
    {
      name: "In Production",
      value: dashboard?.processingOrders ?? 0,
      color: "bg-blue-400",
      glow: "shadow-[0_0_10px_rgba(96,165,250,0.5)]",
    },
    {
      name: "Completed",
      value: dashboard?.completedOrders ?? 0,
      color: "bg-teal-400",
      glow: "shadow-[0_0_10px_rgba(45,212,191,0.5)]",
    },
  ];

  const recentOrders = dashboard?.recentOrders ?? [];

  return (
    <div className="relative isolate space-y-8">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-orange-500/[0.07] blur-[110px]" />

      <div className="pointer-events-none absolute -left-20 top-[45%] -z-10 h-72 w-72 rounded-full bg-purple-500/[0.05] blur-[110px]" />

      {/* Welcome Hero */}
      <section className="relative isolate overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#101313] shadow-[0_25px_80px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="pointer-events-none absolute -right-16 -top-40 h-96 w-96 rounded-full bg-orange-500/20 blur-[90px]" />

        <div className="pointer-events-none absolute right-[25%] top-10 h-64 w-64 rounded-full bg-teal-400/10 blur-[90px]" />

        <div className="pointer-events-none absolute -bottom-40 left-[35%] h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />

        <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-4 py-2">
              <Sparkles size={14} className="text-[#FF642F]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-200">
                Admin Control Center
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Welcome to your
              <span className="block bg-gradient-to-r from-[#FF642F] via-orange-200 to-teal-300 bg-clip-text text-transparent">
                Creative Empire.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              Manage orders, monitor production, track customers
              and control your entire Digital Heroes operation
              from one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />

                <span className="text-xs font-medium text-gray-300">
                  Admin workspace
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-gray-400">
                Digital Heroes Management
              </div>
            </div>
          </div>

          {/* Decorative 3D Graphic */}
          <div className="relative mx-auto flex h-48 w-48 shrink-0 items-center justify-center lg:mx-6 lg:h-60 lg:w-60">
            <div className="absolute inset-4 rotate-12 rounded-[35px] border border-orange-300/20 bg-gradient-to-br from-orange-400/10 via-white/[0.02] to-teal-300/10 shadow-[0_0_70px_rgba(255,100,47,0.12),inset_0_1px_20px_rgba(255,255,255,0.05)] backdrop-blur-xl" />

            <div className="absolute inset-9 -rotate-12 rounded-[30px] border border-teal-300/20 bg-gradient-to-br from-teal-300/10 to-purple-500/10 shadow-[0_0_50px_rgba(45,212,191,0.08)]" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-orange-200/30 bg-gradient-to-br from-[#FF965F] via-[#FF642F] to-[#A72E13] shadow-[0_15px_50px_rgba(255,100,47,0.35),inset_0_2px_3px_rgba(255,255,255,0.5)]">
              <Boxes size={43} className="text-white drop-shadow-lg" />
            </div>

            <div className="absolute right-3 top-7 rounded-xl border border-white/10 bg-[#171B1B]/90 p-3 shadow-xl backdrop-blur-xl">
              <Activity size={19} className="text-teal-300" />
            </div>

            <div className="absolute bottom-5 left-1 rounded-xl border border-white/10 bg-[#171B1B]/90 p-3 shadow-xl backdrop-blur-xl">
              <TrendingUp size={19} className="text-[#FF642F]" />
            </div>
          </div>
        </div>

        <div className="h-[2px] bg-gradient-to-r from-transparent via-[#FF642F]/70 to-transparent" />
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
          <AlertCircle size={18} />

          <span className="flex-1">{error}</span>

          <button
            onClick={fetchDashboard}
            className="flex items-center gap-2 text-xs font-semibold transition hover:text-white"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      )}

      {/* Section Heading */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FF642F]">
              Performance
            </p>

            <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Business Overview
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Your key business metrics at a glance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboard}
              disabled={loading}
              title="Refresh dashboard"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-gray-400 transition hover:border-orange-400/30 hover:text-[#FF642F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
            </button>

            <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
              <CircleDot size={13} className="text-teal-400" />

              <span className="text-[10px] text-gray-400">
                Live Dashboard Data
              </span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const style = colorStyles[stat.color];

            return (
              <div
                key={stat.title}
                className={`group relative isolate overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#171B1B] via-[#101313] to-[#0B0D0D] p-5 shadow-[0_15px_35px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-500 hover:-translate-y-2 ${style.border} ${style.shadow}`}
              >
                <div
                  className={`pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full ${stat.glow} opacity-30 blur-[65px] transition duration-500 group-hover:opacity-70`}
                />

                <div className="relative flex items-center justify-between">
                  <div
                    className={`rounded-xl border border-white/[0.08] bg-gradient-to-br ${stat.gradient} p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]`}
                  >
                    <Icon size={21} className={style.icon} />
                  </div>

                  <ArrowUpRight className="text-gray-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" size={17} />
                </div>

                <div className="relative mt-7">
                  <p className="text-xs font-medium text-gray-400">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 break-words text-3xl font-bold tracking-tight text-white">
                    {loading ? (
                      <span className="inline-block h-8 w-16 animate-pulse rounded-lg bg-white/10" />
                    ) : (
                      stat.value
                    )}
                  </h3>

                  <p className="mt-2 text-[11px] text-gray-500">
                    {stat.note}
                  </p>
                </div>

                <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Orders and Production */}
      <section className="grid gap-5 xl:grid-cols-5">
        {/* Recent Orders */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151919] to-[#0B0D0D] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] xl:col-span-3">
          <div className="mb-7 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-orange-400/20 bg-orange-400/10 p-3">
                <ShoppingBag size={19} className="text-[#FF642F]" />
              </div>

              <div>
                <h2 className="text-base font-bold text-white">
                  Recent Orders
                </h2>

                <p className="mt-1 text-[11px] text-gray-500">
                  Latest customer activity
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/admin/orders")}
              className="flex items-center gap-1 text-xs font-semibold text-[#FF642F] transition hover:text-orange-300"
            >
              View All
              <ChevronRight size={15} />
            </button>
          </div>

          {loading ? (
            <div className="flex min-h-52 flex-col items-center justify-center gap-3">
              <LoaderCircle size={28} className="animate-spin text-[#FF642F]" />

              <p className="text-xs text-gray-500">
                Loading recent orders...
              </p>
            </div>
          ) : recentOrders.length === 0 ? (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.015]">
              <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_30px_rgba(255,255,255,0.025)]">
                <ShoppingBag size={27} className="text-gray-500" />
              </div>

              <p className="text-sm font-semibold text-gray-300">
                No orders to display
              </p>

              <p className="mt-2 text-xs text-gray-500">
                New customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <button
                  key={order.id}
                  onClick={() => navigate(`/admin/orders/${order.id}`)}
                  className="group flex w-full flex-col gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-orange-400/25 hover:bg-white/[0.045] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/15 bg-orange-400/10">
                      <Package size={18} className="text-[#FF642F]" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white transition group-hover:text-orange-300">
                        {order.customer_name || "Unknown Customer"}
                      </p>

                      <p className="mt-1 truncate text-[11px] text-gray-500">
                        {order.customer_email || "No email"}
                      </p>

                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-gray-500">
                        <CalendarDays size={12} />
                        {formatDate(order.created_at)}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(getOrderAmount(order))}
                    </span>

                    <span
                      className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold ${getStatusStyle(order.status)}`}
                    >
                      {formatStatus(order.status)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Production */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151919] to-[#0B0D0D] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] xl:col-span-2">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/10 p-3">
              <Package size={19} className="text-teal-300" />
            </div>

            <div>
              <h2 className="text-base font-bold text-white">
                Production Overview
              </h2>

              <p className="mt-1 text-[11px] text-gray-500">
                Manufacturing workflow
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {productionItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] p-4 transition hover:border-white/15 hover:bg-white/[0.045]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full ${item.color} ${item.glow}`}
                  />

                  <span className="text-xs font-medium text-gray-300">
                    {item.name}
                  </span>
                </div>

                <span className="text-sm font-bold text-white">
                  {loading ? (
                    <span className="inline-block h-4 w-7 animate-pulse rounded bg-white/10" />
                  ) : (
                    item.value
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-teal-400/10 bg-gradient-to-r from-teal-400/[0.07] to-transparent p-4">
            <p className="text-[11px] leading-5 text-gray-400">
              Production metrics update automatically from your order
              statuses.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Accent */}
      <div className="flex items-center justify-center gap-2 pb-3 pt-2">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />

        <Sparkles size={13} className="text-[#FF642F]/60" />

        <span className="text-[9px] font-medium tracking-[0.3em] text-gray-600">
          DIGITAL HEROES
        </span>

        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
      </div>
    </div>
  );
}

export default AdminDashboard;
