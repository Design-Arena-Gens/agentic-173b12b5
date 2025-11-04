"use client";

import type { DesignerState } from "@/types/designer";
import { PATTERN_LIBRARY } from "@/lib/patterns";
import { ACCENT_LIBRARY } from "@/lib/accents";
import { FONT_OPTIONS } from "@/lib/fonts";

interface ControlPanelProps {
  state: DesignerState;
  onChange: <K extends keyof DesignerState>(key: K, value: DesignerState[K]) => void;
}

export function ControlPanel({ state, onChange }: ControlPanelProps) {
  return (
    <aside className="control-panel">
      <header className="panel-header">
        <h1>Shower Curtain Mockup Designer</h1>
        <p>
          Experiment with patterns, colors, and finishing touches. Easily export a presentation-ready mockup in seconds.
        </p>
      </header>

      <section className="panel-section">
        <h2>Palette</h2>
        <div className="field-group">
          <label>Base Color</label>
          <div className="color-control">
            <input
              type="color"
              value={state.baseColor}
              onChange={(event) => onChange("baseColor", event.target.value)}
            />
            <input
              type="text"
              className="color-code"
              value={state.baseColor}
              onChange={(event) => onChange("baseColor", event.target.value)}
            />
          </div>
        </div>
        <div className="field-group">
          <label>Accent Color</label>
          <div className="color-control">
            <input
              type="color"
              value={state.accentColor}
              onChange={(event) => onChange("accentColor", event.target.value)}
            />
            <input
              type="text"
              className="color-code"
              value={state.accentColor}
              onChange={(event) => onChange("accentColor", event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="panel-section">
        <h2>Pattern</h2>
        <div className="pattern-grid">
          {PATTERN_LIBRARY.map((pattern) => {
            const active = pattern.id === state.pattern;
            return (
              <button
                key={pattern.id}
                className={`pattern-card${active ? " active" : ""}`}
                style={{ background: pattern.previewGradient }}
                onClick={() => onChange("pattern", pattern.id)}
              >
                <span>{pattern.name}</span>
              </button>
            );
          })}
        </div>

        <div className="field-group">
          <label>Pattern Scale</label>
          <input
            type="range"
            min={20}
            max={180}
            value={state.patternScale}
            onChange={(event) => onChange("patternScale", Number(event.target.value))}
          />
        </div>
        <div className="field-group">
          <label>Pattern Rotation</label>
          <input
            type="range"
            min={-90}
            max={90}
            value={state.patternRotation}
            onChange={(event) => onChange("patternRotation", Number(event.target.value))}
          />
        </div>
      </section>

      <section className="panel-section">
        <h2>Accents</h2>
        <div className="accent-options">
          {ACCENT_LIBRARY.map((accent) => (
            <label key={accent.id} className={`radio-tile${state.accentStyle === accent.id ? " selected" : ""}`}>
              <input
                type="radio"
                name="accent-style"
                value={accent.id}
                checked={state.accentStyle === accent.id}
                onChange={() => onChange("accentStyle", accent.id)}
              />
              <div>
                <strong>{accent.name}</strong>
                <p>{accent.description}</p>
              </div>
            </label>
          ))}
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={state.addShadow}
            onChange={(event) => onChange("addShadow", event.target.checked)}
          />
          <span>Floor shadow for realism</span>
        </label>
      </section>

      <section className="panel-section">
        <h2>Branding</h2>
        <div className="field-group">
          <label>Collection / Label</label>
          <input
            type="text"
            value={state.labelText}
            placeholder="Minimal Spa Collection"
            onChange={(event) => onChange("labelText", event.target.value)}
          />
        </div>
        <div className="field-grid">
          <div className="field-group">
            <label>Label Color</label>
            <input
              type="color"
              value={state.labelColor}
              onChange={(event) => onChange("labelColor", event.target.value)}
            />
          </div>
          <div className="field-group">
            <label>Font Style</label>
            <select
              value={state.labelFont}
              onChange={(event) => onChange("labelFont", event.target.value)}
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field-group">
            <label>Size</label>
            <input
              type="range"
              min={16}
              max={48}
              value={state.labelSize}
              onChange={(event) => onChange("labelSize", Number(event.target.value))}
            />
          </div>
        </div>
      </section>

      <footer className="panel-footer">
        <p>Export at 2× resolution. Perfect for product listings, catalogs, and client approvals.</p>
      </footer>
    </aside>
  );
}
