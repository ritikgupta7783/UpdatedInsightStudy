import React from "react";
export default function Accordion({ items = [], className = "" }) {
  return <div className={`divide-y divide-border rounded-lg border border-border ${className}`.trim()}>{items.map((item, index) => <details key={item.id ?? item.title ?? index} className="p-4"><summary className="cursor-pointer font-semibold">{item.title}</summary><div className="pt-3 text-muted">{item.content}</div></details>)}</div>;
}
