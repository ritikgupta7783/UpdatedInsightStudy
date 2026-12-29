import React from "react";
const tones = { default: "bg-surface-soft text-primary", success: "bg-success-soft text-success", warning: "bg-warning-soft text-warning", danger: "bg-danger-soft text-danger" };
export default function Badge({ tone = "default", children, className = "" }) {
  return <span className={`ui-badge ${tones[tone] ?? tones.default} ${className}`.trim()}>{children}</span>;
}
