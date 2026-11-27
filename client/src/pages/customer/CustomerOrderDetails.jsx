import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    RefreshCw,
    AlertCircle,
    Package,
    CreditCard,
    Boxes,
    Hash,
    Ruler,
    CalendarDays,
    Image as ImageIcon,
    FileText,
    IndianRupee,
    ShieldCheck,
    CheckCircle2,
} from "lucide-react";

import {
    getCustomerOrderById,
    getProofSignedUrl,
} from "../../services/orderService";

import ArtworkCanvas from "../../components/ArtworkCanvas";

function CustomerOrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [proofPreviewUrl, setProofPreviewUrl] = useState("");

    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getCustomerOrderById(id);
            setOrder(data);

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
            console.error("Customer order details error:", err);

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

    const InfoCard = ({ icon: Icon, label, value, color = "orange" }) => {
        const colors = {
            orange: "text-orange-400 bg-orange-400/10",
            cyan: "text-cyan-400 bg-cyan-400/10",
            purple: "text-purple-400 bg-purple-400/10",
            green: "text-emerald-400 bg-emerald-400/10",
        };

        return (
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}>
                    <Icon size={19} />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    {label}
                </p>

                <p className="mt-2 break-words text-sm font-semibold capitalize text-gray-200">
                    {value || "Not provided"}
                </p>
            </div>
        );
    };

    const Section = ({ icon: Icon, title, subtitle, children }) => (
        <section className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-gradient-to-br from-[#171717] to-[#101010]">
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
                <RefreshCw size={30} className="animate-spin text-orange-400" />
                <p className="text-sm text-gray-400">
                    Loading order details...
                </p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-red-500/15 p-8 text-center">
                <AlertCircle size={40} className="mb-4 text-red-400" />

                <h2 className="text-xl font-bold text-white">
                    Unable to load order
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                    {error || "The requested order could not be found."}
                </p>

                <div className="mt-6 flex gap-3">
                    <button
                        onClick={() => navigate("/dashboard/orders")}
                        className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300"
                    >
                        Back to Orders
                    </button>

                    <button
                        onClick={fetchOrder}
                        className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white"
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

            {/* Back navigation */}
            <button
                onClick={() => navigate("/dashboard/orders")}
                className="flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-orange-400"
            >
                <ArrowLeft size={17} />
                Back to My Orders
            </button>

            {/* Order header */}
            <section className="rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#24140e] via-[#131313] to-[#101b20] p-6 sm:p-9">

                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                            My Order Details
                        </p>

                        <h1 className="text-3xl font-black text-white sm:text-5xl">
                            Order Overview.
                        </h1>

                        <p className="mt-4 text-sm text-gray-400">
                            View your product, artwork, payment and production details.
                        </p>

                        <div className="mt-6">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                Order Reference
                            </p>

                            <p className="mt-1 font-mono text-sm font-bold text-white">
                                #{String(order.id).slice(0, 8)}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={fetchOrder}
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-gray-300 transition hover:text-white"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>
            </section>

            {/* Status overview */}
            <section className="grid gap-4 sm:grid-cols-2">
                <InfoCard
                    icon={Package}
                    label="Order Status"
                    value={formatStatus(order.status)}
                    color="orange"
                />

                <InfoCard
                    icon={CreditCard}
                    label="Payment Status"
                    value={formatStatus(order.payment_status)}
                    color="green"
                />
            </section>

            {/* Product specifications */}
            <Section
                icon={Package}
                title="Product Specifications"
                subtitle="Your selected product configuration"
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
                                    className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                                >
                                    <div>
                                        <p className="text-[10px] font-bold uppercase text-gray-500">
                                            {option.name || `Option ${index + 1}`}
                                        </p>

                                        <p className="mt-2 text-sm font-semibold text-white">
                                            {option.value || "Not specified"}
                                        </p>
                                    </div>

                                    {option.additionalPrice !== undefined && (
                                        <span className="text-xs font-bold text-orange-300">
                                            {Number(option.additionalPrice) > 0
                                                ? `+${formatAmount(option.additionalPrice)}`
                                                : "Included"}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400">
                            No additional options selected.
                        </p>
                    )}
                </div>
            </Section>

            {/* Artwork preview */}
            <Section
                icon={ImageIcon}
                title="Your Artwork"
                subtitle="Your submitted design"
            >
                {Array.isArray(order.artwork_elements) &&
                order.artwork_elements.length > 0 ? (
                    <div className="space-y-4">
                        <ArtworkCanvas
                            elements={order.artwork_elements}
                            selectedId={null}
                            setSelectedId={() => {}}
                            updateElement={() => {}}
                            width={Number(dimensions.width) || 50}
                            height={Number(dimensions.height) || 50}
                            readOnly
                        />

                        <p className="text-xs text-gray-500">
                            {order.artwork_elements.length} design elements
                        </p>
                    </div>
                ) : (
                    <div className="text-center">
                        {order.artwork_image_url && (
                            <img
                                src={order.artwork_image_url}
                                alt="Your artwork"
                                className="mx-auto max-h-[300px] max-w-full rounded-xl object-contain"
                            />
                        )}

                        {order.artwork_text && (
                            <p className="mt-4 whitespace-pre-wrap text-sm text-gray-300">
                                {order.artwork_text}
                            </p>
                        )}

                        {!order.artwork_image_url && !order.artwork_text && (
                            <p className="text-sm text-gray-400">
                                No artwork preview available.
                            </p>
                        )}
                    </div>
                )}
            </Section>

            {/* Pricing */}
            <Section
                icon={IndianRupee}
                title="Pricing Summary"
                subtitle="Your order amount"
            >
                <div className="space-y-4">
                    {Object.entries(pricing)
                        .filter(([, value]) =>
                            typeof value !== "object" && value !== null
                        )
                        .map(([key, value]) => (
                            <div
                                key={key}
                                className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3"
                            >
                                <span className="text-sm capitalize text-gray-400">
                                    {key.replaceAll(/([A-Z])/g, " $1").replaceAll("_", " ")}
                                </span>

                                <span className="text-sm font-semibold text-gray-200">
                                    {typeof value === "number"
                                        ? formatAmount(value)
                                        : String(value)}
                                </span>
                            </div>
                        ))}

                    <div className="flex items-center justify-between rounded-xl border border-orange-400/20 bg-orange-400/[0.07] p-4">
                        <span className="font-bold text-white">
                            Grand Total
                        </span>

                        <span className="text-xl font-black text-orange-400">
                            {formatAmount(pricing.grandTotal)}
                        </span>
                    </div>
                </div>
            </Section>

            {/* Proof and approval */}
            <Section
                icon={ShieldCheck}
                title="Production Proof"
                subtitle="Review the production preview uploaded by our team"
            >
                <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/20 p-4">
                    <div>
                        <p className="text-xs text-gray-500">Proof Status</p>

                        <p className="mt-2 text-lg font-bold capitalize text-white">
                            {formatStatus(order.proof_status)}
                        </p>
                    </div>

                    <CheckCircle2 size={23} className="text-purple-400" />
                </div>

                {proofPreviewUrl ? (
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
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
                                alt="Production proof"
                                className="max-h-[400px] max-w-full rounded-lg object-contain"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed border-white/10 bg-black/20 p-8 text-center">
                        <ImageIcon size={30} className="mx-auto mb-3 text-gray-600" />

                        <p className="text-sm font-semibold text-gray-300">
                            Proof not uploaded yet
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            Your production proof will appear here when it is ready.
                        </p>
                    </div>
                )}

                <div className="mt-5">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                        Your Feedback
                    </p>

                    <div className="min-h-20 rounded-xl border border-white/[0.07] bg-black/20 p-4">
                        <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                            {order.proof_feedback || "No feedback submitted yet."}
                        </p>
                    </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <CheckCircle2
                        size={19}
                        className={order.proof_approved
                            ? "text-emerald-400"
                            : "text-gray-500"}
                    />

                    <span className="text-sm text-gray-300">
                        {order.proof_approved
                            ? "You approved this proof"
                            : "Proof not approved yet"}
                    </span>
                </div>
            </Section>

            {/* Bottom navigation */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-bold text-white">
                        Digital Heroes
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        Order #{String(order.id).slice(0, 8)}
                    </p>
                </div>

                <button
                    onClick={() => navigate("/dashboard/orders")}
                    className="flex items-center justify-center gap-2 rounded-xl border border-orange-400/20 bg-orange-400/[0.08] px-5 py-3 text-sm font-bold text-orange-300 transition hover:bg-orange-400/15"
                >
                    <ArrowLeft size={16} />
                    Back to My Orders
                </button>
            </div>
        </div>
    );
}

export default CustomerOrderDetails;