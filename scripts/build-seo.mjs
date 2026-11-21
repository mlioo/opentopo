import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(repoRoot, "public");
const siteUrl = (process.env.OPENTOPO_SITE_URL || "https://opentopo.rocks").replace(/\/$/, "");
const crawlerTest = "/googlebot|google-inspectiontool|storebot-google|bingbot|duckduckbot|baiduspider|yandex|slurp|gptbot|oai-searchbot|chatgpt-user|claudebot|claude-searchbot|anthropic-ai|perplexitybot|applebot|amazonbot|facebookexternalhit|twitterbot|linkedinbot|embedly|bytespider|petalbot|semrush|ahrefs|mj12bot|dotbot|sogou|ia_archiver|ccbot|cohere-ai|meta-externalagent|diffbot/i";
const sitePitchEn = "OpenTopo Japan is a GitHub community project.";
const sitePitchJa = "OpenTopo Japan は、GitHubのコミュニティプロジェクトです。";
const cloudflareAnalytics = `<!-- Cloudflare Web Analytics -->
    <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "c9550b0b8a9f4e5cacdba67dae3053d5"}'></script>
    <!-- End Cloudflare Web Analytics -->`;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function jsonScript(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function clean(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function clip(value, max) {
  const text = clean(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

function named(value) {
  const text = clean(value);
  if (!text || text === "?" || text === "？") return "";
  return text;
}

function label(value) {
  const text = clean(value);
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function uniqueTerms(values) {
  const terms = [];
  const seen = new Set();
  for (const value of values) {
    const text = clean(value);
    const key = text.toLowerCase();
    if (!text || seen.has(key)) continue;
    seen.add(key);
    terms.push(text);
  }
  return terms;
}

function pageTitle(area) {
  const en = named(area.nameEn) || named(area.nameJa) || area.id;
  const ja = named(area.nameJa);
  const name = ja && ja !== en ? `${en} (${ja})` : en;
  return `${name} · ${area.prefecture} · OpenTopo Japan`;
}

function pageDescription(area) {
  const en = named(area.nameEn) || named(area.nameJa) || area.id;
  const ja = named(area.nameJa);
  const name = ja && ja !== en ? `${en} (${ja})` : en;
  const rocks = (area.rockTypes ?? []).map(label).filter(Boolean).join(", ");
  const summary = clean(area.summaryEn || area.summary || "");
  const lead = `${name} bouldering in ${area.prefecture}, Japan.`;
  const detail = [rocks && `${rocks}.`, summary].filter(Boolean).join(" ");
  return clip(`${lead} ${detail}`.trim(), 160);
}

function keywordsFor(area, boulders) {
  return uniqueTerms([
    area.nameEn,
    area.nameJa,
    area.prefecture,
    area.region,
    "bouldering",
    "boulder",
    "ボルダー",
    "ボルダリング",
    "外岩",
    "topo",
    "Japan",
    "日本",
    ...(area.rockTypes ?? []),
    ...(area.styles ?? []),
    ...boulders.flatMap((boulder) => [boulder.nameEn, boulder.nameJa])
  ]).slice(0, 40).join(", ");
}

function problemsOf(boulder) {
  return (boulder.problems ?? []).filter((problem) => named(problem.nameEn) || named(problem.nameJa));
}

function factItems(area, problemTotal) {
  const facts = [];
  const rocks = (area.rockTypes ?? []).map(label).filter(Boolean);
  if (rocks.length) facts.push(rocks.join(", "));
  if (area.gradeMin && area.gradeMax) facts.push(`${area.gradeMin}–${area.gradeMax}`);
  if (area.problemsPublished !== false && problemTotal > 0) {
    facts.push(`${problemTotal} ${problemTotal === 1 ? "problem" : "problems"}`);
  }
  if (Number.isFinite(area.approachMinutes)) facts.push(`${area.approachMinutes} min approach`);
  if ((area.season ?? []).length) facts.push(area.season.join(", "));
  return facts;
}

function bilingualLine(en, ja) {
  const primary = named(en) || named(ja);
  const secondary = named(ja);
  if (!primary) return "";
  if (!secondary || secondary === primary) return escapeHtml(primary);
  return `${escapeHtml(primary)} <span lang="ja">${escapeHtml(secondary)}</span>`;
}

function areaArticle(area) {
  const boulders = area.boulders ?? [];
  const publishProblems = area.problemsPublished !== false;
  const problemTotal = boulders.reduce((sum, boulder) => sum + problemsOf(boulder).length, 0);
  const summaryEn = clean(area.summaryEn || area.summary || "");
  const summaryJa = clean(area.summaryJa || "");
  const accessEn = clean(area.accessNoteEn || area.accessNote || "");
  const accessJa = clean(area.accessNoteJa || "");
  const facts = factItems(area, problemTotal).map((fact) => `<span>${escapeHtml(fact)}</span>`).join("");
  const place = [area.prefecture, area.region].filter(Boolean).join(" · ");

  const boulderHtml = publishProblems
    ? boulders.map((boulder) => {
      const problems = problemsOf(boulder);
      const items = problems.map((problem) => {
        const grade = clean(problem.grade);
        return `<li><span>${bilingualLine(problem.nameEn, problem.nameJa)}</span>${grade ? `<span>${escapeHtml(grade)}</span>` : ""}</li>`;
      }).join("");
      const noteEn = clean(boulder.accessNoteEn || "");
      const noteJa = clean(boulder.accessNoteJa || "");
      const closed = boulder.accessStatus && boulder.accessStatus !== "open";
      return `<section class="seo-boulder">
        <h3>${bilingualLine(boulder.nameEn, boulder.nameJa)}</h3>
        ${closed && (noteEn || noteJa) ? `<p>${escapeHtml(noteEn)}</p>${noteJa ? `<p lang="ja">${escapeHtml(noteJa)}</p>` : ""}` : ""}
        ${items ? `<ul class="seo-problems">${items}</ul>` : ""}
      </section>`;
    }).join("")
    : `<p>Problem names for this area are not published on OpenTopo yet.</p>`;

  return `<article class="seo-snapshot">
      <p class="eyebrow">OpenTopo Japan${place ? ` · ${escapeHtml(place)}` : ""}</p>
      <h1>${escapeHtml(named(area.nameEn) || named(area.nameJa) || area.id)}</h1>
      ${named(area.nameJa) ? `<p class="seo-ja" lang="ja">${escapeHtml(area.nameJa)}</p>` : ""}
      ${summaryEn ? `<p class="lede">${escapeHtml(summaryEn)}</p>` : ""}
      ${summaryJa ? `<p lang="ja">${escapeHtml(summaryJa)}</p>` : ""}
      ${facts ? `<div class="seo-facts">${facts}</div>` : ""}
      ${accessEn ? `<p>${escapeHtml(accessEn)}</p>` : ""}
      ${accessJa ? `<p lang="ja">${escapeHtml(accessJa)}</p>` : ""}
      <p class="seo-disclaimer">Climb at your own risk. Confirm current access before visiting. This is a community reference and does not replace a local guidebook.</p>
      <div class="seo-actions">
        <a class="secondary-action" href="/areas/">All areas</a>
        <a class="secondary-action" href="/">Search the map</a>
      </div>
      ${publishProblems ? `<h2>Boulders and problems</h2>${boulderHtml}` : boulderHtml}
    </article>`;
}

function structuredData(area, canonical, description) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: named(area.nameEn) || named(area.nameJa) || area.id,
    url: canonical,
    description,
    isAccessibleForFree: true,
    isPartOf: {
      "@type": "WebSite",
      name: "OpenTopo Japan",
      url: `${siteUrl}/`
    },
    provider: {
      "@type": "Organization",
      name: "OpenTopo Japan",
      url: `${siteUrl}/`,
      description: sitePitchEn
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: area.prefecture || undefined,
      addressCountry: "JP"
    }
  };
  const ja = named(area.nameJa);
  if (ja && ja !== data.name) data.alternateName = ja;
  const hideGeo = ["sensitive", "restricted", "closed"].includes(area.accessStatus);
  if (!hideGeo && Number.isFinite(area.coordinates?.lat) && Number.isFinite(area.coordinates?.lng)) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: area.coordinates.lat,
      longitude: area.coordinates.lng
    };
  }
  return data;
}

function humanRedirect(destination) {
  return `<script>
      (function () {
        var ua = navigator.userAgent || "";
        if (!${crawlerTest}.test(ua)) location.replace(${JSON.stringify(destination)});
      })();
    </script>`;
}

function themeScript() {
  return `<script>
      (function () {
        var stored = localStorage.getItem("opentopo-theme");
        var theme = stored === "light" || stored === "dark"
          ? stored
          : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        document.documentElement.dataset.theme = theme;
      })();
    </script>`;
}

function areaPage(area) {
  const canonical = `${siteUrl}/areas/${area.id}/`;
  const title = pageTitle(area);
  const description = pageDescription(area);
  const boulders = area.boulders ?? [];
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="keywords" content="${escapeHtml(keywordsFor(area, boulders))}">
    <link rel="canonical" href="${canonical}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:type" content="website">
    <script type="application/ld+json">${jsonScript(structuredData(area, canonical, description))}</script>
    ${humanRedirect(`/?area=${area.id}`)}
    ${themeScript()}
    <link rel="stylesheet" href="/src/styles.css">
  </head>
  <body class="area-index-page">
    ${areaArticle(area)}
    ${cloudflareAnalytics}
  </body>
</html>
`;
}

function indexPage(areas) {
  const description = `${sitePitchEn} Browse areas, then open the map.`;
  const keywords = uniqueTerms([
    "bouldering",
    "Japan",
    "ボルダー",
    "ボルダリング",
    "外岩",
    "topo",
    ...areas.flatMap((area) => [area.nameEn, area.nameJa, area.prefecture])
  ]).slice(0, 40).join(", ");
  const groups = new Map();
  for (const area of [...areas].sort((a, b) => clean(a.nameEn).localeCompare(clean(b.nameEn)))) {
    const prefecture = area.prefecture || "Japan";
    if (!groups.has(prefecture)) groups.set(prefecture, []);
    groups.get(prefecture).push(area);
  }
  const sections = [...groups.keys()].sort((a, b) => a.localeCompare(b)).map((prefecture) => {
    const items = groups.get(prefecture).map((area) => {
      const summary = clean(area.summaryEn || area.summary || "");
      const count = area.problemsPublished === false ? "" : (area.loadedProblemCount || area.problemCount || 0);
      const meta = [summary, count ? `${count} problems` : ""].filter(Boolean).join(" · ");
      return `<li>
        <a href="/areas/${area.id}/">${escapeHtml(named(area.nameEn) || area.id)}${named(area.nameJa) ? ` <span lang="ja">${escapeHtml(area.nameJa)}</span>` : ""}</a>
        ${meta ? `<p>${escapeHtml(meta)}</p>` : ""}
      </li>`;
    }).join("");
    return `<section><h2>${escapeHtml(prefecture)}</h2><ul>${items}</ul></section>`;
  }).join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bouldering areas in Japan · OpenTopo Japan</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <link rel="canonical" href="${siteUrl}/areas/">
    <meta property="og:title" content="Bouldering areas in Japan · OpenTopo Japan">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${siteUrl}/areas/">
    <meta property="og:type" content="website">
    ${humanRedirect("/")}
    ${themeScript()}
    <link rel="stylesheet" href="/src/styles.css">
  </head>
  <body class="area-index-page">
    <header class="hero">
      <div class="hero-copy">
        <p class="eyebrow">OpenTopo Japan</p>
        <h1>Bouldering areas in Japan</h1>
        <p class="lede">Community-maintained areas, with English and Japanese names. Open an area for the map, problems, and access notes.</p>
      </div>
      <div class="hero-actions">
        <a class="secondary-action" href="/">Search the map</a>
      </div>
    </header>
    <main class="area-index">
      ${sections}
    </main>
    ${cloudflareAnalytics}
  </body>
</html>
`;
}

function markdownText(value) {
  return clean(value).replaceAll("[", "(").replaceAll("]", ")");
}

function llmsText(areas) {
  const sorted = [...areas].sort((a, b) => clean(a.nameEn).localeCompare(clean(b.nameEn)));
  const areaLines = sorted.map((area) => {
    const en = markdownText(named(area.nameEn) || area.id);
    const ja = markdownText(named(area.nameJa));
    const label = ja && ja !== en ? `${en} (${ja})` : en;
    const summary = markdownText(area.summaryEn || area.summary || "");
    const place = [area.prefecture, area.region].filter(Boolean).join(", ");
    const detail = [place, summary].filter(Boolean).join(". ");
    return `- [${label}](${siteUrl}/areas/${area.id}/): ${detail || "Bouldering area in Japan"}`;
  }).join("\n");

  return `# OpenTopo Japan

> ${sitePitchEn}

${sitePitchJa}

OpenTopo Japan is a GitHub community project. It is a reference for finding areas and access notes, not a replacement for local guidebooks. Climbing is dangerous. Confirm current access before visiting.

## Start here

- [Search and map](${siteUrl}/): Interactive search of bouldering areas in Japan
- [All areas](${siteUrl}/areas/): Directory of areas, with English and Japanese names
- [Outdoor etiquette](${siteUrl}/etiquette.html): Chalk, brushing, wet rock, and Leave No Trace

## Areas

${areaLines}

## License

The code is AGPL-3.0. Area data, photos, and other content are CC BY-NC-SA 4.0. Commercial reuse of the content needs separate permission.
`;
}

function sitemap(areas) {
  const urls = [
    `${siteUrl}/`,
    `${siteUrl}/etiquette.html`,
    `${siteUrl}/areas/`,
    ...areas.map((area) => `${siteUrl}/areas/${area.id}/`)
  ];
  const updated = new Map(areas.map((area) => [area.id, /^\d{4}-\d{2}-\d{2}$/.test(area.updated ?? "") ? area.updated : ""]));
  const body = urls.map((url) => {
    const id = url.match(/\/areas\/([^/]+)\/$/)?.[1];
    const lastmod = id ? updated.get(id) : "";
    return `  <url><loc>${escapeXml(url)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export async function buildSeoPages() {
  const areas = JSON.parse(await readFile(path.join(publicRoot, "data", "areas.json"), "utf8"));
  const safeAreas = areas.filter((area) => /^[a-z0-9-]+$/i.test(area.id));
  const areaRoot = path.join(publicRoot, "areas");

  await rm(areaRoot, { recursive: true, force: true });
  await mkdir(areaRoot, { recursive: true });
  await writeFile(path.join(areaRoot, "index.html"), indexPage(safeAreas));

  for (const area of safeAreas) {
    const dir = path.join(areaRoot, area.id);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), areaPage(area));
  }

  await writeFile(path.join(publicRoot, "sitemap.xml"), sitemap(safeAreas));
  await writeFile(path.join(publicRoot, "llms.txt"), llmsText(safeAreas));
  console.log(`Wrote ${safeAreas.length} area pages, sitemap.xml, and llms.txt`);
}
