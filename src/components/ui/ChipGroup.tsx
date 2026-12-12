"use client";

type ChipGroupProps<T extends string | number> = {
  label: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  tone?: "forest" | "gold";
  size?: "md" | "sm";
  className?: string;
};

/**
 * A row of toggle chips (filters, quantity presets). Uses aria-pressed
 * buttons so each option is reachable by Tab and announced as a toggle.
 */
export function ChipGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  tone = "forest",
  size = "md",
  className = "",
}: ChipGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`chip ${tone === "gold" ? "chip-gold" : ""} ${size === "sm" ? "chip-sm" : ""}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
