"use client";

import { useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import { toPng } from "html-to-image";
import type { DesignerState } from "@/types/designer";
import { accentOverlayStyles } from "@/lib/accents";
import { patternBackground } from "@/lib/patterns";

interface PreviewCanvasProps {
  state: DesignerState;
}

export function PreviewCanvas({ state }: PreviewCanvasProps) {
  const previewRef = useRef<HTMLDivElement>(null);

  const backgroundStyles = useMemo(() => patternBackground(state), [state]);
  const accentStyles = useMemo(() => accentOverlayStyles(state), [state]);

  const handleDownload = async () => {
    if (!previewRef.current) return;
    const node = previewRef.current;

    try {
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#f4f7ff"
      });

      const link = document.createElement("a");
      link.download = `shower-curtain-${state.pattern}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Failed to export image", error);
      alert("Could not export preview. Try again or choose a simpler pattern.");
    }
  };

  const shadowStyle: CSSProperties = state.addShadow
    ? {
        position: "absolute",
        bottom: -16,
        left: "10%",
        right: "10%",
        height: 28,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 75%)",
        filter: "blur(6px)",
        opacity: 0.45
      }
    : { display: "none" };

  const labelStyle: CSSProperties = {
    position: "absolute",
    left: "50%",
    bottom: "12%",
    transform: "translateX(-50%)",
    color: state.labelColor,
    fontFamily: state.labelFont,
    fontSize: `${state.labelSize}px`,
    fontWeight: 600,
    letterSpacing: 1.2,
    textTransform: "uppercase"
  };

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <div>
          <h2>Mockup Preview</h2>
          <p>High fidelity render ready for client presentations and storefront mockups.</p>
        </div>
        <button className="primary" onClick={handleDownload}>
          Download PNG
        </button>
      </div>

      <div className="preview-stage">
        <div className="preview-environment">
          <div className="bathroom-wall" />
          <div className="bathroom-tile" />

          <div className="curtain-rod">
            {Array.from({ length: 11 }).map((_, index) => (
              <div key={index} className="rod-ring" />
            ))}
          </div>

          <div className="curtain-drop" ref={previewRef}>
            <div className="curtain-cloth" style={backgroundStyles}>
              <div className="cloth-highlight" />
              <div className="cloth-accent" style={accentStyles} />
              {state.labelText.trim() ? <span style={labelStyle}>{state.labelText}</span> : null}
            </div>
          </div>

          <div className="shadow" style={shadowStyle} />
        </div>
      </div>
    </div>
  );
}
