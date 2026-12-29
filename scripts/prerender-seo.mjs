/**
 * Generates static index.html per main route so Google Search Console
 * sees unique title, description, and canonical for each page (SPA fix).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer, loadEnv } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const SITE_URL = "https://atechleb.com";
const SITE_NAME = "A TECH";

const MAIN_PAGES = [
  {
    segment: "about",
    path: "/about",
    title: "About A TECH",
    description:
      "Learn about A TECH, a software company specializing in Laravel, React, Next.js development, enterprise systems, and IT consulting.",
  },
  {
    segment: "projects",
    path: "/projects",
    title: "Our Projects",
    description:
      "Explore A TECH projects: web applications, mobile apps, ERP systems, and custom software built for growing businesses.",
  },
  {
    segment: "services",
    path: "/services",
    title: "Technology Services",
    description:
      "Explore A TECH services: web development, AI solutions, custom software, ERP, POS, mobile apps, SaaS, UI/UX, API integration, and IT consulting.",
  },
  {
    segment: "software",
    path: "/software",
    title: "Custom Software Development",
    description:
      "Custom software, business platforms, ERP and POS systems, mobile apps, dashboards, APIs, and workflow automation designed by A TECH.",
  },
  {
    segment: "industries",
    path: "/industries",
    title: "Digital Solutions by Industry",
    description:
      "Explore how A TECH approaches software and digital products for retail, professional services, hospitality, logistics, healthcare operations, and education.",
  },
  {
    segment: "faqs",
    path: "/faqs",
    title: "FAQs",
    description:
      "Frequently asked questions about A TECH software development, web design, AI solutions, ERP, POS, and support services.",
  },
  {
    segment: "contact",
    path: "/contact",
    title: "Contact A TECH",
    description:
      "Contact A TECH for software development, website design, AI automation, and enterprise technology consulting.",
  },
  {
    segment: "login",
    path: "/login",
    title: "Login",
    description: "Sign in to your A TECH account to access your dashboard and saved projects.",
  },
];

function buildTitle(pageTitle) {
  return `${pageTitle} | ${SITE_NAME}`;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function injectPageMeta(html, page) {
  const fullTitle = buildTitle(page.title);
  const canonical = `${SITE_URL}${page.path}`;
  const description = escapeHtml(page.description);

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}" />`
  );
  return out;
}

const templatePath = path.join(distDir, "index.html");
const spaPath = path.join(distDir, "spa.html");
if (!fs.existsSync(templatePath)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const template = fs.readFileSync(fs.existsSync(spaPath) ? spaPath : templatePath, "utf8");
fs.writeFileSync(spaPath, template);

for (const page of MAIN_PAGES) {
  const pageDir = path.join(distDir, page.segment);
  fs.mkdirSync(pageDir, { recursive: true });
  const html = injectPageMeta(template, page);
  fs.writeFileSync(path.join(pageDir, "index.html"), html);
  console.log(`Prerendered SEO: ${page.path}`);
}

// Give the homepage its first CMS content before the browser makes live API requests.
const env = loadEnv("production", path.dirname(distDir), "VITE_");
const apiBase = (env.VITE_API_BASE_URL || "https://admin.atechleb.com").replace(/\/$/, "");
const fallback = JSON.parse(fs.readFileSync(path.join(distDir, "content", "home.json"), "utf8"));
let homeSnapshot = { sections: [{ payload: fallback }] };
try {
  const response = await fetch(`${apiBase}/api/v1/pages/home`, { signal: AbortSignal.timeout(2500) });
  if (response.ok) {
    const page = await response.json();
    if (Array.isArray(page.sections) && page.sections.length > 0) homeSnapshot = { sections: page.sections };
  }
} catch {
  // Offline builds use the same fallback content as the browser.
}
const safeSnapshot = JSON.stringify(homeSnapshot).replace(/</g, "\\u003c");
process.env.NODE_ENV ||= "production";
const vite = await createServer({
  configFile: false,
  mode: "production",
  root: path.dirname(distDir),
  resolve: { alias: { "@": path.join(path.dirname(distDir), "src") } },
  esbuild: { jsx: "automatic", jsxDev: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false },
});
try {
  const { renderHome } = await vite.ssrLoadModule("/scripts/render-home.tsx");
  const homeHtml = await renderHome(safeSnapshot);
  const homeScript = '<script>if(!/^\\/(home\\/?)?$/.test(location.pathname.toLowerCase())){const root=document.getElementById("root");root.replaceChildren();root.removeAttribute("data-prerendered")}</script>';
  const html = template
    .replace('</head>', () => `  <script type="application/json" id="home-content-snapshot">${safeSnapshot}</script>\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${homeHtml}</div>${homeScript}`);
  fs.writeFileSync(templatePath, html);
} finally {
  await vite.close();
}

console.log("SEO prerender complete.");
