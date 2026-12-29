import React from "react";
export default function PageLayout({ children, className = "", as: Element = "main", ...props }) {
  return <Element className={`ui-page ${className}`.trim()} {...props}>{children}</Element>;
}
