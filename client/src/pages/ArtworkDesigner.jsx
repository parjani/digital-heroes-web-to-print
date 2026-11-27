
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Type,
  Trash2,
  Bookmark,
  LoaderCircle,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Palette,
} from "lucide-react";

import {
  createSavedDesign,
  updateSavedDesign,
} from "../services/savedDesignService";

import PageBackground from "../components/PageBackground";
import ArtworkCanvas from "../components/ArtworkCanvas";

function ArtworkDesigner({
  orderConfiguration,
  artworkElements,
  setArtworkElements,
  onBack,
  onContinue,
  savedDesignId,
  savedDesignName,
}) {
  const editorRef = useRef(null);

  const productName =
    typeof orderConfiguration?.product === "object"
      ? orderConfiguration.product?.name
      : orderConfiguration?.product;

  const width = orderConfiguration?.dimensions?.width || 50;
  const height = orderConfiguration?.dimensions?.height || 50;
  const quantity = orderConfiguration?.quantity || 0;

  const [isFullScreen, setIsFullScreen] = useState(false);

  const [designName, setDesignName] = useState(savedDesignName || "");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  // Initialize canvas with existing artwork
  const elements = artworkElements || [];

  const [selectedId, setSelectedId] = useState(null);

  const selectedElement = elements.find(
    (element) => element.id === selectedId
  );

  // Listen for browser fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullScreen(
        document.fullscreenElement === editorRef.current
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  // Enter fullscreen
  const enterFullScreen = async () => {
    try {
      if (editorRef.current?.requestFullscreen) {
        await editorRef.current.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to enter fullscreen:", error);
      alert("Unable to open fullscreen mode.");
    }
  };

  // Exit fullscreen
  const exitFullScreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Unable to exit fullscreen:", error);
    }
  };

  // Keep existing proof and checkout props updated


  // Add text
  const addText = () => {
    const newElement = {
      id: crypto.randomUUID(),
      type: "text",
      text: "Your Text",
      x: 30,
      y: 30,
      width: 180,
      height: 50,
      fontSize: 24,
      fontFamily: "Arial",
      color: "#000000",
      fontStyle: "bold",
      rotation: 0,
    };

    setArtworkElements((prev) => [...prev, newElement]);
    setSelectedId(newElement.id);
  };

  // Upload multiple images
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || []);

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        alert(`${file.name} is not a valid image.`);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is larger than 5 MB.`);
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        const newElement = {
          id: crypto.randomUUID(),
          type: "image",
          src: reader.result,
          x: 40,
          y: 40,
          width: 120,
          height: 120,
          rotation: 0,
        };

        setArtworkElements((prev) => [...prev, newElement]);
        setSelectedId(newElement.id);
      };

      reader.readAsDataURL(file);
    });

    event.target.value = "";
  };

  // Update selected element
  const updateElement = (id, changes) => {
    setArtworkElements((prev) =>
      prev.map((element) =>
        element.id === id
          ? { ...element, ...changes }
          : element
      )
    );
  };

  // Delete selected element
  const deleteSelectedElement = () => {
    if (!selectedId) return;

    setArtworkElements((prev) =>
      prev.filter((element) => element.id !== selectedId)
    );

    setSelectedId(null);
  };

  // Save design
  const handleSaveDesign = async () => {
    if (!designName.trim()) {
      setSaveError("Please enter a name for your design.");
      setSaveMessage("");
      return;
    }

    if (!orderConfiguration) {
      setSaveError("Please configure a product before saving.");
      return;
    }

    try {
      setSaving(true);
      setSaveError("");
      setSaveMessage("");

      const product = orderConfiguration.product;

      const textElements = elements.filter(
        (element) => element.type === "text"
      );

      const combinedText = textElements
        .map((element) => element.text)
        .filter(Boolean)
        .join(" ");

      const firstImage = elements.find(
        (element) => element.type === "image"
      );

      const designData = {
        name: designName.trim(),
        product_id:
          typeof product === "object" ? product?.id : null,
        product_name: productName,
        dimensions: orderConfiguration.dimensions || {},
        quantity,
        selected_options:
          orderConfiguration.selectedOptions || {},
        artwork_text: combinedText,
        artwork_image_url: firstImage?.src || null,
      };

      if (savedDesignId) {
        await updateSavedDesign(savedDesignId, designData);
        setSaveMessage("Your saved design has been updated!");
      } else {
        await createSavedDesign(designData);
        setSaveMessage("Your design has been saved successfully!");
      }

      setDesignName("");
    } catch (error) {
      console.error("Save design error:", error);

      setSaveError(
        error.response?.data?.message ||
        error.message ||
        "Unable to save your design."
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    setDesignName(savedDesignName || "");
  }, [savedDesignName]);

  return (
    <PageBackground>
      <div
        ref={editorRef}
        className={`w-full border border-white/10 bg-[#1B211D] ${isFullScreen
          ? "h-screen overflow-y-auto rounded-none p-4 sm:p-6"
          : "rounded-2xl p-6"
          }`}
      >
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#FF642F]">
              STEP 03 / 03
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Artwork Designer
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Create your artwork for printing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#FF642F]/10 px-3 py-2 text-sm font-semibold text-[#FF642F]">
              Design Studio
            </span>

            {!isFullScreen ? (
              <button
                onClick={enterFullScreen}
                className="flex items-center gap-2 rounded-lg bg-[#FF642F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E95322]"
              >
                <Maximize2 size={17} />
                Full Screen
              </button>
            ) : (
              <button
                onClick={exitFullScreen}
                className="flex items-center gap-2 rounded-lg border border-[#FF642F] bg-[#FF642F]/10 px-4 py-2.5 text-sm font-semibold text-[#FF754B] hover:bg-[#FF642F] hover:text-white"
              >
                <Minimize2 size={17} />
                Exit Full Screen
              </button>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div className="mb-5 grid grid-cols-1 gap-3 rounded-xl border border-[#303832] bg-[#101411] p-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500">Product</p>
            <p className="mt-1 font-semibold text-white">
              {productName || "Selected Product"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Dimensions</p>
            <p className="mt-1 font-semibold text-white">
              {width} × {height}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Quantity</p>
            <p className="mt-1 font-semibold text-white">
              {quantity}
            </p>
          </div>
        </div>

        {/* Top Toolbar */}
        <div className="mb-5 rounded-xl border border-[#303832] bg-[#101411] p-3">
          <div className="flex flex-wrap items-center gap-3">

            {/* Add Text */}
            <button
              onClick={addText}
              className="flex items-center gap-2 rounded-lg bg-[#FF642F]/10 px-4 py-2.5 text-sm font-semibold text-[#FF754B] hover:bg-[#FF642F] hover:text-white"
            >
              <Type size={17} />
              Add Text
            </button>

            {/* Upload Images */}
            <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#FF642F]/10 px-4 py-2.5 text-sm font-semibold text-[#FF754B] hover:bg-[#FF642F] hover:text-white">
              <ImagePlus size={17} />
              Upload Image

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <div className="h-8 w-px bg-[#303832]" />

            {/* Selected Text Properties */}
            {selectedElement?.type === "text" && (
              <>
                <input
                  type="text"
                  value={selectedElement.text}
                  onChange={(event) =>
                    updateElement(selectedId, {
                      text: event.target.value,
                    })
                  }
                  placeholder="Enter text"
                  className="w-full min-w-[140px] flex-1 rounded-lg border border-[#303832] bg-[#1B211D] px-3 py-2 text-sm text-white outline-none focus:border-[#FF642F] sm:w-auto"
                />

                <select
                  value={selectedElement.fontFamily}
                  onChange={(event) =>
                    updateElement(selectedId, {
                      fontFamily: event.target.value,
                    })
                  }
                  className="rounded-lg border border-[#303832] bg-[#1B211D] px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="Arial">Arial</option>
                  <option value="Verdana">Verdana</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                </select>

                <input
                  type="number"
                  min="8"
                  max="150"
                  value={selectedElement.fontSize}
                  onChange={(event) =>
                    updateElement(selectedId, {
                      fontSize: Math.max(
                        8,
                        Math.min(
                          150,
                          Number(event.target.value) || 8
                        )
                      ),
                    })
                  }
                  className="w-20 rounded-lg border border-[#303832] bg-[#1B211D] px-3 py-2 text-sm text-white outline-none"
                  title="Font size"
                />

                <div className="flex items-center gap-2 rounded-lg border border-[#303832] bg-[#1B211D] px-3 py-1.5">
                  <Palette size={16} className="text-gray-400" />
                  <input
                    type="color"
                    value={selectedElement.color}
                    onChange={(event) =>
                      updateElement(selectedId, {
                        color: event.target.value,
                      })
                    }
                    className="h-7 w-8 cursor-pointer bg-transparent"
                    title="Text colour"
                  />
                </div>

                <select
                  value={selectedElement.fontStyle}
                  onChange={(event) =>
                    updateElement(selectedId, {
                      fontStyle: event.target.value,
                    })
                  }
                  className="rounded-lg border border-[#303832] bg-[#1B211D] px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
                  <option value="italic">Italic</option>
                  <option value="bold italic">Bold Italic</option>
                </select>
              </>
            )}

            {selectedElement?.type === "image" && (
              <span className="text-sm text-gray-400">
                Image selected — drag, resize or rotate on canvas.
              </span>
            )}

            {!selectedElement && (
              <span className="text-sm text-gray-500">
                Select a text or image to edit its properties.
              </span>
            )}

            {/* Delete */}
            {selectedElement && (
              <button
                onClick={deleteSelectedElement}
                className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/20"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
          </div>

          {/* Element Selector */}
          {elements.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#303832] pt-3">
              <span className="mr-1 text-xs font-semibold text-gray-500">
                ELEMENTS:
              </span>

              {elements.map((element, index) => (
                <button
                  key={element.id}
                  onClick={() => setSelectedId(element.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs ${selectedId === element.id
                    ? "border-[#FF642F] bg-[#FF642F]/10 text-[#FF754B]"
                    : "border-[#303832] text-gray-300 hover:bg-[#252C27]"
                    }`}
                >
                  {element.type === "text" ? (
                    <Type size={13} />
                  ) : (
                    <ImagePlus size={13} />
                  )}

                  {element.type === "text"
                    ? element.text || `Text ${index + 1}`
                    : `Image ${index + 1}`}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Canvas */}
        <div className="rounded-xl border border-[#303832] bg-[#101411] p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-white">
              Design Canvas
            </h3>

            <span className="text-xs text-gray-500">
              {elements.length} element(s)
            </span>
          </div>

          <ArtworkCanvas
            elements={elements}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            updateElement={updateElement}
            width={width}
            height={height}
          />

          <p className="mt-3 text-center text-xs text-gray-500">
            Dashed border represents the printable area. Keep your artwork inside it.
          </p>
        </div>

        {/* Save Design */}
        <div className="mt-5 rounded-xl border border-[#303832] bg-[#101411] p-4">
          <div className="flex items-center gap-2">
            <Bookmark size={18} className="text-[#FF754B]" />

            <h3 className="font-semibold text-white">
              Save Your Design
            </h3>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={designName}
              onChange={(event) => {
                setDesignName(event.target.value);
                setSaveError("");
                setSaveMessage("");
              }}
              placeholder="Enter a name for your design"
              className="min-w-0 flex-1 rounded-lg border border-[#303832] bg-[#1B211D] px-4 py-3 text-sm text-white outline-none focus:border-[#FF642F]"
            />

            <button
              onClick={handleSaveDesign}
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#FF642F]/40 bg-[#FF642F]/10 px-5 py-3 text-sm font-semibold text-[#FF754B] hover:bg-[#FF642F] hover:text-white disabled:opacity-50"
            >
              {saving ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Bookmark size={17} />
              )}

              {saving
                ? "Saving..."
                : savedDesignId
                  ? "Update Design"
                  : "Save Design"}
            </button>
          </div>

          {saveMessage && (
            <p className="mt-3 flex items-center gap-2 text-sm text-green-400">
              <CheckCircle2 size={16} />
              {saveMessage}
            </p>
          )}

          {saveError && (
            <p className="mt-3 text-sm text-red-400">
              {saveError}
            </p>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-5 flex flex-col-reverse justify-between gap-3 sm:flex-row">
          <button
            onClick={onBack}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#303832] px-5 py-3 text-sm font-semibold text-gray-300 hover:bg-[#252C27]"
          >
            <ArrowLeft size={17} />
            Back to Configuration
          </button>

          <button
            onClick={onContinue}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#FF642F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E95322]"
          >
            Continue
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </PageBackground>
  );
}

export default ArtworkDesigner;
