"use client";

import Slider from "@mui/material/Slider";
export default function RangeControl({
  label,
  valueLabel,
  min,
  max,
  step = 1,
  value,
  onChange,
  minLabel,
  maxLabel,
}: {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  minLabel?: string;
  maxLabel?: string;
}) {
  return (
    <div className="editor-range-field">
      <div className="editor-range-heading">
        <span>{label}</span>
        <strong>{valueLabel}</strong>
      </div>
      <Slider
        size="small"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(_, next) => { if (typeof next === "number") onChange(next); }}
        sx={{ color: "var(--admin-green)", "& .MuiSlider-rail": { backgroundColor: "var(--admin-track)", opacity: 1 } }}
      />
      {(minLabel || maxLabel) && (
        <div className="editor-range-labels">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  );
}
