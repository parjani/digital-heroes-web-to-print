
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Package,
    CreditCard,
    UserRound,
    Image as ImageIcon,
    Clock3,
    RefreshCw,
    AlertCircle,
    CalendarDays,
    Ruler,
    Layers3,
    Hash,
    CheckCircle2,
    Sparkles,
    Boxes,
    FileText,
    IndianRupee,
    ShieldCheck,
    Download,
    Mail,
    Phone,
    ChevronDown
} from "lucide-react";


import { getProofSignedUrl } from "../../services/orderService";
import ArtworkCanvas from "../../components/ArtworkCanvas";
import { downloadProductionFile, getAdminOrderById, updateOrderStatus, uploadOrderProof } from "../../services/adminOrderService";

function AdminOrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [newStatus, setNewStatus] = useState("");
    const [updating, setUpdating] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [proofFile, setProofFile] = useState(null);
    const [uploadingProof, setUploadingProof] = useState(false);
    const [proofPreviewUrl, setProofPreviewUrl] = useState("");
    const [proofUploadError, setProofUploadError] = useState("");
    const [downloadingProduction, setDownloadingProduction] = useState(false);

    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAdminOrderById(id);
            setOrder(data);
            setNewStatus(data.status || "");

            if (data.proof_image_url) {
                try {
                    const signedUrl = await getProofSignedUrl(
                        data.proof_image_url
                    );
                    setProofPreviewUrl(signedUrl);
                } catch (proofError) {
                    console.error("Unable to load proof preview:", proofError);
                    setProofPreviewUrl("");
                }
            } else {
                setProofPreviewUrl("");
            }
        } catch (err) {
            console.error("Order details error:", err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to load order details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const handleStatusUpdate = async () => {
        if (!newStatus || newStatus === order.status) return;

        try {
            setUpdating(true);
            setError("");
            setSuccessMessage("");

            const updatedOrder = await updateOrderStatus(order.id, newStatus);

            setOrder(updatedOrder);
            setNewStatus(updatedOrder.status);
            setSuccessMessage("Order status updated successfully!");

        } catch (error) {
            console.error("Status update error:", error);
            setError(error.message || "Failed to update order status.");
        } finally {
            setUpdating(false);
        }
    };


    const handleProofUpload = async () => {
        if (!proofFile) {
            setError("Please select a proof image first.");
            return;
        }

        try {
            setUploadingProof(true);
            setProofUploadError("");
            setSuccessMessage("");

            const updatedOrder = await uploadOrderProof(
                order.id,
                proofFile,
                order.proof_revision || 0
            );

            setOrder(updatedOrder);
            setProofFile(null);

            // Generate a temporary URL to display the uploaded proof
            const signedUrl = await getProofSignedUrl(
                updatedOrder.proof_image_url
            );

            setProofPreviewUrl(signedUrl);
            setSuccessMessage("Production proof uploaded successfully!");

        } catch (error) {
            console.error("Proof upload error:", error);
            setProofUploadError(
                error.response?.data?.message ||
                error.message ||
                "Failed to upload proof."
            );
        } finally {
            setUploadingProof(false);
        }
    };


    const handleProductionDownload = async () => {
        try {
            setDownloadingProduction(true);
            setError("");

            await downloadProductionFile(order.id);
        } catch (error) {
            console.error("Production file download error:", error);
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to download production PDF."
            );
        } finally {
            setDownloadingProduction(false);
        }
    };



    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatAmount = (amount) => {
        if (amount === null || amount === undefined || amount === "") {
            return "—";
        }

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(Number(amount) || 0);
    };

    const formatStatus = (status) => {
        return (status || "Not available").replaceAll("_", " ");
    };

    const orderStatusStyle = {
        awaiting_payment: "text-amber-300 bg-amber-400/10 border-amber-400/20",
        processing: "text-purple-300 bg-purple-400/10 border-purple-400/20",
        completed: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
        cancelled: "text-red-300 bg-red-400/10 border-red-400/20",
    };

    const paymentStatusStyle = {
        paid: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
        unpaid: "text-amber-300 bg-amber-400/10 border-amber-400/20",
        failed: "text-red-300 bg-red-400/10 border-red-400/20",
    };

    const InfoCard = ({ icon: Icon, label, value, color = "orange" }) => {
        const colors = {
            orange: "text-orange-400 bg-orange-400/10",
            cyan: "text-cyan-400 bg-cyan-400/10",
            purple: "text-purple-400 bg-purple-400/10",
            green: "text-emerald-400 bg-emerald-400/10",
        };

        return (
            <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition duration-300 hover:-translate-y-1 hover:border-orange-400/20 hover:bg-white/[0.045]">
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}>
                    <Icon size={19} />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500">
                    {label}
                </p>
                <p className="mt-2 break-words text-sm font-semibold capitalize text-gray-200">
                    {value || "Not provided"}
                </p>
            </div>
        );
    };

    const Section = ({ icon: Icon, title, subtitle, children }) => (
        <section className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-gradient-to-br from-[#171717] to-[#101010] shadow-[0_20px_55px_-35px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-3 border-b border-white/[0.07] p-5 sm:px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-400/15 bg-orange-400/[0.08] text-orange-400">
                    <Icon size={19} />
                </div>
                <div>
                    <h2 className="font-bold text-white">{title}</h2>
                    {subtitle && (
                        <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
                    )}
                </div>
            </div>
            <div className="p-5 sm:p-6">{children}</div>
        </section>
    );

    if (loading) {
        return (
            <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">
                    <RefreshCw size={28} className="animate-spin text-orange-400" />
                    <div className="absolute inset-0 rounded-2xl bg-orange-400/10 blur-xl" />
                </div>
                <p className="text-sm text-gray-400">Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-red-500/15 bg-red-500/[0.03] p-8 text-center">
                <AlertCircle size={40} className="mb-4 text-red-400" />
                <h2 className="text-xl font-bold text-white">Unable to load order</h2>
                <p className="mt-2 max-w-md text-sm text-gray-400">
                    {error || "The requested order could not be found."}
                </p>
                <div className="mt-6 flex gap-3">
                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:bg-white/5"
                    >
                        Back to Orders
                    </button>
                    <button
                        onClick={fetchOrder}
                        className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const pricing = order.pricing || {};
    const dimensions = order.dimensions || {};

    return (
        <div className="relative isolate space-y-7 pb-12">

            {/* Background lighting */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[120px]" />
                <div className="absolute -left-40 top-[45%] h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[130px]" />
            </div>

            {/* Back navigation */}
            <button
                onClick={() => navigate("/admin/orders")}
                className="group flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-orange-400"
            >
                <ArrowLeft size={17} className="transition group-hover:-translate-x-1" />
                Back to Orders
            </button>

            {/* Hero */}
            <section className="group relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#24140e] via-[#131313] to-[#101b20] p-6 shadow-[0_25px_80px_-35px_rgba(0,0,0,0.9)] sm:p-9">

                <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-orange-400/[0.08] transition duration-700 group-hover:scale-125">
                    <div className="absolute inset-8 rounded-full border border-orange-400/[0.08]" />
                    <div className="absolute inset-16 rounded-full border border-orange-400/[0.08]" />
                </div>

                <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-orange-500/10 blur-[90px]" />
                <div className="absolute bottom-0 left-1/3 h-40 w-60 rounded-full bg-cyan-500/[0.08] blur-[80px]" />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-3 py-1.5">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-300">
                                Admin / Order Management
                            </span>
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
                            Order
                            <span className="ml-3 bg-gradient-to-r from-orange-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                                Overview.
                            </span>
                        </h1>

                        <p className="mt-4 text-sm text-gray-400">
                            Review order specifications, artwork, payment and proof details.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                    Order Reference
                                </p>
                                <p className="mt-1 font-mono text-sm font-bold text-white">
                                    #{String(order.id).slice(0, 8)}
                                </p>
                            </div>

                            <button
                                onClick={fetchOrder}
                                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-orange-400/30 hover:text-white"
                            >
                                <RefreshCw size={15} />
                                Refresh
                            </button>
                        </div>
                    </div>

                    <div className="relative hidden h-44 w-44 shrink-0 items-center justify-center lg:flex">
                        <div className="absolute inset-0 rounded-full border border-orange-400/10 animate-[spin_25s_linear_infinite]" />
                        <div className="absolute inset-5 rounded-full border border-dashed border-cyan-400/20 animate-[spin_35s_linear_infinite_reverse]" />
                        <div className="absolute h-28 w-28 rotate-45 rounded-3xl border border-orange-400/20 bg-gradient-to-br from-orange-500/20 to-transparent shadow-[0_0_55px_rgba(249,115,22,0.15)] backdrop-blur-xl transition duration-500 group-hover:rotate-[55deg]" />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#29201b] to-[#101010] shadow-2xl">
                            <Boxes size={38} className="text-orange-400 drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
                        </div>
                        <div className="absolute right-3 top-5 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)] animate-pulse" />
                    </div>
                </div>
            </section>

            {/* Status overview */}
            <section className="grid gap-4 sm:grid-cols-2">
                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1c1712] to-[#111111] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-400/30">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-[45px]" />
                    <div className="relative flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-400">Order Status</p>
                            <p className="mt-3 text-2xl font-black capitalize text-white">
                                {formatStatus(order.status)}
                            </p>
                            <span className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[10px] font-bold capitalize ${orderStatusStyle[order.status] || "border-white/10 bg-white/5 text-gray-300"}`}>
                                {formatStatus(order.status)}
                            </span>
                        </div>
                        <div className="rounded-2xl border border-orange-400/15 bg-orange-400/10 p-4 text-orange-400">
                            <Package size={25} />
                        </div>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#111b1a] to-[#111111] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-[45px]" />
                    <div className="relative flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-400">Payment Status</p>
                            <p className="mt-3 text-2xl font-black capitalize text-white">
                                {formatStatus(order.payment_status)}
                            </p>
                            <span className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[10px] font-bold capitalize ${paymentStatusStyle[order.payment_status] || "border-white/10 bg-white/5 text-gray-300"}`}>
                                {formatStatus(order.payment_status)}
                            </span>
                        </div>
                        <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 p-4 text-emerald-400">
                            <CreditCard size={25} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Update Order Status */}
            <Section
                icon={RefreshCw}
                title="Update Order Status"
                subtitle="Manage the production progress of this order"
            >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex-1">
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                            Select New Status
                        </label>

                        <div className="relative">
                            <select
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                                disabled={order.status === "completed" || updating}
                                className="
                w-full appearance-none rounded-xl
                border border-white/[0.10]
                bg-[#1b1b1b]
                px-5 py-4 pr-12
                text-sm font-semibold text-gray-200
                shadow-inner shadow-black/20
                outline-none
                transition-all duration-300 ease-in-out
                hover:border-orange-500/40
                hover:bg-[#222222]
                focus:border-orange-500/60
                focus:bg-[#202020]
                focus:ring-2 focus:ring-orange-500/10
                disabled:cursor-not-allowed
                disabled:opacity-50
            "
                            >
                                {order.status === "completed" ? (
                                    <option value="completed">Completed</option>
                                ) : (
                                    <>
                                        <option value="pending" className="bg-[#1b1b1b] text-gray-200">Pending</option>
                                        <option value="processing" className="bg-[#1b1b1b] text-gray-200">Processing</option>
                                        <option value="completed" className="bg-[#1b1b1b] text-gray-200">Completed</option>
                                    </>
                                )}
                            </select>

                            <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-500 transition-colors duration-300">
                                <ChevronDown size={18} />
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleStatusUpdate}
                        disabled={
                            updating ||
                            order.status === "completed" ||
                            newStatus === order.status
                        }
                        className="flex items-center justify-center mt-4 gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                    >
                        <RefreshCw
                            size={16}
                            className={updating ? "animate-spin" : ""}
                        />
                        {updating ? "Updating..." : "Update Status"}
                    </button>
                    {successMessage && (
                        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                            <CheckCircle2 size={17} />
                            {successMessage}
                        </div>
                    )}
                </div>

                <p className="mt-4 text-xs text-gray-500">
                    Updating the order status will not change its payment status.
                </p>
            </Section>

            {/* Product information */}
            <Section
                icon={Package}
                title="Product Specifications"
                subtitle="Customer-selected product configuration"
            >
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <InfoCard
                        icon={Boxes}
                        label="Product"
                        value={order.product_name}
                        color="orange"
                    />
                    <InfoCard
                        icon={Hash}
                        label="Quantity"
                        value={order.quantity}
                        color="cyan"
                    />
                    <InfoCard
                        icon={Ruler}
                        label="Width × Height"
                        value={`${dimensions.width ?? "—"} × ${dimensions.height ?? "—"}`}
                        color="purple"
                    />
                    <InfoCard
                        icon={CalendarDays}
                        label="Order Created"
                        value={formatDate(order.created_at)}
                        color="green"
                    />
                </div>

                <div className="mt-6 rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                        Selected Options
                    </p>

                    <div className="mt-6 rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                Selected Options
                            </p>
                            <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[10px] font-bold text-orange-300">
                                {Array.isArray(order.selected_options)
                                    ? order.selected_options.length
                                    : 0} Options
                            </span>
                        </div>

                        {Array.isArray(order.selected_options) &&
                            order.selected_options.length > 0 ? (
                            <div className="grid gap-3 sm:grid-cols-2">
                                {order.selected_options.map((option, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-orange-400/20"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                {option.name || `Option ${index + 1}`}
                                            </p>

                                            <p className="mt-2 break-words text-sm font-semibold text-white">
                                                {option.value || "Not specified"}
                                            </p>
                                        </div>

                                        {option.additionalPrice !== undefined && (
                                            <span className={`shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${Number(option.additionalPrice) > 0
                                                ? "bg-orange-400/10 text-orange-300"
                                                : "bg-emerald-400/10 text-emerald-300"
                                                }`}>
                                                {Number(option.additionalPrice) > 0
                                                    ? `+${formatAmount(option.additionalPrice)}`
                                                    : "Included"}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-center">
                                <Boxes size={25} className="mx-auto mb-2 text-gray-600" />
                                <p className="text-sm font-medium text-gray-400">
                                    No additional options selected.
                                </p>
                            </div>
                        )}
                    </div>

                </div>
            </Section>

            {/* Artwork */}

            {/* Artwork */}
            <Section
                icon={ImageIcon}
                title="Customer Artwork"
                subtitle="Complete customer design with all text and image elements"
            >
                {Array.isArray(order.artwork_elements) &&
                    order.artwork_elements.length > 0 ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                Artwork Preview
                            </p>

                            <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[10px] font-bold text-orange-300">
                                {order.artwork_elements.length} Elements
                            </span>
                        </div>

                        <ArtworkCanvas
                            elements={order.artwork_elements}
                            selectedId={null}
                            setSelectedId={() => { }}
                            updateElement={() => { }}
                            width={Number(dimensions.width) || 50}
                            height={Number(dimensions.height) || 50}
                            readOnly
                        />

                        <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
                            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                                Design Elements
                            </p>

                            <div className="space-y-2">
                                {order.artwork_elements.map((element, index) => (
                                    <div
                                        key={element.id || index}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            {element.type === "text" ? (
                                                <FileText size={17} className="text-cyan-400" />
                                            ) : (
                                                <ImageIcon size={17} className="text-orange-400" />
                                            )}

                                            <div>
                                                <p className="text-sm font-semibold capitalize text-gray-200">
                                                    {element.type} {index + 1}
                                                </p>

                                                {element.type === "text" && (
                                                    <p className="mt-1 max-w-xs break-words text-xs text-gray-500">
                                                        {element.text}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <span className="text-xs text-gray-500">
                                            {element.width} × {element.height}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-black/20 px-5 py-12 text-center">
                        <ImageIcon size={34} className="mb-3 text-gray-600" />

                        <p className="font-semibold text-gray-300">
                            No artwork elements found
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            This order may have been created before the artwork editor update.
                        </p>

                        {order.artwork_image_url && (
                            <img
                                src={order.artwork_image_url}
                                alt="Legacy customer artwork"
                                className="mt-5 max-h-[300px] max-w-full rounded-xl object-contain"
                            />
                        )}

                        {order.artwork_text && (
                            <p className="mt-4 whitespace-pre-wrap text-sm text-gray-300">
                                {order.artwork_text}
                            </p>
                        )}
                    </div>
                )}
            </Section>


            {/* Pricing and proof */}
            <div className="grid gap-6 xl:grid-cols-2">
                <Section
                    icon={IndianRupee}
                    title="Pricing Summary"
                    subtitle="Order amount and pricing information"
                >
                    <div className="space-y-4">
                        {Object.entries(pricing)
                            .filter(([, value]) => typeof value !== "object" && value !== null)
                            .map(([key, value]) => (
                                <div
                                    key={key}
                                    className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3"
                                >
                                    <span className="text-sm capitalize text-gray-400">
                                        {key.replaceAll(/([A-Z])/g, " $1").replaceAll("_", " ")}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-200">
                                        {typeof value === "number" ? formatAmount(value) : String(value)}
                                    </span>
                                </div>
                            ))}

                        <div className="flex items-center justify-between rounded-xl border border-orange-400/20 bg-orange-400/[0.07] p-4">
                            <span className="font-bold text-white">Grand Total</span>
                            <span className="text-xl font-black text-orange-400">
                                {formatAmount(pricing.grandTotal)}
                            </span>
                        </div>
                    </div>
                </Section>

                <Section
                    icon={ShieldCheck}
                    title="Proof & Approval"
                    subtitle="Customer proof review information"
                >

                    <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/20 p-4">
                        <div>
                            <p className="text-xs text-gray-500">Proof Status</p>
                            <p className="mt-2 text-lg font-bold capitalize text-white">
                                {formatStatus(order.proof_status)}
                            </p>
                        </div>
                        <div className="rounded-xl bg-purple-400/10 p-3 text-purple-400">
                            <CheckCircle2 size={23} />
                        </div>
                    </div>

                    {/* Upload Production Proof */}
                    <div className="mb-6 rounded-xl border border-orange-400/20 bg-orange-400/[0.04] p-5">
                        <h3 className="mb-2 font-bold text-white">
                            Upload Production Proof
                        </h3>

                        <p className="mb-4 text-xs leading-6 text-gray-400">
                            Upload the production preview for the customer to review and approve.
                        </p>

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => {
                                setProofFile(e.target.files?.[0] || null);
                                setProofUploadError("");
                            }}
                            className="block w-full cursor-pointer rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300 file:mr-4 file:rounded-lg file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:font-semibold file:text-white"
                        />

                        {proofFile && (
                            <p className="mt-3 text-xs text-gray-400">
                                Selected: {proofFile.name}
                            </p>
                        )}

                        {proofUploadError && (
                            <p className="mt-3 text-sm text-red-400">
                                {proofUploadError}
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={handleProofUpload}
                            disabled={
                                uploadingProof ||
                                !proofFile ||
                                order.payment_status !== "paid" ||
                                order.status !== "processing" ||
                                order.proof_status === "approved"
                            }
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:from-orange-400 hover:to-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ImageIcon size={17} />
                            {uploadingProof ? "Uploading Proof..." : "Upload Proof"}
                        </button>

                        {(order.payment_status !== "paid" || order.status !== "processing") && (
                            <p className="mt-3 text-xs text-amber-400">
                                Proof upload is available only for paid orders in processing status.
                            </p>
                        )}

                        {order.proof_status === "approved" && (
                            <p className="mt-3 text-xs text-emerald-400">
                                This proof has already been approved by the customer.
                            </p>
                        )}
                    </div>
                    {/* Current Production Proof */}
                    {proofPreviewUrl && (
                        <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-black/20">
                            <div className="border-b border-white/10 px-4 py-3">
                                <p className="text-sm font-bold text-white">
                                    Current Production Proof
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    Revision {order.proof_revision || 1}
                                </p>
                            </div>

                            <div className="flex min-h-48 items-center justify-center p-4">
                                <img
                                    src={proofPreviewUrl}
                                    alt="Current production proof"
                                    className="max-h-[400px] max-w-full rounded-lg object-contain"
                                />
                            </div>
                        </div>
                    )}
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                            Customer Feedback
                        </p>
                        <div className="min-h-24 rounded-xl border border-white/[0.07] bg-black/20 p-4">
                            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                                {order.proof_feedback || "No customer feedback provided."}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                        <CheckCircle2
                            size={19}
                            className={order.proof_approved ? "text-emerald-400" : "text-gray-500"}
                        />
                        <span className="text-sm text-gray-300">
                            {order.proof_approved
                                ? "Customer approved the proof"
                                : "Proof not approved yet"}
                        </span>
                    </div>

                    {/* Production PDF Download */}
                    <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="font-bold text-white">
                                    Production PDF
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-gray-400">
                                    Download the final production-ready PDF after customer approval.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleProductionDownload}
                                disabled={
                                    downloadingProduction ||
                                    !order.production_file_path
                                }
                                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 px-5 py-3 text-sm font-bold text-white transition hover:from-cyan-400 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Download size={17} />
                                {downloadingProduction
                                    ? "Downloading..."
                                    : "Download Production PDF"}
                            </button>
                        </div>

                        {!order.production_file_path && (
                            <p className="mt-3 text-xs text-amber-400">
                                Production PDF is not available yet. The customer must approve the proof first.
                            </p>
                        )}
                    </div>

                </Section>
            </div>

            {/* Customer information */}
            <Section
                icon={UserRound}
                title="Customer Information"
                subtitle="Account associated with this order"
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    <InfoCard
                        icon={UserRound}
                        label="Customer Name"
                        value={order.customer_full_name || "Not available"}
                        color="cyan"
                    />

                    <InfoCard
                        icon={Mail}
                        label="Email Address"
                        value={order.customer_email || "Not available"}
                        color="purple"
                    />

                    {/* <InfoCard
                        icon={Phone}
                        label="Mobile Number"
                        value={order.customer_phone || "Not provided"}
                        color="green"
                    />

                    <InfoCard
                        icon={Clock3}
                        label="Order Created"
                        value={formatDate(order.created_at)}
                        color="purple"
                    /> */}

                    <InfoCard
                        icon={UserRound}
                        label="Customer User ID"
                        value={order.user_id}
                        color="cyan"
                    />
                </div>
            </Section>

            {/* Bottom navigation */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                        <Sparkles size={16} className="text-orange-400" />
                        Digital Heroes Admin
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                        Order reference #{String(order.id).slice(0, 8)}
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/orders")}
                    className="flex items-center justify-center gap-2 rounded-xl border border-orange-400/20 bg-orange-400/[0.08] px-5 py-3 text-sm font-bold text-orange-300 transition duration-300 hover:-translate-y-1 hover:bg-orange-400/15"
                >
                    <ArrowLeft size={16} />
                    Back to All Orders
                </button>
            </div>
        </div>
    );
}

export default AdminOrderDetails;
