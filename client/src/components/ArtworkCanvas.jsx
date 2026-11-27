
import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect, Text, Image as KonvaImage, Transformer } from "react-konva";

// Load uploaded images for the Konva canvas
function CanvasImage({ src, ...props }) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (!src) return;

    const img = new window.Image();
    img.onload = () => setImage(img);
    img.src = src;

    return () => {
      img.onload = null;
    };
  }, [src]);

  if (!image) return null;

  return <KonvaImage image={image} {...props} />;
}

function ArtworkCanvas({
  elements = [],
  selectedId,
  setSelectedId,
  updateElement,
  width = 50,
  height = 50,
}) {
  const transformerRef = useRef(null);
  const nodeRefs = useRef({});

  // Keep the canvas proportional to the selected product dimensions
  const maxWidth = 600;
  const maxHeight = 420;
  const scale = Math.min(maxWidth / width, maxHeight / height);

  const canvasWidth = Math.max(1, width * scale);
  const canvasHeight = Math.max(1, height * scale);

  // Attach the Transformer to the selected element
  useEffect(() => {
    const transformer = transformerRef.current;
    const selectedNode = nodeRefs.current[selectedId];

    if (transformer && selectedNode) {
      transformer.nodes([selectedNode]);
    } else if (transformer) {
      transformer.nodes([]);
    }

    transformer?.getLayer()?.batchDraw();
  }, [selectedId, elements]);

  const handleTransformEnd = (element) => {
    const node = nodeRefs.current[element.id];

    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    updateElement(element.id, {
      x: node.x(),
      y: node.y(),
      width: Math.max(20, node.width() * scaleX),
      height: Math.max(20, node.height() * scaleY),
      rotation: node.rotation(),
    });

    // Reset scale because the new dimensions are saved
    node.scaleX(1);
    node.scaleY(1);
  };

  return (
    <div className="flex min-h-[350px] items-center justify-center overflow-auto rounded-lg bg-[#252C27] p-4">
      <Stage
        width={canvasWidth}
        height={canvasHeight}
        onMouseDown={(event) => {
          if (event.target === event.target.getStage()) {
            setSelectedId(null);
          }
        }}
        onTouchStart={(event) => {
          if (event.target === event.target.getStage()) {
            setSelectedId(null);
          }
        }}
      >
        <Layer>
          {/* Printable area */}
          <Rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill="white"
            stroke="#FF642F"
            strokeWidth={2}
            dash={[8, 5]}
            listening={false}
          />

          {elements.map((element) => {
            const commonProps = {
              key: element.id,
              ref: (node) => {
                if (node) {
                  nodeRefs.current[element.id] = node;
                } else {
                  delete nodeRefs.current[element.id];
                }
              },
              x: element.x,
              y: element.y,
              rotation: element.rotation || 0,
              draggable: true,
              dragBoundFunc: (position) => ({
                x: Math.max(
                  0,
                  Math.min(position.x, canvasWidth - (element.width || 20))
                ),
                y: Math.max(
                  0,
                  Math.min(position.y, canvasHeight - (element.height || 20))
                ),
              }),
              onClick: () => setSelectedId(element.id),
              onTap: () => setSelectedId(element.id),
              onDragEnd: (event) => {
                updateElement(element.id, {
                  x: event.target.x(),
                  y: event.target.y(),
                });
              },
              onTransformEnd: () => handleTransformEnd(element),
            };

            if (element.type === "text") {
              return (
                <Text
                  {...commonProps}
                  text={element.text || ""}
                  width={element.width || 180}
                  height={element.height || 50}
                  fontSize={element.fontSize || 24}
                  fontFamily={element.fontFamily || "Arial"}
                  fill={element.color || "#000000"}
                  fontStyle={element.fontStyle || "bold"}
                  wrap="word"
                />
              );
            }

            if (element.type === "image") {
              return (
                <CanvasImage
                  {...commonProps}
                  src={element.src}
                  width={element.width || 120}
                  height={element.height || 120}
                />
              );
            }

            return null;
          })}

          <Transformer
            ref={transformerRef}
            rotateEnabled
            keepRatio={false}
            enabledAnchors={[
              "top-left",
              "top-right",
              "bottom-left",
              "bottom-right",
              "middle-left",
              "middle-right",
              "top-center",
              "bottom-center",
            ]}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20 || newBox.height < 20) {
                return oldBox;
              }

              if (
                newBox.x < 0 ||
                newBox.y < 0 ||
                newBox.x + newBox.width > canvasWidth ||
                newBox.y + newBox.height > canvasHeight
              ) {
                return oldBox;
              }

              return newBox;
            }}
          />
        </Layer>
      </Stage>
    </div>
  );
}

export default ArtworkCanvas;
