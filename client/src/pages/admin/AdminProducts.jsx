
import { useEffect, useState } from "react";
import {
    Package,
    RefreshCw,
    LoaderCircle,
    AlertCircle,
    Search,
    Boxes,
    ArrowUpRight,
    Layers3,
    Plus,
    X,
    Save,
    Pencil,
} from "lucide-react";

import {
    getProducts,
    createProduct,
    updateProduct,
    getCategories,
} from "../../services/productService";

function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);

    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");
    const [editingProduct, setEditingProduct] = useState(null);

    const emptyForm = {
        name: "",
        category_id: "",
        description: "",
        base_price: "",
    };

    const [formData, setFormData] = useState(emptyForm);

    // Fetch products
    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getProducts();
            setProducts(data || []);
        } catch (err) {
            console.error("Admin products error:", err);
            setError(err.message || "Failed to load products.");
        } finally {
            setLoading(false);
        }
    };

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data || []);
        } catch (err) {
            console.error("Category loading error:", err);
            setFormError("Unable to load categories.");
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // Get category name
    const getCategoryName = (product) => {
        if (product.categories?.name) {
            return product.categories.name;
        }

        const category = categories.find(
            (item) => String(item.id) === String(product.category_id)
        );

        return category?.name || "Uncategorized";
    };

    // Search products
    const filteredProducts = products.filter((product) => {
        const search = searchTerm.toLowerCase();

        return (
            (product.name || "").toLowerCase().includes(search) ||
            getCategoryName(product).toLowerCase().includes(search)
        );
    });

    // Reset form
    const resetForm = () => {
        setFormData(emptyForm);
        setEditingProduct(null);
        setFormError("");
    };

    // Open create form
    const handleOpenCreateForm = () => {
        resetForm();
        setFormSuccess("");
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Edit product
    const handleEditProduct = (product) => {
        setEditingProduct(product);

        setFormData({
            name: product.name || "",
            category_id: product.category_id
                ? String(product.category_id)
                : "",
            description: product.description || "",
            base_price: String(product.base_price ?? ""),
        });

        setFormError("");
        setFormSuccess("");
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Create or update product
    const handleSubmitProduct = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setFormError("");
            setFormSuccess("");

            const payload = {
                ...formData,
                category_id: formData.category_id || null,
                base_price: Number(formData.base_price),
            };

            if (editingProduct) {
                // Update existing product
                const updatedProduct = await updateProduct(
                    editingProduct.id,
                    payload
                );

                const category = categories.find(
                    (item) =>
                        String(item.id) === String(updatedProduct.category_id)
                );

                const productWithCategory = {
                    ...updatedProduct,
                    categories: category
                        ? {
                            id: category.id,
                            name: category.name,
                            slug: category.slug,
                        }
                        : null,
                };

                setProducts((previous) =>
                    previous.map((product) =>
                        product.id === updatedProduct.id
                            ? productWithCategory
                            : product
                    )
                );

                setFormSuccess("Product updated successfully!");
            } else {
                // Create new product
                const newProduct = await createProduct(payload);

                const category = categories.find(
                    (item) =>
                        String(item.id) === String(newProduct.category_id)
                );

                const productWithCategory = {
                    ...newProduct,
                    categories: category
                        ? {
                            id: category.id,
                            name: category.name,
                            slug: category.slug,
                        }
                        : null,
                };

                setProducts((previous) => [
                    productWithCategory,
                    ...previous,
                ]);

                setFormSuccess("Product created successfully!");
            }

            resetForm();
            setShowForm(false);
        } catch (err) {
            console.error("Save product error:", err);

            setFormError(
                err.response?.data?.message ||
                err.message ||
                "Failed to save product."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-8 pb-10">

            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#202020] via-[#141414] to-[#101010] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-[90px]" />

                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                            <Boxes size={13} />
                            Catalog Management
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Products
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                            Create, edit, and manage the products available on your platform.
                        </p>
                    </div>

                    <button
                        onClick={fetchProducts}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-300 transition hover:bg-orange-500/20 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Products
                    </button>
                </div>
            </div>

            {/* Create Product Button */}
            <div className="flex justify-end">
                <button
                    onClick={handleOpenCreateForm}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-1 hover:shadow-orange-500/30"
                >
                    <Plus size={18} />
                    Create Product
                </button>
            </div>

            {/* Success Message */}
            {formSuccess && (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                    {formSuccess}
                </div>
            )}

            {/* Create / Edit Product Form */}
            {showForm && (
                <form
                    onSubmit={handleSubmitProduct}
                    className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#202020] to-[#111111] p-6 shadow-2xl shadow-orange-500/5 sm:p-8"
                >
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/10 blur-[90px]" />

                    <div className="relative">
                        <div className="mb-7 flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                                    {editingProduct ? "Update Catalog Item" : "New Catalog Item"}
                                </p>

                                <h2 className="mt-2 text-2xl font-black text-white">
                                    {editingProduct ? "Edit Product" : "Create Product"}
                                </h2>

                                <p className="mt-2 text-sm text-gray-400">
                                    {editingProduct
                                        ? "Update the product information below."
                                        : "Add a new product to your platform catalog."}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    resetForm();
                                }}
                                className="rounded-xl border border-white/10 p-2 text-gray-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        {formError && (
                            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                {formError}
                            </div>
                        )}

                        <div className="grid gap-5 sm:grid-cols-2">

                            {/* Product Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Product Name *
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="Enter product name"
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500/50"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Category
                                </label>

                                <select
                                    value={formData.category_id}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            category_id: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500/50"
                                >
                                    <option value="">Select category</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Base Price */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Base Price (₹) *
                                </label>

                                <input
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={formData.base_price}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            base_price: e.target.value,
                                        })
                                    }
                                    placeholder="Enter base price"
                                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500/50"
                                />
                            </div>

                            {/* Description */}
                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Description
                                </label>

                                <textarea
                                    rows={4}
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value,
                                        })
                                    }
                                    placeholder="Describe your product..."
                                    className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500/50"
                                />
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-white/[0.08] pt-6">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    resetForm();
                                }}
                                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {saving ? (
                                    <LoaderCircle size={17} className="animate-spin" />
                                ) : (
                                    <Save size={17} />
                                )}

                                {saving
                                    ? "Saving..."
                                    : editingProduct
                                        ? "Update Product"
                                        : "Create Product"}
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-transparent p-5">
                    <Package className="text-orange-400" size={23} />

                    <p className="mt-5 text-3xl font-bold text-white">
                        {products.length}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                        Total Products
                    </p>
                </div>

                <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent p-5">
                    <Layers3 className="text-purple-400" size={23} />

                    <p className="mt-5 text-3xl font-bold text-white">
                        {new Set(
                            products
                                .map((product) => product.category_id)
                                .filter(Boolean)
                        ).size}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                        Product Categories
                    </p>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {/* Search */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#151515] p-4">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search products or categories..."
                        className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500/50"
                    />
                </div>
            </div>

            {/* Product List */}
            {loading ? (
                <div className="flex min-h-64 items-center justify-center gap-3 text-gray-400">
                    <LoaderCircle className="animate-spin" size={22} />
                    Loading products...
                </div>
            ) : filteredProducts.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1c1c1c] to-[#101010] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5"
                        >
                            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-500/[0.06] blur-3xl transition-all group-hover:bg-orange-500/[0.13]" />

                            <div className="relative">
                                <div className="mb-5 flex items-center justify-between">
                                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-orange-400">
                                        <Package size={22} />
                                    </div>

                                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                                        Available
                                    </span>
                                </div>

                                <h2 className="text-lg font-bold text-white transition-colors group-hover:text-orange-300">
                                    {product.name || "Unnamed Product"}
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    {getCategoryName(product)}
                                </p>

                                <p className="mt-3 text-xl font-black text-orange-400">
                                    ₹{Number(product.base_price || 0).toLocaleString("en-IN")}
                                </p>

                                {product.description && (
                                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-400">
                                        {product.description}
                                    </p>
                                )}

                                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                    <span className="text-xs text-gray-500">
                                        Product ID: {String(product.id).slice(0, 8)}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => handleEditProduct(product)}
                                        className="flex items-center gap-2 rounded-lg border border-orange-500/20 bg-orange-500/10 px-3 py-2 text-xs font-semibold text-orange-300 transition hover:border-orange-500/40 hover:bg-orange-500/20"
                                    >
                                        <Pencil size={14} />
                                        Edit Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-16 text-center">
                    <Package size={35} className="mx-auto text-gray-600" />

                    <h3 className="mt-4 font-semibold text-white">
                        No products found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Try another search term or create a new product.
                    </p>
                </div>
            )}
        </div>
    );
}

export default AdminProducts;


