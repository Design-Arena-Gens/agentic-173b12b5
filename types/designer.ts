export type PatternId = "stripes" | "waves" | "dots" | "plaid" | "solid";
export type AccentStyle = "none" | "border" | "gradient" | "folds";

export interface DesignerState {
  baseColor: string;
  accentColor: string;
  pattern: PatternId;
  patternScale: number;
  patternRotation: number;
  accentStyle: AccentStyle;
  addShadow: boolean;
  labelText: string;
  labelColor: string;
  labelFont: string;
  labelSize: number;
}

export interface PatternDefinition {
  id: PatternId;
  name: string;
  description: string;
  previewGradient: string;
}

export interface AccentDefinition {
  id: AccentStyle;
  name: string;
  description: string;
}
