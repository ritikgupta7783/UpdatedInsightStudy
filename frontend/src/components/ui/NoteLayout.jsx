import React from "react";
import Breadcrumbs from "./Breadcrumbs.jsx";
import PageHeader from "./PageHeader.jsx";
export default function NoteLayout({ breadcrumbs = [], title, description, children, tableOfContents, className = "" }) {
  return <main className={`ui-page ${className}`.trim()}><Breadcrumbs items={breadcrumbs}/><PageHeader title={title} description={description}/><div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]"><article className="ui-prose min-w-0">{children}</article>{tableOfContents?.length > 0 && <nav aria-label="On this page" className="h-fit rounded-lg border border-border bg-surface p-4"><h2 className="mb-3 text-lg">On this page</h2><ul className="grid gap-2 text-sm">{tableOfContents.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul></nav>}</div></main>;
}
