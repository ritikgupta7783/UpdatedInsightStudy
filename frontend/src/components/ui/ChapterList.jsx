import React from "react";
import { Link } from "react-router-dom";
import Badge from "./Badge.jsx";
export default function ChapterList({ chapters = [], className = "" }) {
  return <ul className={`grid gap-3 ${className}`.trim()}>{chapters.map((chapter, index) => <li key={chapter.id ?? chapter.to ?? chapter.title ?? index} className="ui-card flex flex-wrap items-center justify-between gap-3"><div className="min-w-0"><p className="font-semibold">{chapter.title}</p>{chapter.description && <p className="mt-1 text-sm text-muted">{chapter.description}</p>}</div>{chapter.to ? <Link to={chapter.to} className="ui-btn ui-btn-secondary">Open chapter</Link> : <Badge>{chapter.status ?? "Coming soon"}</Badge>}</li>)}</ul>;
}
