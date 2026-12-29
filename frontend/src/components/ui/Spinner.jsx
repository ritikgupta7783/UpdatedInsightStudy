import React from "react";
export default function Spinner({ label = "Loading", className = "" }) {
  return <span role="status" aria-label={label} className={`inline-block size-5 animate-spin rounded-full border-2 border-border border-t-primary ${className}`.trim()} />;
}
