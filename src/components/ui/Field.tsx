import type { ReactNode } from "react";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Label + control + error message. The control itself is passed as a child
 * and should set id={id}, aria-invalid and aria-describedby={`${id}-error`}.
 */
export function Field({ id, label, required, error, hint, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" className="text-gold-warm">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8rem] font-medium text-[#b4412f]">
          {error}
        </p>
      )}
    </div>
  );
}
