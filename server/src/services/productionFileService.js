
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
// Calculate the exact canvas dimensions used by ArtworkCanvas
const getCanvasDimensions = (width, height) => {
    const maxWidth = 600;
    const maxHeight = 420;

    const scale = Math.min(
        maxWidth / width,
        maxHeight / height
    );

    return {
        canvasWidth: Math.max(1, width * scale),
        canvasHeight: Math.max(1, height * scale),
    };
};

// Convert designer pixels into physical millimetres
const pixelsToMm = (pixels, productDimensionMm, canvasDimensionPx) => {
    return (pixels / canvasDimensionPx) * productDimensionMm;
};


const mmToPoints = (mm) => {
    return (mm * 72) / 25.4;
};

// Convert designer pixels directly into PDF points
const pixelsToPoints = (
    pixels,
    productDimensionMm,
    canvasDimensionPx
) => {
    const mm = pixelsToMm(
        pixels,
        productDimensionMm,
        canvasDimensionPx
    );

    return mmToPoints(mm);
};


const validateProductionArtwork = (order) => {
    if (!order) {
        throw new Error("Order data is required");
    }

    const width = Number(order.dimensions?.width);
    const height = Number(order.dimensions?.height);

    if (
        !Number.isFinite(width) ||
        !Number.isFinite(height) ||
        width <= 0 ||
        height <= 0
    ) {
        throw new Error("Invalid product dimensions");
    }

    if (!Array.isArray(order.artwork_elements)) {
        throw new Error("Artwork elements must be an array");
    }

    const { canvasWidth, canvasHeight } =
        getCanvasDimensions(width, height);

    for (const element of order.artwork_elements) {
        if (!element || typeof element !== "object") {
            throw new Error("Invalid artwork element");
        }

        if (!["text", "image"].includes(element.type)) {
            throw new Error("Unsupported artwork element type");
        }

        const x = Number(element.x);
        const y = Number(element.y);
        const elementWidth = Number(element.width);
        const elementHeight = Number(element.height);
        const rotation = Number(element.rotation ?? 0);

        if (
            !Number.isFinite(x) ||
            !Number.isFinite(y)
        ) {
            throw new Error("Invalid artwork element position");
        }

        if (
            !Number.isFinite(elementWidth) ||
            !Number.isFinite(elementHeight) ||
            elementWidth <= 0 ||
            elementHeight <= 0
        ) {
            throw new Error("Invalid artwork element dimensions");
        }

        if (!Number.isFinite(rotation)) {
            throw new Error("Invalid artwork rotation");
        }

        // Check whether the element stays inside the canvas.
        if (
            x < 0 ||
            y < 0 ||
            x + elementWidth > canvasWidth ||
            y + elementHeight > canvasHeight
        ) {
            throw new Error(
                "Artwork element is outside the product canvas"
            );
        }

        if (element.type === "text") {
            if (
                typeof element.text !== "string" ||
                !element.text.trim()
            ) {
                throw new Error("Artwork text is required");
            }

            const fontSize = Number(element.fontSize ?? 24);

            if (!Number.isFinite(fontSize) || fontSize <= 0) {
                throw new Error("Invalid artwork font size");
            }

            if (
                element.color &&
                !/^#[0-9a-fA-F]{6}$/.test(element.color)
            ) {
                throw new Error("Invalid artwork text color");
            }
        }

        if (element.type === "image") {
            if (!element.src) {
                throw new Error("Artwork image source is missing");
            }

            // Validate the image data URL and image format.
            imageDataUrlToBuffer(element.src);
        }
    }

    return { width, height };
};



const imageDataUrlToBuffer = (src) => {
    if (typeof src !== "string") {
        throw new Error("Invalid image source");
    }

    const match = src.match(
        /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/
    );

    if (!match) {
        throw new Error(
            "Production PDF supports PNG and JPEG images only"
        );
    }

    const imageType = match[1];
    const base64Data = match[2];

    const buffer = Buffer.from(base64Data, "base64");

    // Reject empty or incorrectly encoded image data.
    if (
        buffer.length === 0 ||
        buffer.toString("base64") !== base64Data
    ) {
        throw new Error("Invalid image Base64 data");
    }

    // Check PNG file signature.
    if (imageType === "png") {
        const isPng =
            buffer.length >= 8 &&
            buffer.subarray(0, 8).equals(
                Buffer.from([
                    0x89, 0x50, 0x4E, 0x47,
                    0x0D, 0x0A, 0x1A, 0x0A,
                ])
            );

        if (!isPng) {
            throw new Error("Invalid PNG image data");
        }
    }

    // Check JPEG file signature.
    if (imageType === "jpeg") {
        const isJpeg =
            buffer.length >= 3 &&
            buffer[0] === 0xFF &&
            buffer[1] === 0xD8 &&
            buffer[2] === 0xFF;

        if (!isJpeg) {
            throw new Error("Invalid JPEG image data");
        }
    }

    return buffer;
};


const generateProductionPdf = (order, outputPath) => {
    return new Promise((resolve, reject) => {
        try {
            const { width, height } = validateProductionArtwork(order);

            const bleed = Number(order.bleed_mm ?? 3);

            if (!Number.isFinite(bleed) || bleed < 0) {
                throw new Error("Invalid product bleed value");
            }

            const { canvasWidth, canvasHeight } =
                getCanvasDimensions(width, height);

            const pageWidth = mmToPoints(width + bleed * 2);
            const pageHeight = mmToPoints(height + bleed * 2);

            const bleedPoints = mmToPoints(bleed);

            const outputDirectory = path.dirname(outputPath);

            fs.mkdirSync(outputDirectory, { recursive: true });

            const doc = new PDFDocument({
                size: [pageWidth, pageHeight],
                margin: 0,
                autoFirstPage: true,
            });

            const stream = fs.createWriteStream(outputPath);

            stream.on("finish", () => resolve(outputPath));
            stream.on("error", reject);

            doc.on("error", reject);

            doc.pipe(stream);

            order.artwork_elements.forEach((element) => {
                const x = pixelsToPoints(
                    Number(element.x),
                    width,
                    canvasWidth
                );

                const y = pixelsToPoints(
                    Number(element.y),
                    height,
                    canvasHeight
                );

                const elementWidth = pixelsToPoints(
                    Number(element.width),
                    width,
                    canvasWidth
                );

                const elementHeight = pixelsToPoints(
                    Number(element.height),
                    height,
                    canvasHeight
                );

                doc.save();

                doc.translate(
                    x + bleedPoints + elementWidth / 2,
                    y + bleedPoints + elementHeight / 2
                );

                doc.rotate(Number(element.rotation) || 0);

                if (element.type === "text") {
                    const fontSize = pixelsToPoints(
                        Number(element.fontSize) || 24,
                        width,
                        canvasWidth
                    );

                    const fontFamily = element.fontFamily || "Arial";
                    const fontStyle = element.fontStyle || "normal";

                    let font = "Helvetica";

                    if (fontFamily === "Times New Roman" || fontFamily === "Georgia") {
                        font = fontStyle.includes("bold")
                            ? "Times-Bold"
                            : "Times-Roman";
                    } else if (fontFamily === "Courier New") {
                        font = fontStyle.includes("bold")
                            ? "Courier-Bold"
                            : "Courier";
                    } else {
                        font = fontStyle.includes("bold")
                            ? "Helvetica-Bold"
                            : "Helvetica";
                    }

                    if (fontStyle.includes("italic")) {
                        if (font === "Times-Bold") {
                            font = "Times-BoldItalic";
                        } else if (font === "Times-Roman") {
                            font = "Times-Italic";
                        } else if (font === "Helvetica-Bold") {
                            font = "Helvetica-BoldOblique";
                        } else if (font === "Helvetica") {
                            font = "Helvetica-Oblique";
                        } else if (font === "Courier-Bold") {
                            font = "Courier-BoldOblique";
                        } else if (font === "Courier") {
                            font = "Courier-Oblique";
                        }
                    }

                    doc
                        .font(font)
                        .fontSize(fontSize)
                        .fillColor(element.color || "#000000")
                        .text(
                            element.text || "",
                            -elementWidth / 2,
                            -elementHeight / 2,
                            {
                                width: elementWidth,
                                height: elementHeight,
                                lineBreak: true,
                            }
                        );
                }

                if (element.type === "image") {
                    const imageBuffer = imageDataUrlToBuffer(element.src);

                    doc.image(
                        imageBuffer,
                        -elementWidth / 2,
                        -elementHeight / 2,
                        {
                            width: elementWidth,
                            height: elementHeight,
                        }
                    );
                }

                doc.restore();
            });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};


module.exports = {
    getCanvasDimensions,
    pixelsToMm,
    mmToPoints,
    pixelsToPoints,
    validateProductionArtwork,
    imageDataUrlToBuffer,
    generateProductionPdf
};
