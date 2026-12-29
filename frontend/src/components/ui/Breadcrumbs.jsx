import React from "react";
import { Link } from "react-router-dom";
export default function Breadcrumbs({ items = [], className = "" }) {
  return <nav aria-label="Breadcrumb" className={`mb-5 ${className}`.trim()}><ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
    {items.map((item, index) => <li key={item.label ?? index} className="flex items-center gap-2">{index > 0 && <span aria-hidden="true">/</span>}{item.to && index < items.length - 1 ? <Link to={item.to} className="hover:underline">{item.label}</Link> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}</li>)}
  </ol></nav>;
}
