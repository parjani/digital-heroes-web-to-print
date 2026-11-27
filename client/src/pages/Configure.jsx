
import ConfigurationForm from "../components/ConfigurationForm";

function Configure({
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
    <main className="min-h-screen bg-[#080808] px-4 pb-20 pt-32 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#FF642F]">
            Customise your product
          </p>

          <h1 className="text-3xl font-bold sm:text-5xl">
            Configure Your Order
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Choose your product, set your dimensions, select the options,
            and get your estimated price instantly.
          </p>
        </div>

        <ConfigurationForm
          products={products}
          selectedProduct={selectedProduct}
          handleProductChange={handleProductChange}
          configLoading={configLoading}
          configError={configError}
          configuration={configuration}
          optionGroups={optionGroups}
          selectedOptions={selectedOptions}
          setSelectedOptions={setSelectedOptions}
          width={width}
          setWidth={setWidth}
          height={height}
          setHeight={setHeight}
          quantity={quantity}
          setQuantity={setQuantity}
          numericQuantity={numericQuantity}
          basePrice={basePrice}
          optionsPrice={optionsPrice}
          unitPrice={unitPrice}
          subtotal={subtotal}
          discountPercentage={discountPercentage}
          discountAmount={discountAmount}
          gstRate={gstRate}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          handleContinue={handleContinue}
        />
      </div>
    </main>
  );
}

export default Configure;
