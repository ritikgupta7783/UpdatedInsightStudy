import React from "react";
export default function Tabs({ items = [], value, onChange, label = "Sections", className = "" }) {
  return <div role="tablist" aria-label={label} className={`flex flex-wrap gap-2 ${className}`.trim()}>{items.map(item => <button key={item.value} type="button" role="tab" aria-selected={value === item.value} onClick={() => onChange?.(item.value)} className={`ui-btn ${value === item.value ? "ui-btn-primary" : "ui-btn-secondary"}`}>{item.label}</button>)}</div>;
}
