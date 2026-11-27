
import { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";
import {
    UserRound,
    Mail,
    Phone,
    Building2,
    MapPin,
    ShieldCheck,
    Camera,
    Save,
    Sparkles,
    LockKeyhole,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function CustomerProfile() {
    const { user, profile } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        fullName:
            profile?.full_name ||
            user?.user_metadata?.full_name ||
            "",
        email: user?.email || "",
        phone: "",
        company: "",
        address: "",
        city: "",
        postalCode: "",
        country: "India",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    useEffect(() => {
        const fetchProfile = async () => {
            if (!user?.id) return;

            try {
                setLoading(true);
                setError("");

                const { data, error } = await supabase
                    .from("profiles")
                    .select("*")
                    .eq("id", user.id)
                    .single();

                if (error) throw error;

                setFormData({
                    fullName: data.full_name || "",
                    email: user.email || "",
                    phone: data.phone || "",
                    company: data.company || "",
                    address: data.address || "",
                    city: data.city || "",
                    postalCode: data.postal_code || "",
                    country: data.country || "India",
                });
            } catch (err) {
                setError(err.message || "Unable to load profile.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user]);

    const handleSave = async () => {
        if (!user?.id) {
            setError("Please login to update your profile.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const { error } = await supabase
                .from("profiles")
                .update({
                    full_name: formData.fullName.trim(),
                    phone: formData.phone.trim(),
                    company: formData.company.trim(),
                    address: formData.address.trim(),
                    city: formData.city.trim(),
                    postal_code: formData.postalCode.trim(),
                    country: formData.country.trim(),
                })
                .eq("id", user.id);

            if (error) throw error;

            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            setError(err.message || "Unable to update profile.");
        } finally {
            setSaving(false);
        }
    };
    return (

        <div className="space-y-8">
            {loading && (
                <p className="text-sm text-gray-400">
                    Loading your profile...
                </p>
            )}

            {/* Page heading */}
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <Sparkles size={15} className="text-[#FF642F]" />
                    <p className="text-[10px] font-bold tracking-[0.25em] text-[#FF784B]">
                        ACCOUNT MANAGEMENT
                    </p>
                </div>

                <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    Profile & Settings
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                    Manage your personal information, company details and delivery
                    information from one place.
                </p>
            </div>

            {/* Profile overview */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B211D] to-[#111713] p-6 md:p-8">
                <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#FF642F]/10 blur-[100px]" />

                <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                    <div className="group relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-[#FF642F]/30 bg-gradient-to-br from-[#FF642F]/25 to-purple-500/10">
                        <span className="text-3xl font-bold text-[#FF9A78]">
                            {(formData.fullName || "C")
                                .split(" ")
                                .map((word) => word[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}
                        </span>

                        <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#242B26] text-[#FF784B]">
                            <Camera size={16} />
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold tracking-[0.2em] text-[#FF784B]">
                            CUSTOMER PROFILE
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-white">
                            {formData.fullName || "Your Name"}
                        </h2>
                        <p className="mt-2 text-sm text-gray-400">
                            {formData.email}
                        </p>
                        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                            <ShieldCheck size={13} className="text-emerald-400" />
                            <span className="text-[10px] font-semibold text-emerald-400">
                                Customer Account
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Personal information */}
            <section className="rounded-3xl border border-white/[0.08] bg-[#171D19]/85 p-6 backdrop-blur-xl md:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-xl border border-[#FF642F]/20 bg-[#FF642F]/10 p-3 text-[#FF784B]">
                        <UserRound size={20} />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Personal Information
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Your basic account details
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Full name */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Full Name
                        </label>
                        <div className="relative">
                            <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={17} />
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="w-full rounded-xl border border-white/10 bg-black/20 py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={17} />
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                readOnly
                                className="w-full cursor-not-allowed rounded-xl border border-white/[0.06] bg-white/[0.03] py-3.5 pl-12 pr-4 text-sm text-gray-500 outline-none"
                            />
                        </div>
                        <p className="mt-2 text-[10px] text-gray-600">
                            Your registered email is currently read-only.
                        </p>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Phone Number
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={17} />
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className="w-full rounded-xl border border-white/10 bg-black/20 py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                            />
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Company Name <span className="text-gray-600">(Optional)</span>
                        </label>
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={17} />
                            <input
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Enter company name"
                                className="w-full rounded-xl border border-white/10 bg-black/20 py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Delivery address */}
            <section className="rounded-3xl border border-white/[0.08] bg-[#171D19]/85 p-6 backdrop-blur-xl md:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-xl border border-[#FF642F]/20 bg-[#FF642F]/10 p-3 text-[#FF784B]">
                        <MapPin size={20} />
                    </div>
                   {error && (
    <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
        {error}
    </div>
)}

{success && (
    <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
        {success}
    </div>
)}
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Delivery Information
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Where should we deliver your orders?
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Street Address
                        </label>
                        <input
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="House number, street, area..."
                            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            City
                        </label>
                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Enter city"
                            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Postal Code
                        </label>
                        <input
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleChange}
                            placeholder="Enter postal code"
                            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-xs font-semibold text-gray-300">
                            Country
                        </label>
                        <input
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                        />
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-gray-500">
                        Your profile information is saved securely to your account.
                    </p>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving || loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF642F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#ff784b] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </section>

            {/* Security section */}
            <section className="flex flex-col gap-4 rounded-3xl border border-white/[0.08] bg-[#171D19]/85 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div className="flex items-start gap-4">
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                        <LockKeyhole size={20} />
                    </div>
                    <div>
                        <h2 className="font-semibold text-white">
                            Account Security
                        </h2>
                        <p className="mt-2 max-w-lg text-xs leading-6 text-gray-500">
                            Your account is protected through Supabase Authentication.
                            Password management will be available here.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default CustomerProfile;
