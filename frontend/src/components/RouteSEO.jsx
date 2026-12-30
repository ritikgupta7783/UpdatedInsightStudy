import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import routeMeta from "../data/routeMeta.json";

const SITE = "https://www.insightstudy.in";
const defaults = {};

const meta = (selector) => document.head.querySelector(selector);

function setBreadcrumbs(path) {
  document.getElementById("breadcrumbs-ld")?.remove();
  const parts = path.split("/").filter(Boolean);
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
    itemListElement: items.map(([url, name], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: SITE + url,
    })),
  });
  document.head.appendChild(script);
}

// Assigns route-specific metadata after navigation. Page-level SEO components
// can override these values for pages with richer content, such as the blog.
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
    meta('meta[name="robots"]')?.setAttribute("content", "index, follow, max-image-preview:large");
    meta('meta[property="og:type"]')?.setAttribute("content", "website");
    meta('meta[property="og:site_name"]')?.setAttribute("content", "Insight Study");
    meta('meta[property="og:title"]')?.setAttribute("content", title);
    meta('meta[property="og:description"]')?.setAttribute("content", description);
    meta('meta[property="og:url"]')?.setAttribute("content", url);
    meta('meta[name="twitter:title"]')?.setAttribute("content", title);
    meta('meta[name="twitter:description"]')?.setAttribute("content", description);
    meta('link[rel="canonical"]')?.setAttribute("href", url);
    setBreadcrumbs(path);
  }, [pathname]);

  return null;
}
