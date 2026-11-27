
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import CustomerSidebar from "./CustomerSidebar";
import { useAuth } from "../../context/AuthContext";
import { logout } from "../../services/authService";

function CustomerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    "Customer";

  const initials = displayName
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative flex min-h-screen bg-[#080B09] text-white">

      {/* Holographic background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* Top holographic ribbon */}
        <div
          className="absolute -left-[15%] top-[5%] h-[220px] w-[130%] rotate-[-13deg] rounded-[50%] opacity-[0.16] blur-[55px]"
          style={{
            background:
              "linear-gradient(90deg, #D9A441, #159C83, #315B9C, #914B9E, #E87942)",
          }}
        />

        {/* Lower holographic ribbon */}
        <div
          className="absolute -right-[20%] bottom-[5%] h-[260px] w-[120%] rotate-[-15deg] rounded-[50%] opacity-[0.12] blur-[65px]"
          style={{
            background:
              "linear-gradient(90deg, #159C83, #D6B65C, #E87842, #8C429C, #315B9C)",
          }}
        />

        {/* Ambient glow */}
        <div className="absolute -left-40 top-[35%] h-[350px] w-[350px] rounded-full bg-emerald-500/[0.07] blur-[120px]" />

        <div className="absolute -right-40 top-[20%] h-[350px] w-[350px] rounded-full bg-orange-500/[0.07] blur-[120px]" />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B09]/30 via-[#080B09]/60 to-[#080B09]/90" />
      </div>

      {/* Sidebar */}
      <CustomerSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main area */}
     <div className="relative z-10 ml-0 flex min-w-0 flex-1 flex-col lg:ml-[280px]">

        {/* Top header */}
        <header className="sticky top-0 z-30 flex h-[88px] items-center justify-between border-b border-white/[0.08] bg-[#101411]/65 px-5 backdrop-blur-2xl md:px-8">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-gray-300 transition hover:border-[#FF642F]/40 hover:text-white lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#FF642F]" />
                <p className="text-[10px] font-semibold tracking-[0.25em] text-gray-500">
                  CUSTOMER WORKSPACE
                </p>
              </div>

              <p className="mt-1 text-sm font-medium text-gray-200">
                Your creative space
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">

            {/* Search - visual for now */}
            {/* <button
              className="hidden rounded-xl border border-white/10 bg-white/[0.04] p-3 text-gray-400 transition hover:border-white/20 hover:text-white sm:block"
              aria-label="Search"
            >
              <Search size={17} />
            </button> */}

            {/* Notifications - visual for now */}
            {/* <button
              className="relative rounded-xl border border-white/10 bg-white/[0.04] p-3 text-gray-400 transition hover:border-white/20 hover:text-white"
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#FF642F] shadow-[0_0_8px_#FF642F]" />
            </button> */}

            {/* Profile */}
            <div className="flex items-center gap-3 border-l border-white/10 pl-3 md:pl-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF642F]/30 bg-gradient-to-br from-[#FF642F]/25 to-[#FF642F]/5 text-sm font-bold text-[#FF9A78]">
                {initials}
              </div>

              <div className="hidden sm:block">
                <p className="max-w-[130px] truncate text-xs font-semibold text-white">
                  {displayName}
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Customer Account
                </p>
              </div>

              <ChevronDown
                size={15}
                className="hidden text-gray-500 sm:block"
              />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="relative flex-1 p-5 md:p-8 xl:p-10">
          <div className="mx-auto w-full max-w-[1500px]">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.06] px-6 py-5 text-center">
          <p className="text-[10px] tracking-wide text-gray-600">
            © {new Date().getFullYear()} Digital Heroes. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default CustomerLayout;
