const fallbackAreas = [
  {
    id: "mitake",
    nameJa: "御岳ボルダー",
    nameEn: "Mitake Boulders",
    prefecture: "Tokyo",
    region: "Kanto",
    accessStatus: "open",
    season: ["autumn", "winter", "spring"],
    bestSeason: ["autumn", "winter"],
    coordinates: { lat: 35.8017, lng: 139.1838 },
    approachMinutes: 10,
    trainFriendly: true,
    parking: "limited",
    toilets: true,
    styles: ["technical", "river blocs", "classic"],
    gradeMin: "6級",
    gradeMax: "三段",
    problemCount: 269,
    updated: "2026-05-12",
    summary: "Polished riverside chert with powerful, technical climbing.",
    summaryEn: "Polished riverside chert with powerful, technical climbing.",
    summaryJa: "磨き込まれた河原のチャート。パワーと技術が求められるラインが多い。",
    accessNote: "Keep noise low, pack out trash, and respect seasonal river conditions.",
    rules: ["No night climbing", "Keep noise low", "Pack out trash", "Respect river conditions"],
    boulders: [
      {
        id: "ninja-iwa",
        nameJa: "忍者岩",
        nameEn: "Ninja Iwa",
        photos: [
          {
            id: "ninja-iwa-main",
            src: "assets/areas/mitake/boulders/ninja-iwa/main.jpg",
            caption: "Main face of 忍者岩. Lines are stored as percentage coordinates so they scale with the photo."
          },
          {
            id: "ninja-iwa-side",
            src: "assets/areas/mitake/boulders/ninja-iwa/side.jpg",
            caption: "Side face of 忍者岩 with スノボリ and 蟹魚/ハイギョ."
          }
        ],
        problems: [
          {
            id: "ninja-gaeshi",
            nameJa: "忍者返し",
            nameEn: "Ninja-gaeshi",
            grade: "1級",
            style: "technical face",
            landing: "uneven",
            photoId: "ninja-iwa-main",
            line: [[45, 91], [49, 76], [54, 61], [62, 48], [70, 35], [78, 20]]
          },
          {
            id: "mami-iwa-center",
            nameJa: "マミ岩中央",
            nameEn: "Mami-iwa Center",
            grade: "4級",
            style: "face",
            landing: "flat",
            photoId: "ninja-iwa-main",
            line: [[31, 92], [34, 76], [38, 61], [42, 45], [45, 28]]
          },
          {
            id: "right-arete-project",
            nameJa: "右カンテ",
            nameEn: "Right Arete",
            grade: "2級",
            style: "arete",
            landing: "pads needed",
            photoId: "ninja-iwa-main",
            line: [[82, 91], [84, 75], [86, 58], [88, 40], [88, 23]]
          },
          {
            id: "sunobori",
            nameJa: "スノボリ",
            nameEn: "Sunobori",
            grade: "2級",
            style: "mantle",
            landing: "flat",
            photoId: "ninja-iwa-side",
            startHolds: [[42, 82]],
            line: [[42, 82], [45, 68], [48, 55], [51, 42], [54, 28]]
          },
          {
            id: "haigyo",
            nameJa: "蟹魚",
            nameEn: "Haigyo",
            grade: "1段",
            style: "compression",
            landing: "pads needed",
            photoId: "ninja-iwa-side",
            startHolds: [[66, 83], [70, 83]],
            line: [[68, 83], [69, 68], [71, 54], [73, 40], [76, 26]]
          }
        ]
      },
      {
        id: "dead-end-boulder",
        nameJa: "デッドエンド岩",
        nameEn: "Dead End Boulder",
        map: { x: 58, y: 47 },
        photos: [
          {
            id: "dead-end-main",
            src: "assets/areas/mitake/boulders/dead-end/main.jpg",
            caption: "Main face of デッドエンド岩. Prototype line data is stored as percentage coordinates."
          }
        ],
        problems: [
          {
            id: "dead-end",
            nameJa: "デッド・エンド",
            nameEn: "Dead End",
            grade: "1級",
            style: "power",
            landing: "flat",
            photoId: "dead-end-main",
            startHolds: [[36, 88], [40, 88]],
            restrictedHolds: [[47, 63], [54, 50]],
            restrictionNote: "The chalked rail left of the main seam is off for this line.",
            line: [[38, 88], [39, 74], [42, 61], [47, 48], [52, 35], [57, 21]]
          },
          {
            id: "dead-end-left",
            nameJa: "デッドエンド左",
            nameEn: "Dead End Left",
            grade: "3級",
            style: "face",
            landing: "flat",
            photoId: "dead-end-main",
            startHolds: [[24, 89]],
            line: [[24, 89], [26, 75], [29, 61], [33, 48], [37, 35], [41, 23]]
          },
          {
            id: "dead-end-center",
            nameJa: "デッドエンド中央",
            nameEn: "Dead End Center",
            grade: "2級",
            style: "technical face",
            landing: "flat",
            photoId: "dead-end-main",
            startHolds: [[48, 89], [52, 89]],
            restrictedHolds: [[57, 60]],
            restrictionNote: "Avoid the large sidepull scar right of the center seam.",
            line: [[50, 89], [50, 75], [52, 62], [55, 49], [59, 36], [64, 24]]
          },
          {
            id: "dead-end-right",
            nameJa: "デッドエンド右",
            nameEn: "Dead End Right",
            grade: "4級",
            style: "arete",
            landing: "pads needed",
            photoId: "dead-end-main",
            startHolds: [[75, 90]],
            line: [[75, 90], [75, 76], [76, 62], [78, 49], [81, 36], [84, 24]]
          }
        ]
      }
    ],
    problems: [
      { id: "ninja-gaeshi", nameJa: "忍者返し", nameEn: "Ninja-gaeshi", grade: "1級", style: "technical face", landing: "uneven" },
      { id: "sunobori", nameJa: "スノボリ", nameEn: "Sunobori", grade: "2級", style: "mantle", landing: "flat" },
      { id: "haigyo", nameJa: "蟹魚", nameEn: "Haigyo", grade: "1段", style: "compression", landing: "pads needed" },
      { id: "dead-end", nameJa: "デッド・エンド", nameEn: "Dead End", grade: "1級", style: "power", landing: "flat" },
      { id: "mami-iwa-center", nameJa: "マミ岩中央", nameEn: "Mami-iwa Center", grade: "4級", style: "face", landing: "flat" }
    ]
  }
];

function resolveTheme() {
  const stored = localStorage.getItem("opentopo-theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function initialLanguage() {
  return localStorage.getItem("opentopo-language") === "ja" ? "ja" : "en";
}

const state = {
  areas: [],
  language: initialLanguage(),
  theme: resolveTheme(),
  gradeScale: ["jp", "v", "font"].includes(localStorage.getItem("opentopo-grade-scale")) ? localStorage.getItem("opentopo-grade-scale") : "jp",
  selectedId: null,
  viewMode: "list",
  areaFocused: false,
  selectedBoulderId: null,
  selectedPhotoId: null,
  selectedProblemId: null,
  selectedGrade: null,
  selectedBoulderStyle: "all",
  areaView: "overview",
  attractionTypeFilter: "all",
  problemSearch: "",
  topoProblemSort: "guide",
  areaProblemSearch: "",
  areaMapView: null,
  boulderMapView: null,
  attractionsMapView: null,
  mobileFiltersOpen: false,
  topoMapCollapsed: false,
  mobileTopoExpanded: false,
  showAllTopoLines: true,
  hideSelectedLine: false,
  pdfLayout: ["1", "2", "4"].includes(localStorage.getItem("opentopo-pdf-layout")) ? localStorage.getItem("opentopo-pdf-layout") : "1",
  pdfLanguage: ["en", "ja"].includes(localStorage.getItem("opentopo-pdf-language")) ? localStorage.getItem("opentopo-pdf-language") : "",
  pdfGradeScale: ["jp", "v", "font"].includes(localStorage.getItem("opentopo-pdf-grade-scale")) ? localStorage.getItem("opentopo-pdf-grade-scale") : "",
  pdfIncludeInfo: localStorage.getItem("opentopo-pdf-include-info") !== "false",
  pdfIncludeMap: localStorage.getItem("opentopo-pdf-include-map") !== "false",
  pdfIncludeIndex: localStorage.getItem("opentopo-pdf-include-index") !== "false"
};

let areaMapInstance = null;
let boulderMapInstance = null;
let attractionsMapInstance = null;
const prefetchedImages = new Set();

const els = {
  search: document.querySelector("#search"),
  approach: document.querySelector("#approach"),
  rock: Array.from(document.querySelectorAll("input[name='rock']")),
  style: Array.from(document.querySelectorAll("input[name='style']")),
  parking: document.querySelector("#parking"),
  train: document.querySelector("#train"),
  toilets: document.querySelector("#toilets"),
  sort: document.querySelector("#sort"),
  gradeScale: document.querySelector("#gradeScale"),
  listMode: document.querySelector("#listMode"),
  mapMode: document.querySelector("#mapMode"),
  focusedListMode: document.querySelector("#focusedListMode"),
  focusedMapMode: document.querySelector("#focusedMapMode"),
  results: document.querySelector("#results"),
  resultsPanel: document.querySelector(".results-panel"),
  resultCount: document.querySelector("#resultCount"),
  detail: document.querySelector("#detail"),
  filters: document.querySelector("#filtersPanel"),
  filterDrawer: document.querySelector("#filterDrawer"),
  filterBackdrop: document.querySelector("#filterBackdrop"),
  mobileFiltersToggle: document.querySelector("#mobileFiltersToggle"),
  mobileFiltersClose: document.querySelector("#mobileFiltersClose"),
  mobileFiltersDone: document.querySelector("#mobileFiltersDone"),
  languageToggle: document.querySelector("#languageToggle"),
  themeToggle: document.querySelector("#themeToggle")
};

const appShell = document.querySelector("#appShell");

function scrollToAppShellTop() {
  requestAnimationFrame(() => {
    window.scrollTo({ top: appShell.offsetTop, behavior: "auto" });
  });
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function releaseProblemRowFocus() {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return;
  if (active.closest(".problem-index-row, .problem-select, .representative-problem")) active.blur();
}

function scrollMobileTopoPhotoIntoView(anchorX = window.scrollX, anchorY = window.scrollY) {
  if (!isMobileViewport() || state.mobileTopoExpanded) return;
  releaseProblemRowFocus();
  const pin = () => {
    const max = Math.max(0, (document.scrollingElement?.scrollHeight ?? 0) - window.innerHeight);
    const top = Math.max(0, Math.min(anchorY, max));
    if (Math.abs(window.scrollY - top) > 1 || Math.abs(window.scrollX - anchorX) > 1) {
      window.scrollTo(anchorX, top);
    }
  };
  const glide = () => {
    pin();
    const panel = els.detail?.querySelector(".topo-photo-panel")
      ?? els.detail?.querySelector(".topo-stage");
    if (!panel) return;
    const overflowBelow = panel.getBoundingClientRect().bottom - window.innerHeight;
    if (overflowBelow <= 16) return;
    const scroller = document.scrollingElement || document.documentElement;
    const max = Math.max(0, scroller.scrollHeight - window.innerHeight);
    const next = Math.min(max, window.scrollY + overflowBelow + 12);
    if (next - window.scrollY < 8) return;
    window.scrollTo({ top: next, behavior: "smooth" });
  };
  // Keep the current position across the rebuild, then glide to the bottom
  // of the boulder photos so every picture is on screen.
  pin();
  setTimeout(pin, 0);
  requestAnimationFrame(() => requestAnimationFrame(glide));
}

function scrollToAreaDetail() {
  requestAnimationFrame(() => {
    els.detail?.scrollIntoView({ block: "start", behavior: "smooth" });
  });
}

const translations = {
  en: {
    "hero.title": "Open bouldering topo for Japan.",
    "site.title": "OpenTopo Japan",
    "site.metaTitle": "Bouldering topos in Japan | OpenTopo",
    "hero.lede": "Search areas, problems, access notes, and practical crag logistics from community-maintained data.",
    "disclaimer.aria": "Disclaimer",
    "disclaimer.summary": "Disclaimer",
    "disclaimer.summaryHint": "",
    "disclaimer.riskTitle": "Climb at your own risk",
    "disclaimer.riskBody": "Climbing, bouldering, and outdoor activities are inherently dangerous and may result in injury, illness, property damage, or death. OpenTopo Japan is an open-source community project and does not accept responsibility for your safety, decisions, actions, or use of the information shown here.",
    "disclaimer.wildlifeTitle": "Wildlife and outdoor hazards",
    "disclaimer.wildlifeBody": "Bouldering is an outdoor sport. Depending on the area, you may encounter wild animals such as boar, bear, and monkeys. Always be prepared: check bear sighting information, carry bear mace, and look up guidance on how to handle a bear or boar encounter before visiting.",
    "disclaimer.dataTitle": "Use data as a reference only",
    "disclaimer.dataBody": "GPS coordinates, topo lines, access notes, grades, and conditions may be inaccurate, incomplete, outdated, or approximate. Always rely on your own judgment, experience, current conditions, and common sense.",
    "disclaimer.accessTitle": "Respect access, land, and community",
    "disclaimer.accessBody": "Access conditions can change at any time. You are responsible for confirming land ownership and permissions, respecting rules, closures, and local communities, and following Leave No Trace principles. A location appearing here does not mean it is legally or currently accessible.",
    "disclaimer.contributionTitle": "Contribute in good faith",
    "disclaimer.contributionBody": "Only submit content you have the right to share. Do not copy photos, maps, text, or other resources from guidebooks, websites, apps, or other sources without permission. Contributions should be accurate, respectful, and made in good faith.",
    "action.browseAreas": "Browse bouldering areas",
    "action.etiquette": "Etiquette",
    "action.contribute": "GitHub",
    "settings.aria": "Settings",
    "settings.title": "Settings",
    "settings.language": "Language",
    "settings.languageEn": "English",
    "settings.languageJa": "Japanese",
    "settings.theme": "Theme",
    "settings.themeLight": "Light",
    "settings.themeDark": "Dark",
    "action.close": "Close",
    "action.showResults": "Show results",
    "action.openTopo": "Open topo",
    "action.exportPdf": "Export PDF",
    "action.exportingPdf": "Preparing PDF…",
    "pdf.failed": "Could not create the PDF.",
    "pdf.problemCount": "{count} problems",
    "pdf.noPhoto": "No photo yet",
    "pdf.noPhotoBody": "This boulder does not have a topo photo yet. The problems are listed beside this note.",
    "pdf.unassigned": "Not drawn on a photo",
    "pdf.unassignedBody": "These problems do not have a line on a boulder photo yet.",
    "pdf.reference": "Reference only. Support the local guidebook when one exists.",
    "pdf.page": "{current} / {total}",
    "pdf.photoOf": "Photo {current} of {total}",
    "pdf.access": "Access",
    "pdf.approach": "Approach",
    "pdf.problems": "Problems",
    "pdf.boulders": "Boulders",
    "pdf.communityTopo": "Community topo",
    "pdf.dangerous": "Dangerous landing",
    "pdf.restricted": "Note",
    "pdf.firstAscent": "FA",
    "pdf.index": "Index",
    "pdf.indexTitle": "Problems by grade",
    "pdf.indexHint": "Easiest grade first. The letter matches the boulder map. The number is the problem on that boulder, and the page is where it appears in this PDF.",
    "pdf.indexContinued": "Index, continued",
    "pdf.indexNote": "A lettered boulder map is included. Every problem is indexed by grade at the end of this PDF.",
    "pdf.mapTitle": "Boulder map",
    "pdf.mapContinued": "Boulder map, continued",
    "pdf.mapHint": "Each boulder has a letter. The same letter is on its pages and in the index. GPS is printed under the boulder.",
    "pdf.mapMissing": "GPS not added yet",
    "pdf.updated": "Updated {date}",
    "pdf.mapNorth": "N",
    "pdf.infoContinued": "Area information",
    "pdf.unlinedSection": "Problems without a line",
    "pdf.unlinedSectionBody": "These problems are not drawn on a photo. They follow every boulder photo.",
    "pdf.onPage": "p. {page}",
    "pdf.layout": "Boulders per page",
    "pdf.layout1": "1 per page",
    "pdf.layout2": "2 per page",
    "pdf.layout4": "4 per page",
    "pdf.layout1Detail": "One boulder face fills the page.",
    "pdf.layout2Detail": "Each boulder uses half a page.",
    "pdf.layout4Detail": "Four boulder faces share one page.",
    "pdf.options": "PDF options",
    "pdf.include": "Include",
    "pdf.includeInfo": "Area information",
    "pdf.includeMap": "Boulder map",
    "pdf.includeIndex": "Grade index",
    "pdf.noteMap": "A lettered boulder map is included.",
    "pdf.noteIndex": "Every problem is indexed by grade at the end of this PDF.",
    "action.aroundArea": "Around the area",
    "action.backToArea": "Back to area",
    "action.backToAreas": "Back to areas",
    "action.openMaps": "Open in maps",
    "action.googleMaps": "Google Maps",
    "action.clear": "Clear",
    "action.allGrades": "All grades",
    "filters.search": "Search",
    "filters.title": "Filters",
    "filters.refine": "Refine",
    "filters.approach": "Approach",
    "filters.logistics": "Logistics",
    "filters.rock": "Rock",
    "filters.style": "Style",
    "filters.gradeScale": "Grade scale",
    "filters.parking": "Parking",
    "filters.any": "Any",
    "filters.approach15": "15 min or less",
    "filters.approach30": "30 min or less",
    "filters.trainFriendly": "Train friendly",
    "filters.toilets": "Toilets",
    "filters.close": "Close filters",
    "search.placeholder": "Area, problem, prefecture, style",
    "search.problemPlaceholder": "Search problems, grades, styles, boulders",
    "search.topoPlaceholder": "Search problems, boulders, styles",
    "nav.discovery": "Discovery mode",
    "nav.search": "Search",
    "nav.map": "Map",
    "nav.problems": "Problems",
    "results.eyebrow": "Search results",
    "results.count": "{count} {count, plural, one {area} other {areas}}",
    "detail.area": "Area detail",
    "detail.empty": "No areas match the current filters.",
    "detail.status": "Status",
    "detail.problems": "Problems",
    "detail.approach": "Approach",
    "detail.train": "Train",
    "detail.gps": "GPS",
    "detail.seasons": "Seasons",
    "detail.station": "Station",
    "weather.eyebrow": "Conditions",
    "weather.yesterday": "Yesterday",
    "weather.today": "Today",
    "weather.tomorrow": "Tomorrow",
    "weather.now": "Now",
    "weather.rain": "Rain",
    "weather.noRain": "None",
    "weather.humidity": "Humidity",
    "weather.chartOpen": "Show hourly chart",
    "weather.chartLabel": "Hourly temperature",
    "weather.chartTemp": "Temperature",
    "weather.chartRain": "Rain",
    "weather.chartClose": "Close chart",
    "weather.loading": "Loading…",
    "weather.error": "Weather forecast is unavailable right now.",
    "weather.retry": "Retry",
    "weather.wetNote": "Rain is in the forecast. Rock may stay wet.",
    "weather.wetYesterdayNote": "It rained yesterday. Rock may still be wet.",
    "weather.wetBothNote": "It rained yesterday and rain is in the forecast. Rock may stay wet.",
    "weather.referenceNote": "Nearby forecast for planning. Check the rock before climbing.",
    "weather.map": "Weather map",
    "weather.source": "Weather data by Open-Meteo.com",
    "weather.kind.clear": "Clear",
    "weather.kind.mainlyClear": "Mainly clear",
    "weather.kind.partlyCloudy": "Partly cloudy",
    "weather.kind.overcast": "Cloudy",
    "weather.kind.fog": "Fog",
    "weather.kind.drizzle": "Drizzle",
    "weather.kind.rain": "Rain",
    "weather.kind.showers": "Showers",
    "weather.kind.snow": "Snow",
    "weather.kind.thunder": "Thunderstorm",
    "weather.kind.unknown": "Forecast",
    "matRental.eyebrow": "Gear",
    "matRental.title": "Mat rentals",
    "matRental.link": "Rental info",
    "attractions.eyebrow": "Nearby",
    "attractions.title": "Around the area",
    "attractions.subtitle": "{count} curated {count, plural, one {place} other {places}}",
    "attractions.maps": "External maps",
    "attractions.openMap": "Open map",
    "attractions.allTypes": "All",
    "attractions.type.food": "Food",
    "attractions.type.onsen": "Onsen",
    "attractions.type.cafe": "Cafe",
    "attractions.type.shop": "Shop",
    "attractions.type.viewpoint": "Viewpoint",
    "attractions.type.other": "Other",
    "attractions.map": "Attractions map",
    "attractions.empty": "No nearby places have been added for this area yet.",
    "attractions.emptyHint": "Add curated food, onsen, and other spots in attractions.json via a pull request.",
    "attractions.noFilterMatches": "No places match this filter.",
    "attractions.checkNotes": "Confirm current hours and conditions before visiting.",
    "detail.rulesEyebrow": "Access / notes",
    "detail.rulesTitle": "Rules and local notes",
    "detail.areaInfo": "Area information",
    "detail.gradeBreakdown": "Grade breakdown",
    "detail.loadedProblems": "{count} {count, plural, one {problem} other {problems}}",
    "detail.problemsNotPublished": "Not published",
    "detail.problemList": "Problem list",
    "detail.noProblemsLoaded": "No problems loaded for this area yet.",
    "detail.noProblemsMatch": "No problems match this search.",
    "guidebook.eyebrow": "Physical topo",
    "guidebook.title": "Support the local guidebook",
    "guidebook.buy": "Buy guidebook",
    "guidebook.publisher": "Published by {publisher}",
    "guidebook.required": "Required before visiting",
    "guidebook.whereToBuy": "Where to buy",
    "guidebook.notAdded": "A verified purchase link has not been added for this area yet.",
    "community.eyebrow": "Community topo",
    "community.title": "Always support local guidebook developers",
    "community.body": "OpenTopo is community driven and is provided only for convenience, including updated area information and newly added lines. It is not a replacement for locally developed guidebooks. Always purchase a physical guidebook when one is available to support its authors, local area maintenance, and the climbing community.",
    "detail.contribution": "Contribution",
    "detail.contributionSummary": "Last updated {date}. Add or edit topo lines locally, then include the generated JSON in a pull request.",
    "detail.contributionInfoSummary": "Last updated {date}. Contribute current access rules, notices, or verified public parking information.",
    "detail.improveArea": "Improve this area",
    "summary.loaded": "{visible} of {total} {total, plural, one {problem} other {problems}}.",
    "summary.grade": "{visible} of {total} {total, plural, one {problem} other {problems}} in {grade}.",
    "sort.updated": "Recently updated",
    "sort.problems": "Most problems",
    "sort.approach": "Shortest approach",
    "access.open": "Open",
    "access.seasonal": "Seasonal",
    "access.sensitive": "Sensitive",
    "access.restricted": "Restricted",
    "access.closed": "Closed",
    "access.unknown": "Unknown",
    "parking.available": "Available",
    "parking.limited": "Limited",
    "parking.free": "Free",
    "parking.paid": "Paid",
    "parking.forbidden": "Forbidden",
    "parking.unknown": "Confirm",
    "parking.info": "Parking info",
    "parking.options": "{count} parking options",
    "parking.details": "Parking details",
    "parking.capacityTbc": "Capacity TBC",
    "parking.cars": "{count} {count, plural, one {car} other {cars}}",
    "parking.defaultNotes": "Detailed parking information has not been added yet.",
    "parking.checkConditions": "Check current parking conditions before visiting.",
    "parking.confirmBeforeVisit": "Confirm accepted parking before visiting.",
    "facilities.washroom": "Washroom",
    "facilities.washroomFallback": "Public washroom",
    "facilities.details": "Facility details",
    "rock.granite": "Granite",
    "rock.chert": "Chert",
    "rock.limestone": "Limestone",
    "style.all": "All styles",
    "style.slab": "Slab",
    "style.steep": "Steep",
    "style.power": "Powerful",
    "style.technical": "Technical",
    "style.highball": "Highball",
    "style.mantle": "Mantle",
    "style.face": "Face",
    "style.arete": "Arete",
    "style.compression": "Compression",
    "style.crack": "Crack",
    "style.kante": "Kante",
    "style.classic": "Crimpy",
    "style.crimp": "Crimp",
    "style.pockets": "Pockets",
    "style.overhang": "Overhang",
    "style.river": "River blocs",
    "style.unknown": "Unknown",
    "grade.jp": "Japanese",
    "grade.v": "V-scale",
    "grade.font": "Font",
    "grade.ungraded": "Ungraded",
    "season.spring": "Spring",
    "season.summer": "Summer",
    "season.autumn": "Autumn",
    "season.winter": "Winter",
    "season.best": "Best season",
    "season.climbable": "Climbable season",
    "boolean.yes": "Yes",
    "boolean.no": "No",
    "boolean.unknown": "Confirm locally",
    "map.areaMap": "Area map",
    "map.japanAreas": "Japan areas",
    "map.visible": "{count} visible",
    "map.searchableAreas": "Searchable map of climbing areas",
    "topo.photo": "Photo topo",
    "topo.noPhoto": "No topo photo has been added yet.",
    "topo.contributePhotoTitle": "No photo yet",
    "topo.contributePhotoBody": "OpenTopo is community-built. If you have a photo of this boulder or problem, add it on GitHub.",
    "topo.contributePhotoCta": "Contribute on GitHub",
    "topo.boulderPhotoAlt": "{name} topo photo",
    "topo.problemLines": "Boulder problem lines",
    "topo.selectProblem": "Select {name}",
    "topo.startHold": "{name} start hold {number}",
    "topo.lineNumber": "{name} line {number}",
    "topo.restrictedHold": "{name} restricted hold",
    "topo.restrictedLine": "Off-limits section",
    "topo.restricted": "Restricted:",
    "topo.firstAscensionist": "First ascent:",
    "topo.legend": "Topo symbol legend",
    "topo.problemLine": "Problem line",
    "topo.selectedLine": "Selected line",
    "topo.start": "Start hold",
    "topo.startArea": "Matched start",
    "topo.splitStart": "Split start",
    "topo.line": "Line number",
    "topo.dangerousLanding": "Dangerous landing",
    "topo.restrictedLegend": "Restricted hold",
    "topo.restrictedLineLegend": "Off-limits section",
    "topo.instructions": "Select a problem to show its start holds. Use the editor link to add or adjust topo lines for a pull request.",
    "topo.noBoulderData": "No boulder topo data has been added yet.",
    "topo.addBoulders": "Add boulders and topo photos through a pull request.",
    "topo.matching": "{problems} matching {problems, plural, one {problem} other {problems}} · {boulders} matching {boulders, plural, one {boulder} other {boulders}}",
    "topo.openEditor": "Open topo editor",
    "topo.allGrades": "All grades",
    "topo.guideOrder": "Guide order",
    "topo.gradeAsc": "Grade ↑",
    "topo.gradeDesc": "Grade ↓",
    "topo.noFilterMatches": "No problems match these filters.",
    "topo.boulderMap": "Boulder map",
    "topo.expandPhoto": "Expand photo",
    "topo.exitExpanded": "Done",
    "topo.photoPosition": "Photo {current} of {total}",
    "topo.prevPhoto": "Previous photo",
    "topo.nextPhoto": "Next photo",
    "topo.photoScroller": "Boulder photos",
    "topo.selectedProblem": "Selected problem",
    "topo.showAllLines": "Show all lines",
    "topo.hideAllLines": "Selected only",
    "topo.hideLine": "Hide line",
    "topo.showLine": "Show line",
    "topo.continuesNext": "Continues",
    "topo.continuesPrev": "Continued",
    "topo.continuesNextLabel": "Show the rest of this line on the next photo",
    "topo.continuesPrevLabel": "Show the start of this line on the previous photo",
    "topo.photoCount": "{count} photos",
    "units.min": "{count} min",
    "units.minApproach": "{count} min approach",
    "rules.checkAccess": "Check current access",
    "rules.respectResidents": "Respect local residents",
    "rules.leaveNoTrace": "Leave no trace",
    "coordinates.notAdded": "Not added yet"
  },
  ja: {
    "hero.title": "日本ボルダー岩場トポ。",
    "site.title": "OpenTopo Japan",
    "site.metaTitle": "日本ボルダー岩場トポ | OpenTopo Japan",
    "hero.lede": "岩場とボルダートポ、課題、アクセスを検索できます。",
    "disclaimer.aria": "免責事項",
    "disclaimer.summary": "免責事項",
    "disclaimer.summaryHint": "",
    "disclaimer.riskTitle": "自己責任で登ってください",
    "disclaimer.riskBody": "クライミング、ボルダリング、屋外活動には本質的な危険があり、けが、病気、物損、死亡につながる可能性があります。OpenTopo Japan はオープンソースのコミュニティプロジェクトであり、利用者の安全、判断、行動、このサイトの情報利用について責任を負いません。",
    "disclaimer.wildlifeTitle": "野生動物と屋外の危険",
    "disclaimer.wildlifeBody": "ボルダリングはアウトドアスポーツです。エリアによっては、イノシシ、クマ、サルなどの野生動物に遭遇することがあります。常に備えをしてください。クマの出没情報を確認し、熊スプレーを携帯し、訪問前にクマやイノシシとの遭遇時の対処法を調べておきましょう。",
    "disclaimer.dataTitle": "データは参考情報です",
    "disclaimer.dataBody": "GPS 座標、トポライン、アクセス情報、グレード、現地状況は不正確、不完全、古い、または概略である場合があります。常に自分の判断、経験、現地の状況、常識を優先してください。",
    "disclaimer.accessTitle": "アクセス、土地、地域を尊重してください",
    "disclaimer.accessBody": "アクセス状況はいつでも変わる可能性があります。土地所有者や利用許可の確認、ルール・閉鎖・地域社会への配慮、Leave No Trace の実践は利用者自身の責任です。このサイトに場所が表示されていても、合法的または現在利用可能であることを保証するものではありません。",
    "disclaimer.contributionTitle": "善意で貢献してください",
    "disclaimer.contributionBody": "共有する権利を持つ内容だけを投稿してください。許可なくガイドブック、ウェブサイト、アプリ、その他の情報源から写真、地図、文章、リソースをコピーしないでください。投稿は正確で、敬意を持ち、善意に基づくものであるべきです。",
    "action.browseAreas": "ボルダーエリア一覧",
    "action.etiquette": "マナー",
    "action.contribute": "GitHub",
    "settings.aria": "設定",
    "settings.title": "設定",
    "settings.language": "言語",
    "settings.languageEn": "英語",
    "settings.languageJa": "日本語",
    "settings.theme": "テーマ",
    "settings.themeLight": "ライト",
    "settings.themeDark": "ダーク",
    "action.close": "閉じる",
    "action.showResults": "結果を表示",
    "action.openTopo": "トポを見る",
    "action.exportPdf": "PDFを書き出す",
    "action.exportingPdf": "PDFを作成中…",
    "pdf.failed": "PDFを作成できませんでした。",
    "pdf.problemCount": "課題 {count} 件",
    "pdf.noPhoto": "写真はまだありません",
    "pdf.noPhotoBody": "この岩のトポ写真はまだありません。課題名とグレードを右にまとめています。",
    "pdf.unassigned": "写真にラインがない課題",
    "pdf.unassignedBody": "これらの課題は、まだ岩の写真にラインが描かれていません。",
    "pdf.reference": "参考情報です。紙のガイドブックがある場合は購入してください。",
    "pdf.page": "{current} / {total}",
    "pdf.photoOf": "写真 {current} / {total}",
    "pdf.access": "アクセス",
    "pdf.approach": "アプローチ",
    "pdf.problems": "課題",
    "pdf.boulders": "岩",
    "pdf.communityTopo": "コミュニティトポ",
    "pdf.dangerous": "危険な着地",
    "pdf.restricted": "注意",
    "pdf.firstAscent": "初登",
    "pdf.index": "索引",
    "pdf.indexTitle": "グレード順の課題",
    "pdf.indexHint": "易しいグレードから順に並んでいます。文字は岩の地図と対応しています。番号はその岩の課題番号、ページはこのPDFの掲載ページです。",
    "pdf.indexContinued": "索引の続き",
    "pdf.indexNote": "文字付きの岩の地図を入れています。グレード順の課題索引は、このPDFの最後に付けています。",
    "pdf.mapTitle": "岩の地図",
    "pdf.mapContinued": "岩の地図の続き",
    "pdf.mapHint": "岩ごとに文字を付けています。同じ文字を各ページと索引に載せ、GPSは岩の下に記載しています。",
    "pdf.mapMissing": "GPS未設定",
    "pdf.updated": "更新日 {date}",
    "pdf.mapNorth": "北",
    "pdf.infoContinued": "エリア情報",
    "pdf.unlinedSection": "ラインのない課題",
    "pdf.unlinedSectionBody": "写真にラインが描かれていない課題です。写真のある岩のあとにまとめています。",
    "pdf.onPage": "p.{page}",
    "pdf.layout": "1ページの岩の数",
    "pdf.layout1": "1岩/ページ",
    "pdf.layout2": "2岩/ページ",
    "pdf.layout4": "4岩/ページ",
    "pdf.layout1Detail": "岩の写真1面で1ページを使います。",
    "pdf.layout2Detail": "半ページずつ、1ページに2面です。",
    "pdf.layout4Detail": "1ページに4面まとめて紙を節約します。",
    "pdf.options": "PDFの設定",
    "pdf.include": "含める",
    "pdf.includeInfo": "エリア情報",
    "pdf.includeMap": "岩の地図",
    "pdf.includeIndex": "グレード索引",
    "pdf.noteMap": "文字付きの岩の地図を入れています。",
    "pdf.noteIndex": "グレード順の課題索引は、このPDFの最後に付けています。",
    "action.aroundArea": "周辺情報",
    "action.backToArea": "エリアに戻る",
    "action.backToAreas": "エリア一覧に戻る",
    "action.openMaps": "地図で開く",
    "action.googleMaps": "Google マップ",
    "action.clear": "クリア",
    "action.allGrades": "全グレード",
    "filters.search": "検索",
    "filters.title": "絞り込み",
    "filters.refine": "条件",
    "filters.approach": "アプローチ",
    "filters.logistics": "設備",
    "filters.rock": "岩質",
    "filters.style": "スタイル",
    "filters.gradeScale": "グレード表記",
    "filters.parking": "駐車場",
    "filters.any": "指定なし",
    "filters.approach15": "15分以内",
    "filters.approach30": "30分以内",
    "filters.trainFriendly": "電車アクセス可",
    "filters.toilets": "トイレあり",
    "filters.close": "絞り込みを閉じる",
    "search.placeholder": "エリア、課題、都道府県、スタイル",
    "search.problemPlaceholder": "課題、グレード、スタイル、岩を検索",
    "search.topoPlaceholder": "課題、岩、スタイルを検索",
    "nav.discovery": "表示モード",
    "nav.search": "検索",
    "nav.map": "地図",
    "nav.problems": "課題",
    "results.eyebrow": "検索結果",
    "results.count": "{count} エリア",
    "detail.area": "エリア詳細",
    "detail.empty": "現在の条件に一致するエリアはありません。",
    "detail.status": "状況",
    "detail.problems": "課題",
    "detail.approach": "アプローチ",
    "detail.train": "電車",
    "detail.gps": "GPS",
    "detail.seasons": "シーズン",
    "detail.station": "最寄り駅",
    "weather.eyebrow": "天気",
    "weather.yesterday": "昨日",
    "weather.today": "今日",
    "weather.tomorrow": "明日",
    "weather.now": "現在",
    "weather.rain": "雨",
    "weather.noRain": "なし",
    "weather.humidity": "湿度",
    "weather.chartOpen": "1時間ごとのグラフを表示",
    "weather.chartLabel": "1時間ごとの気温",
    "weather.chartTemp": "気温",
    "weather.chartRain": "雨",
    "weather.chartClose": "グラフを閉じる",
    "weather.loading": "読み込み中…",
    "weather.error": "天気予報を取得できませんでした。",
    "weather.retry": "再試行",
    "weather.wetNote": "雨の予報があります。岩が濡れている可能性があります。",
    "weather.wetYesterdayNote": "昨日雨が降りました。岩が濡れている可能性があります。",
    "weather.wetBothNote": "昨日雨が降り、雨の予報もあります。岩が濡れている可能性があります。",
    "weather.referenceNote": "計画用の付近の予報です。登る前に岩の状態を確認してください。",
    "weather.map": "天気マップ",
    "weather.source": "Weather data by Open-Meteo.com",
    "weather.kind.clear": "晴れ",
    "weather.kind.mainlyClear": "晴れ",
    "weather.kind.partlyCloudy": "晴れ時々くもり",
    "weather.kind.overcast": "くもり",
    "weather.kind.fog": "霧",
    "weather.kind.drizzle": "霧雨",
    "weather.kind.rain": "雨",
    "weather.kind.showers": "にわか雨",
    "weather.kind.snow": "雪",
    "weather.kind.thunder": "雷雨",
    "weather.kind.unknown": "予報",
    "matRental.eyebrow": "ギア",
    "matRental.title": "マットレンタル",
    "matRental.link": "レンタル情報",
    "attractions.eyebrow": "周辺",
    "attractions.title": "エリア周辺",
    "attractions.subtitle": "厳選スポット {count} 件",
    "attractions.maps": "外部マップ",
    "attractions.openMap": "マップを開く",
    "attractions.allTypes": "すべて",
    "attractions.type.food": "食事",
    "attractions.type.onsen": "温泉",
    "attractions.type.cafe": "カフェ",
    "attractions.type.shop": "ショップ",
    "attractions.type.viewpoint": "展望",
    "attractions.type.other": "その他",
    "attractions.map": "周辺マップ",
    "attractions.empty": "このエリアの周辺スポットはまだ追加されていません。",
    "attractions.emptyHint": "食事や温泉などの情報は attractions.json に追加し、プルリクエストで提案できます。",
    "attractions.noFilterMatches": "この条件に一致するスポットはありません。",
    "attractions.checkNotes": "訪問前に営業時間と利用条件を確認してください。",
    "detail.rulesEyebrow": "アクセス / 注意",
    "detail.rulesTitle": "ルールと現地メモ",
    "detail.areaInfo": "エリア情報",
    "detail.gradeBreakdown": "グレード内訳",
    "detail.loadedProblems": "{count} 件の課題",
    "detail.problemsNotPublished": "非公開",
    "detail.problemList": "課題リスト",
    "detail.noProblemsLoaded": "このエリアの課題はまだ読み込まれていません。",
    "detail.noProblemsMatch": "検索に一致する課題はありません。",
    "guidebook.eyebrow": "紙のトポ",
    "guidebook.title": "地域のガイドブックを応援してください",
    "guidebook.buy": "ガイドブックを購入",
    "guidebook.publisher": "発行: {publisher}",
    "guidebook.required": "訪問前の購入必須",
    "guidebook.whereToBuy": "販売場所",
    "guidebook.notAdded": "このエリアの確認済み購入リンクはまだ追加されていません。",
    "community.eyebrow": "コミュニティトポ",
    "community.title": "地域のガイドブック制作者を必ず支援してください",
    "community.body": "OpenTopo はコミュニティによって運営され、最新のエリア情報や新しく追加された課題を便利に確認する目的でのみ提供されています。地域で制作されたガイドブックの代わりとなるものではありません。紙のガイドブックがある場合は、著者、エリア整備、地域のクライミングコミュニティを支えるため、必ず購入してください。",
    "detail.contribution": "コントリビューション",
    "detail.contributionSummary": "最終更新: {date}。ローカルでトポ線を追加・編集し、生成された JSON をプルリクエストに含めてください。",
    "detail.contributionInfoSummary": "最終更新: {date}。最新のアクセスルール、注意事項、確認済みの公共駐車場情報を提供できます。",
    "detail.improveArea": "このエリアを改善",
    "summary.loaded": "{total} 件中 {visible} 件を表示中。",
    "summary.grade": "{grade} の課題 {total} 件中 {visible} 件を表示中。",
    "sort.updated": "最近更新",
    "sort.problems": "課題数が多い順",
    "sort.approach": "アプローチが短い順",
    "access.open": "公開中",
    "access.seasonal": "季節限定",
    "access.sensitive": "注意が必要",
    "access.restricted": "制限あり",
    "access.closed": "立入禁止",
    "access.unknown": "不明",
    "parking.available": "あり",
    "parking.limited": "限りあり",
    "parking.free": "無料",
    "parking.paid": "有料",
    "parking.forbidden": "駐車禁止",
    "parking.unknown": "要確認",
    "parking.info": "駐車場情報",
    "parking.options": "{count} 件の駐車場候補",
    "parking.details": "駐車場詳細",
    "parking.capacityTbc": "台数未確認",
    "parking.cars": "{count} 台",
    "parking.defaultNotes": "詳しい駐車場情報はまだ追加されていません。",
    "parking.checkConditions": "訪問前に最新の駐車状況を確認してください。",
    "parking.confirmBeforeVisit": "訪問前に利用可能な駐車場所を確認してください。",
    "facilities.washroom": "トイレ",
    "facilities.washroomFallback": "公衆トイレ",
    "facilities.details": "施設情報",
    "rock.granite": "花崗岩",
    "rock.chert": "チャート",
    "rock.limestone": "石灰岩",
    "style.all": "すべてのスタイル",
    "style.slab": "スラブ",
    "style.steep": "傾斜",
    "style.power": "パワフル",
    "style.technical": "テクニカル",
    "style.highball": "ハイボール",
    "style.mantle": "マントル",
    "style.face": "フェイス",
    "style.arete": "カンテ",
    "style.compression": "コンプレッション",
    "style.crack": "クラック",
    "style.kante": "カンテ",
    "style.classic": "カチ",
    "style.crimp": "カチ",
    "style.pockets": "ポケット",
    "style.overhang": "傾斜",
    "style.river": "川沿いの岩",
    "style.unknown": "未確認",
    "grade.jp": "日本式",
    "grade.v": "Vスケール",
    "grade.font": "Font",
    "grade.ungraded": "グレードなし",
    "season.spring": "春",
    "season.summer": "夏",
    "season.autumn": "秋",
    "season.winter": "冬",
    "season.best": "ベストシーズン",
    "season.climbable": "登攀可能シーズン",
    "boolean.yes": "はい",
    "boolean.no": "いいえ",
    "boolean.unknown": "現地確認",
    "map.areaMap": "エリア地図",
    "map.japanAreas": "日本のエリア",
    "map.visible": "{count} 件表示中",
    "map.searchableAreas": "クライミングエリア検索地図",
    "topo.photo": "写真トポ",
    "topo.noPhoto": "トポ写真はまだ追加されていません。",
    "topo.contributePhotoTitle": "写真はまだありません",
    "topo.contributePhotoBody": "OpenTopo はコミュニティで作られています。この岩や課題の写真があれば、GitHub から追加してください。",
    "topo.contributePhotoCta": "GitHub で貢献する",
    "topo.boulderPhotoAlt": "{name} のトポ写真",
    "topo.problemLines": "課題ライン",
    "topo.selectProblem": "{name} を選択",
    "topo.startHold": "{name} スタートホールド {number}",
    "topo.lineNumber": "{name} ライン {number}",
    "topo.restrictedHold": "{name} 限定ホールド",
    "topo.restrictedLine": "立入禁止セクション",
    "topo.restricted": "限定:",
    "topo.firstAscensionist": "初登:",
    "topo.legend": "トポ記号",
    "topo.problemLine": "課題ライン",
    "topo.selectedLine": "選択中ライン",
    "topo.start": "スタートホールド",
    "topo.startArea": "マッチスタート",
    "topo.splitStart": "セパレートスタート",
    "topo.line": "ライン番号",
    "topo.dangerousLanding": "着地危険",
    "topo.restrictedLegend": "限定ホールド",
    "topo.restrictedLineLegend": "立入禁止セクション",
    "topo.instructions": "課題を選ぶとスタートホールドが表示されます。トポ線の追加・調整はエディターから行い、プルリクエストに含めてください。",
    "topo.noBoulderData": "岩・トポデータはまだ追加されていません。",
    "topo.addBoulders": "岩とトポ写真をプルリクエストで追加してください。",
    "topo.matching": "{problems} 件の課題 · {boulders} 件の岩",
    "topo.openEditor": "トポエディターを開く",
    "topo.allGrades": "全グレード",
    "topo.guideOrder": "ガイド順",
    "topo.gradeAsc": "グレード ↑",
    "topo.gradeDesc": "グレード ↓",
    "topo.noFilterMatches": "条件に一致する課題はありません。",
    "topo.boulderMap": "岩マップ",
    "topo.expandPhoto": "写真を拡大",
    "topo.exitExpanded": "閉じる",
    "topo.photoPosition": "写真 {current} / {total}",
    "topo.prevPhoto": "前の写真",
    "topo.nextPhoto": "次の写真",
    "topo.photoScroller": "岩の写真",
    "topo.selectedProblem": "選択中の課題",
    "topo.showAllLines": "全ライン表示",
    "topo.hideAllLines": "選択中のみ",
    "topo.hideLine": "ラインを隠す",
    "topo.showLine": "ラインを表示",
    "topo.continuesNext": "続く",
    "topo.continuesPrev": "続き",
    "topo.continuesNextLabel": "次の写真でこのラインの続きを表示",
    "topo.continuesPrevLabel": "前の写真でこのラインの始まりを表示",
    "topo.photoCount": "{count}枚の写真",
    "units.min": "{count} 分",
    "units.minApproach": "アプローチ {count} 分",
    "rules.checkAccess": "最新のアクセス情報を確認",
    "rules.respectResidents": "近隣住民に配慮",
    "rules.leaveNoTrace": "痕跡を残さない",
    "coordinates.notAdded": "未追加"
  }
};

function contentLanguage() {
  return pdfLocale?.language === "ja" || pdfLocale?.language === "en" ? pdfLocale.language : state.language;
}

function contentGradeScale() {
  return ["jp", "v", "font"].includes(pdfLocale?.gradeScale) ? pdfLocale.gradeScale : state.gradeScale;
}

function t(key, params = {}) {
  const template = translations[contentLanguage()]?.[key] ?? translations.en[key] ?? key;
  return template
    .replace(/\{(\w+), plural, one \{([^{}]*)\} other \{([^{}]*)\}\}/g, (_, name, one, other) => Number(params[name]) === 1 ? one : other)
    .replace(/\{(\w+)\}/g, (_, name) => params[name] ?? "");
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function hasDangerousLanding(problem, boulder = null) {
  return problem?.dangerousLanding === true || boulder?.dangerousLanding === true;
}

const LANDING_SKULL_MARK = `<g fill="currentColor"><g transform="translate(16 24.6)"><g transform="rotate(-26)"><rect x="-9.2" y="-1.15" width="18.4" height="2.3" rx="1.15"/><circle cx="-9.3" cy="0" r="1.9"/><circle cx="9.3" cy="0" r="1.9"/></g><g transform="rotate(26)"><rect x="-9.2" y="-1.15" width="18.4" height="2.3" rx="1.15"/><circle cx="-9.3" cy="0" r="1.9"/><circle cx="9.3" cy="0" r="1.9"/></g></g><path fill-rule="evenodd" d="M16 .4C10.8.4 7.3 3.7 7.3 7.6c0 2.5 1.3 4.5 3.1 5.5l-.5.9c0 1.05 1 1.9 2.2 1.9h7.8c1.2 0 2.2-.85 2.2-1.9l-.5-.9c1.8-1 3.1-3 3.1-5.5C24.7 3.7 21.2.4 16 .4zM9.5 7.4a2.55 2.85 0 1 0 5.1 0 2.55 2.85 0 1 0-5.1 0zm7.9 0a2.55 2.85 0 1 0 5.1 0 2.55 2.85 0 1 0-5.1 0zM16 11.5c-.8 0-1.2.65-1 1.2.18.42.55.68 1 .68s.82-.26 1-.68c.2-.55-.2-1.2-1-1.2z"/></g>`;

function landingSkullSvg(label = "") {
  if (!label) return `<svg class="landing-skull" viewBox="0 0 32 32" aria-hidden="true">${LANDING_SKULL_MARK}</svg>`;
  const safeLabel = escapeHtml(label);
  return `<svg class="landing-skull" viewBox="0 0 32 32" role="img" aria-label="${safeLabel}"><title>${safeLabel}</title>${LANDING_SKULL_MARK}</svg>`;
}

function renderLandingSkull(problem, boulder = null, { hidden = false } = {}) {
  if (!hasDangerousLanding(problem, boulder)) return "";
  return landingSkullSvg(hidden ? "" : t("topo.dangerousLanding"));
}

function localName(item) {
  return contentLanguage() === "ja" ? (item?.nameJa || item?.nameEn || "") : (item?.nameEn || item?.nameJa || "");
}

function localizedField(item, field) {
  const preferred = contentLanguage() === "ja" ? item?.[`${field}Ja`] : item?.[`${field}En`];
  const fallback = contentLanguage() === "ja" ? item?.[`${field}En`] : item?.[`${field}Ja`];
  return preferred || fallback || item?.[field] || "";
}

function secondaryName(item) {
  return contentLanguage() === "ja" ? (item?.nameEn || "") : (item?.nameJa || "");
}

function stripAreaSuffix(name = "") {
  return name
    .replace(/\s+Boulders$/i, "")
    .replace(/\s+Boulder$/i, "")
    .replace(/ボルダー$/u, "");
}

function areaName(area) {
  return stripAreaSuffix(localName(area));
}

function areaSecondaryName(area) {
  return stripAreaSuffix(secondaryName(area));
}

function styleLabel(style = "") {
  const normalized = style.toLowerCase();
  return translations[contentLanguage()]?.[`style.${normalized}`] ?? style;
}

function styleText(style = "") {
  return style.split(/\s*,\s*/).filter(Boolean).map(styleLabel).join(", ");
}

const CANONICAL_STYLE_OPTIONS = ["slab", "steep", "power", "technical", "crack", "arete", "crimp", "pockets", "highball"];
const STYLE_CATEGORY_ALIASES = {
  slab: "slab",
  steep: "steep",
  overhang: "steep",
  power: "power",
  powerful: "power",
  compression: "power",
  dyno: "power",
  jump: "power",
  technical: "technical",
  "technical face": "technical",
  face: "technical",
  arete: "arete",
  kante: "arete",
  mantle: "technical",
  traverse: "technical",
  "sit start": "technical",
  classic: "crimp",
  crimpy: "crimp",
  crimp: "crimp",
  crimps: "crimp",
  crack: "crack",
  pocket: "pockets",
  pockets: "pockets",
  friction: "technical",
  highball: "highball"
};
const GRADE_ORDER = ["10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"];
const HIDDEN_STYLE_TOKENS = new Set(["boulder"]);
const GRADE_ALIASES = {
  初段: "1段",
  二段: "2段",
  三段: "3段",
  四段: "4段",
  五段: "5段"
};
const GRADE_CONVERSIONS = {
  "10級": { jp: "10級", v: "VB", font: "2" },
  "9級": { jp: "9級", v: "VB", font: "3" },
  "8級": { jp: "8級", v: "VB", font: "4" },
  "7級": { jp: "7級", v: "V0", font: "4+" },
  "6級": { jp: "6級", v: "V0", font: "5" },
  "5級": { jp: "5級", v: "V1", font: "5+" },
  "4級": { jp: "4級", v: "V2", font: "6A" },
  "3級": { jp: "3級", v: "V3", font: "6B" },
  "2級": { jp: "2級", v: "V4", font: "6C" },
  "1級": { jp: "1級", v: "V5", font: "7A" },
  "1段": { jp: "1段", v: "V6", font: "7A+" },
  "1段+": { jp: "1段+", v: "V7", font: "7B" },
  "2段": { jp: "2段", v: "V8", font: "7B+" },
  "2段+": { jp: "2段+", v: "V9", font: "7C" },
  "3段": { jp: "3段", v: "V10", font: "7C+" },
  "4段-": { jp: "4段-", v: "V11", font: "8A" },
  "4段": { jp: "4段", v: "V12", font: "8A+" },
  "5段": { jp: "5段", v: "V14", font: "8B+" }
};

function normalizeGrade(grade = "") {
  return GRADE_ALIASES[grade] ?? grade;
}

function isUngradedGrade(grade = "") {
  return normalizeGrade(grade) === "ungraded";
}

function gradeDisplay(grade = "", scale = contentGradeScale()) {
  if (!grade) return "";
  if (isUngradedGrade(grade)) return t("grade.ungraded");
  const normalized = normalizeGrade(grade);
  return GRADE_CONVERSIONS[normalized]?.[scale] ?? normalized;
}

function gradeRangeDisplay(minGrade = "", maxGrade = "") {
  const min = gradeDisplay(minGrade);
  const max = gradeDisplay(maxGrade);
  if (!min && !max) return "";
  if (!min || min === max) return max || min;
  if (!max) return min;
  return `${min} - ${max}`;
}

function gradeFilterKey(grade = "", scale = contentGradeScale()) {
  if (isUngradedGrade(grade)) return "ungraded";
  return `${scale}:${gradeDisplay(grade, scale)}`;
}

function gradeSelectionLabel(key = state.selectedGrade) {
  if (key === "ungraded") return t("grade.ungraded");
  return key?.split(":").slice(1).join(":") ?? "";
}

function gradeMatchesSelection(grade) {
  return !state.selectedGrade || gradeFilterKey(grade) === state.selectedGrade;
}

function gradeSearchText(grade = "") {
  if (isUngradedGrade(grade)) {
    return ["ungraded", translations.en["grade.ungraded"], translations.ja["grade.ungraded"]].join(" ");
  }
  return Array.from(new Set([grade, normalizeGrade(grade), gradeDisplay(grade, "jp"), gradeDisplay(grade, "v"), gradeDisplay(grade, "font")]))
    .filter(Boolean)
    .join(" ");
}

function renderGradeScaleOptions() {
  return ["jp", "v", "font"]
    .map((scale) => `<option value="${scale}" ${state.gradeScale === scale ? "selected" : ""}>${t(`grade.${scale}`)}</option>`)
    .join("");
}

function syncGradeScaleControls() {
  document.querySelectorAll("[data-grade-scale]").forEach((select) => {
    select.value = state.gradeScale;
  });
}

function setGradeScale(scale) {
  if (!["jp", "v", "font"].includes(scale) || scale === state.gradeScale) return;
  state.gradeScale = scale;
  state.selectedGrade = null;
  localStorage.setItem("opentopo-grade-scale", state.gradeScale);
  render();
}

function styleCategory(style = "") {
  const normalized = String(style).trim().toLowerCase();
  if (!normalized || HIDDEN_STYLE_TOKENS.has(normalized)) return "";
  return STYLE_CATEGORY_ALIASES[normalized] ?? "";
}

function styleCategories(style = "") {
  return String(style)
    .split(/\s*,\s*/)
    .map(styleCategory)
    .filter(Boolean);
}

function styleMatchesFilter(style = "", filterStyle = "") {
  return styleCategories(style).includes(filterStyle);
}

function areaStyleCategories(area) {
  return Array.from(new Set([
    ...(area.styles ?? []).flatMap(styleCategories),
    ...allAreaProblems(area).flatMap((problem) => styleCategories(problem.style))
  ].filter(Boolean))).sort((a, b) => CANONICAL_STYLE_OPTIONS.indexOf(a) - CANONICAL_STYLE_OPTIONS.indexOf(b));
}

function accessLabel(status) {
  return translations[contentLanguage()]?.[`access.${status}`] ?? status;
}

function accessBadgeHtml(status) {
  if (!status || status === "open") return "";
  return `<span class="badge ${status}">${accessLabel(status)}</span>`;
}

function boulderAccessNote(boulder) {
  return localizedField(boulder, "accessNote");
}

function boulderHasAccessWarning(boulder) {
  const status = boulder?.accessStatus;
  return Boolean(boulderAccessNote(boulder) || (status && status !== "open"));
}

function renderBoulderAccessNote(boulder, options = {}) {
  if (!boulderHasAccessWarning(boulder)) return "";
  const status = boulder.accessStatus;
  const note = boulderAccessNote(boulder) || accessLabel(status);
  const title = options.showName
    ? `<strong>${localName(boulder)}</strong>`
    : "";
  return `
    <aside class="boulder-access-note ${status ?? ""}" role="status">
      ${accessBadgeHtml(status)}
      <div>
        ${title}
        <p>${note}</p>
      </div>
    </aside>
  `;
}

function renderBoulderAccessNotes(area) {
  const boulders = (area.boulders ?? []).filter(boulderHasAccessWarning);
  if (boulders.length === 0) return "";
  return `<div class="boulder-access-notes">${boulders.map((boulder) => renderBoulderAccessNote(boulder, { showName: true })).join("")}</div>`;
}

function parkingLabel(value) {
  return translations[state.language]?.[`parking.${value}`] ?? value;
}

function yesNo(value) {
  if (value === null || value === undefined) return t("boolean.unknown");
  return value ? t("boolean.yes") : t("boolean.no");
}

function trainFactText(area) {
  const stationName = localName(area.station);
  if (stationName) return stationName;
  return yesNo(area.trainFriendly);
}

function approachText(area, compact = false) {
  if (!Number.isFinite(area.approachMinutes)) return "";
  return t(compact ? "units.minApproach" : "units.min", { count: area.approachMinutes });
}

function problemCountText(area) {
  return area.problemsPublished === false
    ? t("detail.problemsNotPublished")
    : t("detail.loadedProblems", { count: area.problemCount });
}

function syncLanguageToggle() {
  const name = state.language === "ja" ? t("settings.languageJa") : t("settings.languageEn");
  els.languageToggle?.setAttribute("aria-label", `${t("settings.language")}: ${name}`);
}

function syncThemeToggle() {
  const dark = state.theme === "dark";
  els.themeToggle?.setAttribute("aria-pressed", String(dark));
  els.themeToggle?.setAttribute("aria-label", t(dark ? "settings.themeDark" : "settings.themeLight"));
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem("opentopo-theme", state.theme);
  syncThemeToggle();
}

const GITHUB_REPO_URL = "https://github.com/mlioo/opentopo";

function sitePath(relativePath) {
  const value = String(relativePath ?? "");
  if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value) || value.startsWith("/")) return value;
  return `/${value.replace(/^\.\//, "")}`;
}

function githubIconSvg() {
  return `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"></path></svg>`;
}

function photoPlaceholderIconSvg() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="8.5" cy="9.5" r="1.4"></circle><path d="m21 15-4.8-4.8a1.5 1.5 0 0 0-2.1 0L6 18"></path></svg>`;
}

function githubContributeLink(label) {
  return `<a class="contribute" href="${GITHUB_REPO_URL}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function renderMissingPhotoPlaceholder() {
  return `
    <a class="topo-photo-placeholder" href="${GITHUB_REPO_URL}" target="_blank" rel="noopener noreferrer">
      <span class="topo-photo-placeholder-icon">${photoPlaceholderIconSvg()}</span>
      <strong>${t("topo.contributePhotoTitle")}</strong>
      <p>${t("topo.contributePhotoBody")}</p>
      <span class="contribute topo-photo-placeholder-cta">${githubIconSvg()}${t("topo.contributePhotoCta")}</span>
    </a>
  `;
}

function requestedAreaId() {
  const id = new URLSearchParams(location.search).get("area");
  if (!id || !/^[a-z0-9-]+$/i.test(id)) return null;
  return id;
}

let pdfUiRefreshQueued = false;

function flushPdfUiRefresh() {
  if (!pdfUiRefreshQueued || pdfLocale) return;
  pdfUiRefreshQueued = false;
  updateStaticTranslations();
  render();
}

function updateStaticTranslations() {
  if (pdfLocale) {
    pdfUiRefreshQueued = true;
    return;
  }
  document.documentElement.lang = state.language;
  document.title = t("site.metaTitle");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  syncLanguageToggle();
  syncThemeToggle();
  syncGradeScaleControls();
}

function allAreaProblems(area) {
  const boulderProblems = (area.boulders ?? []).flatMap((boulder) => boulder.problems ?? []);
  const seen = new Set(boulderProblems.map((problem) => problem.id));
  const standalone = (area.problems ?? []).filter((problem) => !problem.id || !seen.has(problem.id));
  return [...boulderProblems, ...standalone];
}

function photoDisplaySrc(photo) {
  return sitePath(photo?.src || photo?.originalSrc || "");
}

function photoThumbSrc(photo) {
  return sitePath(photo?.thumb || photo?.src || photo?.originalSrc || "");
}

function photoHasDisplaySrc(photo) {
  return Boolean(photo?.src || photo?.originalSrc);
}

function photoForProblem(boulder, problem) {
  const photoId = problemLineSegments(problem)[0]?.photoId || problem?.photoId;
  if (!boulder || !photoId) return null;
  const photo = boulder.photos?.find((item) => item.id === photoId) ?? null;
  return photoHasDisplaySrc(photo) ? photo : null;
}

function displayPhotoForSelection(boulder, problem = null, selectedPhotoId = state.selectedPhotoId) {
  if (!boulder) return null;
  const selected = boulder.photos?.find((item) => item.id === selectedPhotoId) ?? null;
  if (problem && selected && problemUsesPhoto(problem, selected.id) && photoHasDisplaySrc(selected)) return selected;
  if (problem) return photoForProblem(boulder, problem);
  if (photoHasDisplaySrc(selected)) return selected;
  return (boulder.photos ?? []).find((item) => photoHasDisplaySrc(item)) ?? null;
}

function findProblemPhoto(area, boulderId, problemId) {
  const boulder = area?.boulders?.find((item) => item.id === boulderId);
  const problem = boulder?.problems?.find((item) => item.id === problemId);
  return photoForProblem(boulder, problem);
}

function prefetchImage(src) {
  if (!src || prefetchedImages.has(src)) return;
  prefetchedImages.add(src);
  const image = new Image();
  image.decoding = "async";
  image.src = src;
}

function prefetchProblemPhoto(area, boulderId, problemId) {
  prefetchImage(photoDisplaySrc(findProblemPhoto(area, boulderId, problemId)));
}

function bindProblemPhotoPrefetch(button, area) {
  const prefetch = () => prefetchProblemPhoto(area, button.dataset.boulderId, button.dataset.problemId);
  button.addEventListener("pointerenter", prefetch);
  button.addEventListener("focus", prefetch);
}

function prefetchFirstVisibleProblemPhoto(area, selector) {
  const row = Array.from(els.detail.querySelectorAll(selector)).find((item) => !item.hidden && item.style.display !== "none");
  if (row) prefetchProblemPhoto(area, row.dataset.boulderId, row.dataset.problemId);
}

function boulderProblems(boulder) {
  return boulder.problems ?? [];
}

function problemHasLine(problem) {
  return problemLineSegments(problem).some((segment) => segment.line.length >= 2);
}

function indexedBoulderNames(problem, boulder) {
  const sourceJa = String(problem.sourceBoulder ?? "").trim();
  const sourceEn = String(problem.sourceBoulderEn ?? problem.sourceBoulder ?? "").trim();
  if (sourceJa || sourceEn) {
    return {
      boulderNameJa: sourceJa || sourceEn,
      boulderNameEn: sourceEn || sourceJa
    };
  }
  if (problemHasLine(problem)) {
    return {
      boulderNameJa: boulder.nameJa ?? "",
      boulderNameEn: boulder.nameEn ?? boulder.nameJa ?? ""
    };
  }
  return { boulderNameJa: "", boulderNameEn: "" };
}

function problemMetaLine(problem) {
  return [secondaryName(problem), localName({ nameJa: problem.boulderNameJa, nameEn: problem.boulderNameEn }), styleText(problem.style)]
    .filter(Boolean)
    .join(" · ");
}

function allBoulderProblems(area) {
  return (area.boulders ?? []).flatMap((boulder) => boulderProblems(boulder).map((problem) => ({
    ...problem,
    boulderId: boulder.id,
    ...indexedBoulderNames(problem, boulder),
    dangerousLanding: hasDangerousLanding(problem, boulder)
  })));
}

function areaHasTopoPhotos(area) {
  return (area.boulders ?? []).some((boulder) => (boulder.photos ?? []).length > 0);
}

function areaCanExportPdf(area) {
  return area?.problemsPublished !== false && (area?.boulders ?? []).length > 0;
}

function problemMatchesQuery(problem, query) {
  return !query || [
    problem.nameJa,
    problem.nameEn,
    gradeSearchText(problem.grade),
    problem.style,
    problem.boulderNameJa,
    problem.boulderNameEn
  ].join(" ").toLowerCase().includes(query);
}

function searchableText(area) {
  const boulderText = (area.boulders ?? [])
    .map((boulder) => [
      boulder.nameJa,
      boulder.nameEn,
      boulder.problems.map((problem) => `${problem.nameJa} ${problem.nameEn} ${gradeSearchText(problem.grade)} ${problem.style}`).join(" ")
    ].join(" "))
    .join(" ");

  const problemText = allAreaProblems(area)
    .map((problem) => `${problem.nameJa} ${problem.nameEn} ${gradeSearchText(problem.grade)} ${problem.style}`)
    .join(" ");

  return [
    area.nameJa,
    area.nameEn,
    area.prefecture,
    area.region,
    area.accessStatus,
    areaStyleCategories(area).join(" "),
    area.summary,
    area.summaryJa,
    area.summaryEn,
    boulderText,
    problemText
  ].join(" ").toLowerCase();
}

function getFilters() {
  return {
    query: els.search.value.trim().toLowerCase(),
    approach: Number(els.approach.value) || null,
    rock: els.rock.filter((input) => input.checked).map((input) => input.value),
    style: els.style.filter((input) => input.checked).map((input) => input.value),
    parking: els.parking.value || "any",
    train: els.train.checked,
    toilets: els.toilets.checked,
    sort: els.sort.value
  };
}

function filterAreas() {
  const filters = getFilters();
  const areas = state.areas.filter((area) => {
    const matchesQuery = !filters.query || searchableText(area).includes(filters.query);
    const matchesApproach = !filters.approach || (Number.isFinite(area.approachMinutes) && area.approachMinutes <= filters.approach);
    const matchesRock = filters.rock.length === 0 || filters.rock.some((rock) => (area.rockTypes ?? []).includes(rock));
    const matchesStyle = filters.style.length === 0 || filters.style.some((style) => areaStyleCategories(area).includes(style));
    const matchesParking = filters.parking === "any" || area.parking === filters.parking;
    const matchesTrain = !filters.train || area.trainFriendly;
    const matchesToilets = !filters.toilets || area.toilets;

    return matchesQuery && matchesApproach && matchesRock && matchesStyle && matchesParking && matchesTrain && matchesToilets;
  });

  return areas.sort((a, b) => {
    if (filters.sort === "problems") return b.problemCount - a.problemCount;
    if (filters.sort === "approach") {
      const aApproach = Number.isFinite(a.approachMinutes) ? a.approachMinutes : Number.POSITIVE_INFINITY;
      const bApproach = Number.isFinite(b.approachMinutes) ? b.approachMinutes : Number.POSITIVE_INFINITY;
      return aApproach - bApproach;
    }
    return new Date(b.updated).getTime() - new Date(a.updated).getTime();
  });
}

function resetTopoSelection() {
  state.selectedBoulderId = null;
  state.selectedPhotoId = null;
  state.selectedProblemId = null;
  state.selectedGrade = null;
  state.areaView = "overview";
  state.attractionTypeFilter = "all";
  state.areaProblemSearch = "";
  state.boulderMapView = null;
  state.attractionsMapView = null;
}

function gradeSummary(problems) {
  const summaries = new Map();

  GRADE_ORDER.forEach((grade, rank) => {
    const key = gradeFilterKey(grade);
    if (!summaries.has(key)) {
      summaries.set(key, {
        grade: key,
        label: gradeDisplay(grade),
        rank,
        count: 0,
        problems: []
      });
    }
  });

  problems.forEach((problem) => {
    const key = gradeFilterKey(problem.grade);
    const rank = gradeRank(problem.grade);
    const group = summaries.get(key) ?? {
      grade: key,
      label: gradeDisplay(problem.grade),
      rank,
      count: 0,
      problems: []
    };
    group.rank = Math.min(group.rank, rank);
    group.count += 1;
    group.problems.push(problem);
    summaries.set(key, group);
  });

  return Array.from(summaries.values()).sort((a, b) => a.rank - b.rank);
}

function gradeRank(grade) {
  if (isUngradedGrade(grade)) return GRADE_ORDER.length;
  const index = GRADE_ORDER.indexOf(normalizeGrade(grade));
  return index === -1 ? Number.POSITIVE_INFINITY : index;
}

function selectedTopoBoulder() {
  const area = state.areas.find((item) => item.id === state.selectedId);
  return area?.boulders?.find((item) => item.id === state.selectedBoulderId) ?? null;
}

function ensureTopoSelection(area) {
  const firstBoulder = area.boulders?.[0] ?? null;
  const firstPhotoBoulder = area.boulders?.find((item) => (item.photos ?? []).some((photo) => photoHasDisplaySrc(photo))) ?? null;
  const boulder = area.boulders?.find((item) => item.id === state.selectedBoulderId) ?? firstPhotoBoulder ?? firstBoulder;
  const problem = boulder?.problems?.find((item) => item.id === state.selectedProblemId) ?? null;
  const photo = displayPhotoForSelection(boulder, problem);
  state.selectedBoulderId = boulder?.id ?? null;
  state.selectedPhotoId = photo?.id ?? null;
  state.selectedProblemId = problem?.id ?? null;
}

function pointsAttribute(points) {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

function selectedProblemLast(problems, selectedProblemId) {
  if (!selectedProblemId) return problems;
  return [...problems].sort((a, b) => {
    if (a.id === selectedProblemId) return 1;
    if (b.id === selectedProblemId) return -1;
    return 0;
  });
}

function normalizeStartHold(hold) {
  if (Array.isArray(hold) && hold.length >= 2) {
    const x = Number(hold[0]);
    const y = Number(hold[1]);
    const radius = Number(hold[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return {
      x,
      y,
      r: Number.isFinite(radius) && radius > 0 ? radius : 0
    };
  }

  if (hold && typeof hold === "object") {
    const x = Number(hold.x);
    const y = Number(hold.y);
    const radius = Number(hold.r ?? hold.radius);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return {
      x,
      y,
      r: Number.isFinite(radius) && radius > 0 ? radius : 0
    };
  }

  return null;
}

function renderTopoLineGroups(problems, selectedProblemId, photoId = null) {
  return selectedProblemLast(problems, selectedProblemId).map((problem) => {
    const isActive = problem.id === selectedProblemId;
    const role = photoId ? problemLineRole(problem, photoId) : null;
    const line = role ? role.line : (problem.line ?? []);
    if (!line.length) return "";
    const showRestrictions = isActive && (!role || role.isStart);
    const restrictedLines = showRestrictions ? (problem.restrictedLines ?? []).map((restricted) => `
      <g class="topo-restricted-line" aria-label="${t("topo.restrictedLine")}">
        <polyline points="${pointsAttribute(restricted)}"></polyline>
      </g>
    `).join("") : "";

    return `
      <g class="topo-line ${isActive ? "active" : ""} ${state.showAllTopoLines && selectedProblemId && !isActive ? "dimmed" : ""}" data-problem-id="${problem.id}" tabindex="0" role="button" aria-label="${t("topo.selectProblem", { name: localName(problem) })}">
        <polyline points="${pointsAttribute(line)}"></polyline>
        ${role ? lineContinuationMarkup(line, role) : ""}
      </g>
      ${restrictedLines}
    `;
  }).join("");
}

function renderTopoStartAreas(problems, selectedProblemId, photoId = null) {
  if (!selectedProblemId) return "";

  return selectedProblemLast(problems, selectedProblemId).flatMap((problem) => {
    if (problem.id !== selectedProblemId) return [];
    if (photoId && !problemLineRole(problem, photoId).isStart) return [];
    const name = localName(problem);
    return problemStartHolds(problem).flatMap((hold, holdIndex) => {
      if (!(hold.r > 0)) return [];
      return [`
        <g class="topo-start-area active" data-problem-id="${problem.id}" tabindex="0" role="button" aria-label="${t("topo.startHold", { name, number: holdIndex + 1 })}">
          <circle cx="${hold.x}" cy="${hold.y}" r="${hold.r}"></circle>
        </g>
      `];
    });
  }).join("");
}

function distanceToSegment(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) return Math.hypot(point[0] - start[0], point[1] - start[1]);

  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy)));
  const x = start[0] + t * dx;
  const y = start[1] + t * dy;
  return Math.hypot(point[0] - x, point[1] - y);
}

function distanceToProblemLine(point, line = []) {
  if (line.length === 0) return Number.POSITIVE_INFINITY;
  if (line.length === 1) return Math.hypot(point[0] - line[0][0], point[1] - line[0][1]);

  return line.slice(1).reduce((nearest, end, index) => {
    const distance = distanceToSegment(point, line[index], end);
    return Math.min(nearest, distance);
  }, Number.POSITIVE_INFINITY);
}

function problemStartHolds(problem) {
  const holds = problem.startHolds?.length > 0
    ? problem.startHolds
    : (problem.line?.[0] ? [problem.line[0]] : []);
  return holds.map(normalizeStartHold).filter(Boolean);
}

function distanceToStartHold(point, hold) {
  const normalized = normalizeStartHold(hold);
  if (!normalized) return Number.POSITIVE_INFINITY;
  const distance = Math.hypot(point[0] - normalized.x, point[1] - normalized.y);
  return Math.max(0, distance - (normalized.r || 0));
}

function topoNumberOffsets(problems, pointFor = (problem) => problem.line?.at(-1), spacing = 22) {
  const groups = [];

  problems.forEach((problem) => {
    const point = pointFor(problem);
    if (!point) return;

    const nearbyGroup = groups.find((group) => Math.hypot(group.anchor[0] - point[0], group.anchor[1] - point[1]) <= 4);
    if (nearbyGroup) {
      nearbyGroup.problems.push(problem);
      return;
    }

    groups.push({ anchor: point, problems: [problem] });
  });

  return groups.reduce((offsets, group) => {
    if (group.problems.length < 2) return offsets;

    group.problems.forEach((problem, index) => {
      offsets.set(problem.id, (index - ((group.problems.length - 1) / 2)) * spacing);
    });
    return offsets;
  }, new Map());
}

function lineStartNumberPoint(line) {
  if (!line?.length) return null;

  const start = line[0];
  const next = line.find((point, index) => index > 0 && Math.hypot(point[0] - start[0], point[1] - start[1]) >= 1) ?? line[1] ?? start;
  const dx = start[0] - next[0];
  const dy = start[1] - next[1];
  const length = Math.hypot(dx, dy);
  const distance = 3.6;
  const offsetX = length < 0.4 ? 0 : (dx / length) * distance;
  const offsetY = length < 0.4 ? distance : (dy / length) * distance;

  return [
    Math.min(97, Math.max(3, start[0] + offsetX)),
    Math.min(96, Math.max(4, start[1] + offsetY))
  ];
}

function renderTopoMarkers(problems, selectedProblemId, orderedProblems = problems, boulder = null, photoId = null) {
  const lineFor = (problem) => (photoId ? problemLineOnPhoto(problem, photoId) : (problem.line ?? []));
  const numberOffsets = topoNumberOffsets(problems, (problem) => lineFor(problem).at(-1));
  const startNumberOffsets = topoNumberOffsets(problems, (problem) => {
    const role = photoId ? problemLineRole(problem, photoId) : null;
    if (role && !role.isStart) return null;
    return lineStartNumberPoint(lineFor(problem));
  }, 16);

  return selectedProblemLast(problems, selectedProblemId).map((problem) => {
    const index = orderedProblems.findIndex((item) => item.id === problem.id);
    const isActive = problem.id === selectedProblemId;
    const isDimmed = Boolean(selectedProblemId) && !isActive;
    const role = photoId ? problemLineRole(problem, photoId) : null;
    const line = lineFor(problem);
    const isStart = role ? role.isStart : true;
    const isEnd = role ? role.isEnd : true;
    const name = localName(problem);
    const starts = isActive && isStart ? problemStartHolds(problem) : [];
    const startMarkers = starts.map((hold, holdIndex) => `
      <button class="topo-marker start ${hold.r > 0 ? "area" : ""} active" type="button" data-problem-id="${problem.id}" style="left:${hold.x}%;top:${hold.y}%;" aria-label="${t("topo.startHold", { name, number: holdIndex + 1 })}">
        ${starts.length > 1 ? `<i>S</i>` : ""}
      </button>
    `).join("");
    const end = isEnd ? line.at(-1) : line.at(-1);
    const startPoint = isStart ? lineStartNumberPoint(line) : null;
    const numberOffset = numberOffsets.has(problem.id) ? ` --topo-number-offset-x:${numberOffsets.get(problem.id)}px;` : "";
    const startOffset = startNumberOffsets.has(problem.id) ? ` --topo-number-offset-x:${startNumberOffsets.get(problem.id)}px;` : "";
    const dangerous = hasDangerousLanding(problem, boulder);
    const lineLabel = t("topo.lineNumber", { name, number: index + 1 });
    const numberLabel = dangerous ? `${lineLabel}, ${t("topo.dangerousLanding")}` : lineLabel;
    const numberClass = `${isActive ? "active" : ""} ${isDimmed ? "dimmed" : ""}`;
    const startNumber = startPoint ? `<button class="topo-number start ${numberClass}" type="button" data-problem-id="${problem.id}" style="left:${startPoint[0]}%;top:${startPoint[1]}%;${startOffset}" aria-label="${escapeHtml(numberLabel)}">${index + 1}</button>` : "";
    const number = end ? `<button class="topo-number ${numberClass}" type="button" data-problem-id="${problem.id}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;${numberOffset}" aria-label="${escapeHtml(numberLabel)}">${index + 1}${isEnd ? renderLandingSkull(problem, boulder, { hidden: true }) : ""}</button>` : "";
    const restrictions = isActive && isStart ? (problem.restrictedHolds ?? []).map(([x, y]) => `
      <button class="topo-marker restricted" type="button" data-problem-id="${problem.id}" style="left:${x}%;top:${y}%;" aria-label="${t("topo.restrictedHold", { name })}"></button>
    `).join("") : "";

    return `${startMarkers}${startNumber}${number}${restrictions}`;
  }).join("");
}

function continuationAnchor(line, place) {
  const tip = place === "start" ? line?.[0] : line?.at?.(-1);
  const inner = place === "start" ? line?.[1] : line?.at?.(-2);
  let dx = (tip?.[0] ?? 50) - (inner?.[0] ?? tip?.[0] ?? 50);
  let dy = (tip?.[1] ?? 50) - (inner?.[1] ?? tip?.[1] ?? 50);
  if (!inner) {
    dx = place === "start" ? -1 : 1;
    dy = 0;
  }
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const x = Math.min(93, Math.max(7, (tip?.[0] ?? 50) + ux * 8));
  const y = Math.min(92, Math.max(8, (tip?.[1] ?? 50) + uy * 8));
  return {
    x: x.toFixed(2),
    y: y.toFixed(2),
    angle: (Math.atan2(uy, ux) * 180 / Math.PI).toFixed(1)
  };
}

function renderContinuationButton(direction, photoId, line) {
  const { x, y, angle } = continuationAnchor(line, direction === "prev" ? "start" : "end");
  const label = t(direction === "prev" ? "topo.continuesPrevLabel" : "topo.continuesNextLabel");
  return `<button class="topo-continue ${direction}" type="button" data-continue-photo="${escapeHtml(photoId)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" style="left:${x}%;top:${y}%;--continue-angle:${angle}deg"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.75 5.5 16.25 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
}

function renderLineContinuation(problem, photoId) {
  if (!problem || problem.id !== state.selectedProblemId) return "";
  const role = problemLineRole(problem, photoId);
  if (!role.continuesAfter && !role.continuesBefore) return "";
  const previous = role.continuesBefore
    ? renderContinuationButton("prev", role.prevPhotoId, role.line)
    : "";
  const next = role.continuesAfter
    ? renderContinuationButton("next", role.nextPhotoId, role.line)
    : "";
  return `<div class="topo-continue-links">${previous}${next}</div>`;
}

function renderRestrictionNote(problem) {
  if (!problem?.restrictionNote) return "";
  return `<p class="restriction-note"><strong>${t("topo.restricted")}</strong> ${problem.restrictionNote}</p>`;
}

function renderFirstAscensionist(problem) {
  if (!problem?.firstAscensionist) return "";
  return `<p class="problem-credit"><strong>${t("topo.firstAscensionist")}</strong> ${problem.firstAscensionist}</p>`;
}

function renderSelectedProblemCaption(problem, boulder = null) {
  if (!problem) return "";
  const credit = problem.firstAscensionist ? ` · ${t("topo.firstAscensionist")} ${problem.firstAscensionist}` : "";
  const skull = renderLandingSkull(problem, boulder);
  return `
    <div class="topo-selected-caption" aria-live="polite">
      <strong>${localName(problem)}</strong>
      <em>${gradeDisplay(problem.grade)} · ${styleText(problem.style)}${skull ? ` ${skull}` : ""}${credit}</em>
    </div>
  `;
}

function seasonInfo(season) {
  const seasons = {
    spring: { label: t("season.spring"), emoji: "🌸" },
    summer: { label: t("season.summer"), emoji: "☀️" },
    autumn: { label: t("season.autumn"), emoji: "🍁" },
    winter: { label: t("season.winter"), emoji: "❄️" }
  };

  return seasons[season] ?? { label: season, emoji: "•" };
}

function renderSeasonChips(area) {
  const bestSeasons = new Set(area.bestSeason ?? []);

  return (area.season ?? []).map((season) => {
    const info = seasonInfo(season);
    const isBest = bestSeasons.has(season);
    return `<span class="season-chip ${isBest ? "best" : ""}" title="${isBest ? t("season.best") : t("season.climbable")}">${info.emoji} ${info.label}</span>`;
  }).join("");
}

function coordinatesText(coordinates) {
  if (!coordinates) return t("coordinates.notAdded");
  return `${coordinates.lat.toFixed(4)}, ${coordinates.lng.toFixed(4)}`;
}

function coordinatesLink(coordinates) {
  if (!coordinates) return "";
  return `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;
}

function parkingTypeLabel(type) {
  return parkingLabel(type ?? "unknown") ?? t("parking.unknown");
}

function parkingTypeIcon(type) {
  switch (type) {
    case "paid":
      return "¥";
    case "free":
      return "P";
    case "forbidden":
      return "✕";
    default:
      return "?";
  }
}

function parkingCapacityText(capacity) {
  if (typeof capacity === "number") return t("parking.cars", { count: capacity });
  return capacity || t("parking.capacityTbc");
}

function parkingMapsLink(lot, area) {
  return lot.googleMapsUrl || coordinatesLink(lot.coordinates ?? area.coordinates);
}

function mapLocationCoordinates(location) {
  if (Number.isFinite(location?.coordinates?.lat) && Number.isFinite(location?.coordinates?.lng)) {
    return location.coordinates;
  }

  const url = location?.googleMapsUrl ?? "";
  const placeMatches = [...url.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g)];
  const placeMatch = placeMatches.at(-1);
  if (placeMatch) return { lat: Number(placeMatch[1]), lng: Number(placeMatch[2]) };

  const viewportMatch = url.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (viewportMatch) return { lat: Number(viewportMatch[1]), lng: Number(viewportMatch[2]) };

  const queryMatch = decodeURIComponent(url).match(/[?&]query=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  return queryMatch ? { lat: Number(queryMatch[1]), lng: Number(queryMatch[2]) } : null;
}

function washroomsForArea(area) {
  return area.washrooms ?? [];
}

function washroomMapsLink(washroom) {
  return washroom.googleMapsUrl || coordinatesLink(mapLocationCoordinates(washroom));
}

function parkingLotsForArea(area) {
  if ((area.parkingLots ?? []).length > 0) return area.parkingLots;

  return [{
    name: t("parking.details"),
    type: area.parking ?? "unknown",
    capacity: "",
    coordinates: area.coordinates,
    notes: t("parking.defaultNotes"),
    warnings: area.parking === "limited" ? [t("parking.confirmBeforeVisit")] : []
  }];
}

function renderParkingInfo(area) {
  const lots = parkingLotsForArea(area);

  return `
    <section class="parking-section" aria-label="${t("filters.parking")}">
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("filters.parking")}</p>
          <h3>${lots.length === 1 ? t("parking.info") : t("parking.options", { count: lots.length })}</h3>
        </div>
        <span class="badge ${area.parking}">${parkingTypeLabel(area.parking)}</span>
      </div>
      <div class="parking-list">
        ${lots.map((lot) => {
          const link = parkingMapsLink(lot, area);
          return `
          <article class="parking-card">
            <div class="parking-card-main">
              <div>
                <strong><span class="parking-type-icon ${lot.type ?? "unknown"}" aria-hidden="true">${parkingTypeIcon(lot.type)}</span>${lot.name}</strong>
                <p class="summary">${localizedField(lot, "notes") || t("parking.checkConditions")}</p>
              </div>
              ${link ? `<a class="secondary-action parking-map-link" href="${link}" target="_blank" rel="noreferrer">${t("action.googleMaps")}</a>` : ""}
            </div>
            <div class="parking-meta">
              <span>${parkingTypeLabel(lot.type)}</span>
              <span>${parkingCapacityText(lot.capacity)}</span>
            </div>
            ${((state.language === "ja" ? lot.warningsJa : lot.warningsEn) ?? lot.warnings ?? []).length > 0 ? `
              <div class="parking-warnings">
                ${((state.language === "ja" ? lot.warningsJa : lot.warningsEn) ?? lot.warnings ?? []).map((warning) => `<span>${warning}</span>`).join("")}
              </div>
            ` : ""}
          </article>
        `}).join("")}
      </div>
    </section>
  `;
}

function renderMatRentalInfo(area) {
  const rentals = area.matRentals ?? [];
  if (rentals.length === 0) return "";

  return `
    <section class="mat-rental-section" aria-label="${t("matRental.title")}">
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("matRental.eyebrow")}</p>
          <h3>${t("matRental.title")}</h3>
        </div>
      </div>
      <div class="mat-rental-list">
        ${rentals.map((rental) => {
          const notes = localizedField(rental, "notes");
          const name = escapeHtml(localName(rental) || rental.name || "");
          return `
            <article class="mat-rental-card">
              <div class="mat-rental-card-main">
                <div>
                  <strong>${name}</strong>
                  ${notes ? `<p class="summary">${escapeHtml(notes)}</p>` : ""}
                </div>
                ${rental.url ? `<a class="secondary-action mat-rental-link" href="${escapeHtml(rental.url)}" target="_blank" rel="noopener noreferrer">${t("matRental.link")}</a>` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function attractionsData(area) {
  const attractions = area?.attractions;
  if (!attractions || typeof attractions !== "object" || Array.isArray(attractions)) {
    return { places: [], maps: [] };
  }
  return {
    places: attractions.places ?? [],
    maps: attractions.maps ?? []
  };
}

function areaHasAttractions(area) {
  const { places, maps } = attractionsData(area);
  return places.length > 0 || maps.length > 0;
}

function attractionTypeLabel(type) {
  const key = `attractions.type.${type}`;
  const label = t(key);
  return label === key ? t("attractions.type.other") : label;
}

function attractionMapsLink(place) {
  return place.googleMapsUrl || coordinatesLink(mapLocationCoordinates(place));
}

function filteredAttractionPlaces(area) {
  const places = attractionsData(area).places;
  if (state.attractionTypeFilter === "all") return places;
  return places.filter((place) => place.type === state.attractionTypeFilter);
}

function renderAttractionTypeFilters(places) {
  const types = [...new Set(places.map((place) => place.type).filter(Boolean))];
  if (types.length <= 1) return "";

  return `
    <div class="attraction-type-filters" role="group" aria-label="${t("attractions.title")}">
      <button type="button" class="attraction-type-chip ${state.attractionTypeFilter === "all" ? "active" : ""}" data-attraction-type="all">${t("attractions.allTypes")}</button>
      ${types.map((type) => `
        <button type="button" class="attraction-type-chip ${state.attractionTypeFilter === type ? "active" : ""}" data-attraction-type="${escapeHtml(type)}">${attractionTypeLabel(type)}</button>
      `).join("")}
    </div>
  `;
}

function renderAttractionMapsStrip(maps) {
  if (maps.length === 0) return "";

  return `
    <section class="attraction-maps-strip" aria-label="${t("attractions.maps")}">
      <p class="eyebrow">${t("attractions.maps")}</p>
      <div class="attraction-maps-links">
        ${maps.map((map) => `
          <a class="secondary-action attraction-map-link" href="${escapeHtml(map.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(localName(map) || map.name || t("attractions.openMap"))}
            ${map.type ? `<span class="chip">${attractionTypeLabel(map.type)}</span>` : ""}
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function attractionTypeIcon(type) {
  switch (type) {
    case "food":
      return "F";
    case "onsen":
      return "湯";
    case "cafe":
      return "C";
    case "shop":
      return "S";
    case "viewpoint":
      return "V";
    default:
      return "·";
  }
}

function renderAttractionPlaceCard(place) {
  const link = attractionMapsLink(place);
  const notes = localizedField(place, "notes");
  const name = escapeHtml(localName(place) || place.name || "");
  const type = place.type ?? "other";
  return `
    <article class="attraction-card">
      <div class="attraction-card-main">
        <div>
          <strong>
            <span class="attraction-type-icon ${escapeHtml(type)}" aria-hidden="true">${attractionTypeIcon(type)}</span>
            ${name}
          </strong>
          <p class="summary">${escapeHtml(notes || t("attractions.checkNotes"))}</p>
        </div>
        ${link ? `<a class="secondary-action parking-map-link" href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${t("action.googleMaps")}</a>` : ""}
      </div>
      <div class="attraction-meta">
        <span class="chip">${attractionTypeLabel(type)}</span>
      </div>
    </article>
  `;
}

function renderAttractionsScreen(area) {
  const { places, maps } = attractionsData(area);
  const visiblePlaces = filteredAttractionPlaces(area);
  const mappablePlaces = visiblePlaces.filter(mapLocationCoordinates);

  if (places.length === 0 && maps.length === 0) {
    return `
      <div class="attractions-screen">
        <div class="attractions-screen-head">
          <div>
            <p class="eyebrow">${t("attractions.eyebrow")}</p>
            <h2>${areaName(area)}</h2>
            <p class="subtitle">${t("attractions.empty")}</p>
          </div>
          <div class="topo-head-actions">
            <button class="secondary-action" id="attractionsBack" type="button">${t("action.backToArea")}</button>
          </div>
        </div>
        <div class="detail-empty">
          <p>${t("attractions.emptyHint")}</p>
          ${githubContributeLink(t("detail.improveArea"))}
        </div>
      </div>
    `;
  }

  return `
    <div class="attractions-screen">
      <div class="attractions-screen-head">
        <div>
          <p class="eyebrow">${t("attractions.eyebrow")}</p>
          <h2>${t("attractions.title")}</h2>
          <p class="subtitle">${areaName(area)} · ${t("attractions.subtitle", { count: places.length })}</p>
        </div>
        <div class="topo-head-actions">
          <button class="secondary-action" id="attractionsBack" type="button">${t("action.backToArea")}</button>
        </div>
      </div>

      ${renderAttractionMapsStrip(maps)}
      ${renderAttractionTypeFilters(places)}

      ${mappablePlaces.length > 0 ? `
        <section class="attractions-map-panel" aria-label="${t("attractions.map")}">
          <div class="topo-panel-head">
            <p class="eyebrow">${t("attractions.map")}</p>
            <strong>${mappablePlaces.length}</strong>
          </div>
          <div id="attractionsLeafletMap" class="real-map attractions-leaflet-map" role="img" aria-label="${t("attractions.map")}"></div>
        </section>
      ` : ""}

      <section class="attractions-list-section" aria-label="${t("attractions.title")}">
        <div class="attraction-list">
          ${visiblePlaces.map(renderAttractionPlaceCard).join("") || `<div class="topo-empty small">${t("attractions.noFilterMatches")}</div>`}
        </div>
      </section>
    </div>
  `;
}

function localizedGuidebookField(guidebook, field) {
  return localizedField(guidebook, field);
}

function renderAreaReferences(area) {
  const references = (area.references ?? []).filter((item) => item?.url);
  if (references.length === 0) return "";

  return `
    <div class="reference-list">
      ${references.map((item) => `
        <a class="secondary-action reference-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(localName(item) || t("detail.areaInfo"))}
        </a>
      `).join("")}
    </div>
  `;
}

function renderGuidebookInfo(area) {
  const guidebooks = area.guidebooks ?? [];
  if (guidebooks.length === 0) return "";

  return `
    <section class="guidebook-section" aria-label="${t("guidebook.title")}">
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("guidebook.eyebrow")}</p>
          <h3>${t("guidebook.title")}</h3>
        </div>
      </div>
      <div class="guidebook-list">
        ${guidebooks.map((guidebook) => {
          const notes = localizedGuidebookField(guidebook, "notes");
          const sellerGroups = (guidebook.sellers ?? []).reduce((groups, seller) => {
            const region = localizedGuidebookField(seller, "region") || "";
            const existing = groups.find((group) => group.region === region);
            if (existing) existing.sellers.push(seller);
            else groups.push({ region, sellers: [seller] });
            return groups;
          }, []);
          const hasSellers = sellerGroups.length > 0;
          return `
            <article class="guidebook-card${hasSellers ? " has-sellers" : ""}">
              <div class="guidebook-card-main">
                <div class="guidebook-heading">
                  <strong>${escapeHtml(localName(guidebook))}</strong>
                  ${guidebook.required ? `<span class="guidebook-required">${t("guidebook.required")}</span>` : ""}
                </div>
                ${guidebook.publisher ? `<p class="guidebook-publisher">${t("guidebook.publisher", { publisher: escapeHtml(guidebook.publisher) })}</p>` : ""}
                ${notes ? `<p class="summary">${escapeHtml(notes)}</p>` : ""}
                ${hasSellers ? `
                  <div class="guidebook-sellers">
                    <p class="guidebook-sellers-label">${t("guidebook.whereToBuy")}</p>
                    <div class="guidebook-seller-groups">
                      ${sellerGroups.map((group) => `
                        <section class="guidebook-seller-group">
                          ${group.region ? `<h5>${escapeHtml(group.region)}</h5>` : ""}
                          <ul class="guidebook-seller-list">
                            ${group.sellers.map((seller) => `
                              <li>
                                <a class="guidebook-seller-link" href="${escapeHtml(seller.purchaseUrl)}" target="_blank" rel="noopener noreferrer">
                                  <span>${escapeHtml(localName(seller) || seller.name || "")}</span>
                                  ${seller.handle ? `<small>${escapeHtml(seller.handle)}</small>` : ""}
                                </a>
                              </li>
                            `).join("")}
                          </ul>
                        </section>
                      `).join("")}
                    </div>
                  </div>
                ` : ""}
              </div>
              ${guidebook.purchaseUrl ? `<a class="secondary-action guidebook-link" href="${escapeHtml(guidebook.purchaseUrl)}" target="_blank" rel="noopener noreferrer">${t("guidebook.buy")}</a>` : ""}
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function japanMapPoint(coordinates) {
  if (!coordinates) return { x: 50, y: 50 };

  const bounds = {
    minLat: 24.0,
    maxLat: 46.5,
    minLng: 122.5,
    maxLng: 146.5
  };
  const mapPadding = 28 / 900;
  const usable = 1 - mapPadding * 2;
  const lngRatio = (coordinates.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng);
  const latRatio = (bounds.maxLat - coordinates.lat) / (bounds.maxLat - bounds.minLat);
  const x = (mapPadding + lngRatio * usable) * 100;
  const y = (mapPadding + latRatio * usable) * 100;

  return {
    x: Math.max(3, Math.min(97, x)),
    y: Math.max(3, Math.min(97, y))
  };
}

function renderRuleChips(area) {
  const localizedRules = state.language === "ja" ? area.rulesJa : area.rulesEn;
  const rules = localizedRules ?? area.rules ?? [t("rules.checkAccess"), t("rules.respectResidents"), t("rules.leaveNoTrace")];
  return rules.map((rule) => `<span>${rule}</span>`).join("");
}

function topoProblemFilters(area) {
  const styles = Array.from(new Set(allBoulderProblems(area)
    .flatMap((problem) => styleCategories(problem.style))
    .filter(Boolean)
  )).sort((a, b) => CANONICAL_STYLE_OPTIONS.indexOf(a) - CANONICAL_STYLE_OPTIONS.indexOf(b));
  const problems = allBoulderProblems(area)
    .filter((problem) => gradeMatchesSelection(problem.grade))
    .filter((problem) => state.selectedBoulderStyle === "all" || styleMatchesFilter(problem.style, state.selectedBoulderStyle))
    .filter((problem) => problemMatchesQuery(problem, state.problemSearch.trim().toLowerCase()));

  if (state.topoProblemSort !== "guide") {
    const direction = state.topoProblemSort === "grade-desc" ? -1 : 1;
    problems.sort((a, b) => {
      const ungradedDelta = Number(isUngradedGrade(a.grade)) - Number(isUngradedGrade(b.grade));
      if (ungradedDelta !== 0) return ungradedDelta;
      const gradeDelta = (gradeRank(a.grade) - gradeRank(b.grade)) * direction;
      if (gradeDelta !== 0) return gradeDelta;
      return (a.guideNumber ?? 999) - (b.guideNumber ?? 999) || String(a.guideLetter ?? "").localeCompare(String(b.guideLetter ?? ""));
    });
  }

  return { styles, problems };
}

function renderResults() {
  const areas = filterAreas();
  const specialView = state.areaView === "topo" || state.areaView === "attractions";
  const focusedLayout = state.areaFocused || specialView;
  appShell.classList.toggle("area-focused", focusedLayout);
  appShell.classList.toggle("topo-focused", state.areaView === "topo");
  appShell.classList.toggle("attractions-focused", state.areaView === "attractions");
  appShell.classList.toggle("map-mode", state.viewMode === "map" && !focusedLayout);
  appShell.classList.toggle("filters-open", state.mobileFiltersOpen);
  document.body.classList.toggle("area-focused", focusedLayout);
  document.body.classList.toggle("topo-focused", state.areaView === "topo");
  document.body.classList.toggle("attractions-focused", state.areaView === "attractions");
  document.body.classList.toggle("topo-expanded", state.mobileTopoExpanded);
  document.body.classList.toggle("filters-open", state.mobileFiltersOpen);
  els.listMode.classList.toggle("active", state.viewMode === "list");
  els.mapMode.classList.toggle("active", state.viewMode === "map");
  els.focusedListMode.classList.toggle("active", state.viewMode === "list");
  els.focusedMapMode.classList.toggle("active", state.viewMode === "map");
  els.mobileFiltersToggle.setAttribute("aria-expanded", String(state.mobileFiltersOpen));
  els.filters.tabIndex = focusedLayout ? 0 : -1;
  els.filters.setAttribute("aria-label", focusedLayout ? t("filters.title") : t("filters.title"));
  els.resultsPanel.tabIndex = specialView ? 0 : -1;
  els.resultsPanel.setAttribute("aria-label", t("results.eyebrow"));
  els.resultCount.textContent = t("results.count", { count: areas.length });

  if (!state.selectedId && areas.length > 0) {
    state.selectedId = areas[0].id;
  }

  if (!areas.some((area) => area.id === state.selectedId)) {
    state.selectedId = areas[0]?.id ?? null;
    resetTopoSelection();
  }

  if (state.viewMode === "map" && !focusedLayout) {
    renderAreaMap(areas);
    renderDetail();
    return;
  }

  els.results.innerHTML = areas
    .map((area) => `
      <button class="area-card ${area.id === state.selectedId ? "active" : ""}" data-area-id="${area.id}">
        <div class="card-top">
          <div>
            <h3 class="area-title">${areaName(area)}</h3>
            <div class="subtitle">${areaSecondaryName(area)} · ${area.prefecture}</div>
          </div>
          ${accessBadgeHtml(area.accessStatus)}
        </div>
        <p class="summary">${localizedField(area, "summary")}</p>
        <div class="meta-row">
          <span>${problemCountText(area)}</span>
          ${Number.isFinite(area.approachMinutes) ? `<span>${approachText(area, true)}</span>` : ""}
          ${gradeRangeDisplay(area.gradeMin, area.gradeMax) ? `<span>${gradeRangeDisplay(area.gradeMin, area.gradeMax)}</span>` : ""}
        </div>
        <div class="chips">
          ${areaStyleCategories(area).map((style) => `<span class="chip">${styleLabel(style)}</span>`).join("")}
          ${areaHasTopoPhotos(area) ? `<span class="chip chip-blue">${t("topo.photo").toLowerCase()}</span>` : ""}
        </div>
      </button>
    `)
    .join("");

  els.results.querySelectorAll(".area-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (state.selectedId !== card.dataset.areaId) {
        resetTopoSelection();
      }

      state.selectedId = card.dataset.areaId;
      state.areaFocused = false;
      render();
      if (isMobileViewport()) {
        scrollToAreaDetail();
      }
    });
  });

  renderDetail();
}

function renderAreaMap(areas) {
  const selectedArea = areas.find((area) => area.id === state.selectedId) ?? areas[0] ?? null;

  els.results.innerHTML = `
    <div class="map-card">
      <div class="map-head">
        <div>
          <p class="eyebrow">${t("map.areaMap")}</p>
          <h3>${t("map.japanAreas")}</h3>
        </div>
        <span class="chip">${t("map.visible", { count: areas.length })}</span>
      </div>
      <div class="japan-map real-map" id="areaLeafletMap" aria-label="${t("map.searchableAreas")}">
        <div class="map-fallback" aria-hidden="true">
          <img class="japan-outline-img" src="${sitePath("assets/shared/japan-outline.svg")}" alt="">
          ${areas.filter((area) => area.coordinates).map((area) => {
            const { x, y } = japanMapPoint(area.coordinates);
            return `
              <button class="map-pin ${area.id === state.selectedId ? "active" : ""}" style="left:${x}%;top:${y}%;" data-area-id="${area.id}" tabindex="-1">
                <span></span>
                <strong>${areaName(area)}</strong>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  initAreaMap(areas, selectedArea);
}

function publishedCoordinates(coordinates) {
  return Number.isFinite(Number(coordinates?.lat)) && Number.isFinite(Number(coordinates?.lng));
}

function areaHasBoulderMap(area) {
  if (publishedCoordinates(area?.coordinates)) return true;
  return (area?.boulders ?? []).some((boulder) => publishedCoordinates(boulder?.coordinates));
}

function boulderLatLng(area, boulder) {
  if (boulder.coordinates) return [boulder.coordinates.lat, boulder.coordinates.lng];
  if (!boulder.map) return null;

  const origin = area.coordinates;
  const local = boulder.map ?? { x: 50, y: 50 };

  if (!origin) return null;

  return [
    origin.lat + ((50 - local.y) / 50) * 0.0038,
    origin.lng + ((local.x - 50) / 50) * 0.0048
  ];
}

function localMapPoint(origin, coordinates) {
  if (!origin || !coordinates) return null;

  const x = 50 + (((coordinates.lng - origin.lng) / 0.0048) * 50);
  const y = 50 - (((coordinates.lat - origin.lat) / 0.0038) * 50);

  return {
    x: Math.max(3, Math.min(97, x)),
    y: Math.max(3, Math.min(97, y))
  };
}

function renderLocalMapFallback(area, boulders, selectedBoulder, visibleBoulderIds) {
  const parkingLots = parkingLotsForArea(area).filter(mapLocationCoordinates);
  const washrooms = washroomsForArea(area).filter(mapLocationCoordinates);
  return `
    <div class="map-fallback" aria-hidden="true">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path class="map-river wide" d="M8 68 C25 58 42 62 58 51 C70 43 82 40 94 34"></path>
        <path class="map-trail" d="M16 80 C24 68 38 62 51 55 C62 49 73 39 84 25"></path>
      </svg>
      ${parkingLots.map((lot) => {
        const local = area.coordinates ? localMapPoint(area.coordinates, mapLocationCoordinates(lot)) : null;
        if (!local) return "";
        return `
        <button class="parking-pin ${lot.type ?? "unknown"}" style="left:${local.x}%;top:${local.y}%;" tabindex="-1">
          <span>${parkingTypeIcon(lot.type)}</span>
          <strong>${lot.name}</strong>
        </button>
      `;
      }).join("")}
      ${washrooms.map((washroom) => {
        const local = area.coordinates ? localMapPoint(area.coordinates, mapLocationCoordinates(washroom)) : null;
        if (!local) return "";
        return `
        <button class="washroom-pin" style="left:${local.x}%;top:${local.y}%;" tabindex="-1">
          <span>WC</span>
          <strong>${washroom.name ?? t("facilities.washroomFallback")}</strong>
        </button>
      `;
      }).join("")}
      ${boulders.filter((boulder) => boulder.coordinates || boulder.map).map((boulder) => `
        <button class="boulder-pin ${boulder.id === selectedBoulder?.id ? "active" : ""} ${visibleBoulderIds.has(boulder.id) ? "" : "muted"} ${boulder.accessStatus && boulder.accessStatus !== "open" ? boulder.accessStatus : ""}" style="left:${boulder.map?.x ?? 50}%;top:${boulder.map?.y ?? 50}%;" data-boulder-id="${boulder.id}" tabindex="-1">
          <span></span>
          <strong>${localName(boulder)}</strong>
        </button>
      `).join("")}
    </div>
  `;
}

function renderLocalMap(area, boulders, selectedBoulder, visibleBoulderIds, extraClass = "") {
  return `
    <div
      class="local-map real-map boulder-leaflet-map ${extraClass}"
      id="boulderLeafletMap"
      data-visible-boulder-ids="${Array.from(visibleBoulderIds).join(",")}"
      aria-label="${t("map.searchableAreas")} ${areaName(area)}">
      ${renderLocalMapFallback(area, boulders, selectedBoulder, visibleBoulderIds)}
    </div>
  `;
}

function initAreaMap(areas, selectedArea) {
  const container = document.querySelector("#areaLeafletMap");
  if (!container) return;

  if (areaMapInstance) {
    areaMapInstance.remove();
    areaMapInstance = null;
  }

  if (!window.L) {
    container.classList.add("leaflet-unavailable");
    return;
  }

  const map = window.L.map(container, {
    attributionControl: true,
    scrollWheelZoom: true,
    zoomControl: false
  });
  areaMapInstance = map;
  container.classList.add("leaflet-ready");

  window.L.control.zoom({ position: "bottomright" }).addTo(map);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const bounds = [];
  const rememberMapView = () => {
    const center = map.getCenter();
    state.areaMapView = {
      lat: center.lat,
      lng: center.lng,
      zoom: map.getZoom()
    };
  };
  const selectArea = (area) => {
    rememberMapView();

    if (state.selectedId !== area.id) {
      resetTopoSelection();
    }

    state.selectedId = area.id;
    render();
    if (isMobileViewport()) {
      scrollToAreaDetail();
    }
  };

  areas.forEach((area) => {
    if (!area.coordinates) return;

    const latLng = [area.coordinates.lat, area.coordinates.lng];
    bounds.push(latLng);
    const isActive = area.id === state.selectedId;
    const marker = window.L.marker(latLng, {
      icon: window.L.divIcon({
        className: `area-map-marker ${isActive ? "active" : ""}`,
        html: `<span></span><strong>${areaName(area)}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${areaName(area)} / ${areaSecondaryName(area)}`
    });

    marker.on("click", () => selectArea(area));
    marker.on("add", () => {
      marker.getElement()?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        selectArea(area);
      });
    });
    marker.addTo(map);
  });

  if (state.areaMapView) {
    map.setView([state.areaMapView.lat, state.areaMapView.lng], state.areaMapView.zoom);
  } else if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [56, 56], maxZoom: 8 });
  } else if (selectedArea?.coordinates) {
    map.setView([selectedArea.coordinates.lat, selectedArea.coordinates.lng], 10);
  } else {
    map.setView([36.2048, 138.2529], 5);
  }

  map.on("moveend zoomend", rememberMapView);
  setTimeout(() => map.invalidateSize(), 0);
}

function initBoulderMap(area) {
  const container = document.querySelector("#boulderLeafletMap");
  if (!container || !area) return;

  if (boulderMapInstance) {
    boulderMapInstance.remove();
    boulderMapInstance = null;
  }

  if (!window.L) {
    container.classList.add("leaflet-unavailable");
    return;
  }

  const visibleBoulderIds = new Set((container.dataset.visibleBoulderIds ?? "").split(",").filter(Boolean));
  const boulders = area.boulders ?? [];
  const parkingLots = parkingLotsForArea(area).filter(mapLocationCoordinates);
  const washrooms = washroomsForArea(area).filter(mapLocationCoordinates);
  const map = window.L.map(container, {
    attributionControl: true,
    scrollWheelZoom: true,
    zoomControl: false
  });
  boulderMapInstance = map;
  container.classList.add("leaflet-ready");

  window.L.control.zoom({ position: "bottomright" }).addTo(map);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const rememberMapView = () => {
    const center = map.getCenter();
    state.boulderMapView = {
      areaId: area.id,
      lat: center.lat,
      lng: center.lng,
      zoom: map.getZoom()
    };
  };
  const selectBoulder = (boulder) => {
    rememberMapView();
    state.selectedBoulderId = boulder.id;
    state.selectedProblemId = null;
    state.selectedPhotoId = null;
    render();
  };

  const bounds = [];
  parkingLots.forEach((lot) => {
    const coordinates = mapLocationCoordinates(lot);
    const latLng = [coordinates.lat, coordinates.lng];
    bounds.push(latLng);
    const marker = window.L.marker(latLng, {
      icon: window.L.divIcon({
        className: `parking-map-marker ${lot.type ?? "unknown"}`,
        html: `<span>${parkingTypeIcon(lot.type)}</span><strong>${lot.name} · ${parkingTypeLabel(lot.type)}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${lot.name} / ${parkingTypeLabel(lot.type)}`
    });

    const link = parkingMapsLink(lot, area);
    const popup = `
      <div class="parking-map-popup">
        <strong>${lot.name}</strong>
        <p>${parkingTypeLabel(lot.type)} · ${parkingCapacityText(lot.capacity)}</p>
        <p>${lot.notes ?? t("parking.checkConditions")}</p>
        ${link ? `<a href="${link}" target="_blank" rel="noreferrer">${t("action.googleMaps")}</a>` : ""}
      </div>
    `;
    marker.bindPopup(popup);
    marker.addTo(map);
  });

  washrooms.forEach((washroom) => {
    const coordinates = mapLocationCoordinates(washroom);
    const latLng = [coordinates.lat, coordinates.lng];
    const name = washroom.name ?? t("facilities.washroomFallback");
    bounds.push(latLng);
    const marker = window.L.marker(latLng, {
      icon: window.L.divIcon({
        className: "washroom-map-marker",
        html: `<span>WC</span><strong>${name}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${name} / ${t("facilities.washroom")}`
    });

    const link = washroomMapsLink(washroom);
    marker.bindPopup(`
      <div class="parking-map-popup facility-map-popup">
        <strong>${name}</strong>
        <p>${washroom.notes ?? t("facilities.details")}</p>
        ${link ? `<a href="${link}" target="_blank" rel="noreferrer">${t("action.googleMaps")}</a>` : ""}
      </div>
    `);
    marker.addTo(map);
  });

  boulders.forEach((boulder) => {
    const latLng = boulderLatLng(area, boulder);
    if (!latLng) return;

    const isActive = boulder.id === state.selectedBoulderId;
    const isVisible = visibleBoulderIds.size === 0 || visibleBoulderIds.has(boulder.id);
    bounds.push(latLng);
    const marker = window.L.marker(latLng, {
      icon: window.L.divIcon({
        className: `boulder-map-marker ${isActive ? "active" : ""} ${isVisible ? "" : "muted"} ${boulder.accessStatus && boulder.accessStatus !== "open" ? boulder.accessStatus : ""}`,
        html: `<span></span><strong>${localName(boulder)}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${localName(boulder)} / ${secondaryName(boulder)}`
    });

    marker.on("click", () => selectBoulder(boulder));
    marker.on("add", () => {
      marker.getElement()?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        selectBoulder(boulder);
      });
    });
    marker.addTo(map);
  });

  if (state.boulderMapView?.areaId === area.id) {
    map.setView([state.boulderMapView.lat, state.boulderMapView.lng], state.boulderMapView.zoom);
  } else if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 17 });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 17);
  } else if (area.coordinates) {
    map.setView([area.coordinates.lat, area.coordinates.lng], 16);
  }

  map.on("moveend zoomend", rememberMapView);
  setTimeout(() => map.invalidateSize(), 0);
}

function initAttractionsMap(area) {
  const container = document.querySelector("#attractionsLeafletMap");
  if (!container || !area) return;

  if (attractionsMapInstance) {
    attractionsMapInstance.remove();
    attractionsMapInstance = null;
  }

  if (!window.L) {
    container.classList.add("leaflet-unavailable");
    return;
  }

  const places = filteredAttractionPlaces(area).filter(mapLocationCoordinates);
  if (places.length === 0) return;

  const map = window.L.map(container, {
    attributionControl: true,
    scrollWheelZoom: true,
    zoomControl: false
  });
  attractionsMapInstance = map;
  container.classList.add("leaflet-ready");

  window.L.control.zoom({ position: "bottomright" }).addTo(map);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const rememberMapView = () => {
    const center = map.getCenter();
    state.attractionsMapView = {
      areaId: area.id,
      lat: center.lat,
      lng: center.lng,
      zoom: map.getZoom()
    };
  };

  const bounds = [];
  places.forEach((place) => {
    const coordinates = mapLocationCoordinates(place);
    const latLng = [coordinates.lat, coordinates.lng];
    bounds.push(latLng);
    const name = localName(place) || place.name || attractionTypeLabel(place.type);
    const type = place.type ?? "other";
    const marker = window.L.marker(latLng, {
      icon: window.L.divIcon({
        className: `attraction-map-marker ${type}`,
        html: `<span>${attractionTypeIcon(type)}</span><strong>${escapeHtml(name)}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${name} / ${attractionTypeLabel(type)}`
    });

    const link = attractionMapsLink(place);
    const notes = localizedField(place, "notes") || t("attractions.checkNotes");
    marker.bindPopup(`
      <div class="parking-map-popup attraction-map-popup">
        <strong>${escapeHtml(name)}</strong>
        <p>${attractionTypeLabel(type)}</p>
        <p>${escapeHtml(notes)}</p>
        ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${t("action.googleMaps")}</a>` : ""}
      </div>
    `);
    marker.addTo(map);
  });

  if (state.attractionsMapView?.areaId === area.id) {
    map.setView([state.attractionsMapView.lat, state.attractionsMapView.lng], state.attractionsMapView.zoom);
  } else if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 14);
  } else if (area.coordinates) {
    map.setView([area.coordinates.lat, area.coordinates.lng], 13);
  }

  map.on("moveend zoomend", rememberMapView);
  setTimeout(() => map.invalidateSize(), 0);
}

function focusBoulderOnMap(area, boulder) {
  const latLng = boulderLatLng(area, boulder);
  if (!latLng) return;

  state.boulderMapView = {
    areaId: area.id,
    lat: latLng[0],
    lng: latLng[1],
    zoom: boulderMapInstance?.getZoom() ?? state.boulderMapView?.zoom ?? 17
  };
}

function syncProblemListSelection(selectedId) {
  els.detail.querySelectorAll(".problem-index-row, .problem-select").forEach((button) => {
    button.classList.toggle("active", Boolean(selectedId) && button.dataset.problemId === selectedId);
  });
  if (!selectedId) return;

  const list = els.detail.querySelector(".topo-index-list");
  const row = list?.querySelector(`.problem-index-row[data-problem-id="${CSS.escape(selectedId)}"]`);
  if (!list || !row || row.hidden) return;

  const padding = 8;
  const listRect = list.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();
  const outOfView = rowRect.top < listRect.top + padding || rowRect.bottom > listRect.bottom - padding;

  // Pin the selected row near the top of the list so it isn't left at the
  // bottom of a tall panel (often below the browser fold).
  if (outOfView) {
    if (isMobileViewport()) releaseProblemRowFocus();
    list.scrollTop += rowRect.top - listRect.top - padding;
  }

  if (isMobileViewport()) return;

  const visibleRect = row.getBoundingClientRect();
  const viewportTop = padding;
  const viewportBottom = window.innerHeight - padding;
  if (visibleRect.bottom > viewportBottom || visibleRect.top < viewportTop) {
    row.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }
}

function topoScrollParent() {
  const detail = els.detail;
  if (!detail) return null;
  const overflow = getComputedStyle(detail).overflowY;
  if ((overflow === "auto" || overflow === "scroll") && detail.scrollHeight > detail.clientHeight + 1) return detail;
  return document.scrollingElement || document.documentElement;
}

function replaceTopoPhotoPanel(area, anchor = null) {
  const panel = els.detail?.querySelector(".topo-photo-panel");
  if (!area || !panel) return;
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  const detailTop = els.detail.scrollTop;
  const list = els.detail.querySelector(".topo-index-list");
  const listTop = list?.scrollTop ?? 0;
  const anchorNode = anchor ?? panel.querySelector(".topo-photo-frame") ?? panel;
  const keepTab = anchorNode.classList?.contains("photo-tab");
  const anchorTop = anchorNode.getBoundingClientRect().top;
  if (document.activeElement instanceof HTMLElement && panel.contains(document.activeElement)) {
    document.activeElement.blur();
  }

  panel.innerHTML = renderTopoViewer(area);
  bindPhotoTopoEvents();

  const restoreScroll = () => {
    window.scrollTo(scrollX, scrollY);
    els.detail.scrollTop = detailTop;
    const nextList = els.detail.querySelector(".topo-index-list");
    if (nextList) nextList.scrollTop = listTop;
  };
  const alignAnchor = () => {
    restoreScroll();
    const nextAnchor = (keepTab ? panel.querySelector(".photo-tab.active") : null)
      ?? panel.querySelector(".topo-photo-frame")
      ?? panel;
    const delta = nextAnchor.getBoundingClientRect().top - anchorTop;
    if (Math.abs(delta) < 1) return;
    const scroller = topoScrollParent();
    if (scroller === els.detail) scroller.scrollTop += delta;
    else window.scrollBy(0, delta);
  };
  restoreScroll();
  requestAnimationFrame(alignAnchor);
}

function updateProblemSelectionInPlace(problemId, { stayOnPhoto = false } = {}) {
  const area = state.areas.find((item) => item.id === state.selectedId);
  const boulder = area?.boulders?.find((item) => item.id === state.selectedBoulderId);
  const nextProblem = boulder?.problems.find((problem) => problem.id === problemId) ?? null;
  const currentPhotoId = state.selectedPhotoId ?? null;
  const stayHere = stayOnPhoto && nextProblem && currentPhotoId && problemUsesPhoto(nextProblem, currentPhotoId);
  const nextPhoto = nextProblem
    ? (stayHere
      ? boulder.photos?.find((item) => item.id === currentPhotoId) ?? photoForProblem(boulder, nextProblem)
      : photoForProblem(boulder, nextProblem))
    : displayPhotoForSelection(boulder, null);
  const nextPhotoId = nextPhoto?.id ?? null;

  if (nextPhotoId !== (state.selectedPhotoId ?? null)) {
    state.selectedProblemId = nextProblem?.id ?? null;
    state.selectedPhotoId = nextPhotoId;
    if (els.detail.querySelector(".topo-photo-scroller") && nextPhotoId && boulder) {
      refreshAllTopoStages(boulder);
      syncSelectedProblemCaption(nextProblem, boulder);
      syncProblemListSelection(state.selectedProblemId);
      syncHideLineToggle();
      scrollExpandedPhotoIntoView(nextPhotoId, "smooth");
      const slides = [...els.detail.querySelectorAll(".topo-photo-slide")];
      const index = slides.findIndex((slide) => slide.dataset.photoId === nextPhotoId);
      if (index >= 0) updateExpandedPhotoPager(index, slides.length);
      requestAnimationFrame(() => syncProblemListSelection(state.selectedProblemId));
      return;
    }
    const panel = els.detail.querySelector(".topo-photo-panel");
    if (area && panel) {
      replaceTopoPhotoPanel(area, panel.querySelector(".topo-photo-frame"));
    }
    syncProblemListSelection(state.selectedProblemId);
    syncHideLineToggle();
    requestAnimationFrame(() => syncProblemListSelection(state.selectedProblemId));
    return;
  }

  state.selectedProblemId = problemId || null;
  if (!state.selectedProblemId) {
    setShowAllTopoLines(true);
    syncLinesToggle();
  }
  const selectedProblem = boulder?.problems.find((problem) => problem.id === state.selectedProblemId) ?? null;
  syncProblemListSelection(state.selectedProblemId);
  refreshAllTopoStages(boulder);
  syncSelectedProblemCaption(selectedProblem, boulder);
  syncHideLineToggle();

  const topoSidebar = els.detail.querySelector(".topo-sidebar");
  const existingNote = topoSidebar?.querySelector(".restriction-note");
  existingNote?.remove();
  const note = renderRestrictionNote(selectedProblem);
  if (topoSidebar && note) {
    topoSidebar.querySelector(".summary")?.insertAdjacentHTML("beforebegin", note);
  }

}

function selectNearestProblemFromPhoto(event) {
  const stage = event.currentTarget;
  const area = state.areas.find((item) => item.id === state.selectedId);
  const boulder = area?.boulders?.find((item) => item.id === state.selectedBoulderId);
  if (!boulder) return;

  const photoId = stage.dataset.photoId || state.selectedPhotoId;
  if (photoId) state.selectedPhotoId = photoId;

  const rect = stage.getBoundingClientRect();
  const point = [
    ((event.clientX - rect.left) / rect.width) * 100,
    ((event.clientY - rect.top) / rect.height) * 100
  ];
  const lineHidden = stage.classList.contains("hide-selected-line");
  const visibleProblemIds = new Set(Array.from(stage.querySelectorAll(".topo-line")).filter((line) => !(lineHidden && line.classList.contains("active"))).map((line) => line.dataset.problemId));
  const nearest = boulder.problems
    .filter((problem) => visibleProblemIds.has(problem.id))
    .map((problem) => {
      const lineDistance = distanceToProblemLine(point, problemLineOnPhoto(problem, photoId));
      const startDistance = problem.id === state.selectedProblemId
        ? problemStartHolds(problem).reduce((closest, hold) => (
          Math.min(closest, distanceToStartHold(point, hold))
        ), Number.POSITIVE_INFINITY)
        : Number.POSITIVE_INFINITY;
      return { problem, distance: Math.min(lineDistance, startDistance) };
    })
    .sort((a, b) => a.distance - b.distance)[0];

  if (nearest && nearest.distance <= 7) {
    updateProblemSelectionInPlace(nearest.problem.id === state.selectedProblemId ? null : nearest.problem.id, { stayOnPhoto: true });
    return;
  }

  if (lineHidden) return;
  updateProblemSelectionInPlace(null);
}

function selectProblem(area, boulderId, problemId) {
  const sameBoulder = state.selectedBoulderId === boulderId;
  const wasInTopo = state.areaView === "topo";
  const boulder = (area.boulders ?? []).find((item) => item.id === boulderId);
  const problem = boulder?.problems.find((item) => item.id === problemId) ?? null;
  const targetPhotoId = problemLineSegments(problem)[0]?.photoId || problem?.photoId || null;
  const pageScrollX = window.scrollX;
  const pageScrollY = window.scrollY;
  const detailScrollTop = els.detail.scrollTop;
  const problemListScrollTop = els.detail.querySelector(".topo-index-list")?.scrollTop ?? 0;

  if (sameBoulder && wasInTopo && els.detail.querySelector(".topo-stage")) {
    const nextId = problemId === state.selectedProblemId ? null : problemId;
    releaseProblemRowFocus();
    updateProblemSelectionInPlace(nextId);
    if (nextId) scrollMobileTopoPhotoIntoView(pageScrollX, pageScrollY);
    return;
  }

  if (boulder) {
    focusBoulderOnMap(area, boulder);
  }

  releaseProblemRowFocus();
  state.selectedBoulderId = boulderId;
  state.selectedProblemId = problemId;
  state.selectedPhotoId = targetPhotoId;
  state.areaView = "topo";
  if (!wasInTopo && isMobileViewport()) state.topoMapCollapsed = false;
  render();

  if (isMobileViewport()) {
    scrollMobileTopoPhotoIntoView(pageScrollX, pageScrollY);
    return;
  }

  if (!wasInTopo) {
    scrollToAppShellTop();
    return;
  }

  const restoreScroll = () => {
    window.scrollTo({ top: pageScrollY, left: window.scrollX, behavior: "auto" });
    els.detail.scrollTop = detailScrollTop;
    const problemList = els.detail.querySelector(".topo-index-list");
    if (problemList) {
      problemList.scrollTop = problemListScrollTop;
    }
  };
  restoreScroll();
  requestAnimationFrame(restoreScroll);
}

function topoOverlayProblems(allProblems, photoId) {
  const selectedProblem = allProblems.find((problem) => problem.id === state.selectedProblemId) ?? null;
  const photoProblems = photoId
    ? allProblems.filter((problem) => problemUsesPhoto(problem, photoId))
    : allProblems;
  const overlayProblems = state.showAllTopoLines
    ? photoProblems
    : (selectedProblem && (!photoId || problemUsesPhoto(selectedProblem, photoId)) ? [selectedProblem] : []);
  return { selectedProblem, overlayProblems };
}

function hideSelectedLineActive() {
  return state.hideSelectedLine && !state.showAllTopoLines && Boolean(state.selectedProblemId);
}

function renderTopoStageControls() {
  const hideLineVisible = Boolean(state.selectedProblemId) && !state.showAllTopoLines;
  return `
    <div class="topo-stage-controls">
      <button class="topo-lines-toggle" id="topoLinesToggle" type="button" aria-pressed="${state.showAllTopoLines}">
        ${state.showAllTopoLines ? t("topo.hideAllLines") : t("topo.showAllLines")}
      </button>
      <button class="topo-lines-toggle topo-hide-line-toggle" type="button" aria-pressed="${state.hideSelectedLine}" ${hideLineVisible ? "" : "hidden"}>
        ${state.hideSelectedLine ? t("topo.showLine") : t("topo.hideLine")}
      </button>
    </div>
    <button class="topo-expand-toggle" id="topoExpandToggle" type="button" aria-pressed="${state.mobileTopoExpanded}" aria-label="${state.mobileTopoExpanded ? t("topo.exitExpanded") : t("topo.expandPhoto")}">
      ${state.mobileTopoExpanded ? t("topo.exitExpanded") : t("topo.expandPhoto")}
    </button>
  `;
}

function renderExpandedPhotoNav(direction, index, total) {
  const disabled = direction === "prev" ? index <= 0 : index >= total - 1;
  const label = direction === "prev" ? t("topo.prevPhoto") : t("topo.nextPhoto");
  const path = direction === "prev"
    ? "M14.25 5.5 7.75 12l6.5 6.5"
    : "M9.75 5.5 16.25 12l-6.5 6.5";
  return `
    <button class="topo-photo-nav ${direction}" type="button" aria-label="${escapeHtml(label)}"${disabled ? " disabled" : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  `;
}

function renderExpandedPhotoPager(index, total) {
  const current = Math.max(1, index + 1);
  return `
    <div class="topo-photo-pager" aria-live="polite" aria-label="${escapeHtml(t("topo.photoPosition", { current, total }))}">
      <span aria-hidden="true">${current}/${total}</span>
    </div>
  `;
}

function renderTopoPhotoStage(boulder, photo, allProblems, { chrome = false } = {}) {
  const { overlayProblems } = topoOverlayProblems(allProblems, photo.id);
  const selectedProblem = allProblems.find((problem) => problem.id === state.selectedProblemId) ?? null;
  const priority = photo.id === state.selectedPhotoId ? "high" : "low";
  return `
    <div class="topo-stage${hideSelectedLineActive() ? " hide-selected-line" : ""}"${chrome ? " id=\"topoStage\"" : ""} data-photo-id="${escapeHtml(photo.id)}"${topoPhotoFrameStyle(photo)}>
      <img src="${escapeHtml(photoDisplaySrc(photo))}" alt="${escapeHtml(t("topo.boulderPhotoAlt", { name: localName(boulder) }))}" decoding="async" fetchpriority="${priority}" draggable="false">
      <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="${escapeHtml(t("topo.problemLines"))}">
        ${renderTopoStartAreas(overlayProblems, state.selectedProblemId, photo.id)}
        ${renderTopoLineGroups(overlayProblems, state.selectedProblemId, photo.id)}
      </svg>
      <div class="topo-marker-layer" aria-hidden="true">${renderTopoMarkers(overlayProblems, state.selectedProblemId, allProblems, boulder, photo.id)}</div>
      ${renderLineContinuation(selectedProblem, photo.id)}
      ${chrome ? `${renderTopoStageControls()}${renderSelectedProblemCaption(selectedProblem, boulder)}` : ""}
    </div>
  `;
}

function renderTopoPhotoTabs(boulderPhotos, activePhotoId, selectedProblem) {
  if (boulderPhotos.length < 2) return "";
  return `<div class="photo-tabs" aria-label="${t("topo.photo")}">
    ${boulderPhotos.map((item, index) => `
      <button type="button" class="photo-tab ${item.id === activePhotoId ? "active" : ""} ${selectedProblem && problemLineSegments(selectedProblem).length > 1 && problemUsesPhoto(selectedProblem, item.id) ? "has-line" : ""}" data-photo-id="${item.id}" title="${localizedField(item, "caption")}">
        <img src="${photoThumbSrc(item)}" alt="" loading="lazy" decoding="async">
        <span>${index + 1}</span>
      </button>
    `).join("")}
  </div>`;
}

function renderTopoPhotoFrame(boulder, photo, allProblems, selectedProblem) {
  const boulderPhotos = boulder.photos ?? [];
  const scrollPhotos = state.mobileTopoExpanded
    ? boulderPhotos.filter((item) => photoHasDisplaySrc(item))
    : [];
  const tabs = renderTopoPhotoTabs(boulderPhotos, photo?.id, selectedProblem);

  if (scrollPhotos.length > 1) {
    const activeIndex = Math.max(0, scrollPhotos.findIndex((item) => item.id === photo?.id));
    return `
      <div class="topo-photo-frame has-photo-rail">
        ${renderExpandedPhotoNav("prev", activeIndex, scrollPhotos.length)}
        <div class="topo-photo-scroller" role="region" aria-label="${escapeHtml(t("topo.photoScroller"))}">
          ${scrollPhotos.map((item, index) => `
            <div class="topo-photo-slide" role="group" aria-label="${escapeHtml(t("topo.photoPosition", { current: index + 1, total: scrollPhotos.length }))}" data-photo-id="${escapeHtml(item.id)}">
              ${renderTopoPhotoStage(boulder, item, allProblems)}
            </div>
          `).join("")}
        </div>
        ${renderExpandedPhotoNav("next", activeIndex, scrollPhotos.length)}
        <div class="topo-expanded-chrome">
          ${renderTopoStageControls()}
          <div class="topo-photo-status">
            ${renderExpandedPhotoPager(activeIndex, scrollPhotos.length)}
            ${renderSelectedProblemCaption(selectedProblem, boulder)}
          </div>
        </div>
        ${tabs}
      </div>
    `;
  }

  return `
    <div class="topo-photo-frame ${boulderPhotos.length > 1 ? "has-photo-rail" : ""}">
      ${photo ? renderTopoPhotoStage(boulder, photo, allProblems, { chrome: true }) : renderMissingPhotoPlaceholder()}
      ${tabs}
    </div>
  `;
}

function setShowAllTopoLines(showAll) {
  state.showAllTopoLines = showAll;
  if (showAll) state.hideSelectedLine = false;
}

function syncHideLineToggle() {
  const visible = Boolean(state.selectedProblemId) && !state.showAllTopoLines;
  const hidden = hideSelectedLineActive();
  els.detail.querySelectorAll(".topo-stage").forEach((stage) => {
    stage.classList.toggle("hide-selected-line", hidden);
  });
  els.detail.querySelectorAll(".topo-hide-line-toggle").forEach((button) => {
    button.hidden = !visible;
    button.setAttribute("aria-pressed", String(state.hideSelectedLine));
    button.textContent = state.hideSelectedLine ? t("topo.showLine") : t("topo.hideLine");
  });
}

function syncLinesToggle() {
  const button = els.detail.querySelector("#topoLinesToggle");
  if (button) {
    button.setAttribute("aria-pressed", String(state.showAllTopoLines));
    button.textContent = state.showAllTopoLines ? t("topo.hideAllLines") : t("topo.showAllLines");
  }
  syncHideLineToggle();
}

function syncSelectedProblemCaption(problem, boulder) {
  const html = renderSelectedProblemCaption(problem, boulder);
  const existing = els.detail.querySelector(".topo-photo-panel .topo-selected-caption");
  if (existing) {
    if (html) existing.outerHTML = html;
    else existing.remove();
    return;
  }
  if (!html) return;
  const status = els.detail.querySelector(".topo-photo-status");
  if (status) {
    status.insertAdjacentHTML("beforeend", html);
    return;
  }
  const stage = els.detail.querySelector(`.topo-stage[data-photo-id="${CSS.escape(state.selectedPhotoId || "")}"]`)
    ?? els.detail.querySelector(".topo-stage");
  stage?.insertAdjacentHTML("beforeend", html);
}

function updateExpandedPhotoPager(index, total) {
  const pager = els.detail.querySelector(".topo-photo-pager");
  if (pager && total >= 1) {
    const current = index + 1;
    pager.setAttribute("aria-label", t("topo.photoPosition", { current, total }));
    pager.innerHTML = `<span aria-hidden="true">${current}/${total}</span>`;
  }
  const prev = els.detail.querySelector(".topo-photo-nav.prev");
  const next = els.detail.querySelector(".topo-photo-nav.next");
  if (prev) prev.disabled = index <= 0;
  if (next) next.disabled = index >= total - 1;
}

function refreshTopoStage(stage, boulder) {
  const allProblems = boulder?.problems ?? [];
  const photoId = stage.dataset.photoId || state.selectedPhotoId;
  const { selectedProblem, overlayProblems } = topoOverlayProblems(allProblems, photoId);
  const overlay = stage.querySelector(".topo-overlay");
  if (overlay) {
    overlay.innerHTML = `${renderTopoStartAreas(overlayProblems, state.selectedProblemId, photoId)}${renderTopoLineGroups(overlayProblems, state.selectedProblemId, photoId)}`;
  }
  const markerLayer = stage.querySelector(".topo-marker-layer");
  if (markerLayer) {
    markerLayer.innerHTML = renderTopoMarkers(overlayProblems, state.selectedProblemId, allProblems, boulder, photoId);
  }
  stage.querySelector(".topo-continue-links")?.remove();
  const continuation = renderLineContinuation(selectedProblem, photoId);
  if (continuation) stage.insertAdjacentHTML("beforeend", continuation);
  bindTopoProblemTargets(stage);
  bindLineContinuation(stage);
}

function refreshAllTopoStages(boulder) {
  if (!boulder) return;
  els.detail.querySelectorAll(".topo-photo-panel .topo-stage").forEach((stage) => {
    refreshTopoStage(stage, boulder);
  });
}

function expandedSlideIndex(scroller) {
  const slides = [...scroller.querySelectorAll(".topo-photo-slide")];
  if (!slides.length) return { slides, index: 0 };
  const center = scroller.getBoundingClientRect().left + (scroller.clientWidth / 2);
  let index = 0;
  let best = Infinity;
  slides.forEach((slide, slideIndex) => {
    const rect = slide.getBoundingClientRect();
    const distance = Math.abs(rect.left + (rect.width / 2) - center);
    if (distance < best) {
      best = distance;
      index = slideIndex;
    }
  });
  return { slides, index };
}

function placeExpandedPhotoNav(slide) {
  const frame = slide?.closest(".topo-photo-frame");
  const scroller = frame?.querySelector(".topo-photo-scroller");
  const stage = slide?.querySelector(".topo-stage");
  const prev = frame?.querySelector(".topo-photo-nav.prev");
  const next = frame?.querySelector(".topo-photo-nav.next");
  if (!frame || !scroller || !stage || !prev || !next) return;
  const frameRect = frame.getBoundingClientRect();
  const scrollerRect = scroller.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  if (stageRect.width < 8 || stageRect.height < 8) return;
  const buttonWidth = prev.offsetWidth || 46;
  const gap = 12;
  const centerX = (scrollerRect.left - frameRect.left) + (scrollerRect.width / 2);
  const centerY = (stageRect.top - frameRect.top) + (stageRect.height / 2);
  const minLeft = 4;
  const maxLeft = Math.max(minLeft, frameRect.width - buttonWidth - 4);
  let prevLeft = centerX - (stageRect.width / 2) - gap - buttonWidth;
  let nextLeft = centerX + (stageRect.width / 2) + gap;
  if (prevLeft < minLeft) prevLeft = Math.min(maxLeft, centerX - (stageRect.width / 2) + 8);
  if (nextLeft > maxLeft) nextLeft = Math.max(minLeft, centerX + (stageRect.width / 2) - buttonWidth - 8);
  prev.style.left = `${prevLeft}px`;
  prev.style.right = "auto";
  next.style.left = `${nextLeft}px`;
  next.style.right = "auto";
  prev.style.top = `${centerY}px`;
  next.style.top = `${centerY}px`;
  placeExpandedPhotoChrome(slide);
}

function placeExpandedPhotoChrome(slide) {
  const frame = slide?.closest(".topo-photo-frame");
  const stage = slide?.querySelector(".topo-stage");
  const chrome = frame?.querySelector(".topo-expanded-chrome");
  if (!frame || !stage || !chrome) return;
  const frameRect = frame.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  if (stageRect.width < 8 || stageRect.height < 8) return;
  chrome.style.left = `${stageRect.left - frameRect.left}px`;
  chrome.style.top = `${stageRect.top - frameRect.top}px`;
  chrome.style.width = `${stageRect.width}px`;
  chrome.style.height = `${stageRect.height}px`;
  chrome.style.right = "auto";
  chrome.style.bottom = "auto";
}

function scrollExpandedPhotoIntoView(photoId, behavior = "auto") {
  const scroller = els.detail.querySelector(".topo-photo-scroller");
  if (!scroller || !photoId) return false;
  const slide = [...scroller.querySelectorAll(".topo-photo-slide")].find((item) => item.dataset.photoId === photoId);
  if (!slide) return false;
  const left = scroller.scrollLeft + slide.getBoundingClientRect().left - scroller.getBoundingClientRect().left;
  if (Math.abs(scroller.scrollLeft - left) < 1) return true;
  if (behavior === "auto") {
    scroller.classList.add("is-instant");
    scroller.scrollLeft = left;
    requestAnimationFrame(() => scroller.classList.remove("is-instant"));
    return true;
  }
  scroller.scrollTo({ left, behavior: "smooth" });
  return true;
}

function stepExpandedPhoto(direction) {
  const scroller = els.detail.querySelector(".topo-photo-scroller");
  if (!scroller) return;
  const { slides, index } = expandedSlideIndex(scroller);
  const next = slides[index + direction];
  if (!next) return;
  scrollExpandedPhotoIntoView(next.dataset.photoId, "smooth");
}

function prefetchExpandedPhotoNeighbors(boulder = selectedTopoBoulder()) {
  const photos = (boulder?.photos ?? []).filter((photo) => photoHasDisplaySrc(photo));
  const index = photos.findIndex((photo) => photo.id === state.selectedPhotoId);
  prefetchImage(photoDisplaySrc(photos[index - 1]));
  prefetchImage(photoDisplaySrc(photos[index + 1]));
}

function settleExpandedPhoto(photoId) {
  if (!photoId) return;
  state.selectedPhotoId = photoId;
  const boulder = selectedTopoBoulder();
  if (!boulder) return;
  const problem = boulder.problems?.find((item) => item.id === state.selectedProblemId) ?? null;
  if (!problem || problemUsesPhoto(problem, photoId)) {
    prefetchExpandedPhotoNeighbors(boulder);
    return;
  }
  state.selectedProblemId = null;
  setShowAllTopoLines(true);
  syncLinesToggle();
  refreshAllTopoStages(boulder);
  syncSelectedProblemCaption(null, boulder);
  syncProblemListSelection(null);
  prefetchExpandedPhotoNeighbors(boulder);
}

let expandedPhotoPointerScrollLeft = 0;
let expandedPhotoResizeHandler = null;

function bindExpandedPhotoScroller() {
  if (expandedPhotoResizeHandler) {
    window.removeEventListener("resize", expandedPhotoResizeHandler);
    expandedPhotoResizeHandler = null;
  }
  const scroller = els.detail.querySelector(".topo-photo-scroller");
  if (!scroller) return;

  let scrollCommitEnabled = false;
  let pagerIndex = -1;
  let settleTimer = 0;
  let drag = null;

  scroller.closest(".topo-photo-frame")?.querySelectorAll(".topo-photo-nav").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (button.disabled) return;
      scrollCommitEnabled = true;
      stepExpandedPhoto(button.classList.contains("next") ? 1 : -1);
    });
  });

  const rememberVisiblePhoto = () => {
    const { slides, index } = expandedSlideIndex(scroller);
    const slide = slides[index];
    if (!slide) return;
    placeExpandedPhotoNav(slide);
    if (index !== pagerIndex) {
      pagerIndex = index;
      updateExpandedPhotoPager(index, slides.length);
      state.selectedPhotoId = slide.dataset.photoId;
    }
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      if (!scroller.isConnected || !scrollCommitEnabled) return;
      const settled = expandedSlideIndex(scroller);
      const photoId = settled.slides[settled.index]?.dataset.photoId;
      if (photoId) settleExpandedPhoto(photoId);
    }, 120);
  };

  scroller.addEventListener("scroll", () => {
    if (!scrollCommitEnabled) return;
    rememberVisiblePhoto();
  }, { passive: true });

  const align = () => {
    if (drag) return;
    scrollExpandedPhotoIntoView(state.selectedPhotoId, "auto");
    const { slides, index } = expandedSlideIndex(scroller);
    placeExpandedPhotoNav(slides[index]);
  };
  align();
  requestAnimationFrame(() => {
    align();
    scrollCommitEnabled = true;
  });
  scroller.querySelectorAll("img").forEach((img) => {
    if (img.complete) return;
    img.addEventListener("load", align, { once: true });
  });

  const frame = scroller.closest(".topo-photo-frame");
  let wheelLocked = false;
  frame?.addEventListener("wheel", (event) => {
    if (event.ctrlKey) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta || Math.abs(delta) < 2) return;
    event.preventDefault();
    scrollCommitEnabled = true;
    if (wheelLocked) return;
    wheelLocked = true;
    stepExpandedPhoto(delta > 0 ? 1 : -1);
    window.setTimeout(() => {
      wheelLocked = false;
    }, 420);
  }, { passive: false });

  scroller.addEventListener("pointerdown", (event) => {
    expandedPhotoPointerScrollLeft = scroller.scrollLeft;
    scrollCommitEnabled = true;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target.closest("button, a, .topo-line, .topo-start-area, .topo-marker, .topo-number")) return;
    drag = { id: event.pointerId, x: event.clientX, scroll: scroller.scrollLeft, dragging: false };
  });

  scroller.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    if (!drag.dragging) {
      if (Math.abs(dx) < 6) return;
      drag.dragging = true;
      scroller.classList.add("is-dragging", "is-instant");
      scroller.setPointerCapture(event.pointerId);
    }
    scroller.scrollLeft = drag.scroll - dx;
  });

  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dragged = drag.dragging;
    drag = null;
    scroller.classList.remove("is-dragging", "is-instant");
    if (!dragged) return;
    const { slides, index } = expandedSlideIndex(scroller);
    const photoId = slides[index]?.dataset.photoId;
    if (photoId) scrollExpandedPhotoIntoView(photoId, "smooth");
  };
  scroller.addEventListener("pointerup", endDrag);
  scroller.addEventListener("pointercancel", endDrag);

  expandedPhotoResizeHandler = () => {
    if (!scroller.isConnected) {
      window.removeEventListener("resize", expandedPhotoResizeHandler);
      expandedPhotoResizeHandler = null;
      return;
    }
    scrollExpandedPhotoIntoView(state.selectedPhotoId, "auto");
    const { slides, index } = expandedSlideIndex(scroller);
    placeExpandedPhotoNav(slides[index]);
  };
  window.addEventListener("resize", expandedPhotoResizeHandler);
  prefetchExpandedPhotoNeighbors();
}

function topoPhotoFrameStyle(photo) {
  const width = Number(photo?.width);
  const height = Number(photo?.height);

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return "";
  }

  const ratio = (width / height).toFixed(6);
  return ` style="--topo-photo-aspect: ${width} / ${height}; --topo-photo-ratio: ${ratio};"`;
}

function renderTopoViewer(area) {
  const boulders = area.boulders ?? [];

  if (boulders.length === 0) {
    return "";
  }

  ensureTopoSelection(area);
  const boulder = boulders.find((item) => item.id === state.selectedBoulderId) ?? boulders[0];
  const allProblems = boulder.problems ?? [];
  const selectedProblem = allProblems.find((problem) => problem.id === state.selectedProblemId) ?? null;
  const photo = displayPhotoForSelection(boulder, selectedProblem);

  return `
    <div class="detail-section topo-section">
      ${renderBoulderAccessNote(boulder)}
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("topo.photo")}</p>
          <h3>${localName(boulder)}</h3>
          <p class="summary">${secondaryName(boulder)}${photo ? ` · ${localizedField(photo, "caption")}` : ` · ${t("topo.noPhoto")}`}</p>
        </div>
        ${accessBadgeHtml(boulder.accessStatus)}
      </div>

      <div class="topo-workbench">
        <div class="topo-media">
          ${renderTopoPhotoFrame(boulder, photo, allProblems, selectedProblem)}
          ${photo ? `<div class="topo-legend" aria-label="${t("topo.legend")}">
            <span><i class="legend-line"></i> ${t("topo.problemLine")}</span>
            <span><i class="legend-line active"></i> ${t("topo.selectedLine")}</span>
            <span><i class="legend-start"></i> ${t("topo.start")}</span>
            <span><i class="legend-start-area"></i> ${t("topo.startArea")}</span>
            <span><i class="legend-start active">S</i> ${t("topo.splitStart")}</span>
            <span><i class="legend-number">1</i> ${t("topo.line")}</span>
            <span>${landingSkullSvg()} ${t("topo.dangerousLanding")}</span>
            <span><i class="legend-restricted"></i> ${t("topo.restrictedLegend")}</span>
            <span><i class="legend-restricted-line"></i> ${t("topo.restrictedLineLegend")}</span>
          </div>` : ""}
        </div>

        <div class="topo-sidebar">
          <div class="problem-list topo-problems">
            ${allProblems.map((problem, index) => `
              <button class="problem-row problem-select ${problem.id === state.selectedProblemId ? "active" : ""}" data-problem-id="${problem.id}">
                <div>
                  <strong>${index + 1}. ${localName(problem)}</strong>
                  <p class="subtitle">${secondaryName(problem)} · ${styleText(problem.style)}${problemLineSegments(problem).length > 1 ? ` · ${t("topo.photoCount", { count: problemLineSegments(problem).length })}` : ""}</p>
                </div>
                <div class="chips">${renderLandingSkull(problem, boulder)}<span class="chip">${gradeDisplay(problem.grade)}</span></div>
              </button>
            `).join("")}
          </div>
          ${renderFirstAscensionist(selectedProblem)}
          ${renderRestrictionNote(selectedProblem)}
          <p class="summary">${t("topo.instructions")}</p>
        </div>
      </div>
    </div>
  `;
}

function bindTopoProblemTargets(root) {
  const toggle = (target) => {
    updateProblemSelectionInPlace(target.dataset.problemId === state.selectedProblemId ? null : target.dataset.problemId, { stayOnPhoto: true });
  };
  root.querySelectorAll(".topo-line, .topo-start-area").forEach((target) => {
    target.addEventListener("click", (event) => {
      event.stopPropagation();
      toggle(target);
    });
    target.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      toggle(target);
    });
  });
  root.querySelectorAll(".topo-marker, .topo-number").forEach((marker) => {
    marker.addEventListener("click", (event) => {
      event.stopPropagation();
      toggle(marker);
    });
  });
}

function bindPhotoTopoEvents() {
  watchTopoPhotoFrames(els.detail);
  els.detail.querySelectorAll(".topo-stage > img").forEach((img) => {
    img.addEventListener("error", () => {
      const stage = img.closest(".topo-stage");
      if (!stage || stage.dataset.photoFailed) return;
      stage.dataset.photoFailed = "true";
      stage.outerHTML = renderMissingPhotoPlaceholder();
    });
  });

  els.detail.querySelectorAll(".photo-tab").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const area = state.areas.find((item) => item.id === state.selectedId);
      const panel = els.detail.querySelector(".topo-photo-panel");
      if (!area || !panel) return;

      state.selectedPhotoId = button.dataset.photoId;
      const boulder = area.boulders?.find((item) => item.id === state.selectedBoulderId);
      const problem = boulder?.problems?.find((item) => item.id === state.selectedProblemId);
      if (!problem || !problemUsesPhoto(problem, state.selectedPhotoId)) {
        state.selectedProblemId = null;
        setShowAllTopoLines(true);
      }
      replaceTopoPhotoPanel(area, button);
    });
  });

  els.detail.querySelectorAll(".problem-select").forEach((button) => {
    button.addEventListener("click", () => {
      updateProblemSelectionInPlace(button.dataset.problemId === state.selectedProblemId ? null : button.dataset.problemId);
    });
  });

  bindTopoProblemTargets(els.detail);

  const toggleMobileTopoExpanded = () => {
    state.mobileTopoExpanded = !state.mobileTopoExpanded;
    render();
    if (isMobileViewport()) {
      requestAnimationFrame(() => {
        els.detail.querySelector(".topo-photo-panel")?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }
  };

  els.detail.querySelector("#topoExpandToggle")?.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMobileTopoExpanded();
  });

  els.detail.querySelector("#topoLinesToggle")?.addEventListener("click", (event) => {
    event.stopPropagation();
    setShowAllTopoLines(!state.showAllTopoLines);
    render();
  });

  els.detail.querySelectorAll(".topo-hide-line-toggle").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      state.hideSelectedLine = !state.hideSelectedLine;
      syncHideLineToggle();
    });
  });

  els.detail.querySelectorAll(".topo-stage").forEach((stage) => {
    stage.addEventListener("click", (event) => {
      const scroller = stage.closest(".topo-photo-scroller");
      if (scroller && Math.abs(scroller.scrollLeft - expandedPhotoPointerScrollLeft) > 8) return;
      if (event.target.closest(".topo-expand-toggle")) {
        event.stopPropagation();
        toggleMobileTopoExpanded();
        return;
      }
      const lineToggle = event.target.closest(".topo-lines-toggle");
      if (lineToggle) return;
      const problemTarget = event.target.closest(".topo-line, .topo-start-area, .topo-marker, .topo-number");
      if (problemTarget) {
        event.stopPropagation();
        const problemId = problemTarget.dataset.problemId;
        updateProblemSelectionInPlace(problemId === state.selectedProblemId ? null : problemId, { stayOnPhoto: true });
        return;
      }
      if (event.target.closest(".topo-selected-caption, .topo-continue")) return;
      selectNearestProblemFromPhoto(event);
    });
  });

  bindLineContinuation(els.detail);
  bindExpandedPhotoScroller();
}

function bindLineContinuation(root = els.detail) {
  root.querySelectorAll("[data-continue-photo]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const photoId = button.dataset.continuePhoto;
      if (!photoId) return;
      if (els.detail.querySelector(".topo-photo-scroller")) {
        state.selectedPhotoId = photoId;
        scrollExpandedPhotoIntoView(photoId, "smooth");
        const slides = [...els.detail.querySelectorAll(".topo-photo-slide")];
        const index = slides.findIndex((slide) => slide.dataset.photoId === photoId);
        if (index >= 0) updateExpandedPhotoPager(index, slides.length);
        return;
      }
      const area = state.areas.find((item) => item.id === state.selectedId);
      const panel = els.detail.querySelector(".topo-photo-panel");
      if (!area || !panel) return;
      state.selectedPhotoId = photoId;
      replaceTopoPhotoPanel(area, panel.querySelector(".topo-photo-frame"));
    });
  });
}

function renderTopoScreen(area) {
  const boulders = area.boulders ?? [];

  if (boulders.length === 0) {
    return `
      <div class="topo-screen">
        <div class="topo-screen-head">
          <div>
            <h2>${areaName(area)}</h2>
            <p class="subtitle">${t("topo.noBoulderData")}</p>
          </div>
          <div class="topo-head-actions">
            <button class="secondary-action" id="browseBack">${t("action.backToAreas")}</button>
          </div>
        </div>
        <div class="detail-empty">
          <p>${t("topo.addBoulders")}</p>
          ${githubContributeLink(t("topo.contributePhotoCta"))}
        </div>
      </div>
    `;
  }

  ensureTopoSelection(area);
  const grades = gradeSummary(allAreaProblems(area)).filter((group) => group.count > 0);
  const { styles, problems: visibleProblems } = topoProblemFilters(area);
  const visibleBoulderIds = new Set(visibleProblems.map((problem) => problem.boulderId));
  const visibleBoulders = boulders.filter((boulder) => visibleBoulderIds.has(boulder.id));
  const selectedBoulder = boulders.find((boulder) => boulder.id === state.selectedBoulderId) ?? visibleBoulders[0] ?? boulders[0];
  const selectedPhoto = selectedBoulder?.photos.find((photo) => photo.id === state.selectedPhotoId) ?? selectedBoulder?.photos[0] ?? null;
  const showBoulderMap = areaHasBoulderMap(area);
  const mapExpanded = showBoulderMap && !state.topoMapCollapsed;

  return `
    <div class="topo-screen ${state.mobileTopoExpanded ? "topo-expanded" : ""}">
      <div class="topo-screen-head">
        <div>
          <h2>${areaName(area)}</h2>
          <p class="subtitle" id="topoMatchSummary">${t("topo.matching", { problems: visibleProblems.length, boulders: visibleBoulders.length })}</p>
        </div>
        <div class="topo-head-actions">
          <button class="secondary-action" id="browseBack">${t("action.backToAreas")}</button>
          ${areaCanExportPdf(area) ? `<button class="secondary-action" id="exportPdfButton" type="button" aria-haspopup="dialog" aria-expanded="false">${t("action.exportPdf")}</button>` : ""}
          ${selectedBoulder ? `<a class="topo-editor-action" href="${sitePath(`editor.html?area=${encodeURIComponent(area.id)}&boulder=${encodeURIComponent(selectedBoulder.id)}${selectedPhoto ? `&photo=${encodeURIComponent(selectedPhoto.id)}` : ""}`)}" aria-label="${t("topo.openEditor")}" title="${t("topo.openEditor")}">✎</a>` : ""}
        </div>
      </div>

      <div class="topo-filterbar">
        <input id="problemSearch" type="search" value="${state.problemSearch}" placeholder="${t("search.topoPlaceholder")}">
        <select id="topoGradeScale" data-grade-scale aria-label="${t("filters.gradeScale")}">
          ${renderGradeScaleOptions()}
        </select>
        <select id="topoGradeFilter" aria-label="${t("detail.gradeBreakdown")}">
          <option value="">${t("topo.allGrades")}</option>
          ${grades.map((group) => `<option value="${group.grade}" ${state.selectedGrade === group.grade ? "selected" : ""}>${group.label} · ${group.count}</option>`).join("")}
        </select>
        <select id="boulderStyleFilter" aria-label="${t("filters.style")}">
          <option value="all">${t("style.all")}</option>
          ${styles.map((style) => `<option value="${style}" ${state.selectedBoulderStyle === style ? "selected" : ""}>${styleLabel(style)}</option>`).join("")}
        </select>
        <select id="topoProblemSort" aria-label="${t("sort.problems")}">
          <option value="guide" ${state.topoProblemSort === "guide" ? "selected" : ""}>${t("topo.guideOrder")}</option>
          <option value="grade-asc" ${state.topoProblemSort === "grade-asc" ? "selected" : ""}>${t("topo.gradeAsc")}</option>
          <option value="grade-desc" ${state.topoProblemSort === "grade-desc" ? "selected" : ""}>${t("topo.gradeDesc")}</option>
        </select>
        ${(state.selectedGrade || state.selectedBoulderStyle !== "all" || state.problemSearch || state.topoProblemSort !== "guide") ? `<button class="secondary-action" id="clearTopoFilters">${t("action.clear")}</button>` : ""}
      </div>

      <div class="topo-layout ${showBoulderMap ? "mobile-map-open" : "no-boulder-map"} ${showBoulderMap && state.topoMapCollapsed ? "map-collapsed" : ""}">
        <div class="topo-rail">
        ${showBoulderMap ? `<aside class="topo-map-panel">
          <button class="topo-panel-head topo-map-head topo-map-collapse-toggle" type="button" aria-expanded="${mapExpanded}">
            <p class="eyebrow">${t("topo.boulderMap")}</p>
            <span class="topo-map-head-meta">
              <strong>${visibleBoulders.length}</strong>
              <span class="topo-map-head-indicator" aria-hidden="true">${mapExpanded ? "▾" : "▸"}</span>
            </span>
          </button>
          ${renderLocalMap(area, boulders, selectedBoulder, visibleBoulderIds, "topo-local-map")}
        </aside>` : ""}

        <aside class="topo-problem-panel">
          <div class="topo-panel-head">
            <p class="eyebrow">${t("nav.problems")}</p>
            <strong id="topoProblemCount">${visibleProblems.length}</strong>
          </div>
          <div class="problem-index-list topo-index-list">
            ${visibleProblems.map((problem) => `
              <button class="boulder-row problem-index-row ${problem.id === state.selectedProblemId ? "active" : ""}" data-search-text="${[problem.nameJa, problem.nameEn, gradeSearchText(problem.grade), problem.style, problem.boulderNameJa, problem.boulderNameEn].join(" ").toLowerCase()}" data-boulder-id="${problem.boulderId}" data-problem-id="${problem.id}">
                <div>
                  <strong>${localName(problem)}</strong>
                  <p class="subtitle">${problemMetaLine(problem)}</p>
                </div>
                <div class="chips">
                  ${renderLandingSkull(problem)}
                  <span class="chip">${gradeDisplay(problem.grade)}</span>
                </div>
              </button>
            `).join("")}
            <div class="topo-empty small topo-search-empty" ${visibleProblems.length ? "hidden" : ""}>${t("topo.noFilterMatches")}</div>
          </div>
        </aside>
        </div>

        <main class="topo-photo-panel">
          ${renderTopoViewer(area)}
        </main>
      </div>
    </div>
  `;
}

function renderDetail() {
  const area = state.areas.find((item) => item.id === state.selectedId);

  if (!area) {
    els.detail.innerHTML = `<div class="detail-empty">${t("detail.empty")}</div>`;
    return;
  }

  const problems = allAreaProblems(area);
  const topoProblems = allBoulderProblems(area);
  const grades = gradeSummary(problems);
  const areaProblemQuery = state.areaProblemSearch.trim().toLowerCase();
  const selectedGradeProblems = state.selectedGrade
    ? topoProblems.filter((problem) => gradeMatchesSelection(problem.grade))
    : topoProblems;
  const visibleOverviewCount = selectedGradeProblems.filter((problem) => problemMatchesQuery(problem, areaProblemQuery)).length;

  if (state.areaView === "topo") {
    els.detail.innerHTML = renderTopoScreen(area);
    bindTopoEvents();
    initBoulderMap(area);
    return;
  }

  if (state.areaView === "attractions") {
    els.detail.innerHTML = renderAttractionsScreen(area);
    bindTopoEvents();
    initAttractionsMap(area);
    return;
  }

  els.detail.innerHTML = `
    <div class="detail-titlebar">
      <div>
        <p class="eyebrow">${t("detail.area")}</p>
        <h2>${areaName(area)}</h2>
        <p class="subtitle">${areaSecondaryName(area)} · ${area.prefecture}, ${area.region}</p>
      </div>
      <div class="topo-head-actions">
        ${areaHasAttractions(area) ? `<button class="secondary-action" id="openAttractions" type="button">${t("action.aroundArea")}</button>` : ""}
        ${area.problemsPublished !== false && (area.boulders ?? []).length > 0 ? `<button class="secondary-action" id="openTopo">${t("action.openTopo")}</button>` : ""}
        ${areaCanExportPdf(area) ? `<button class="secondary-action" id="exportPdfButton" type="button" aria-haspopup="dialog" aria-expanded="false">${t("action.exportPdf")}</button>` : ""}
      </div>
    </div>
    <div class="area-facts">
      ${area.accessStatus && area.accessStatus !== "open" ? `<div class="fact-card"><span>${t("detail.status")}</span><strong>${accessLabel(area.accessStatus)}</strong></div>` : ""}
      <div class="fact-card"><span>${t("detail.problems")}</span><strong>${area.problemsPublished === false ? t("detail.problemsNotPublished") : area.problemCount}</strong></div>
      ${Number.isFinite(area.approachMinutes) ? `<div class="fact-card"><span>${t("detail.approach")}</span><strong>${approachText(area)}</strong></div>` : ""}
      ${area.coordinates
        ? `<a class="fact-card gps-card" href="${coordinatesLink(area.coordinates)}" target="_blank" rel="noreferrer"><span>${t("detail.gps")}</span><strong>${coordinatesText(area.coordinates)}</strong></a>`
        : `<div class="fact-card gps-card"><span>${t("detail.gps")}</span><strong>${coordinatesText(area.coordinates)}</strong></div>`}
      <div class="fact-card"><span>${localName(area.station) ? t("detail.station") : t("detail.train")}</span><strong>${trainFactText(area)}</strong></div>
      <div class="fact-card"><span>${t("filters.toilets")}</span><strong>${yesNo(area.toilets)}</strong></div>
    </div>

    ${(area.season ?? []).length > 0 ? `<section class="season-section" aria-label="${t("detail.seasons")}">
      <div>
        <h3>${t("detail.seasons")}</h3>
      </div>
      <div class="season-list">${renderSeasonChips(area)}</div>
    </section>` : ""}

    ${window.OpenTopoWeather?.renderAreaWeatherSection(area, t) ?? ""}
    ${renderParkingInfo(area)}
    ${renderMatRentalInfo(area)}

    <section class="access-section ${area.accessStatus}" aria-label="${t("detail.rulesTitle")}">
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("detail.rulesEyebrow")}</p>
          <h3>${t("detail.rulesTitle")}</h3>
        </div>
        ${accessBadgeHtml(area.accessStatus)}
      </div>
      <p class="access-note">${localizedField(area, "accessNote")}</p>
      ${renderAreaReferences(area)}
      ${renderBoulderAccessNotes(area)}
      <div class="rule-list">${renderRuleChips(area)}</div>
    </section>

    ${renderGuidebookInfo(area)}

    ${area.problemsPublished === false ? "" : `<div class="detail-section grade-section">
      <div class="section-head">
        <div>
          <p class="eyebrow">${t("detail.gradeBreakdown")}</p>
          <h3>${t("detail.loadedProblems", { count: problems.length })}</h3>
        </div>
        ${state.selectedGrade ? `<button class="secondary-action" id="clearGrade">${t("action.allGrades")}</button>` : ""}
      </div>
      <div class="grade-table" aria-label="${t("detail.gradeBreakdown")}">
        ${grades.map((group) => {
          const maxCount = Math.max(1, ...grades.map((item) => item.count));
          const height = `${Math.max(8, (group.count / maxCount) * 100)}%`;
          return `
          <button class="grade-bar ${group.grade === "ungraded" ? "is-ungraded" : ""} ${group.grade === state.selectedGrade ? "active" : ""}" data-grade="${group.grade}" ${group.count === 0 ? "disabled" : ""}>
            <strong>${group.count}</strong>
            <div class="grade-track"><i style="height: ${height}"></i></div>
            <span>${group.label}</span>
          </button>
        `}).join("")}
      </div>
    </div>

    <div class="detail-section">
      <div class="section-head">
        <div>
          <h3>${t("detail.problemList")}</h3>
          <p class="summary" id="areaProblemSummary" data-total="${selectedGradeProblems.length}" data-grade="${gradeSelectionLabel()}">
            ${state.selectedGrade ? t("summary.grade", { visible: visibleOverviewCount, total: selectedGradeProblems.length, grade: gradeSelectionLabel() }) : t("summary.loaded", { visible: visibleOverviewCount, total: selectedGradeProblems.length })}
          </p>
        </div>
      </div>
      <div class="problem-index-tools">
        <input id="areaProblemSearch" type="search" value="${state.areaProblemSearch}" placeholder="${t("search.problemPlaceholder")}">
      </div>
      <div class="problem-list area-problem-list">
        ${selectedGradeProblems.slice(0, 24).map((problem) => {
          const searchText = [problem.nameJa, problem.nameEn, gradeSearchText(problem.grade), problem.style, problem.boulderNameJa, problem.boulderNameEn].join(" ").toLowerCase();
          const hidden = areaProblemQuery.length > 0 && !searchText.includes(areaProblemQuery);
          return `
          <button class="problem-row representative-problem ${hidden ? "is-filtered" : ""}" data-search-text="${searchText}" data-boulder-id="${problem.boulderId}" data-problem-id="${problem.id}" ${hidden ? "hidden" : ""}>
            <div>
              <strong>${localName(problem)}</strong>
              <p class="subtitle">${problemMetaLine(problem)}</p>
            </div>
            <div class="chips">${renderLandingSkull(problem)}<span class="chip">${gradeDisplay(problem.grade)}</span></div>
          </button>
        `}).join("") || `<div class="topo-empty small">${t("detail.noProblemsLoaded")}</div>`}
        <div class="topo-empty small area-problem-empty" ${visibleOverviewCount > 0 || selectedGradeProblems.length === 0 ? "hidden" : ""}>${t("detail.noProblemsMatch")}</div>
      </div>
    </div>`}

    <div class="detail-section">
      <h3>${t("detail.contribution")}</h3>
      <p class="summary">${t(area.problemsPublished === false ? "detail.contributionInfoSummary" : "detail.contributionSummary", { date: area.updated })}</p>
      ${githubContributeLink(t("detail.improveArea"))}
    </div>
  `;

  bindTopoEvents();
  window.OpenTopoWeather?.hydrateAreaWeather({
    area,
    root: els.detail,
    t,
    isCurrent: () => state.selectedId === area.id && state.areaView === "overview"
  });
}

function bindTopoEvents() {
  const toggleTopoMap = () => {
    state.topoMapCollapsed = !state.topoMapCollapsed;
    state.mobileTopoExpanded = false;
    render();
    scrollToAppShellTop();
  };

  els.detail.querySelectorAll(".grade-bar").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.disabled) return;
      state.selectedGrade = button.dataset.grade;
      render();
    });
  });

  els.detail.querySelector("#clearGrade")?.addEventListener("click", () => {
    state.selectedGrade = null;
    render();
  });

  els.detail.querySelector("#boulderStyleFilter")?.addEventListener("change", (event) => {
    state.selectedBoulderStyle = event.target.value;
    const area = state.areas.find((item) => item.id === state.selectedId);
    const firstVisibleBoulder = (area?.boulders ?? []).find((boulder) => topoProblemFilters(area).problems.some((problem) => problem.boulderId === boulder.id));
    state.selectedBoulderId = firstVisibleBoulder?.id ?? null;
    state.selectedPhotoId = null;
    state.selectedProblemId = null;
    setShowAllTopoLines(true);
    render();
  });

  els.detail.querySelector("#topoGradeFilter")?.addEventListener("change", (event) => {
    state.selectedGrade = event.target.value || null;
    state.selectedProblemId = null;
    state.selectedPhotoId = null;
    setShowAllTopoLines(true);
    render();
  });

  els.detail.querySelector("#topoGradeScale")?.addEventListener("change", (event) => {
    setGradeScale(event.target.value);
  });

  els.detail.querySelector("#clearTopoFilters")?.addEventListener("click", () => {
    state.selectedGrade = null;
    state.selectedBoulderStyle = "all";
    state.problemSearch = "";
    state.topoProblemSort = "guide";
    state.selectedProblemId = null;
    state.selectedPhotoId = null;
    setShowAllTopoLines(true);
    render();
  });

  els.detail.querySelector("#topoProblemSort")?.addEventListener("change", (event) => {
    state.topoProblemSort = event.target.value;
    render();
  });

  els.detail.querySelector("#problemSearch")?.addEventListener("input", (event) => {
    state.problemSearch = event.target.value;
    const query = state.problemSearch.trim().toLowerCase();
    const visibleBoulders = new Set();
    let visibleCount = 0;
    els.detail.querySelectorAll(".problem-index-row").forEach((row) => {
      const searchText = row.dataset.searchText ?? "";
      const hidden = query.length > 0 && !searchText.includes(query);
      row.hidden = hidden;
      if (hidden) return;
      visibleCount += 1;
      if (row.dataset.boulderId) visibleBoulders.add(row.dataset.boulderId);
    });
    const empty = els.detail.querySelector(".topo-search-empty");
    if (empty) empty.hidden = visibleCount > 0;
    const count = els.detail.querySelector("#topoProblemCount");
    if (count) count.textContent = String(visibleCount);
    const summary = els.detail.querySelector("#topoMatchSummary");
    if (summary) summary.textContent = t("topo.matching", { problems: visibleCount, boulders: visibleBoulders.size });
    const list = els.detail.querySelector(".topo-index-list");
    if (list) list.scrollTop = 0;
    const area = state.areas.find((item) => item.id === state.selectedId);
    if (area && query.length > 1) prefetchFirstVisibleProblemPhoto(area, ".problem-index-row");
  });

  els.detail.querySelector("#areaProblemSearch")?.addEventListener("input", (event) => {
    state.areaProblemSearch = event.target.value;
    const query = state.areaProblemSearch.trim().toLowerCase();
    let visibleCount = 0;
    els.detail.querySelectorAll(".representative-problem").forEach((row) => {
      const searchText = row.dataset.searchText ?? "";
      const hidden = query.length > 0 && !searchText.includes(query);
      row.hidden = hidden;
      row.classList.toggle("is-filtered", hidden);
      row.style.display = hidden ? "none" : "";
      if (!hidden) visibleCount += 1;
    });
    const empty = els.detail.querySelector(".area-problem-empty");
    if (empty) {
      empty.hidden = visibleCount > 0;
      empty.style.display = visibleCount > 0 ? "none" : "";
    }
    const summary = els.detail.querySelector("#areaProblemSummary");
    if (summary) {
      const total = Number(summary.dataset.total) || 0;
      const grade = summary.dataset.grade;
      summary.textContent = grade
        ? t("summary.grade", { visible: visibleCount, total, grade })
        : t("summary.loaded", { visible: visibleCount, total });
    }
    const area = state.areas.find((item) => item.id === state.selectedId);
    if (area && query.length > 1) prefetchFirstVisibleProblemPhoto(area, ".representative-problem");
  });

  els.detail.querySelectorAll(".boulder-pin").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedBoulderId = button.dataset.boulderId;
      state.selectedPhotoId = null;
      state.selectedProblemId = button.dataset.problemId ?? null;
      setShowAllTopoLines(!state.selectedProblemId);
      state.areaView = "topo";
      if (isMobileViewport()) state.topoMapCollapsed = false;
      state.mobileTopoExpanded = false;
      render();
      scrollToAppShellTop();
    });
  });

  els.detail.querySelectorAll(".representative-problem").forEach((button) => {
    const area = state.areas.find((item) => item.id === state.selectedId);
    if (area) bindProblemPhotoPrefetch(button, area);
    button.addEventListener("click", () => {
      const area = state.areas.find((item) => item.id === state.selectedId);
      if (!area) return;
      state.areaFocused = true;
      selectProblem(area, button.dataset.boulderId, button.dataset.problemId);
    });
  });

  els.detail.querySelector("#exportPdfButton")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    if (button.dataset.exporting === "true" || pdfExporting) return;
    const area = state.areas.find((item) => item.id === state.selectedId);
    if (!area || typeof exportAreaPdf !== "function") return;
    openPdfExportMenu(area, button);
  });

  els.detail.querySelector("#openTopo")?.addEventListener("click", () => {
    state.areaFocused = true;
    state.areaView = "topo";
    if (isMobileViewport()) state.topoMapCollapsed = false;
    state.mobileTopoExpanded = false;
    state.selectedProblemId = null;
    setShowAllTopoLines(true);
    render();
    scrollToAppShellTop();
  });

  els.detail.querySelector("#openAttractions")?.addEventListener("click", () => {
    state.areaFocused = true;
    state.areaView = "attractions";
    state.attractionTypeFilter = "all";
    state.attractionsMapView = null;
    render();
    scrollToAppShellTop();
  });

  els.detail.querySelector("#attractionsBack")?.addEventListener("click", () => {
    state.areaView = "overview";
    state.attractionTypeFilter = "all";
    state.attractionsMapView = null;
    render();
    scrollToAppShellTop();
  });

  els.detail.querySelectorAll("[data-attraction-type]").forEach((button) => {
    button.addEventListener("click", () => {
      state.attractionTypeFilter = button.dataset.attractionType || "all";
      state.attractionsMapView = null;
      render();
    });
  });

  els.detail.querySelector(".topo-map-collapse-toggle")?.addEventListener("click", toggleTopoMap);

  els.detail.querySelector("#browseBack")?.addEventListener("click", () => {
    state.areaFocused = false;
    state.areaView = "overview";
    state.viewMode = "list";
    state.mobileTopoExpanded = false;
    render();
  });

  bindPhotoTopoEvents();

  els.detail.querySelectorAll(".problem-index-row").forEach((button) => {
    const area = state.areas.find((item) => item.id === state.selectedId);
    if (area) bindProblemPhotoPrefetch(button, area);
    button.addEventListener("click", () => {
      const area = state.areas.find((item) => item.id === state.selectedId);
      if (!area) return;
      selectProblem(area, button.dataset.boulderId, button.dataset.problemId);
    });
  });
}

function render() {
  if (pdfLocale) {
    pdfUiRefreshQueued = true;
    return;
  }
  closePdfExportMenu();
  renderResults();
  syncGradeScaleControls();
}

let pdfExportMenu = null;
let pdfExportMenuCleanup = null;
let pdfExporting = false;

function closePdfExportMenu() {
  pdfExportMenu?.remove();
  pdfExportMenu = null;
  pdfExportMenuCleanup?.();
  pdfExportMenuCleanup = null;
  document.querySelector("#exportPdfButton")?.setAttribute("aria-expanded", "false");
}

function placePdfExportMenu(menu, button) {
  const rect = button.getBoundingClientRect();
  const width = menu.offsetWidth;
  const height = menu.offsetHeight;
  const left = Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8);
  let top = rect.bottom + 6;
  if (top + height > window.innerHeight - 8) top = Math.max(8, rect.top - height - 6);
  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
}

function pdfExportSettings() {
  return {
    layout: ["1", "2", "4"].includes(state.pdfLayout) ? state.pdfLayout : "1",
    language: state.pdfLanguage || state.language,
    gradeScale: state.pdfGradeScale || state.gradeScale,
    includeInfo: state.pdfIncludeInfo !== false,
    includeMap: state.pdfIncludeMap !== false,
    includeIndex: state.pdfIncludeIndex !== false
  };
}

function pressPdfChoices(menu, selector, value) {
  menu.querySelectorAll(selector).forEach((item) => {
    item.setAttribute("aria-pressed", String(item.dataset.value === value));
  });
}

function openPdfExportMenu(area, button) {
  if (pdfExportMenu) {
    closePdfExportMenu();
    return;
  }
  const settings = pdfExportSettings();
  const menu = document.createElement("div");
  menu.className = "pdf-export-menu";
  menu.setAttribute("role", "dialog");
  menu.setAttribute("aria-label", t("pdf.options"));
  const choice = (group, value, label, pressed) => `
    <button type="button" class="pdf-choice" data-group="${group}" data-value="${value}" aria-pressed="${pressed ? "true" : "false"}">${label}</button>
  `;
  menu.innerHTML = `
    <p>${t("settings.language")}</p>
    <div class="pdf-export-switch" role="group" aria-label="${t("settings.language")}">
      ${choice("language", "en", "EN", settings.language === "en")}
      ${choice("language", "ja", "日本語", settings.language === "ja")}
    </div>
    <p>${t("filters.gradeScale")}</p>
    <div class="pdf-export-switch pdf-export-switch-3" role="group" aria-label="${t("filters.gradeScale")}">
      ${["jp", "v", "font"].map((scale) => choice("grade", scale, t(`grade.${scale}`), settings.gradeScale === scale)).join("")}
    </div>
    <p>${t("pdf.layout")}</p>
    <div class="pdf-export-switch pdf-export-switch-3" role="group" aria-label="${t("pdf.layout")}">
      ${["1", "2", "4"].map((value) => choice("layout", value, value, settings.layout === value)).join("")}
    </div>
    <p class="pdf-export-hint" data-layout-hint>${t(`pdf.layout${settings.layout}Detail`)}</p>
    <p>${t("pdf.include")}</p>
    <label class="pdf-export-check"><input type="checkbox" data-include="info" ${settings.includeInfo ? "checked" : ""}><span>${t("pdf.includeInfo")}</span></label>
    <label class="pdf-export-check"><input type="checkbox" data-include="map" ${settings.includeMap ? "checked" : ""}><span>${t("pdf.includeMap")}</span></label>
    <label class="pdf-export-check"><input type="checkbox" data-include="index" ${settings.includeIndex ? "checked" : ""}><span>${t("pdf.includeIndex")}</span></label>
    <button type="button" class="pdf-export-submit">${t("action.exportPdf")}</button>
  `;
  document.body.appendChild(menu);
  pdfExportMenu = menu;
  button.setAttribute("aria-expanded", "true");
  placePdfExportMenu(menu, button);
  menu.querySelector(".pdf-export-submit")?.focus();

  const onPointerDown = (event) => {
    if (menu.contains(event.target) || button.contains(event.target)) return;
    closePdfExportMenu();
  };
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      closePdfExportMenu();
      button.focus();
    }
  };
  const onReflow = () => {
    if (!button.isConnected) {
      closePdfExportMenu();
      return;
    }
    placePdfExportMenu(menu, button);
  };
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("resize", onReflow);
  window.addEventListener("scroll", onReflow, true);
  pdfExportMenuCleanup = () => {
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("resize", onReflow);
    window.removeEventListener("scroll", onReflow, true);
  };

  menu.querySelectorAll("[data-group='language']").forEach((option) => {
    option.addEventListener("click", () => {
      const language = option.dataset.value;
      if (language !== "en" && language !== "ja") return;
      state.pdfLanguage = language;
      localStorage.setItem("opentopo-pdf-language", language);
      pressPdfChoices(menu, "[data-group='language']", language);
    });
  });
  menu.querySelectorAll("[data-group='grade']").forEach((option) => {
    option.addEventListener("click", () => {
      const scale = option.dataset.value;
      if (!["jp", "v", "font"].includes(scale)) return;
      state.pdfGradeScale = scale;
      localStorage.setItem("opentopo-pdf-grade-scale", scale);
      pressPdfChoices(menu, "[data-group='grade']", scale);
    });
  });
  menu.querySelectorAll("[data-group='layout']").forEach((option) => {
    option.addEventListener("click", () => {
      const layout = option.dataset.value;
      if (!["1", "2", "4"].includes(layout)) return;
      state.pdfLayout = layout;
      localStorage.setItem("opentopo-pdf-layout", layout);
      pressPdfChoices(menu, "[data-group='layout']", layout);
      const hint = menu.querySelector("[data-layout-hint]");
      if (hint) hint.textContent = t(`pdf.layout${layout}Detail`);
    });
  });
  menu.querySelectorAll("[data-include]").forEach((input) => {
    input.addEventListener("change", () => {
      const include = input.dataset.include;
      const fields = { info: "pdfIncludeInfo", map: "pdfIncludeMap", index: "pdfIncludeIndex" };
      const keys = { info: "opentopo-pdf-include-info", map: "opentopo-pdf-include-map", index: "opentopo-pdf-include-index" };
      if (!fields[include]) return;
      state[fields[include]] = input.checked;
      localStorage.setItem(keys[include], String(input.checked));
    });
  });
  menu.querySelector(".pdf-export-submit")?.addEventListener("click", () => {
    closePdfExportMenu();
    runPdfExport(area, button, pdfExportSettings());
  });
}

async function runPdfExport(area, button, options) {
  if (pdfExporting || !button.isConnected || button.dataset.exporting === "true") return;
  pdfExporting = true;
  button.dataset.exporting = "true";
  button.disabled = true;
  button.textContent = t("action.exportingPdf");
  try {
    await exportAreaPdf(area, options);
    if (button.isConnected) button.textContent = t("action.exportPdf");
  } catch (error) {
    console.error(error);
    if (button.isConnected) button.textContent = t("pdf.failed");
    await new Promise((resolve) => setTimeout(resolve, 1800));
    if (button.isConnected) button.textContent = t("action.exportPdf");
  } finally {
    pdfExporting = false;
    if (button.isConnected) {
      button.disabled = false;
      button.dataset.exporting = "false";
    }
  }
}

function openMobileFilters() {
  state.mobileFiltersOpen = true;
  render();
  els.mobileFiltersClose.focus();
}

function closeMobileFilters() {
  state.mobileFiltersOpen = false;
  render();
  els.mobileFiltersToggle.focus();
}

function enterDiscoveryMode(mode) {
  state.viewMode = mode;
  state.areaFocused = false;
  state.areaView = "overview";
  state.attractionTypeFilter = "all";
  state.attractionsMapView = null;
  state.mobileFiltersOpen = false;
  render();
}

function bindEvents() {
  [els.search, els.train, els.toilets, els.sort, els.approach, els.parking, ...els.rock, ...els.style].forEach((input) => {
    input.addEventListener("input", () => {
      state.areaMapView = null;
      render();
    });
    input.addEventListener("change", () => {
      state.areaMapView = null;
      render();
    });
  });

  document.querySelectorAll("[data-grade-scale]").forEach((select) => {
    select.value = state.gradeScale;
    select.addEventListener("change", (event) => {
      setGradeScale(event.target.value);
    });
  });

  els.listMode.addEventListener("click", () => {
    enterDiscoveryMode("list");
  });

  els.mapMode.addEventListener("click", () => {
    enterDiscoveryMode("map");
  });

  els.focusedListMode.addEventListener("click", () => {
    enterDiscoveryMode("list");
  });

  els.focusedMapMode.addEventListener("click", () => {
    enterDiscoveryMode("map");
  });

  els.languageToggle?.addEventListener("click", () => {
    state.language = state.language === "ja" ? "en" : "ja";
    localStorage.setItem("opentopo-language", state.language);
    updateStaticTranslations();
    render();
  });

  els.themeToggle?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  els.mobileFiltersToggle.addEventListener("click", openMobileFilters);
  els.mobileFiltersClose.addEventListener("click", closeMobileFilters);
  els.mobileFiltersDone.addEventListener("click", closeMobileFilters);
  els.filterBackdrop.addEventListener("click", closeMobileFilters);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!state.mobileFiltersOpen) return;
      closeMobileFilters();
      return;
    }
    if (!state.mobileTopoExpanded) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.target.closest("input, textarea, select")) return;
    if (!document.querySelector(".topo-photo-scroller")) return;
    event.preventDefault();
    stepExpandedPhoto(event.key === "ArrowRight" ? 1 : -1);
  });

  els.filters.addEventListener("click", (event) => {
    if (state.mobileFiltersOpen) return;
    if (event.target.closest("input, button, label, select")) return;
    if (!state.areaFocused && state.areaView !== "topo" && state.areaView !== "attractions") return;
    state.areaView = "overview";
    state.areaFocused = false;
    state.viewMode = "list";
    render();
    els.search.focus();
  });

  els.filters.addEventListener("keydown", (event) => {
    if ((!state.areaFocused && state.areaView !== "topo" && state.areaView !== "attractions") || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    state.areaView = "overview";
    state.areaFocused = false;
    state.viewMode = "list";
    render();
    els.search.focus();
  });

  els.resultsPanel.addEventListener("click", (event) => {
    if (state.areaView !== "topo" && state.areaView !== "attractions") return;
    if (event.target.closest("button, a, input, label, select, textarea")) return;
    state.areaView = "overview";
    state.areaFocused = false;
    state.viewMode = "list";
    render();
  });

  els.resultsPanel.addEventListener("keydown", (event) => {
    if ((state.areaView !== "topo" && state.areaView !== "attractions") || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    state.areaView = "overview";
    state.areaFocused = false;
    state.viewMode = "list";
    render();
  });
}

async function loadAreas() {
  try {
    const response = await fetch(sitePath("data/areas.json"));
    return await response.json();
  } catch {
    return fallbackAreas;
  }
}

async function init() {
  syncLanguageToggle();
  applyTheme();
  state.areas = await loadAreas();
  const areaId = requestedAreaId();
  if (areaId && state.areas.some((area) => area.id === areaId)) {
    state.selectedId = areaId;
  }
  bindEvents();
  updateStaticTranslations();
  render();
  if (areaId && state.selectedId === areaId && isMobileViewport()) scrollToAreaDetail();
}

init();
