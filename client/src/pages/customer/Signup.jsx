
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

import { signup } from "../../services/authService";
import AuthLayout from "../../components/AuthLayout";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await signup(fullName, email, password);

      if (data.session) {
        const redirectTo =
          location.state?.from || "/dashboard/configure";

        navigate(redirectTo, { replace: true });
      } else {
        setError(
          "Account created, but automatic login failed. Please try logging in."
        );
      }
    } catch (error) {
      setError(error.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-600";

  const fieldClass =
    "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 transition focus-within:border-[#FF642F]/70 focus-within:bg-white/[0.05]";

  return (
    <AuthLayout
      eyebrow="CREATE YOUR ACCOUNT"
      title="Join Digital Heroes"
      subtitle="Create your account and bring your creative ideas to life."
    >

      <form onSubmit={handleSignup} className="space-y-5">

        {/* Full Name */}
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wide text-gray-300">
            FULL NAME
          </label>

          <div className={fieldClass}>
            <User size={18} className="shrink-0 text-gray-500" />

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
              autoComplete="name"
              className={inputClass}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wide text-gray-300">
            EMAIL ADDRESS
          </label>

          <div className={fieldClass}>
            <Mail size={18} className="shrink-0 text-gray-500" />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wide text-gray-300">
            PASSWORD
          </label>

          <div className={fieldClass}>
            <Lock size={18} className="shrink-0 text-gray-500" />

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
              autoComplete="new-password"
              className={inputClass}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-500 transition hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wide text-gray-300">
            CONFIRM PASSWORD
          </label>

          <div className={fieldClass}>
            <Lock size={18} className="shrink-0 text-gray-500" />

            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
              autoComplete="new-password"
              className={inputClass}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="text-gray-500 transition hover:text-white"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Success */}
        {success && (
          <p className="rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm leading-6 text-green-400">
            {success}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF642F] py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff8155] hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}

          {!loading && (
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          )}
        </button>

        {/* Login Link */}
        <p className="pt-2 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#FF642F] transition hover:text-[#ff8155]"
          >
            Login
          </Link>
        </p>

      </form>

      <button
        onClick={() => navigate("/")}
        className="mt-6 w-full text-center text-xs text-gray-500 transition hover:text-white"
      >
        ← Back to Home
      </button>

    </AuthLayout>
  );
}

export default Signup;
