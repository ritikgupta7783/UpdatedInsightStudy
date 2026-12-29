import React, { useEffect } from "react";
export default function Modal({ open, onClose, title, children, className = "" }) {
  useEffect(() => { if (!open) return undefined; const handleKeyDown = event => { if (event.key === "Escape") onClose?.(); }; window.addEventListener("keydown", handleKeyDown); return () => window.removeEventListener("keydown", handleKeyDown); }, [open, onClose]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[100] grid place-items-center bg-text/50 p-4" onMouseDown={event => { if (event.target === event.currentTarget) onClose?.(); }}><section role="dialog" aria-modal="true" aria-labelledby="ui-modal-title" className={`w-full max-w-lg rounded-lg bg-surface p-6 shadow-overlay ${className}`.trim()}><div className="mb-4 flex items-start justify-between gap-4"><h2 id="ui-modal-title">{title}</h2><button type="button" onClick={onClose} aria-label="Close dialog" className="ui-btn ui-btn-secondary">Close</button></div>{children}</section></div>;
}
