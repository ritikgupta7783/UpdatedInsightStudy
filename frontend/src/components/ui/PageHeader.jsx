import React from "react";
export default function PageHeader({ eyebrow, title, description, actions, className = "" }) {
  return <header className={`mb-8 flex flex-wrap items-end justify-between gap-4 ${className}`.trim()}>
    <div className="min-w-0">{eyebrow && <p className="mb-2 text-sm font-semibold text-primary">{eyebrow}</p>}<h1>{title}</h1>{description && <p className="mt-3 max-w-prose text-muted">{description}</p>}</div>
    {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
  </header>;
}
