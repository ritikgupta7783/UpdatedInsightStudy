import React from "react";
export default function Input({ label, id, hint, error, className = "", ...props }) {
  const inputId = id ?? props.name;
  return <div className="grid gap-1.5">{label && <label htmlFor={inputId} className="text-sm font-semibold">{label}</label>}<input id={inputId} className={`ui-input ${className}`.trim()} aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined} {...props}/>{error && <p id={`${inputId}-error`} className="text-sm text-danger">{error}</p>}{!error && hint && <p id={`${inputId}-hint`} className="text-sm text-muted">{hint}</p>}</div>;
}
