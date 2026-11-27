
import { useEffect, useState } from "react";
import {
    Bookmark,
    Plus,
    Palette,
    Pencil,
    Package,
    RefreshCw,
    Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getSavedDesigns, deleteSavedDesign } from "../../services/savedDesignService";

function SavedDesigns() {
    const navigate = useNavigate();

    const [savedDesigns, setSavedDesigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch saved designs
    const fetchDesigns = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getSavedDesigns();

            setSavedDesigns(data || []);
        } catch (error) {
            console.error("Fetch saved designs error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to load saved designs."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDesigns();
    }, []);

    // Edit or reuse a saved design
    const handleEditDesign = (design) => {
        navigate("/dashboard/configure", {
            state: {
                reorderOrder: design,
            },
        });
    };

    const handleDeleteDesign = async (designId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this saved design?"
        );

        if (!confirmed) return;

        try {
            await deleteSavedDesign(designId);

            setSavedDesigns((prev) =>
                prev.filter((design) => design.id !== designId)
            );
        } catch (error) {
            console.error("Delete design error:", error);
            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to delete design."
            );
        }
    };

    return (
        <div className="space-y-8">

            {/* Heading */}
            <div>
                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
                    YOUR CREATIVE SPACE
                </p>

                <h1 className="text-3xl font-semibold text-white md:text-4xl">
                    Saved Designs
                </h1>

                <p className="mt-3 text-sm text-gray-400">
                    Keep your favourite designs ready to edit and reuse.
                </p>
            </div>

            {/* Saved Designs Section */}
            <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">

                {/* Section Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">
                        My Designs
                    </h2>

                    <button
                        onClick={fetchDesigns}
                        disabled={loading}
                        className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#FF642F] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={15}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="py-16 text-center">
                        <RefreshCw
                            size={30}
                            className="mx-auto mb-4 animate-spin text-[#FF642F]"
                        />

                        <p className="text-sm text-gray-400">
                            Loading your saved designs...
                        </p>
                    </div>

                ) : error ? (

                    /* Error */
                    <div className="py-12 text-center">
                        <p className="text-sm text-red-400">
                            {error}
                        </p>

                        <button
                            onClick={fetchDesigns}
                            className="mt-5 rounded-lg bg-[#FF642F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff754b]"
                        >
                            Try Again
                        </button>
                    </div>

                ) : savedDesigns.length === 0 ? (

                    /* Empty State */
                    <div className="px-4 py-12 text-center">

                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF642F]/20 bg-[#FF642F]/10">
                            <Bookmark
                                size={30}
                                className="text-[#FF754B]"
                            />
                        </div>

                        <h2 className="text-xl font-semibold text-white">
                            No saved designs yet
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                            Your saved artwork and configurations will appear
                            here. Save a design while creating your next order.
                        </p>

                        <button
                            onClick={() => navigate("/dashboard/configure")}
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#FF642F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff754b]"
                        >
                            <Plus size={17} />
                            Create New Design
                        </button>

                    </div>

                ) : (

                    /* Design Cards */
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {savedDesigns.map((design) => (
                            <div
                                key={design.id}
                                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101411] transition duration-300 hover:-translate-y-1 hover:border-[#FF642F]/30"
                            >

                                {/* Artwork Preview */}
                                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-white/[0.03]">

                                    {design.artwork_image_url ? (
                                        <img
                                            src={design.artwork_image_url}
                                            alt={design.name}
                                            className="h-full w-full object-contain p-4"
                                        />
                                    ) : (
                                        <div className="text-center">
                                            <Palette
                                                size={42}
                                                className="mx-auto text-gray-500"
                                            />

                                            <p className="mt-3 text-xs text-gray-500">
                                                No artwork preview
                                            </p>
                                        </div>
                                    )}

                                    <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[10px] text-gray-300 backdrop-blur-md">
                                        Saved Design
                                    </span>
                                </div>

                                {/* Design Details */}
                                <div className="space-y-4 p-5">

                                    <div>
                                        <h3 className="font-semibold text-white">
                                            {design.name}
                                        </h3>

                                        <p className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                                            <Package size={13} />
                                            {design.product_name}
                                        </p>

                                        <p className="mt-2 text-[11px] text-gray-500">
                                            Quantity: {design.quantity}
                                        </p>

                                        <p className="mt-1 text-[11px] text-gray-500">
                                            Last updated: {new Date(
                                                design.updated_at || design.created_at
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    {/* Actions */}
                                    {/* Actions */}
                                    <div className="mt-5 flex gap-3">
                                        <button
                                            onClick={() => handleEditDesign(design)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FF642F] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#ff754b]"
                                        >
                                            <Pencil size={15} />
                                            Edit & Reuse
                                        </button>

                                        <button
                                            onClick={() => handleDeleteDesign(design.id)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
                                        >
                                            <Trash2 size={17} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default SavedDesigns;
