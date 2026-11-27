
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  Package,
  Printer,
  Palette,
  Plus,
  ShoppingBag,
  FileCheck,
  Sparkles,
  FolderOpen,
  RefreshCw,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  Clock,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getCustomerOrders } from "../../services/orderService";
import { getSavedDesigns } from "../../services/savedDesignService";

// Format currency
const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
};

// Format date
const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Get order amount
const getOrderAmount = (order) => {
  return (
    order.pricing?.grandTotal ??
    order.pricing?.total ??
    order.total_amount ??
    0
  );
};

// Format order status
const formatStatus = (status) => {
  if (!status) return "Unknown";

  return status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

// Status styling
const getStatusStyle = (status) => {
  switch (status) {
    case "completed":
      return "border-emerald-400/20 bg-emerald-400/10 text-emerald-300";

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

const quickActions = [
  {
    title: "Start a New Project",
    description: "Configure a product and bring your idea to life.",
    icon: Plus,
    path: "/dashboard/configure",
    accent: "from-[#FF642F]/20 to-transparent",
  },
  {
    title: "Browse Products",
    description: "Explore our complete range of custom products.",
    icon: ShoppingBag,
    path: "/dashboard/products",
    accent: "from-blue-500/15 to-transparent",
  },
  {
    title: "Manage Proofs",
    description: "Review proofs and approve your designs.",
    icon: FileCheck,
    path: "/dashboard/proofs",
    accent: "from-purple-500/15 to-transparent",
  },
];

function CustomerDashboard() {
  const { user, profile } = useAuth();

  const [orders, setOrders] = useState([]);
  const [savedDesigns, setSavedDesigns] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const customerName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    "Creator";

  // Fetch customer dashboard data
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [ordersResult, designsResult] = await Promise.allSettled([
        getCustomerOrders(),
        getSavedDesigns(),
      ]);

      let hasError = false;

      if (ordersResult.status === "fulfilled") {
        setOrders(ordersResult.value || []);
      } else {
        console.error("Customer orders error:", ordersResult.reason);
        hasError = true;
      }

      if (designsResult.status === "fulfilled") {
        setSavedDesigns(designsResult.value || []);
      } else {
        console.error("Saved designs error:", designsResult.reason);
        hasError = true;
      }

      if (hasError) {
        setError(
          "Some dashboard information could not be loaded. Please try refreshing."
        );
      }
    } catch (err) {
      console.error("Customer dashboard error:", err);

      setError(
        err.message || "Unable to load your dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Calculate dashboard statistics
  const pendingProofs = orders.filter(
    (order) =>
      order.proof_status === "awaiting_customer" &&
      Boolean(order.proof_image_url)
  );

  const productionOrders = orders.filter(
    (order) =>
      order.status === "processing" &&
      order.payment_status === "paid"
  );

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      description: "All your orders",
      icon: Package,
      color: "text-blue-400",
      glow: "bg-blue-500/10",
    },
    {
      title: "Pending Proofs",
      value: pendingProofs.length,
      description: "Awaiting your approval",
      icon: FileCheck,
      color: "text-orange-400",
      glow: "bg-orange-500/10",
    },
    {
      title: "In Production",
      value: productionOrders.length,
      description: "Currently being printed",
      icon: Printer,
      color: "text-emerald-400",
      glow: "bg-emerald-500/10",
    },
    {
      title: "Saved Designs",
      value: savedDesigns.length,
      description: "Your creative library",
      icon: Palette,
      color: "text-purple-400",
      glow: "bg-purple-500/10",
    },
  ];

  const recentOrders = orders.slice(0, 4);
  const recentDesigns = savedDesigns.slice(0, 3);

  return (
    <div className="space-y-9">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1B211D]/95 via-[#171D19]/90 to-[#111713]/95 p-7 md:p-10">

        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#FF642F]/15 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 right-[30%] h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px]" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF642F]/20 bg-[#FF642F]/10 px-3 py-2">
            <Sparkles size={14} className="text-[#FF784B]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[#FF9A78]">
              YOUR CREATIVE WORKSPACE
            </span>
          </div>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            Welcome back,

            <span className="mt-2 block bg-gradient-to-r from-[#FF784B] via-[#FFB078] to-white bg-clip-text text-transparent">
              {customerName}.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 md:text-base">
            Your next great idea starts here. Manage your orders, explore
            products and bring your creative projects to life.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/dashboard/configure"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#FF642F] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(255,100,47,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff784b] hover:shadow-[0_12px_35px_rgba(255,100,47,0.3)]"
            >
              Start a Project

              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              to="/dashboard/orders"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-gray-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              View Orders
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Decorative Artwork */}
        <div className="pointer-events-none absolute -right-8 bottom-0 hidden h-full w-[38%] items-center justify-center lg:flex">
          <div className="absolute h-64 w-64 rounded-full border border-[#FF642F]/10" />

          <div className="absolute h-48 w-48 rounded-full border border-white/[0.08]" />

          <div className="absolute h-36 w-36 rounded-full bg-gradient-to-br from-[#FF642F]/20 via-purple-500/10 to-emerald-400/10 blur-2xl" />

          <div className="relative flex h-28 w-28 rotate-12 items-center justify-center rounded-[30px] border border-white/15 bg-white/[0.06] shadow-2xl backdrop-blur-xl">
            <Sparkles size={48} className="text-[#FF875F]" />
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
          <AlertCircle size={18} className="shrink-0 text-red-400" />

          <p className="flex-1 text-xs text-red-300">
            {error}
          </p>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="flex items-center gap-2 text-xs font-semibold text-white transition hover:text-[#FF784B] disabled:opacity-50"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#FF784B]">
              YOUR ACTIVITY
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              Workspace Overview
            </h2>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="flex items-center gap-2 text-xs text-gray-500 transition hover:text-[#FF784B] disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171D19]/80 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#FF642F]/30 hover:bg-[#1B211D]"
              >
                <div
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${stat.glow} blur-3xl transition group-hover:scale-150`}
                />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400">
                      {stat.title}
                    </p>

                    <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                      {loading ? (
                        <span className="inline-block h-8 w-12 animate-pulse rounded bg-white/10" />
                      ) : (
                        stat.value
                      )}
                    </h3>

                    <p className="mt-2 text-[11px] text-gray-500">
                      {stat.description}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border border-white/[0.06] bg-white/[0.04] p-3 ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <p className="text-[10px] font-bold tracking-[0.22em] text-[#FF784B]">
            GET STARTED
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Quick Actions
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br ${action.accent} p-6 transition duration-300 hover:-translate-y-1 hover:border-[#FF642F]/30`}
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-[#FF875F]">
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF784B]"
                  />
                </div>

                <h3 className="mt-6 text-base font-semibold text-white">
                  {action.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Orders and Saved Designs */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Recent Orders */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#171D19]/80 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#FF784B]">
                ORDER ACTIVITY
              </p>

              <h2 className="mt-2 text-lg font-semibold text-white">
                Recent Orders
              </h2>
            </div>

            <Link
              to="/dashboard/orders"
              className="flex items-center gap-2 text-xs text-gray-400 transition hover:text-[#FF784B]"
            >
              View All
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="flex min-h-[170px] flex-col items-center justify-center">
              <LoaderCircle
                size={27}
                className="mb-3 animate-spin text-[#FF642F]"
              />

              <p className="text-xs text-gray-500">
                Loading your orders...
              </p>
            </div>
          ) : recentOrders.length === 0 ? (
            <div className="mt-7 flex min-h-[170px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                <Package size={25} className="text-gray-500" />
              </div>

              <h3 className="text-sm font-medium text-gray-300">
                No orders yet
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-6 text-gray-500">
                Your recent orders will appear here once you place your first project.
              </p>

              <Link
                to="/dashboard/products"
                className="mt-4 text-xs font-semibold text-[#FF784B] transition hover:text-[#FF9A78]"
              >
                Explore Products →
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-[#FF642F]/25 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF642F]/15 bg-[#FF642F]/10">
                      <Package size={18} className="text-[#FF784B]" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {order.product_name ||
                          order.product?.name ||
                          `Order #${String(order.id).slice(0, 8)}`}
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-500">
                        <CalendarDays size={12} />
                        {formatDate(order.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="text-sm font-semibold text-white">
                      {formatCurrency(getOrderAmount(order))}
                    </span>

                    <span
                      className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold ${getStatusStyle(order.status)}`}
                    >
                      {formatStatus(order.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Designs */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#171D19]/80 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#FF784B]">
                YOUR CREATIONS
              </p>

              <h2 className="mt-2 text-lg font-semibold text-white">
                Saved Designs
              </h2>
            </div>

            <Link
              to="/dashboard/saved-designs"
              className="flex items-center gap-2 text-xs text-gray-400 transition hover:text-[#FF784B]"
            >
              View All
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="flex min-h-[170px] flex-col items-center justify-center">
              <LoaderCircle
                size={27}
                className="mb-3 animate-spin text-[#FF642F]"
              />

              <p className="text-xs text-gray-500">
                Loading your designs...
              </p>
            </div>
          ) : recentDesigns.length === 0 ? (
            <div className="mt-7 flex min-h-[170px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                <FolderOpen size={25} className="text-gray-500" />
              </div>

              <h3 className="text-sm font-medium text-gray-300">
                Your design library is empty
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-6 text-gray-500">
                Save your artwork to reuse and edit it whenever you need.
              </p>

              <Link
                to="/dashboard/configure"
                className="mt-4 text-xs font-semibold text-[#FF784B] transition hover:text-[#FF9A78]"
              >
                Create Your First Design →
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {recentDesigns.map((design) => (
                <Link
                  key={design.id}
                  to="/dashboard/saved-designs"
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 transition hover:border-[#FF642F]/25 hover:bg-white/[0.05]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                    {design.artwork_image_url ? (
                      <img
                        src={design.artwork_image_url}
                        alt={design.name || "Saved design"}
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <Palette size={22} className="text-purple-300" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white transition group-hover:text-[#FF784B]">
                      {design.name || "Untitled Design"}
                    </p>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {design.product_name || "Custom Product"}
                    </p>

                    <p className="mt-1 text-[10px] text-gray-600">
                      Updated {formatDate(design.updated_at || design.created_at)}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF784B]"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default CustomerDashboard;
