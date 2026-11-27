
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useProducts from "../../hooks/useProducts";

import {
    Search,
    SlidersHorizontal,
    ArrowUpRight,
    Package,
    Sparkles,
    Layers3,
    X,
} from "lucide-react";

function BrowseProducts() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const { products, loading, error } = useProducts();

    const categories = [
        "All",
        "Labels & Stickers",
        "Race & Event Numbers",
        "MTB Boards",
        "Stamps",
        "Trophies",
        "Laser-Cut Work",
    ];

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.description?.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.categories?.name === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-9 pb-10">

            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#202923] via-[#171D19] to-[#101411] p-7 sm:p-10">

                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#FF642F]/10 blur-[90px]" />

                <div className="absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-orange-500/5 blur-[80px]" />

                <div className="relative z-10 max-w-2xl">

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#FF642F]/30 bg-[#FF642F]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#FF875E]">
                        <Sparkles size={14} />
                        CREATE SOMETHING UNIQUE
                    </div>

                    <h1 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-5xl">
                        Discover Products.
                        <br />
                        <span className="text-[#FF642F]">
                            Make Them Yours.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explore our collection of custom printing, personalized
                        products and precision-crafted designs. Choose a product
                        and bring your ideas to life.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <Layers3 size={17} className="text-[#FF642F]" />
                            <span>{products.length} Products</span>
                        </div>

                        <div className="h-1 w-1 rounded-full bg-gray-600" />

                        <div className="flex items-center gap-2">
                            <Sparkles size={17} className="text-[#FF642F]" />
                            <span>Made to Customize</span>
                        </div>
                    </div>
                </div>

                <Package
                    size={190}
                    strokeWidth={0.6}
                    className="absolute -bottom-10 -right-5 hidden rotate-[-15deg] text-white/[0.04] sm:block"
                />
            </section>

            {/* Search and Categories */}
            <section className="space-y-5">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <p className="text-xs font-bold tracking-[0.25em] text-[#FF642F]">
                            EXPLORE COLLECTION
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-white">
                            Find Your Product
                        </h2>
                    </div>

                    <p className="text-sm text-gray-500">
                        {filteredProducts.length} results available
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">

                    {/* Search */}
                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products by name..."
                            className="w-full rounded-xl border border-white/10 bg-[#1B211D] py-4 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#FF642F]/60 focus:ring-2 focus:ring-[#FF642F]/10"
                        />

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                            >
                                <X size={17} />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#1B211D] px-5 py-3 text-sm text-gray-400">
                        <SlidersHorizontal size={17} className="text-[#FF642F]" />
                        Categories
                    </div>
                </div>

                {/* Category Buttons */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${selectedCategory === category
                                    ? "border-[#FF642F] bg-[#FF642F] text-white shadow-[0_0_20px_rgba(255,100,47,0.15)]"
                                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-[#FF642F]/50 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            {/* Product Collection */}
            <section>

                {loading ? (
                    <div className="py-24 text-center">
                        <div className="mx-auto h-11 w-11 animate-spin rounded-full border-2 border-white/10 border-t-[#FF642F]" />

                        <p className="mt-5 text-sm text-gray-400">
                            Loading our collection...
                        </p>
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center">
                        <Package size={35} className="mx-auto text-red-400" />

                        <p className="mt-4 text-sm text-red-400">
                            {error}
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#1B211D]/60 py-20 text-center">
                        <Search size={38} className="mx-auto text-gray-500" />

                        <h3 className="mt-4 text-lg font-bold text-white">
                            No products found
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Try another search or select a different category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("All");
                            }}
                            className="mt-5 text-sm font-semibold text-[#FF642F] hover:text-[#ff875e]"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-white">
                                All Products
                            </h3>

                            <span className="text-xs text-gray-500">
                                {filteredProducts.length} products
                            </span>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

                            {filteredProducts.map((product, index) => (
                                <article
                                    key={product.id}
                                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1B211D] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF642F]/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]"
                                >

                                    {/* Visual Area */}
                                    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#29332C] via-[#1B211D] to-[#111713]">

                                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FF642F]/10 blur-3xl transition-all duration-500 group-hover:bg-[#FF642F]/20" />

                                        <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-orange-400/5 blur-3xl" />

                                        <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                            <Package
                                                size={55}
                                                strokeWidth={1}
                                                className="text-[#FF642F]"
                                            />
                                        </div>

                                        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-300 backdrop-blur-md">
                                            {product.categories?.name}
                                        </span>

                                        <span className="absolute bottom-4 right-4 text-[10px] font-semibold tracking-widest text-white/30">
                                            PRODUCT 0{index + 1}
                                        </span>
                                    </div>

                                    {/* Details */}
                                    <div className="p-5">

                                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#FF642F]">
                                            {product.name}
                                        </h3>

                                        <p className="mt-2 min-h-10 text-sm leading-6 text-gray-400">
                                            {product.description}
                                        </p>

                                        <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-5">

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Starting from
                                                </p>

                                                <p className="mt-1 text-2xl font-bold text-white">
                                                    ₹{product.base_price}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    navigate("/dashboard/configure", {
                                                        state: {
                                                            selectedProduct: product.name,
                                                        },
                                                    })
                                                }
                                                className="flex items-center gap-2 rounded-xl bg-[#FF642F] px-4 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#ff794d] hover:shadow-[0_0_20px_rgba(255,100,47,0.2)]"
                                            >
                                                Configure
                                                <ArrowUpRight size={16} />
                                            </button>

                                        </div>
                                    </div>
                                </article>
                            ))}

                        </div>
                    </>
                )}
            </section>
        </div>
    );
}

export default BrowseProducts;
