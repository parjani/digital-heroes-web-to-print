
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, ArrowUpRight, Mail, MoveUpRight } from "lucide-react";
function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#080b09] text-white">

      {/* Dimensional color background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Top colorful ribbon */}
        <div
          className="absolute -left-[15%] top-10 h-48 w-[130%] rotate-[5deg] opacity-90 blur-[55px] sm:h-64 sm:blur-[70px]"
          style={{
            background:
              "linear-gradient(90deg, #159d79 5%, #d5c47c 25%, #287cbb 48%, #7035a5 72%, #e24c3d 100%)",
          }}
        />

        {/* Bottom colorful ribbon */}
        <div
          className="absolute -left-[15%] top-36 h-48 w-[130%] -rotate-[5deg] opacity-80 blur-[60px] sm:h-64 sm:blur-[75px]"
          style={{
            background:
              "linear-gradient(90deg, #bd743c 5%, #a5a36d 25%, #4b8b77 42%, #6256a5 65%, #8c397f 85%, #9e3938 100%)",
          }}
        />

        {/* Dark fade for readable content */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-[#080b09]/75 to-[#080b09]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-20 lg:px-8">

        {/* Creative CTA */}
        <div className="relative mb-20 overflow-hidden rounded-[30px] border border-white/15 bg-black/35 p-8 shadow-2xl backdrop-blur-xl sm:p-12">

          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-orange-500/20 blur-[90px]" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-[10px] font-bold tracking-[0.3em] text-orange-300">
                <Sparkles size={14} />
                LET'S CREATE SOMETHING
              </div>

              <h2 className="text-3xl font-black leading-tight sm:text-5xl">
                Your imagination.
                <span className="block bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Our creation.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-300">
                Have an idea in mind? Let's transform it into something
                beautiful, personal and real.
              </p>
            </div>

            <button
              onClick={() => navigate("/")}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#FF642F] px-8 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/30"
            >
              Start a Project
              <ArrowUpRight size={18} />
            </button>

          </div>
        </div>

        {/* Main footer */}
        <div className="grid gap-14 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF642F] text-black shadow-lg shadow-orange-500/20">
                <Sparkles size={24} />
              </div>

              <div>
                <h3 className="text-xl font-black tracking-tight">
                  DIGITAL<span className="text-[#FF642F]">HEROES</span>
                </h3>

                <p className="text-[9px] tracking-[0.3em] text-gray-400">
                  PRINT · CREATE · DELIVER
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-gray-400">
              We believe every idea deserves to be seen. Discover a creative
              way to customize, design and bring your imagination into the
              physical world.
            </p>

            <div className="mt-7 flex items-center gap-3">
            

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:border-orange-400/50 hover:text-orange-400">
                <Mail size={17} />
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-7 text-xs font-bold tracking-[0.3em] text-orange-400">
              EXPLORE
            </h4>

            <div className="flex flex-col items-start gap-5 text-sm text-gray-400">
              <Link to="/" className="transition hover:translate-x-1 hover:text-white">
                Home
              </Link>

              <Link to="/work" className="transition hover:translate-x-1 hover:text-white">
                Our Work
              </Link>

              <Link to="/about" className="transition hover:translate-x-1 hover:text-white">
                About Us
              </Link>
            </div>
          </div>

          {/* Account */}
          <div>
            <h4 className="mb-7 text-xs font-bold tracking-[0.3em] text-orange-400">
              YOUR ACCOUNT
            </h4>

            <div className="flex flex-col items-start gap-5 text-sm text-gray-400">
              <Link to="/login" className="transition hover:translate-x-1 hover:text-white">
                Login
              </Link>

              <Link to="/signup" className="transition hover:translate-x-1 hover:text-white">
                Create Account
              </Link>

              <Link to="/dashboard" className="transition hover:translate-x-1 hover:text-white">
                My Dashboard
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Digital Heroes. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-gray-400">
            MADE WITH CREATIVITY
            <Sparkles size={13} className="text-orange-400" />
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-xs font-semibold text-gray-400 transition hover:text-orange-400"
          >
            BACK TO TOP
            <MoveUpRight size={14} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
