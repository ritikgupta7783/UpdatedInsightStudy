import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import routeMeta from "../data/routeMeta.json";

const SITE = "https://www.insightstudy.in";
const defaults = {};

const meta = (selector) => document.head.querySelector(selector);

function setBreadcrumbs(path) {
  document.getElementById("breadcrumbs-ld")?.remove();
  const parts = path.split("/").filter(Boolean);
  // Only parent paths that are real pages belong in the trail.
  const trail = parts
    .map((_, index) => "/" + parts.slice(0, index + 1).join("/"))
    .filter((url) => routeMeta[url]);
  if (!routeMeta[path]) return;

  const items = [["/", "Home"], ...trail.map((url) => [url, routeMeta[url][0]])];
  const script = document.createElement("script");
  script.id = "breadcrumbs-ld";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([url, name], index) => ({ "@type": "ListItem", position: index + 1, name, item: SITE + url })),
  });
  document.head.appendChild(script);
}

// Gives every route its own title, description, canonical URL and breadcrumb data.
// Pages can still override these (see PageSEO).
// Must be rendered before <Routes> so that page-level effects run after it.
export default function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    defaults.title ??= document.title;
    defaults.description ??= meta('meta[name="description"]')?.content ?? "";

    const path = decodeURIComponent(pathname).replace(/\/+$/, "") || "/";
    const url = SITE + encodeURI(path);
    const [name, summary] = routeMeta[path] ?? [];
    const title = name ? `${name} | Insight Study` : defaults.title;
    const description = summary ?? defaults.description;
    document.title = title;
    meta('meta[name="description"]')?.setAttribute("content", description);
    meta('meta[property="og:title"]')?.setAttribute("content", title);
    meta('meta[property="og:description"]')?.setAttribute("content", description);
    meta('meta[name="robots"]')?.setAttribute("content", "index, follow, max-image-preview:large");
    meta('link[rel="canonical"]')?.setAttribute("href", url);
    meta('meta[property="og:url"]')?.setAttribute("content", url);
    setBreadcrumbs(path);
  }, [pathname]);

  return null;
}
