
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import { supabase } from "../../services/supabaseClient";

import { login } from "../../services/authService";
import AuthLayout from "../../components/AuthLayout";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      // Login user
      await login(email, password);

      // Get authenticated user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Unable to get user information.");
      }

      // Fetch user role from profiles table
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError) {
        throw new Error("Unable to fetch user role.");
      }

      // Redirect according to role
      if (profile.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        const redirectTo =
          location.state?.from || "/dashboard/configure";

        navigate(redirectTo, { replace: true });
      }

    } catch (error) {
      setError(error.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout subtitle="Welcome back. Let's create something amazing.">

      <div className="mx-auto max-w-md">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF642F]/15">
            <LogIn size={30} className="text-[#FF642F]" />
          </div>

          <p className="text-xs font-bold tracking-[0.3em] text-[#FF642F]">
            WELCOME BACK
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Login to Your Account
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Sign in to manage your custom print orders.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101411] px-4">
              <Mail size={18} className="text-gray-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101411] px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#FF642F] py-3 font-semibold text-white transition hover:bg-[#e95425] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#FF642F] hover:underline"
            >
              Create Account
            </Link>
          </p>

        </form>

        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full text-sm text-gray-400 hover:text-white"
        >
          Back to Home
        </button>

      </div>

    </AuthLayout>
  );
}

export default Login;
