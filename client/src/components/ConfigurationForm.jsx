
import { ArrowRight, Check } from "lucide-react";

function ConfigurationForm({
  products,
  selectedProduct,
  handleProductChange,
  configLoading,
  configError,
  configuration,
  optionGroups,
  selectedOptions,
  setSelectedOptions,
  width,
  setWidth,
  height,
  setHeight,
  quantity,
  setQuantity,
  numericQuantity,
  basePrice,
  optionsPrice,
  unitPrice,
  subtotal,
  discountPercentage,
  discountAmount,
  gstRate,
  gstAmount,
  grandTotal,
  handleContinue,
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#1a201c] p-6 shadow-2xl md:p-9">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
            CONFIGURATION STUDIO
          </p>
          <h3 className="mt-2 text-2xl font-semibold">
            Build your order
          </h3>
        </div>

        <span className="rounded-full border border-[#FF642F]/30 bg-[#FF642F]/10 px-3 py-2 text-[10px] font-bold text-[#FF875D]">
          STEP 01 / 03
        </span>
      </div>

      <div className="mt-7 space-y-6">
        {/* PRODUCT SELECTION */}
        <div>
          <label className="mb-3 block text-xs font-bold text-gray-300">
            SELECT PRODUCT
          </label>

          <select
            value={selectedProduct}
            onChange={(e) => handleProductChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#101411] px-4 py-4 text-sm text-white outline-none transition focus:border-[#FF642F]"
          >
            <option value="" disabled>
              Select a product
            </option>

            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>

          {configLoading && (
            <p className="mt-2 text-sm text-gray-400">
              Loading product options...
            </p>
          )}

          {configError && (
            <p className="mt-2 text-sm text-red-500">
              {configError}
            </p>
          )}

          {configuration && configuration.options.length === 0 && (
            <p className="mt-3 text-sm text-gray-400">
              No additional options available for this product.
            </p>
          )}

          {Object.entries(optionGroups).map(([optionName, options]) => (
            <div key={optionName} className="mb-4 mt-5">
              <label className="mb-2 block text-sm font-medium text-white">
                {optionName}
              </label>

              <select
                value={selectedOptions[optionName] || ""}
                onChange={(e) =>
                  setSelectedOptions((prev) => ({
                    ...prev,
                    [optionName]: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-gray-700 bg-[#1B211D] p-3 text-white"
              >
                {options.map((option) => (
                  <option key={option.id} value={option.option_value}>
                    {option.option_value}
                    {Number(option.additional_price) > 0
                      ? ` (+₹${option.additional_price})`
                      : ""}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* DIMENSIONS */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-3 block text-xs font-bold text-gray-300">
              WIDTH (MM)
            </label>
            <input
              type="number"
              min="1"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#101411] px-4 py-4 text-sm text-white outline-none focus:border-[#FF642F]"
            />
          </div>

          <div>
            <label className="mb-3 block text-xs font-bold text-gray-300">
              HEIGHT (MM)
            </label>
            <input
              type="number"
              min="1"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#101411] px-4 py-4 text-sm text-white outline-none focus:border-[#FF642F]"
            />
          </div>
        </div>

        {/* QUANTITY */}
        <div>
          <label className="mb-3 block text-xs font-bold text-gray-300">
            QUANTITY
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#101411] px-4 py-4 text-sm text-white outline-none focus:border-[#FF642F]"
          />
        </div>

        {/* ORDER SUMMARY */}
        <div className="rounded-xl border border-white/10 bg-[#101411] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest text-gray-400">
              ORDER SUMMARY
            </span>
            {!configLoading && configuration && (
              <Check size={17} className="text-[#FF754B]" />
            )}
          </div>

          {configLoading ? (
            <div className="flex items-center justify-center gap-3 py-8">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-500 border-t-[#FF642F]" />
              <span className="text-sm text-gray-400">
                Loading order summary...
              </span>
            </div>
          ) : configuration ? (
            <>
              <p className="mt-4 font-semibold">{selectedProduct}</p>

              <p className="mt-2 text-xs text-gray-400">
                {width || 0} × {height || 0} mm
                <span className="mx-2 text-gray-600">|</span>
                {numericQuantity} units
              </p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Base price / unit</span>
                  <span>₹{basePrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Options / unit</span>
                  <span>₹{optionsPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Unit price</span>
                  <span>₹{unitPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-green-400">
                    Discount ({discountPercentage}%)
                  </span>
                  <span className="text-green-400">
                    -₹{discountAmount.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    GST ({gstRate}%)
                  </span>
                  <span>₹{gstAmount.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-bold">Grand Total</span>
                  <span className="text-2xl font-bold text-[#FF754B]">
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-gray-400">
              Select a product to view the order summary.
            </p>
          )}
        </div>

        {/* CONTINUE BUTTON */}
        <button
          onClick={handleContinue}
          disabled={
            !configuration ||
            configLoading ||
            !width ||
            !height ||
            !quantity ||
            Number(width) <= 0 ||
            Number(height) <= 0 ||
            Number(quantity) <= 0
          }
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF642F] px-5 py-4 text-xs font-bold tracking-widest text-white transition hover:-translate-y-1 hover:bg-[#ff8155] hover:shadow-xl hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          CONTINUE TO CONFIGURE <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default ConfigurationForm;
