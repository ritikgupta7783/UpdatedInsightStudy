import React from "react";
export default function EmptyState({ title = "Nothing here yet", description, action, className = "" }) {
  return <div className={`rounded-lg border border-dashed border-border bg-surface p-8 text-center ${className}`.trim()}><h2>{title}</h2>{description && <p className="mx-auto mt-2 max-w-prose text-muted">{description}</p>}{action && <div className="mt-5">{action}</div>}</div>;
}
