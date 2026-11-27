
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Factory,
  Package,
  Users,
  LogOut,
  ShieldCheck,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { supabase } from "../../services/supabaseClient";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    name: "Production",
    path: "/admin/production",
    icon: Factory,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    name: "Customers",
    path: "/admin/customers",
    icon: Users,
  },
];

function AdminSidebar({ open, onClose }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[285px] flex-col overflow-hidden border-r border-white/[0.09] bg-[#080909] shadow-[15px_0_70px_rgba(0,0,0,0.55)] transition-transform duration-500 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Ambient Lighting */}
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-orange-500/[0.10] blur-[100px]" />

        <div className="pointer-events-none absolute -right-32 top-[45%] h-72 w-72 rounded-full bg-teal-400/[0.07] blur-[100px]" />

        <div className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-purple-500/[0.06] blur-[90px]" />

        {/* Logo */}
        <div className="relative flex h-24 shrink-0 items-center justify-between border-b border-white/[0.08] px-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-300/30 bg-gradient-to-br from-[#FF8A50] via-[#FF642F] to-[#A92E13] shadow-[0_0_30px_rgba(255,100,47,0.25),inset_0_1px_2px_rgba(255,255,255,0.4)]">
              <ShieldCheck size={24} className="text-white drop-shadow-md" />

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/20 to-transparent" />
            </div>

            <div>
              <h2 className="text-[16px] font-bold tracking-tight text-white">
                Digital Heroes
              </h2>

              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF642F] shadow-[0_0_8px_#FF642F]" />
                <p className="text-[9px] font-bold tracking-[0.28em] text-gray-500">
                  ADMIN CONSOLE
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 overflow-y-auto px-4 py-8">
          <div className="mb-5 flex items-center justify-between px-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500">
              Workspace
            </p>

            <Sparkles size={14} className="text-[#FF642F]/70" />
          </div>

          <div className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  style={{ "--item-index": index }}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3.5 overflow-hidden rounded-xl border px-4 py-3.5 transition-all duration-300 ${
                      isActive
                        ? "border-[#FF642F]/30 bg-gradient-to-r from-[#FF642F]/20 via-[#FF642F]/[0.07] to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_5px_25px_rgba(255,100,47,0.08)]"
                        : "border-transparent text-gray-400 hover:translate-x-1 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <>
                          <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FF642F] shadow-[0_0_12px_#FF642F]" />

                          <span className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#FF642F]/[0.07] to-transparent" />
                        </>
                      )}

                      <div
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#FF642F] to-[#C63E19] text-white shadow-[0_4px_15px_rgba(255,100,47,0.35),inset_0_1px_1px_rgba(255,255,255,0.35)]"
                            : "border border-white/[0.07] bg-white/[0.035] text-gray-500 group-hover:border-white/15 group-hover:bg-white/[0.08] group-hover:text-white"
                        }`}
                      >
                        <Icon size={18} />
                      </div>

                      <span className="relative z-10 flex-1 text-[13px] font-semibold">
                        {item.name}
                      </span>

                      {isActive ? (
                        <ChevronRight
                          size={16}
                          className="relative z-10 text-[#FF642F]"
                        />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-white/10 transition group-hover:bg-white/40" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Decorative Panel */}
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.08] via-white/[0.025] to-transparent p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#FF642F]/20 blur-2xl" />

            <div className="relative">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-orange-300/20 bg-[#FF642F]/10">
                <Sparkles size={15} className="text-[#FF642F]" />
              </div>

              <p className="text-xs font-semibold text-white">
                Creative Control Center
              </p>

              <p className="mt-1 text-[10px] leading-5 text-gray-500">
                Manage your products, orders and production workflow.
              </p>
            </div>
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="relative shrink-0 border-t border-white/[0.08] p-4">
          <button
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-gray-400 transition-all duration-300 hover:border-red-500/20 hover:bg-red-500/[0.08] hover:text-red-400"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.035] transition group-hover:border-red-500/20 group-hover:bg-red-500/10">
              <LogOut size={17} />
            </div>

            <span>Sign Out</span>
          </button>

          <p className="mt-4 text-center text-[9px] tracking-wider text-gray-600">
            DIGITAL HEROES © 2026
          </p>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
