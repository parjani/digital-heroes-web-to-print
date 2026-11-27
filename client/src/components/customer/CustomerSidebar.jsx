
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  ShoppingBag,
  Package,
  FileCheck,
  History,
  Palette,
  LogOut,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, end: true },
    ],
  },
  {
    title: "MY ACCOUNT",
    items: [
      { name: "Profile & Settings", path: "/dashboard/profile", icon: UserRound },
    ],
  },
  {
    title: "MY PROJECTS",
    items: [
      { name: "Configure & Order", path: "/dashboard/configure", icon: ShoppingBag },
      { name: "Browse Products", path: "/dashboard/browse-products", icon: Package },
      { name: "Proof Approval", path: "/dashboard/proofs", icon: FileCheck },
      { name: "Order History", path: "/dashboard/orders", icon: History },
      { name: "Saved Designs", path: "/dashboard/saved-designs", icon: Palette },
    ],
  },
];

function CustomerSidebar({ isOpen, onClose, onLogout }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen w-[280px] flex-col
border-r border-white/[0.08] bg-[#101411]/95
backdrop-blur-2xl transition-transform duration-300
lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand */}
        <div className="flex h-[88px] items-center justify-between border-b border-white/[0.08] px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF642F] to-[#FF9B55] shadow-[0_0_25px_rgba(255,100,47,0.25)]">
              <Sparkles size={21} className="text-white" />
            </div>

            <div>
              <h2 className="text-sm font-black tracking-[0.18em] text-white">
                DIGITAL
                <span className="text-[#FF642F]">HEROES</span>
              </h2>
              <p className="mt-1 text-[9px] tracking-[0.25em] text-gray-500">
                CUSTOMER PORTAL
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 transition hover:text-white lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
          {menuItems.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-gray-500">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-[13px] transition-all duration-300 ${
                          isActive
                            ? "border border-[#FF642F]/20 bg-gradient-to-r from-[#FF642F]/20 to-[#FF642F]/5 text-white shadow-[0_0_20px_rgba(255,100,47,0.06)]"
                            : "border border-transparent text-gray-400 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-white"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FF642F] shadow-[0_0_12px_#FF642F]" />
                          )}

                          <Icon
                            size={18}
                            className={
                              isActive
                                ? "text-[#FF784B]"
                                : "text-gray-500 transition group-hover:text-gray-200"
                            }
                          />

                          <span className="flex-1 font-medium">
                            {item.name}
                          </span>

                          {isActive && (
                            <ChevronRight size={15} className="text-[#FF642F]" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-white/[0.08] p-4">
          <div className="mb-3 rounded-xl border border-[#FF642F]/15 bg-gradient-to-br from-[#FF642F]/10 to-transparent p-4">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={15} className="text-[#FF784B]" />
              <span className="text-xs font-semibold text-white">
                Create something new
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-400">
              Bring your next creative idea to life.
            </p>
          </div>

          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default CustomerSidebar;
