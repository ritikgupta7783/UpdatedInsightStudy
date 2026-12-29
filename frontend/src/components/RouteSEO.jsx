import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://www.insightstudy.in";
const defaults = {};

const meta = (selector) => document.head.querySelector(selector);

// Gives every route its own canonical URL and restores the default title and
// description left behind by pages that set their own (see PageSEO).
// Must be rendered before <Routes> so that page-level effects run after it.
export default function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    defaults.title ??= document.title;
    defaults.description ??= meta('meta[name="description"]')?.content ?? "";

    const url = SITE + (pathname.replace(/\/+$/, "") || "/");
    document.title = defaults.title;
    meta('meta[name="description"]')?.setAttribute("content", defaults.description);
    meta('meta[name="robots"]')?.setAttribute("content", "index, follow, max-image-preview:large");
    meta('link[rel="canonical"]')?.setAttribute("href", url);
    meta('meta[property="og:url"]')?.setAttribute("content", url);
  }, [pathname]);

  return null;
}
