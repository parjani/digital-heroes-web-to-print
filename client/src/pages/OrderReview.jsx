
import { useNavigate } from "react-router-dom";
import ConfigurationReview from "../components/ConfigurationReview";
import PageBackground from "../components/PageBackground";

function OrderReview({ orderConfiguration, onEdit }) {
  const navigate = useNavigate();

  if (!orderConfiguration) {
    return (
      <PageBackground>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <p className="text-gray-300">No order configuration found.</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 rounded-full bg-[#FF642F] px-5 py-3 text-sm font-bold text-white"
            >
              Go back
            </button>
          </div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="text-xs font-bold tracking-[0.3em] text-[#FF642F]">
            DIGITAL HEROES · YOUR ORDER
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Review Configuration
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Check your product details and pricing before creating your artwork.
          </p>
        </div>

        <ConfigurationReview
          orderConfiguration={orderConfiguration}
          onEdit={onEdit}
          onContinue={() => navigate("/artwork")}
        />
      </div>
    </PageBackground>
  );
}

export default OrderReview;


