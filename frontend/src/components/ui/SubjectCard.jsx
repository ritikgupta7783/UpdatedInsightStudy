import React from "react";
import { Link } from "react-router-dom";
import Badge from "./Badge.jsx";
export default function SubjectCard({ title, description, to, status, icon, className = "" }) {
  const content = <><div className="flex items-start justify-between gap-3"><h2 className="text-xl">{title}</h2>{icon}</div>{description && <p className="mt-2 text-sm text-muted">{description}</p>}{status && <div className="mt-4"><Badge>{status}</Badge></div>}</>;
  return to ? <Link to={to} className={`ui-card block text-text no-underline transition hover:border-primary ${className}`.trim()}>{content}</Link> : <article className={`ui-card ${className}`.trim()}>{content}</article>;
}
