"use client";

import { useState } from "react";
import "./page.css";
import type { DesignerState } from "@/types/designer";
import { ControlPanel } from "@/components/ControlPanel";
import { PreviewCanvas } from "@/components/PreviewCanvas";
import { FONT_OPTIONS } from "@/lib/fonts";

const DEFAULT_STATE: DesignerState = {
  baseColor: "#94a3b8",
  accentColor: "#6366f1",
  pattern: "waves",
  patternScale: 90,
  patternRotation: 10,
  accentStyle: "gradient",
  addShadow: true,
  labelText: "SEASIDE TRANQUILITY",
  labelColor: "#f8fafc",
  labelFont: FONT_OPTIONS[0].value,
  labelSize: 28
};

export default function HomePage() {
  const [state, setState] = useState<DesignerState>(DEFAULT_STATE);

  const handleChange = <K extends keyof DesignerState>(key: K, value: DesignerState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main className="main">
      <ControlPanel state={state} onChange={handleChange} />
      <PreviewCanvas state={state} />
    </main>
  );
}
