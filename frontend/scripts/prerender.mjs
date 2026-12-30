import fs from "node:fs/promises";
import path from "node:path";
import { PassThrough } from "node:stream";
import React from "react";
import { renderToPipeableStream } from "react-dom/server";
import { createServer } from "vite";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const SITE = "https://www.insightstudy.in";
const ARTICLE_PATH = "/blog/science-backed-study-focus-techniques";
const ARTICLE_TITLE = "How to Study with Deep Focus: 7 Practical Techniques";
const ARTICLE_DESCRIPTION = "Learn how to focus while studying with seven practical techniques, active recall, spaced revision, distraction control and a simple 90-minute study routine.";

const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;",
}[char]));

function renderMarkup(element, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    let markup = "";
    let settled = false;
    const stream = new PassThrough();
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        controller.abort();
        reject(new Error("Timed out while rendering route"));
      }
    }, timeoutMs);

    stream.setEncoding("utf8");
    stream.on("data", (chunk) => { markup += chunk; });
    stream.on("end", () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(markup);
    });
    stream.on("error", (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(error);
    });

    const controller = renderToPipeableStream(element, {
      onAllReady() {
        controller.pipe(stream);
      },
      onShellError(error) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(error);
      },
      onError(error) {
        console.error("React prerender warning:", error.message);
      },
    });
  });
}

function metadataFor(route, routeMeta) {
  if (route === ARTICLE_PATH) {
    return {
      title: ARTICLE_TITLE + " | Insight Study",
      description: ARTICLE_DESCRIPTION,
      type: "article",
    };
  }
  const [title, description] = routeMeta[route] ?? [];
  return {
    title: (title || "Insight Study") + (title ? " | Insight Study" : ""),
    description: description || "Explore learning resources, coding interview preparation and exam study material on Insight Study.",
    type: route === "/blog" ? "website" : "website",
  };
}

function addHeadMetadata(html, route, metadata) {
  const url = SITE + (route === "/" ? "/" : route);
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonical = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  const tags = [
    `<meta name="description" content="${description}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<meta property="og:type" content="${metadata.type}" />`,
    '<meta property="og:site_name" content="Insight Study" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    canonical,
  ].join("\n    ");

  let result = html.replace(/<title>.*?<\/title>/s, `<title>${title}</title>`);
  result = result
    .replace(/<meta\s+name=["'](?:description|robots|twitter:card|twitter:title|twitter:description)["'][^>]*>/gi, "")
    .replace(/<meta\s+property=["'](?:og:type|og:site_name|og:title|og:description|og:url)["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "");
  result = result.replace("</head>", `    ${tags}\n  </head>`);
  if (route === ARTICLE_PATH) {
    const data = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: ARTICLE_TITLE,
      description: ARTICLE_DESCRIPTION,
      datePublished: "2026-12-30",
      dateModified: "2026-12-30",
      author: { "@type": "Organization", name: "Insight Study", url: SITE },
      publisher: { "@type": "Organization", name: "Insight Study", url: SITE },
      mainEntityOfPage: url,
      articleSection: "Study Skills",
      inLanguage: "en",
    };
    result = result.replace("</head>", `    <script type="application/ld+json">${JSON.stringify(data)}</script>\n  </head>`);
  }
  return result;
}

async function main() {
  const routeMeta = JSON.parse(await fs.readFile(path.join(ROOT, "src/data/routeMeta.json"), "utf8"));
  const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
  const vite = await createServer({
    configFile: path.join(ROOT, "vite.config.js"),
    server: { middlewareMode: true, hmr: false },
    // Without "module-sync", Vite picks React Router's CommonJS build and named imports fail.
    ssr: { resolve: { externalConditions: ["node", "module-sync"] } },
    appType: "custom",
  });
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const { MemoryRouter } = await import("react-router-dom");
  const routes = [...new Set(["/", ...Object.keys(routeMeta), ARTICLE_PATH])];
  let rendered = 0;
  const failed = [];

  for (const route of routes) {
    try {
      const markup = await renderMarkup(
        React.createElement(MemoryRouter, { initialEntries: [route] },
          React.createElement(App)
        )
      );
      if (!markup.trim()) throw new Error("Rendered route has empty HTML");
      const html = addHeadMetadata(template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`), route, metadataFor(route, routeMeta));
      const output = route === "/"
        ? path.join(DIST, "index.html")
        : path.join(DIST, route.replace(/^\//, ""), "index.html");
      await fs.mkdir(path.dirname(output), { recursive: true });
      await fs.writeFile(output, html);
      rendered += 1;
    } catch (error) {
      failed.push({ route, error: error.message });
      console.warn(`Skipped prerender for ${route}: ${error.message}`);
    }
  }

  await vite.close();
  console.log(`Prerendered ${rendered}/${routes.length} routes.`);
  if (!rendered || !routes.includes(ARTICLE_PATH) || failed.some(({ route }) => route === ARTICLE_PATH)) {
    throw new Error("The blog article was not prerendered; refusing to finish the build.");
  }
}

// Exit explicitly: an open dev-server handle would otherwise hang the deployment.
main().then(
  () => process.exit(0),
  (error) => {
    console.error(error);
    process.exit(1);
  },
);
