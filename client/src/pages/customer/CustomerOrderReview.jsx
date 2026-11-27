import { useNavigate } from "react-router-dom";
import ConfigurationReview from "../../components/ConfigurationReview";
import PageBackground from "../../components/PageBackground";

function CustomerOrderReview({ orderConfiguration }) {
  const navigate = useNavigate();

  if (!orderConfiguration) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-semibold text-white">
          No order configuration found
        </h2>

        <p className="mt-3 text-gray-400">
          Please configure your product first.
        </p>

        <button
          onClick={() => navigate("/dashboard/configure")}
          className="mt-6 rounded-xl bg-[#FF642F] px-6 py-3 font-semibold text-white transition hover:bg-[#ff8055]"
        >
          Configure Product
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
          REVIEW YOUR PROJECT
        </p>

        <h1 className="text-3xl font-semibold text-white md:text-4xl">
          Order Review
        </h1>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          Review your product specifications and pricing before designing
          your artwork.
        </p>
      </div>

      <ConfigurationReview
        orderConfiguration={orderConfiguration}
        onEdit={() => navigate("/dashboard/configure")}
        onContinue={() => navigate("/dashboard/artwork")}
      />
    </div>
  );
}

export default CustomerOrderReview;