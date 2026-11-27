
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import PageBackground from "../components/PageBackground";
import { useState } from "react";
import ArtworkCanvas from "../components/ArtworkCanvas";

function ProofApproval({
    orderConfiguration,
    artworkElements = [],
    proofChangeRequest,
    setProofChangeRequest,
    onBack,
    onContinue,
}) {
    const navigate = useNavigate();
    const [isApproved, setIsApproved] = useState(false);
    const [requestMessage, setRequestMessage] = useState("");

    const handleRequestChanges = () => {
        if (!requestMessage.trim()) {
            alert("Please describe the changes you want.");
            return;
        }

        setProofChangeRequest(requestMessage.trim());

        if (onBack) {
            onBack();
        }
    };

    if (!orderConfiguration) {
        return (
            <PageBackground>
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-bold">No order found</h2>
                    <button
                        onClick={() => navigate("/")}
                        className="mt-5 text-[#FF642F]"
                    >
                        Back to Home
                    </button>
                </div>
            </PageBackground>
        );
    }

    const [width, height] = [
        orderConfiguration.dimensions?.width || 50,
        orderConfiguration.dimensions?.height || 50,
    ];

    return (
        <PageBackground>
            <div className="mx-auto max-w-5xl">
                <p className="text-xs font-bold tracking-[0.3em] text-[#FF642F]">
                    STEP 04 / 05
                </p>

                <h1 className="mt-3 text-4xl font-bold">
                    Proof Approval
                </h1>

                <p className="mt-3 text-sm text-gray-400">
                    Review your artwork carefully before approving it for production.
                </p>

                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                        <h3 className="mb-5 font-semibold">Artwork Preview</h3>

                        {artworkElements.length > 0 ? (
                            <ArtworkCanvas
                                elements={artworkElements}
                                selectedId={null}
                                setSelectedId={() => { }}
                                updateElement={() => { }}
                                width={width}
                                height={height}
                            />
                        ) : (
                            <div className="flex min-h-[220px] items-center justify-center bg-white">
                                <p className="text-gray-500">No artwork added</p>
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                        <h3 className="mb-5 font-semibold">Order Details</h3>

                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between gap-4">
                                <span className="text-gray-400">Product</span>
                                <span>{orderConfiguration.product?.name}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">Dimensions</span>
                                <span>{width} × {height}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">Quantity</span>
                                <span>{orderConfiguration.quantity}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 space-y-5">

                    {/* Request Changes
                    <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-5">
                        <h3 className="font-semibold text-white">
                            Need any changes?
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                            Tell us what you would like to modify in your artwork.
                        </p>

                        <textarea
                            value={requestMessage}
                            onChange={(e) => setRequestMessage(e.target.value)}
                            placeholder="Describe the changes you need..."
                            rows={3}
                            className="mt-4 w-full rounded-xl border border-white/10 bg-[#101411] p-4 text-sm text-white outline-none transition focus:border-[#FF642F]"
                        />

                        <button
                            onClick={handleRequestChanges}
                            className="mt-3 rounded-lg border border-[#FF642F]/50 px-5 py-3 text-sm font-semibold text-[#FF642F] transition hover:bg-[#FF642F]/10"
                        >
                            Request Changes
                        </button>
                    </div> */}

                    {/* Navigation Buttons */}
                    <div className="flex flex-wrap justify-between gap-4">
                        <button
                            onClick={() =>
                                onBack ? onBack() : navigate("/artwork")
                            }
                            className="flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm"
                        >
                            <ArrowLeft size={17} />
                            Edit Artwork
                        </button>

                        <button
                            onClick={() => {
                                setIsApproved(true);
                                setProofChangeRequest("");

                                if (onContinue) {
                                    onContinue();
                                } else {
                                    navigate("/checkout");
                                }
                            }}
                            className="flex items-center gap-2 rounded-lg bg-[#FF642F] px-6 py-3 text-sm font-bold"
                        >
                            <CheckCircle2 size={18} />
                            Approve & Continue
                            <ArrowRight size={17} />
                        </button>
                    </div>
                </div>
            </div>
        </PageBackground>
    );
}

export default ProofApproval;
