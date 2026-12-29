import React from "react";
export default function Card({ title, description, children, className = "", ...props }) {
  return <section className={`ui-card ${className}`.trim()} {...props}>{title && <h2 className="mb-2">{title}</h2>}{description && <p className="mb-4 text-muted">{description}</p>}{children}</section>;
}
