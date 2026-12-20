import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "@/lib/shop";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  /** Used in the accessible names, e.g. "Meridian 38 Ivory". */
  label: string;
  min?: number;
  size?: "sm" | "md";
}

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  size = "md",
}: QuantityStepperProps) {
  const cell = size === "sm" ? "h-9 w-9" : "h-12 w-12";
  return (
    <div
      className="inline-flex items-center border border-input"
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        className={cn(
          cell,
          "inline-flex cursor-pointer items-center justify-center transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35",
        )}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <output
        className={cn(cell, "inline-flex items-center justify-center text-sm tabular-nums")}
        aria-live="polite"
      >
        {value}
      </output>
      <button
        type="button"
        className={cn(
          cell,
          "inline-flex cursor-pointer items-center justify-center transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35",
        )}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
