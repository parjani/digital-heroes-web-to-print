
import { useLocation } from "react-router-dom";
import ConfigurationForm from "../../components/ConfigurationForm";
import { useEffect, useRef } from "react";

function CustomerConfigure({
    selectedProduct,
    handleProductChange,
    configLoading,
    configError,
    configuration,
    products = [],
    optionGroups = {},
    selectedOptions = {},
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
    artworkElements,
    setArtworkElements,
    setEditingSavedDesignId,
    setEditingSavedDesignName,

}) {
    const location = useLocation();
    const reorderProcessed = useRef(false);
    const browseProductProcessed = useRef(false);

    useEffect(() => {
        const productName = location.state?.selectedProduct;

        if (productName && !browseProductProcessed.current) {
            browseProductProcessed.current = true;

            handleProductChange(productName);
        }
    }, [location.state, handleProductChange]);

    useEffect(() => {
        const previousOrder = location.state?.reorderOrder;

        if (previousOrder && !reorderProcessed.current) {
            reorderProcessed.current = true;

            handleProductChange(previousOrder.product_name, previousOrder);

            // Restore complete artwork if available
            if (Array.isArray(previousOrder.artwork_elements)) {
                setArtworkElements(previousOrder.artwork_elements);
            } else {
                // Support older orders that stored only text and one image
                const restoredElements = [];

                if (previousOrder.artwork_text) {
                    restoredElements.push({
                        id: crypto.randomUUID(),
                        type: "text",
                        text: previousOrder.artwork_text,
                        x: 30,
                        y: 30,
                        width: 180,
                        height: 50,
                        fontSize: 24,
                        fontFamily: "Arial",
                        color: "#000000",
                        fontStyle: "bold",
                        rotation: 0,
                    });
                }

                if (previousOrder.artwork_image_url) {
                    restoredElements.push({
                        id: crypto.randomUUID(),
                        type: "image",
                        src: previousOrder.artwork_image_url,
                        x: 40,
                        y: 100,
                        width: 120,
                        height: 120,
                        rotation: 0,
                    });
                }

                setArtworkElements(restoredElements);
            }

            setEditingSavedDesignId(previousOrder.id);
            setEditingSavedDesignName(previousOrder.name || "");
        }
    }, [
        location.state,
        handleProductChange,
        setArtworkElements,
        setEditingSavedDesignId,
        setEditingSavedDesignName,
    ]);

    return (
        <div className="space-y-8">
            <div>
                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#FF754B]">
                    CREATE SOMETHING EXTRAORDINARY
                </p>

                <h1 className="text-3xl font-semibold text-white md:text-4xl">
                    Configure & Order
                </h1>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                    Select your product, customise its specifications
                    and calculate your order price.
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
                handleContinue={() =>
                    handleContinue("/dashboard/order-review")
                }
            />
        </div>
    );
}

export default CustomerConfigure;
