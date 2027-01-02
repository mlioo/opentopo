import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(repoRoot, "public");
const siteUrl = (process.env.OPENTOPO_SITE_URL || "https://opentopo.rocks").replace(/\/$/, "");
const sitePitchEn = "OpenTopo Japan is a GitHub community project.";
const sitePitchJa = "OpenTopo Japan は、GitHubのコミュニティプロジェクトです。";
const cloudflareAnalytics = `<!-- Cloudflare Web Analytics -->
    <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "c9550b0b8a9f4e5cacdba67dae3053d5"}'></script>
    <!-- End Cloudflare Web Analytics -->`;

const PREFECTURES_JA = {
  Hokkaido: "北海道",
  Aomori: "青森県",
  Iwate: "岩手県",
  Miyagi: "宮城県",
  Akita: "秋田県",
  Yamagata: "山形県",
  Fukushima: "福島県",
  Ibaraki: "茨城県",
  Tochigi: "栃木県",
  Gunma: "群馬県",
  Saitama: "埼玉県",
  Chiba: "千葉県",
  Tokyo: "東京都",
  Kanagawa: "神奈川県",
  Niigata: "新潟県",
  Toyama: "富山県",
  Ishikawa: "石川県",
  Fukui: "福井県",
  Yamanashi: "山梨県",
  Nagano: "長野県",
  Gifu: "岐阜県",
  Shizuoka: "静岡県",
  Aichi: "愛知県",
  Mie: "三重県",
  Shiga: "滋賀県",
  Kyoto: "京都府",
  Osaka: "大阪府",
  Hyogo: "兵庫県",
  Nara: "奈良県",
  Wakayama: "和歌山県",
  Tottori: "鳥取県",
  Shimane: "島根県",
  Okayama: "岡山県",
  Hiroshima: "広島県",
  Yamaguchi: "山口県",
  Tokushima: "徳島県",
  Kagawa: "香川県",
  Ehime: "愛媛県",
  Kochi: "高知県",
  Fukuoka: "福岡県",
  Saga: "佐賀県",
  Nagasaki: "長崎県",
  Kumamoto: "熊本県",
  Oita: "大分県",
  Miyazaki: "宮崎県",
  Kagoshima: "鹿児島県",
  Okinawa: "沖縄県"
};

const REGIONS_JA = {
  Hokkaido: "北海道",
  Tohoku: "東北",
  Kanto: "関東",
  Chubu: "中部",
  Hokuriku: "北陸",
  Koshinetsu: "甲信越",
  Tokai: "東海",
  Kansai: "関西",
  Kinki: "近畿",
  Chugoku: "中国",
  Shikoku: "四国",
  Kyushu: "九州",
  Okinawa: "沖縄"
};

const ROCKS_JA = {
  granite: "花崗岩",
  chert: "チャート",
  limestone: "石灰岩",
  andesite: "安山岩",
  conglomerate: "礫岩",
  tuff: "凝灰岩",
  sedimentary: "堆積岩",
  volcanic: "火山岩",
  sandstone: "砂岩",
  basalt: "玄武岩",
  schist: "結晶片岩"
};

const SEASONS_JA = {
  spring: "春",
  summer: "夏",
  autumn: "秋",
  winter: "冬"
};

const FEATURED_AREA_IDS = ["dainichi", "kasama", "mitake", "shiobara", "okura", "muguruma"];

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

function searchName(area) {
  const en = named(area.nameEn) || named(area.nameJa) || area.id;
  return en.replace(/boulders$/i, "Boulder");
}

function jaBoulderLabel(area) {
  const name = named(area.nameJa);
  if (!name) return searchName(area);
  if (name.includes("ボルダー")) return name;
  return `${name}ボルダー`;
}

function jaStem(area) {
  const name = named(area.nameJa);
  if (!name) return searchName(area).replace(/\s+boulder$/i, "").trim();
  return name.replace(/(?:ボルダーランド|ボルダリングエリア|ボルダー)$/u, "").trim() || name;
}

function jaPlace(area) {
  const value = clean(area.prefecture);
  if (!value) return "";
  if (PREFECTURES_JA[value]) return PREFECTURES_JA[value];
  if (/[都道府県]$/u.test(value) || value === "北海道") return value;
  return "";
}

function prefectureShort(name) {
  if (!name) return "";
  if (name === "北海道") return name;
  return name.replace(/(都|府|県)$/u, "");
}

function jaRegion(area) {
  return REGIONS_JA[clean(area.region)] || "";
}

function jaRocks(area) {
  return (area.rockTypes ?? []).map((rock) => ROCKS_JA[rock] || "").filter(Boolean);
}

function compareJa(a, b) {
  return a.localeCompare(b, "ja");
}

function withBrand(title) {
  const branded = `${title} · OpenTopo`;
  return Array.from(branded).length <= 60 ? branded : title;
}

function eyebrowJa(area) {
  const where = [jaPlace(area), jaRegion(area)].filter(Boolean).join(" · ");
  return where ? `${where} · ボルダー岩場` : "ボルダー岩場";
}

function introJa(area) {
  const boulder = jaBoulderLabel(area);
  const stem = jaStem(area);
  const place = jaPlace(area) || "日本";
  const rocks = jaRocks(area);
  const detail = area.problemsPublished === false
    ? `${stem}トポでは、アクセスとマナーをまとめています。課題名はまだ公開していません。`
    : `${stem}トポでは、課題、グレード、アプローチ、アクセスを確認できます。`;
  return `${boulder}は${[place, ...rocks, "ボルダー岩場"].filter(Boolean).join("、")}です。${detail}`;
}

function introEn(area) {
  const place = area.prefecture ? `${area.prefecture}, Japan` : "Japan";
  const summary = clean(area.summaryEn || area.summary || "");
  const lead = `${searchName(area)} topo in ${place}.`;
  return [lead, summary].filter(Boolean).join(" ");
}

function pageTitle(area) {
  const en = searchName(area);
  const ja = `${jaBoulderLabel(area)}トポ`;
  const title = en && en !== jaBoulderLabel(area) ? `${en} ${ja}` : ja;
  return withBrand(title);
}

function pageDescription(area) {
  const summaryJa = clean(area.summaryJa || "");
  return clip([introEn(area), introJa(area), summaryJa].filter(Boolean).join(" "), 160);
}

function keywordsFor(area, boulders) {
  const boulder = jaBoulderLabel(area);
  const stem = jaStem(area);
  const place = jaPlace(area);
  const placeShort = prefectureShort(place);
  return uniqueTerms([
    boulder,
    `${stem} ボルダー`,
    `${boulder} トポ`,
    `${stem} トポ`,
    `${stem}トポ`,
    `${stem} 岩場`,
    `${stem}岩場`,
    `${boulder} 岩場`,
    placeShort ? `${placeShort} ボルダー` : "",
    placeShort ? `${placeShort} 岩場` : "",
    placeShort ? `${placeShort} トポ` : "",
    placeShort ? `${placeShort} ボルダー トポ` : "",
    "岩場 トポ",
    "ボルダー トポ",
    "ボルダリング トポ",
    "ボルダリング 岩場",
    "外岩 トポ",
    "外岩 ボルダー",
    "岩場",
    "ボルダー",
    "トポ",
    place,
    jaRegion(area),
    named(area.nameJa),
    searchName(area),
    `${searchName(area)} topo`,
    `${searchName(area)} bouldering`,
    `${searchName(area)} bouldering guide`,
    area.prefecture,
    area.prefecture ? `${area.prefecture} bouldering` : "",
    ...jaRocks(area),
    ...boulders.flatMap((item) => [item.nameJa, item.nameEn])
  ]).slice(0, 40).join(", ");
}

function featuredAreas(areas, count = 3) {
  const byId = new Map(areas.map((area) => [area.id, area]));
  const picked = [];
  for (const id of FEATURED_AREA_IDS) {
    if (byId.has(id)) picked.push(byId.get(id));
  }
  const rest = [...areas].sort((a, b) => compareJa(jaBoulderLabel(a), jaBoulderLabel(b)));
  for (const area of rest) {
    if (picked.length >= count) break;
    if (!picked.some((item) => item.id === area.id)) picked.push(area);
  }
  return picked.slice(0, count);
}

function problemsOf(boulder) {
  return (boulder.problems ?? []).filter((problem) => named(problem.nameEn) || named(problem.nameJa));
}

function factItems(area, problemTotal) {
  const facts = [];
  const rocks = jaRocks(area);
  if (rocks.length) facts.push(rocks.join("・"));
  if (area.gradeMin && area.gradeMax) facts.push(`${area.gradeMin}–${area.gradeMax}`);
  if (area.problemsPublished !== false && problemTotal > 0) facts.push(`課題${problemTotal}`);
  if (Number.isFinite(area.approachMinutes)) facts.push(`アプローチ${area.approachMinutes}分`);
  const seasons = (area.bestSeason?.length ? area.bestSeason : area.season) ?? [];
  const seasonLabels = seasons.map((season) => SEASONS_JA[season] || "").filter(Boolean);
  if (seasonLabels.length) facts.push(area.bestSeason?.length ? `ベストシーズン ${seasonLabels.join("・")}` : seasonLabels.join("・"));
  return facts;
}

function bilingualLine(en, ja) {
  const primary = named(ja) || named(en);
  const secondary = named(en);
  if (!primary) return "";
  if (!secondary || secondary === primary) return escapeHtml(primary);
  return `<span lang="ja">${escapeHtml(primary)}</span> <span lang="en">${escapeHtml(secondary)}</span>`;
}

function areaArticle(area, areas) {
  const boulders = area.boulders ?? [];
  const publishProblems = area.problemsPublished !== false;
  const problemTotal = boulders.reduce((sum, boulder) => sum + problemsOf(boulder).length, 0);
  const summaryJa = clean(area.summaryJa || "");
  const intro = introJa(area);
  const accessEn = clean(area.accessNoteEn || area.accessNote || "");
  const accessJa = clean(area.accessNoteJa || "");
  const facts = factItems(area, problemTotal).map((fact) => `<span>${escapeHtml(fact)}</span>`).join("");
  const boulderLabel = jaBoulderLabel(area);
  const siblings = areas
    .filter((item) => item.id !== area.id && item.prefecture && item.prefecture === area.prefecture)
    .sort((a, b) => compareJa(jaBoulderLabel(a), jaBoulderLabel(b)));
  const siblingItems = siblings.map((item) => `<li><a href="/areas/${item.id}/">${escapeHtml(searchName(item))} ${escapeHtml(jaBoulderLabel(item))}トポ</a></li>`).join("");
  const siblingPlace = prefectureShort(jaPlace(area));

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
        ${closed && (noteEn || noteJa) ? `${noteJa ? `<p lang="ja">${escapeHtml(noteJa)}</p>` : ""}${noteEn ? `<p lang="en">${escapeHtml(noteEn)}</p>` : ""}` : ""}
        ${items ? `<ul class="seo-problems">${items}</ul>` : ""}
      </section>`;
    }).join("")
    : `<p lang="ja">課題名は、まだOpenTopoでは公開していません。</p>`;

  return `<article class="seo-snapshot">
      <nav class="seo-crumb" aria-label="パンくずリスト">
        <a href="/areas/">ボルダー岩場トポ</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">${escapeHtml(boulderLabel)}</span>
      </nav>
      <p class="eyebrow">${escapeHtml(eyebrowJa(area))}</p>
      <h1>${escapeHtml(boulderLabel)}トポ</h1>
      <p class="seo-en-title" lang="en">${escapeHtml(searchName(area))} topo</p>
      <p class="lede" lang="ja">${escapeHtml(intro)}</p>
      ${summaryJa && summaryJa !== intro ? `<p lang="ja">${escapeHtml(summaryJa)}</p>` : ""}
      <p lang="en">${escapeHtml(introEn(area))}</p>
      ${facts ? `<div class="seo-facts">${facts}</div>` : ""}
      ${accessJa ? `<p lang="ja">${escapeHtml(accessJa)}</p>` : ""}
      ${accessEn ? `<p lang="en">${escapeHtml(accessEn)}</p>` : ""}
      <p class="seo-disclaimer" lang="ja">登攀は自己責任です。訪問前に最新のアクセスを確認してください。地域のガイドブックの代わりにはなりません。</p>
      <div class="seo-actions">
        <a class="secondary-action primary-lite" href="/?area=${encodeURIComponent(area.id)}">写真トポを開く · Open interactive topo</a>
        ${(area.references ?? []).filter((item) => item?.url).map((item) => `<a class="secondary-action" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(named(item.nameJa) || named(item.nameEn) || item.url)}</a>`).join("")}
        <a class="secondary-action" href="/areas/">ボルダー岩場トポ一覧</a>
        <a class="secondary-action" href="/">地図から探す</a>
      </div>
      ${publishProblems ? `<h2>ボルダーと課題</h2>${boulderHtml}` : boulderHtml}
      ${siblingItems ? `<h2>${escapeHtml(siblingPlace ? `${siblingPlace}岩場` : "岩場")}</h2><ul class="seo-related">${siblingItems}</ul>` : ""}
      <p><a href="/areas/">日本ボルダー岩場トポ一覧</a></p>
    </article>`;
}

function structuredData(area, canonical, description) {
  const boulder = jaBoulderLabel(area);
  const stem = jaStem(area);
  const data = {
    "@type": "SportsActivityLocation",
    name: boulder,
    url: canonical,
    description,
    inLanguage: "ja",
    isAccessibleForFree: true,
    isPartOf: {
      "@type": "WebSite",
      name: "OpenTopo Japan",
      alternateName: "日本ボルダー岩場トポ",
      url: `${siteUrl}/`
    },
    provider: {
      "@type": "Organization",
      name: "OpenTopo Japan",
      url: `${siteUrl}/`,
      description: sitePitchJa
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: jaPlace(area) || undefined,
      addressCountry: "JP"
    }
  };
  const alternates = uniqueTerms([
    searchName(area),
    named(area.nameEn),
    named(area.nameJa),
    `${stem}岩場`,
    `${stem}トポ`,
    `${boulder}トポ`,
    `${stem} ボルダー`,
    `${stem} 岩場`,
    `${stem} トポ`
  ]).filter((name) => name !== boulder);
  if (alternates.length === 1) data.alternateName = alternates[0];
  else if (alternates.length > 1) data.alternateName = alternates;
  const references = (area.references ?? []).map((item) => item?.url).filter(Boolean);
  if (references.length > 0) data.sameAs = references;
  const hideGeo = ["sensitive", "restricted", "closed"].includes(area.accessStatus);
  if (!hideGeo && Number.isFinite(area.coordinates?.lat) && Number.isFinite(area.coordinates?.lng)) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: area.coordinates.lat,
      longitude: area.coordinates.lng
    };
  }
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ボルダー岩場トポ",
        item: `${siteUrl}/areas/`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: boulder,
        item: canonical
      }
    ]
  };
  return {
    "@context": "https://schema.org",
    "@graph": [data, breadcrumb]
  };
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

function areaPage(area, areas) {
  const canonical = `${siteUrl}/areas/${area.id}/`;
  const title = pageTitle(area);
  const description = pageDescription(area);
  const boulders = area.boulders ?? [];
  return `<!doctype html>
<html lang="ja">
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
    <meta property="og:locale" content="ja_JP">
    <meta property="og:site_name" content="OpenTopo Japan">
    <script type="application/ld+json">${jsonScript(structuredData(area, canonical, description))}</script>
    ${themeScript()}
    <link rel="stylesheet" href="/src/styles.css">
  </head>
  <body class="area-index-page">
    ${areaArticle(area, areas)}
    ${cloudflareAnalytics}
  </body>
</html>
`;
}

function indexPage(areas) {
  const examplesJa = featuredAreas(areas).map(jaBoulderLabel);
  const examplesEn = featuredAreas(areas).map(searchName);
  const description = examplesJa.length
    ? `${examplesJa.join("、")}など、岩場トポ。ボルダー、岩場、課題、グレード、アクセスを県別に確認できます。 ${examplesEn.join(", ")} and other bouldering topos in Japan.`
    : "日本ボルダー岩場とトポ。外岩、課題、グレード、アクセスを県別に確認できます。 Bouldering topos in Japan.";
  const title = "Bouldering topos in Japan 日本ボルダー岩場トポ一覧 | OpenTopo";
  const listed = [...areas].sort((a, b) => compareJa(jaBoulderLabel(a), jaBoulderLabel(b)));
  const keywords = uniqueTerms([
    "岩場",
    "ボルダー",
    "トポ",
    "岩場 トポ",
    "ボルダー トポ",
    "ボルダリング トポ",
    "ボルダリング 岩場",
    "外岩 トポ",
    "外岩 ボルダー",
    "ボルダー岩場",
    ...listed.flatMap((area) => {
      const boulder = jaBoulderLabel(area);
      const stem = jaStem(area);
      const place = prefectureShort(jaPlace(area));
      return [
        boulder,
        `${boulder} トポ`,
        `${stem} 岩場`,
        `${stem} トポ`,
        searchName(area),
        `${searchName(area)} topo`,
        `${searchName(area)} bouldering`,
        place ? `${place} ボルダー` : "",
        place ? `${place} 岩場` : ""
      ];
    })
  ]).slice(0, 80).join(", ");
  const groups = new Map();
  for (const area of listed) {
    const prefecture = jaPlace(area) || "日本";
    if (!groups.has(prefecture)) groups.set(prefecture, []);
    groups.get(prefecture).push(area);
  }
  const sections = [...groups.keys()].sort(compareJa).map((prefecture) => {
    const items = groups.get(prefecture).map((area) => {
      const summary = clean(area.summaryJa || area.summaryEn || area.summary || "");
      const meta = [`${prefectureShort(prefecture) || prefecture}岩場`, searchName(area), summary].filter(Boolean).join(" · ");
      return `<li>
        <a href="/areas/${area.id}/">${escapeHtml(searchName(area))} ${escapeHtml(jaBoulderLabel(area))}トポ</a>
        ${meta ? `<p>${escapeHtml(meta)}</p>` : ""}
      </li>`;
    }).join("");
    return `<section><h2>${escapeHtml(prefectureShort(prefecture) || prefecture)}ボルダー岩場</h2><ul>${items}</ul></section>`;
  }).join("");
  const catalog = listed.map((area) => jaBoulderLabel(area)).join("、");
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "日本ボルダー岩場トポ",
    url: `${siteUrl}/areas/`,
    description,
    inLanguage: "ja",
    isPartOf: {
      "@type": "WebSite",
      name: "OpenTopo Japan",
      url: `${siteUrl}/`
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: listed.map((area, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${searchName(area)} ${jaBoulderLabel(area)}`,
        url: `${siteUrl}/areas/${area.id}/`
      }))
    }
  };

  return `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <link rel="canonical" href="${siteUrl}/areas/">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${siteUrl}/areas/">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="ja_JP">
    <meta property="og:site_name" content="OpenTopo Japan">
    <script type="application/ld+json">${jsonScript(itemList)}</script>
    ${themeScript()}
    <link rel="stylesheet" href="/src/styles.css">
  </head>
  <body class="area-index-page">
    <header class="hero">
      <div class="hero-copy">
        <p class="eyebrow">OpenTopo Japan</p>
        <h1>日本ボルダー岩場トポ</h1>
        <p class="seo-en-title" lang="en">Bouldering topos in Japan</p>
        <p class="lede" lang="ja">岩場とボルダートポを、県ごとにまとめています。外岩、課題、グレード、アクセスを確認できます。</p>
        <p lang="en">Area topos for every published bouldering area, with problems, grades, approach, and access notes.</p>
        <p lang="ja">掲載しているボルダー岩場: ${escapeHtml(catalog)}。</p>
      </div>
      <div class="hero-actions">
        <a class="secondary-action primary-lite" href="/">地図から探す · Open the map</a>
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
  const sorted = [...areas].sort((a, b) => compareJa(jaBoulderLabel(a), jaBoulderLabel(b)));
  const areaLines = sorted.map((area) => {
    const boulder = markdownText(jaBoulderLabel(area));
    const en = markdownText(searchName(area));
    const label = en && en !== boulder ? `${boulder} (${en})` : boulder;
    const place = jaPlace(area);
    const summary = markdownText(area.summaryJa || area.summaryEn || area.summary || "");
    const detail = [`${place || "日本"}ボルダー岩場`, `${jaStem(area)}トポ`, summary].filter(Boolean).join("。");
    return `- [${label}](${siteUrl}/areas/${area.id}/): ${detail}`;
  }).join("\n");

  return `# OpenTopo Japan

> 日本ボルダー岩場公開トポ。岩場、ボルダー、トポをエリアごとにまとめています。

${sitePitchEn}

${sitePitchJa}

OpenTopo Japan is a reference for finding bouldering areas and access notes, not a replacement for local guidebooks. Climbing is dangerous. Confirm current access before visiting.

## Start here

- [地図から探す](${siteUrl}/): 日本ボルダー岩場を検索する
- [ボルダー岩場トポ一覧](${siteUrl}/areas/): 岩場、ボルダー、トポを県別にまとめた一覧
- [外岩マナー](${siteUrl}/etiquette.html): チョーク、ブラッシング、濡れ岩、Leave No Trace

## 岩場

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
    await writeFile(path.join(dir, "index.html"), areaPage(area, safeAreas));
  }

  await writeFile(path.join(publicRoot, "sitemap.xml"), sitemap(safeAreas));
  await writeFile(path.join(publicRoot, "llms.txt"), llmsText(safeAreas));
  console.log(`Wrote ${safeAreas.length} area pages, sitemap.xml, and llms.txt`);
}
