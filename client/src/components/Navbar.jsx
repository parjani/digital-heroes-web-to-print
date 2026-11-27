
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowUpRight, Menu, X } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { user, profile } = useAuth();
  const isAdmin = profile?.role === "admin";

  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  const dashboardLabel = isAdmin
    ? "Admin Dashboard"
    : "My Dashboard";

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-white/10 bg-[#101411]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF642F] text-black">
            <Sparkles size={21} />
          </div>

          <div>
            <h1 className="text-lg font-black tracking-tight" style={{ color: "white" }}>
              DIGITAL<span className="text-[#FF642F]">HEROES</span>
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-gray-500">
              PRINT · CREATE · DELIVER
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-widest text-gray-400 lg:flex">
          <button onClick={() => navigate("/products")}
            className="transition hover:text-[#FF642F]">
            PRODUCTS
          </button>

          <button onClick={() => navigate("/configure")}
            className="transition hover:text-[#FF642F]">
            CONFIGURE
          </button>
          <button
            onClick={() => navigate("/work")}
            className="transition hover:text-[#FF642F]"
          >
            OUR WORK
          </button>
          <button
            onClick={() => navigate("/about")}
            className="transition hover:text-[#FF642F]"
          >
            ABOUT
          </button>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {user ? (
            <>
              <button
                onClick={() => navigate(dashboardPath)}
                className="text-xs font-semibold text-gray-300 transition hover:text-white"
              >
                {dashboardLabel}
              </button>

              <button
                onClick={handleLogout}
                className="text-xs font-semibold text-gray-300 transition hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="text-xs font-semibold text-gray-300 transition hover:text-white"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="text-xs font-semibold text-gray-300 transition hover:text-white"
              >
                Sign Up
              </button>
            </>
          )}

          <a
            href="/#products"
            className="flex items-center gap-2 rounded-full bg-[#FF642F] px-5 py-3 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff8155] hover:shadow-lg hover:shadow-orange-500/20"
          >
            Start a Project <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-5 border-t border-white/10 bg-[#151a16] px-6 py-6 text-sm text-gray-300 lg:hidden">
          <button
            onClick={() => {
              navigate("/products");
              closeMenu();
            }}
          >
            Products
          </button>

          <button
            onClick={() => {
              navigate("/configure");
              closeMenu();
            }}
          >
            Configure
          </button>
          <button
            onClick={() => {
              closeMenu();
              navigate("/work");
            }}
            className="text-left transition hover:text-[#FF642F]"
          >
            OUR WORK
          </button>
          <button
            onClick={() => { navigate("/about"); closeMenu() }}
            className="transition hover:text-[#FF642F]"
          >
            ABOUT
          </button>

          {user ? (
            <>
              <button
                onClick={() => {
                  closeMenu();
                  navigate(dashboardPath);
                }}
                className="text-left"
              >
                {dashboardLabel}
              </button>

              <button onClick={handleLogout} className="text-left">
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  closeMenu();
                  navigate("/login");
                }}
                className="text-left"
              >
                Login
              </button>

              <button
                onClick={() => {
                  closeMenu();
                  navigate("/signup");
                }}
                className="text-left"
              >
                Sign Up
              </button>
            </>
          )}

          <a
            href="/#products"
            onClick={closeMenu}
            className="font-bold text-[#FF642F]"
          >
            Start a Project ↗
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
