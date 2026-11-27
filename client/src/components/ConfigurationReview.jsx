
import { ArrowLeft, ArrowRight } from "lucide-react";

function ConfigurationReview({
  orderConfiguration,
  onEdit,
  onContinue,
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#1a201c] p-6 shadow-2xl md:p-9">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
            CONFIGURATION STUDIO
          </p>
          <h3 className="mt-2 text-2xl font-semibold">
            Review your order
          </h3>
        </div>

        <span className="rounded-full border border-[#FF642F]/30 bg-[#FF642F]/10 px-3 py-2 text-[10px] font-bold text-[#FF875D]">
          STEP 02 / 03
        </span>
      </div>

      <div className="mt-7 space-y-6">
        <div className="rounded-xl border border-white/10 bg-[#101411] p-5">
          <p className="text-xs font-bold tracking-widest text-gray-400">
            PRODUCT DETAILS
          </p>

          <h4 className="mt-4 text-xl font-semibold">
            {orderConfiguration.product.name}
          </h4>

          <p className="mt-2 text-sm text-gray-400">
            {orderConfiguration.dimensions.width} ×{" "}
            {orderConfiguration.dimensions.height} mm
            <span className="mx-2">|</span>
            {orderConfiguration.quantity} units
          </p>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="mb-3 text-xs font-bold tracking-widest text-gray-400">
              SELECTED OPTIONS
            </p>

            {orderConfiguration.selectedOptions.length > 0 ? (
              orderConfiguration.selectedOptions.map((option) => (
                <div
                  key={option.name}
                  className="flex justify-between gap-4 py-2 text-sm"
                >
                  <span className="text-gray-400">{option.name}</span>
                  <span className="text-white">{option.value}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">
                No additional options selected.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101411] p-5">
          <p className="text-xs font-bold tracking-widest text-gray-400">
            PRICE SUMMARY
          </p>

          <div className="mt-4 flex justify-between text-sm">
            <span className="text-gray-400">Base price / unit</span>
            <span>₹{orderConfiguration.pricing.basePrice.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-400">Options / unit</span>
            <span>₹{orderConfiguration.pricing.optionsPrice.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-400">Subtotal</span>
            <span>₹{orderConfiguration.pricing.subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-green-400">
              Discount ({orderConfiguration.pricing.discountPercentage}%)
            </span>
            <span className="text-green-400">
              -₹{orderConfiguration.pricing.discountAmount.toFixed(2)}
            </span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-400">
              GST ({orderConfiguration.pricing.gstRate}%)
            </span>
            <span>₹{orderConfiguration.pricing.gstAmount.toFixed(2)}</span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-bold">Grand Total</span>
            <span className="text-2xl font-bold text-[#FF754B]">
              ₹{orderConfiguration.pricing.grandTotal.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 px-5 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white/10"
        >
          <ArrowLeft size={17} />
          EDIT CONFIGURATION
        </button>

        <button
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF642F] px-5 py-4 text-xs font-bold tracking-widest text-white transition hover:-translate-y-1 hover:bg-[#ff8155]"
        >
          CONTINUE TO ARTWORK
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default ConfigurationReview;
