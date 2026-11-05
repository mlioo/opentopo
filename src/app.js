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

const state = {
  areas: [],
  language: localStorage.getItem("opentopo-language") === "ja" ? "ja" : "en",
  theme: resolveTheme(),
  settingsOpen: false,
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
  mobileTopoMapOpen: false,
  topoMapCollapsed: false,
  mobileTopoExpanded: false,
  showAllTopoLines: true
};

let areaMapInstance = null;
let boulderMapInstance = null;
let attractionsMapInstance = null;
const prefetchedImages = new Set();

const els = {
  search: document.querySelector("#search"),
  access: Array.from(document.querySelectorAll("input[name='access']")),
  approach: Array.from(document.querySelectorAll("input[name='approach']")),
  rock: Array.from(document.querySelectorAll("input[name='rock']")),
  style: Array.from(document.querySelectorAll("input[name='style']")),
  parking: Array.from(document.querySelectorAll("input[name='parking']")),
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
  langEn: document.querySelector("#langEn"),
  langJa: document.querySelector("#langJa"),
  settingsToggle: document.querySelector("#settingsToggle"),
  settingsMenu: document.querySelector("#settingsMenu"),
  themeLight: document.querySelector("#themeLight"),
  themeDark: document.querySelector("#themeDark"),
  disclaimerDetails: document.querySelector("#disclaimerDetails"),
  siteSettings: document.querySelector(".site-settings")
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

function scrollToAreaDetail() {
  requestAnimationFrame(() => {
    els.detail?.scrollIntoView({ block: "start", behavior: "smooth" });
  });
}

const translations = {
  en: {
    "hero.title": "Open bouldering topo for Japan.",
    "site.title": "OpenTopo Japan",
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
    "action.contribute": "Contribute",
    "settings.aria": "Settings",
    "settings.title": "Settings",
    "settings.language": "Language",
    "settings.theme": "Theme",
    "settings.themeLight": "Light",
    "settings.themeDark": "Dark",
    "action.close": "Close",
    "action.showResults": "Show results",
    "action.openTopo": "Open topo",
    "action.aroundArea": "Around the area",
    "action.backToArea": "Back to area",
    "action.areaSearch": "Area search",
    "action.openMaps": "Open in maps",
    "action.googleMaps": "Google Maps",
    "action.clear": "Clear",
    "action.allGrades": "All grades",
    "filters.search": "Search",
    "filters.title": "Filters",
    "filters.refine": "Refine",
    "filters.access": "Access",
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
    "detail.gradeBreakdown": "Grade breakdown",
    "detail.loadedProblems": "{count} loaded {count, plural, one {problem} other {problems}}",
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
    "summary.loaded": "{visible} of {total} loaded {total, plural, one {problem} other {problems}}.",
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
    "topo.noPhotoShort": "No photo topo yet",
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
    "topo.restrictedLegend": "Restricted hold",
    "topo.restrictedLineLegend": "Off-limits section",
    "topo.instructions": "Select a problem to show its start holds. Use the editor link to add or adjust topo lines for a pull request.",
    "topo.workspace": "Topo workspace",
    "topo.noBoulderData": "No boulder topo data has been added yet.",
    "topo.addBoulders": "Add boulders and topo photos through a pull request.",
    "topo.matching": "{problems} matching {problems, plural, one {problem} other {problems}} · {boulders} matching {boulders, plural, one {boulder} other {boulders}}",
    "topo.openEditor": "Open topo editor",
    "topo.allGrades": "All grades",
    "topo.guideOrder": "Guide order",
    "topo.gradeAsc": "Grade ↑",
    "topo.gradeDesc": "Grade ↓",
    "topo.noFilterMatches": "No problems match these filters.",
    "topo.showMap": "Show map",
    "topo.hideMap": "Hide map",
    "topo.boulderMap": "Boulder map",
    "topo.expandPhoto": "Expand photo",
    "topo.exitExpanded": "Done",
    "topo.selectedProblem": "Selected problem",
    "topo.showAllLines": "Show all lines",
    "topo.hideAllLines": "Selected only",
    "units.min": "{count} min",
    "units.minApproach": "{count} min approach",
    "units.approachUnknown": "See official topo",
    "units.approachUnknownCompact": "Approach in official topo",
    "rules.checkAccess": "Check current access",
    "rules.respectResidents": "Respect local residents",
    "rules.leaveNoTrace": "Leave no trace",
    "coordinates.notAdded": "Not added yet"
  },
  ja: {
    "hero.title": "日本のボルダリング公開トポ。",
    "site.title": "OpenTopo Japan",
    "hero.lede": "エリア、課題、アクセス情報、現地の注意点をコミュニティ管理のデータから検索できます。",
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
    "action.contribute": "参加する",
    "settings.aria": "設定",
    "settings.title": "設定",
    "settings.language": "言語",
    "settings.theme": "テーマ",
    "settings.themeLight": "ライト",
    "settings.themeDark": "ダーク",
    "action.close": "閉じる",
    "action.showResults": "結果を表示",
    "action.openTopo": "トポを見る",
    "action.aroundArea": "周辺情報",
    "action.backToArea": "エリアに戻る",
    "action.areaSearch": "エリア検索",
    "action.openMaps": "地図で開く",
    "action.googleMaps": "Google マップ",
    "action.clear": "クリア",
    "action.allGrades": "全グレード",
    "filters.search": "検索",
    "filters.title": "絞り込み",
    "filters.refine": "条件",
    "filters.access": "アクセス",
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
    "topo.noPhotoShort": "写真トポはまだありません",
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
    "topo.restrictedLegend": "限定ホールド",
    "topo.restrictedLineLegend": "立入禁止セクション",
    "topo.instructions": "課題を選ぶとスタートホールドが表示されます。トポ線の追加・調整はエディターから行い、プルリクエストに含めてください。",
    "topo.workspace": "トポワークスペース",
    "topo.noBoulderData": "岩・トポデータはまだ追加されていません。",
    "topo.addBoulders": "岩とトポ写真をプルリクエストで追加してください。",
    "topo.matching": "{problems} 件の課題 · {boulders} 件の岩",
    "topo.openEditor": "トポエディターを開く",
    "topo.allGrades": "全グレード",
    "topo.guideOrder": "ガイド順",
    "topo.gradeAsc": "グレード ↑",
    "topo.gradeDesc": "グレード ↓",
    "topo.noFilterMatches": "条件に一致する課題はありません。",
    "topo.showMap": "地図を表示",
    "topo.hideMap": "地図を隠す",
    "topo.boulderMap": "岩マップ",
    "topo.expandPhoto": "写真を拡大",
    "topo.exitExpanded": "閉じる",
    "topo.selectedProblem": "選択中の課題",
    "topo.showAllLines": "全ライン表示",
    "topo.hideAllLines": "選択中のみ",
    "units.min": "{count} 分",
    "units.minApproach": "アプローチ {count} 分",
    "units.approachUnknown": "公式トポを確認",
    "units.approachUnknownCompact": "アプローチは公式トポを確認",
    "rules.checkAccess": "最新のアクセス情報を確認",
    "rules.respectResidents": "近隣住民に配慮",
    "rules.leaveNoTrace": "痕跡を残さない",
    "coordinates.notAdded": "未追加"
  }
};

function t(key, params = {}) {
  const template = translations[state.language]?.[key] ?? translations.en[key] ?? key;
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

function localName(item) {
  return state.language === "ja" ? (item?.nameJa || item?.nameEn || "") : (item?.nameEn || item?.nameJa || "");
}

function localizedField(item, field) {
  const preferred = state.language === "ja" ? item?.[`${field}Ja`] : item?.[`${field}En`];
  const fallback = state.language === "ja" ? item?.[`${field}En`] : item?.[`${field}Ja`];
  return preferred || fallback || item?.[field] || "";
}

function secondaryName(item) {
  return state.language === "ja" ? (item?.nameEn || "") : (item?.nameJa || "");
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
  return translations[state.language]?.[`style.${normalized}`] ?? style;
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

function gradeDisplay(grade = "", scale = state.gradeScale) {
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

function gradeFilterKey(grade = "", scale = state.gradeScale) {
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
  return translations[state.language]?.[`access.${status}`] ?? status;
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
  if (!Number.isFinite(area.approachMinutes)) {
    return t(compact ? "units.approachUnknownCompact" : "units.approachUnknown");
  }
  return t(compact ? "units.minApproach" : "units.min", { count: area.approachMinutes });
}

function problemCountText(area) {
  return area.problemsPublished === false
    ? t("detail.problemsNotPublished")
    : t("detail.loadedProblems", { count: area.problemCount });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem("opentopo-theme", state.theme);
  els.themeLight?.classList.toggle("active", state.theme === "light");
  els.themeDark?.classList.toggle("active", state.theme === "dark");
  els.themeLight?.setAttribute("aria-pressed", String(state.theme === "light"));
  els.themeDark?.setAttribute("aria-pressed", String(state.theme === "dark"));
}

function sitePath(relativePath) {
  const value = String(relativePath ?? "");
  if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value) || value.startsWith("/")) return value;
  return `/${value.replace(/^\.\//, "")}`;
}

function requestedAreaId() {
  const id = new URLSearchParams(location.search).get("area");
  if (!id || !/^[a-z0-9-]+$/i.test(id)) return null;
  return id;
}

function setSettingsOpen(open) {
  state.settingsOpen = open;
  if (els.settingsMenu) els.settingsMenu.hidden = !open;
  els.settingsToggle?.setAttribute("aria-expanded", String(open));
  if (open && els.disclaimerDetails) els.disclaimerDetails.open = false;
}

function updateStaticTranslations() {
  document.documentElement.lang = state.language;
  document.title = t("site.title");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  els.langEn.classList.toggle("active", state.language === "en");
  els.langJa.classList.toggle("active", state.language === "ja");
  els.langEn.setAttribute("aria-pressed", String(state.language === "en"));
  els.langJa.setAttribute("aria-pressed", String(state.language === "ja"));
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

function findProblemPhoto(area, boulderId, problemId) {
  const boulder = area?.boulders?.find((item) => item.id === boulderId);
  const problem = boulder?.problems?.find((item) => item.id === problemId);
  if (!boulder || !problem?.photoId) return null;
  return boulder.photos?.find((photo) => photo.id === problem.photoId) ?? null;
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

function allBoulderProblems(area) {
  return (area.boulders ?? []).flatMap((boulder) => boulderProblems(boulder).map((problem) => ({
    ...problem,
    boulderId: boulder.id,
    boulderNameJa: problem.sourceBoulder ?? boulder.nameJa,
    boulderNameEn: problem.sourceBoulderEn ?? problem.sourceBoulder ?? boulder.nameEn
  })));
}

function areaHasTopoPhotos(area) {
  return (area.boulders ?? []).some((boulder) => (boulder.photos ?? []).length > 0);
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
    access: els.access.filter((input) => input.checked).map((input) => input.value),
    approach: Number(els.approach.find((input) => input.checked)?.value) || null,
    rock: els.rock.filter((input) => input.checked).map((input) => input.value),
    style: els.style.filter((input) => input.checked).map((input) => input.value),
    parking: els.parking.find((input) => input.checked)?.value ?? "any",
    train: els.train.checked,
    toilets: els.toilets.checked,
    sort: els.sort.value
  };
}

function filterAreas() {
  const filters = getFilters();
  const areas = state.areas.filter((area) => {
    const matchesQuery = !filters.query || searchableText(area).includes(filters.query);
    const matchesAccess = filters.access.length === 0 || filters.access.includes(area.accessStatus);
    const matchesApproach = !filters.approach || (Number.isFinite(area.approachMinutes) && area.approachMinutes <= filters.approach);
    const matchesRock = filters.rock.length === 0 || filters.rock.some((rock) => (area.rockTypes ?? []).includes(rock));
    const matchesStyle = filters.style.length === 0 || filters.style.some((style) => areaStyleCategories(area).includes(style));
    const matchesParking = filters.parking === "any" || area.parking === filters.parking;
    const matchesTrain = !filters.train || area.trainFriendly;
    const matchesToilets = !filters.toilets || area.toilets;

    return matchesQuery && matchesAccess && matchesApproach && matchesRock && matchesStyle && matchesParking && matchesTrain && matchesToilets;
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

function ensureTopoSelection(area) {
  const firstBoulder = area.boulders?.[0] ?? null;
  const firstPhotoBoulder = area.boulders?.find((item) => (item.photos ?? []).length > 0) ?? null;
  const boulder = area.boulders?.find((item) => item.id === state.selectedBoulderId) ?? firstPhotoBoulder ?? firstBoulder;
  state.selectedBoulderId = boulder?.id ?? null;

  let photo = boulder?.photos.find((item) => item.id === state.selectedPhotoId) ?? boulder?.photos[0] ?? null;
  const problem = boulder?.problems.find((item) => item.id === state.selectedProblemId) ?? null;
  const problemPhoto = problem?.photoId
    ? boulder?.photos.find((item) => item.id === problem.photoId) ?? null
    : null;
  if (problemPhoto) photo = problemPhoto;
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

function renderTopoLineGroups(problems, selectedProblemId) {
  return selectedProblemLast(problems, selectedProblemId).map((problem) => {
    const isActive = problem.id === selectedProblemId;
    const restrictedLines = isActive ? (problem.restrictedLines ?? []).map((line) => `
      <g class="topo-restricted-line" aria-label="${t("topo.restrictedLine")}">
        <polyline points="${pointsAttribute(line)}"></polyline>
      </g>
    `).join("") : "";

    return `
      <g class="topo-line ${isActive ? "active" : ""} ${state.showAllTopoLines && selectedProblemId && !isActive ? "dimmed" : ""}" data-problem-id="${problem.id}" tabindex="0" role="button" aria-label="${t("topo.selectProblem", { name: localName(problem) })}">
        <polyline points="${pointsAttribute(problem.line)}"></polyline>
      </g>
      ${restrictedLines}
    `;
  }).join("");
}

function renderTopoStartAreas(problems, selectedProblemId) {
  if (!selectedProblemId) return "";

  return selectedProblemLast(problems, selectedProblemId).flatMap((problem) => {
    if (problem.id !== selectedProblemId) return [];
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

function topoNumberOffsets(problems) {
  const groups = [];

  problems.forEach((problem) => {
    const end = problem.line?.at(-1);
    if (!end) return;

    const nearbyGroup = groups.find((group) => Math.hypot(group.anchor[0] - end[0], group.anchor[1] - end[1]) <= 4);
    if (nearbyGroup) {
      nearbyGroup.problems.push(problem);
      return;
    }

    groups.push({ anchor: end, problems: [problem] });
  });

  return groups.reduce((offsets, group) => {
    if (group.problems.length < 2) return offsets;

    group.problems.forEach((problem, index) => {
      offsets.set(problem.id, (index - ((group.problems.length - 1) / 2)) * 22);
    });
    return offsets;
  }, new Map());
}

function renderTopoMarkers(problems, selectedProblemId, orderedProblems = problems) {
  const numberOffsets = topoNumberOffsets(problems);

  return selectedProblemLast(problems, selectedProblemId).map((problem) => {
    const index = orderedProblems.findIndex((item) => item.id === problem.id);
    const isActive = problem.id === selectedProblemId;
    const isDimmed = Boolean(selectedProblemId) && !isActive;
    const name = localName(problem);
    const starts = isActive ? problemStartHolds(problem) : [];
    const startMarkers = starts.map((hold, holdIndex) => `
      <button class="topo-marker start ${hold.r > 0 ? "area" : ""} active" type="button" data-problem-id="${problem.id}" style="left:${hold.x}%;top:${hold.y}%;" aria-label="${t("topo.startHold", { name, number: holdIndex + 1 })}">
        ${starts.length > 1 ? `<i>S</i>` : ""}
      </button>
    `).join("");
    const end = problem.line?.at(-1);
    const numberOffset = numberOffsets.has(problem.id) ? ` --topo-number-offset-x:${numberOffsets.get(problem.id)}px;` : "";
    const number = end ? `<button class="topo-number ${isActive ? "active" : ""} ${isDimmed ? "dimmed" : ""}" type="button" data-problem-id="${problem.id}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;${numberOffset}" aria-label="${t("topo.lineNumber", { name, number: index + 1 })}">${index + 1}</button>` : "";
    const restrictions = isActive ? (problem.restrictedHolds ?? []).map(([x, y]) => `
      <button class="topo-marker restricted" type="button" data-problem-id="${problem.id}" style="left:${x}%;top:${y}%;" aria-label="${t("topo.restrictedHold", { name })}"></button>
    `).join("") : "";

    return `${startMarkers}${number}${restrictions}`;
  }).join("");
}

function renderRestrictionNote(problem) {
  if (!problem?.restrictionNote) return "";
  return `<p class="restriction-note"><strong>${t("topo.restricted")}</strong> ${problem.restrictionNote}</p>`;
}

function renderFirstAscensionist(problem) {
  if (!problem?.firstAscensionist) return "";
  return `<p class="problem-credit"><strong>${t("topo.firstAscensionist")}</strong> ${problem.firstAscensionist}</p>`;
}

function renderSelectedProblemCaption(problem) {
  if (!problem) return "";
  const credit = problem.firstAscensionist ? ` · ${t("topo.firstAscensionist")} ${problem.firstAscensionist}` : "";
  return `
    <div class="topo-selected-caption" aria-live="polite">
      <strong>${localName(problem)}</strong>
      <em>${gradeDisplay(problem.grade)} · ${styleText(problem.style)}${credit}</em>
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
          <a class="contribute" href="https://github.com/mlioo/opentopo" target="_blank" rel="noopener noreferrer">${t("detail.improveArea")}</a>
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
          <span>${approachText(area, true)}</span>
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
      ${boulders.map((boulder) => `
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
    list.scrollTop += rowRect.top - listRect.top - padding;
  }

  const visibleRect = row.getBoundingClientRect();
  const viewportTop = padding;
  const viewportBottom = window.innerHeight - padding;
  if (visibleRect.bottom > viewportBottom || visibleRect.top < viewportTop) {
    row.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }
}

function updateProblemSelectionInPlace(problemId) {
  const area = state.areas.find((item) => item.id === state.selectedId);
  const boulder = area?.boulders?.find((item) => item.id === state.selectedBoulderId);
  const nextProblem = boulder?.problems.find((problem) => problem.id === problemId) ?? null;

  if (nextProblem?.photoId && nextProblem.photoId !== state.selectedPhotoId) {
    state.selectedProblemId = nextProblem.id;
    state.selectedPhotoId = nextProblem.photoId;
    const panel = els.detail.querySelector(".topo-photo-panel");
    if (area && panel) {
      panel.innerHTML = renderTopoViewer(area);
      bindPhotoTopoEvents();
    }
    syncProblemListSelection(state.selectedProblemId);
    requestAnimationFrame(() => syncProblemListSelection(state.selectedProblemId));
    return;
  }

  state.selectedProblemId = problemId || null;
  if (!state.selectedProblemId) {
    state.showAllTopoLines = true;
  }
  const selectedId = state.selectedProblemId;
  syncProblemListSelection(selectedId);

  const selectedProblem = allBoulderProblems(state.areas.find((area) => area.id === state.selectedId) ?? {})
    .find((problem) => problem.id === selectedId);
  const photo = boulder?.photos?.find((item) => item.id === state.selectedPhotoId) ?? null;
  const visibleProblems = photo
    ? boulder?.problems.filter((problem) => problem.photoId === photo.id) ?? []
    : boulder?.problems ?? [];
  const overlayProblems = state.showAllTopoLines ? visibleProblems : (selectedProblem ? [selectedProblem] : []);
  const overlay = els.detail.querySelector(".topo-overlay");
  if (overlay) {
    overlay.innerHTML = `${renderTopoStartAreas(overlayProblems, selectedId)}${renderTopoLineGroups(overlayProblems, selectedId)}`;
  }

  const markerLayer = els.detail.querySelector(".topo-marker-layer");
  if (markerLayer) {
    markerLayer.innerHTML = renderTopoMarkers(overlayProblems, selectedId, boulder?.problems ?? visibleProblems);
  }

  const topoSidebar = els.detail.querySelector(".topo-sidebar");
  const existingNote = topoSidebar?.querySelector(".restriction-note");
  existingNote?.remove();
  const note = renderRestrictionNote(selectedProblem);
  if (topoSidebar && note) {
    topoSidebar.querySelector(".summary")?.insertAdjacentHTML("beforebegin", note);
  }

  const selectedCaption = els.detail.querySelector(".topo-selected-caption");
  if (selectedCaption) {
    selectedCaption.outerHTML = renderSelectedProblemCaption(selectedProblem);
  } else if (selectedProblem) {
    els.detail.querySelector("#topoStage")?.insertAdjacentHTML("beforeend", renderSelectedProblemCaption(selectedProblem));
  }
}

function selectNearestProblemFromPhoto(event) {
  const stage = event.currentTarget;
  const area = state.areas.find((item) => item.id === state.selectedId);
  const boulder = area?.boulders?.find((item) => item.id === state.selectedBoulderId);
  if (!boulder) return;

  const rect = stage.getBoundingClientRect();
  const point = [
    ((event.clientX - rect.left) / rect.width) * 100,
    ((event.clientY - rect.top) / rect.height) * 100
  ];
  const visibleProblemIds = new Set(Array.from(stage.querySelectorAll(".topo-line")).map((line) => line.dataset.problemId));
  const nearest = boulder.problems
    .filter((problem) => visibleProblemIds.has(problem.id))
    .map((problem) => {
      const lineDistance = distanceToProblemLine(point, problem.line);
      const startDistance = problem.id === state.selectedProblemId
        ? problemStartHolds(problem).reduce((closest, hold) => (
          Math.min(closest, distanceToStartHold(point, hold))
        ), Number.POSITIVE_INFINITY)
        : Number.POSITIVE_INFINITY;
      return { problem, distance: Math.min(lineDistance, startDistance) };
    })
    .sort((a, b) => a.distance - b.distance)[0];

  if (nearest && nearest.distance <= 7) {
    updateProblemSelectionInPlace(nearest.problem.id === state.selectedProblemId ? null : nearest.problem.id);
    return;
  }

  updateProblemSelectionInPlace(null);
}

function selectProblem(area, boulderId, problemId) {
  const sameBoulder = state.selectedBoulderId === boulderId;
  const wasInTopo = state.areaView === "topo";
  const boulder = (area.boulders ?? []).find((item) => item.id === boulderId);
  const problem = boulder?.problems.find((item) => item.id === problemId) ?? null;
  const targetPhotoId = problem?.photoId || null;
  const samePhoto = !targetPhotoId || state.selectedPhotoId === targetPhotoId;
  const pageScrollY = window.scrollY;
  const detailScrollTop = els.detail.scrollTop;
  const problemListScrollTop = els.detail.querySelector(".topo-index-list")?.scrollTop ?? 0;

  if (sameBoulder && samePhoto && wasInTopo && els.detail.querySelector("#topoStage")) {
    updateProblemSelectionInPlace(problemId === state.selectedProblemId ? null : problemId);
    return;
  }

  if (boulder) {
    focusBoulderOnMap(area, boulder);
  }

  state.selectedBoulderId = boulderId;
  state.selectedProblemId = problemId;
  state.selectedPhotoId = targetPhotoId;
  state.areaView = "topo";
  state.mobileTopoMapOpen = false;
  render();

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
  const photo = boulder.photos.find((item) => item.id === state.selectedPhotoId) ?? boulder.photos[0] ?? null;
  const allProblems = boulder.problems ?? [];
  const photoProblems = photo
    ? boulder.problems.filter((problem) => problem.photoId === photo.id)
    : boulder.problems;
  const selectedProblem = allProblems.find((problem) => problem.id === state.selectedProblemId) ?? null;
  const topoLineProblems = state.showAllTopoLines ? photoProblems : (selectedProblem ? [selectedProblem] : []);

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
        ${photo ? `<div class="topo-media">
          <div class="topo-photo-frame ${boulder.photos.length > 1 ? "has-photo-rail" : ""}">
            <div class="topo-stage" id="topoStage"${topoPhotoFrameStyle(photo)}>
              <img src="${photoDisplaySrc(photo)}" alt="${t("topo.boulderPhotoAlt", { name: localName(boulder) })}" decoding="async" fetchpriority="high">
              <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="${t("topo.problemLines")}">
                ${renderTopoStartAreas(topoLineProblems, state.selectedProblemId)}
                ${renderTopoLineGroups(topoLineProblems, state.selectedProblemId)}
              </svg>
              <div class="topo-marker-layer" aria-hidden="true">${renderTopoMarkers(topoLineProblems, state.selectedProblemId, allProblems)}</div>
              <div class="topo-stage-controls">
                <button class="topo-lines-toggle" id="topoLinesToggle" type="button" aria-pressed="${state.showAllTopoLines}">
                  ${state.showAllTopoLines ? t("topo.hideAllLines") : t("topo.showAllLines")}
                </button>
              </div>
              <button class="topo-expand-toggle" id="topoExpandToggle" type="button" aria-pressed="${state.mobileTopoExpanded}" aria-label="${state.mobileTopoExpanded ? t("topo.exitExpanded") : t("topo.expandPhoto")}">
                ${state.mobileTopoExpanded ? t("topo.exitExpanded") : t("topo.expandPhoto")}
              </button>
              ${renderSelectedProblemCaption(selectedProblem)}
            </div>
            ${boulder.photos.length > 1 ? `<div class="photo-tabs" aria-label="${t("topo.photo")}">
              ${boulder.photos.map((item, index) => `
                <button class="photo-tab ${item.id === photo.id ? "active" : ""}" data-photo-id="${item.id}" title="${localizedField(item, "caption")}">
                  <img src="${photoThumbSrc(item)}" alt="" loading="lazy" decoding="async">
                  <span>${index + 1}</span>
                </button>
              `).join("")}
            </div>` : ""}
          </div>
          <div class="topo-legend" aria-label="${t("topo.legend")}">
            <span><i class="legend-line"></i> ${t("topo.problemLine")}</span>
            <span><i class="legend-line active"></i> ${t("topo.selectedLine")}</span>
            <span><i class="legend-start"></i> ${t("topo.start")}</span>
            <span><i class="legend-start-area"></i> ${t("topo.startArea")}</span>
            <span><i class="legend-start active">S</i> ${t("topo.splitStart")}</span>
            <span><i class="legend-number">1</i> ${t("topo.line")}</span>
            <span><i class="legend-restricted"></i> ${t("topo.restrictedLegend")}</span>
            <span><i class="legend-restricted-line"></i> ${t("topo.restrictedLineLegend")}</span>
          </div>
        </div>` : `<div class="topo-empty">${t("topo.noPhotoShort")}</div>`}

        <div class="topo-sidebar">
          <div class="problem-list topo-problems">
            ${allProblems.map((problem, index) => `
              <button class="problem-row problem-select ${problem.id === state.selectedProblemId ? "active" : ""}" data-problem-id="${problem.id}">
                <div>
                  <strong>${index + 1}. ${localName(problem)}</strong>
                  <p class="subtitle">${secondaryName(problem)} · ${styleText(problem.style)}</p>
                </div>
                <span class="chip">${gradeDisplay(problem.grade)}</span>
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

function bindPhotoTopoEvents() {
  els.detail.querySelectorAll(".photo-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const area = state.areas.find((item) => item.id === state.selectedId);
      const panel = els.detail.querySelector(".topo-photo-panel");
      if (!area || !panel) return;

      state.selectedPhotoId = button.dataset.photoId;
      state.selectedProblemId = null;
      state.showAllTopoLines = true;
      panel.innerHTML = renderTopoViewer(area);
      bindPhotoTopoEvents();
    });
  });

  els.detail.querySelectorAll(".problem-select").forEach((button) => {
    button.addEventListener("click", () => {
      updateProblemSelectionInPlace(button.dataset.problemId === state.selectedProblemId ? null : button.dataset.problemId);
    });
  });

  const bindTopoProblemTarget = (target) => {
    target.addEventListener("click", (event) => {
      event.stopPropagation();
      updateProblemSelectionInPlace(target.dataset.problemId === state.selectedProblemId ? null : target.dataset.problemId);
    });
    target.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      updateProblemSelectionInPlace(target.dataset.problemId === state.selectedProblemId ? null : target.dataset.problemId);
    });
  };

  els.detail.querySelectorAll(".topo-line, .topo-start-area").forEach(bindTopoProblemTarget);

  els.detail.querySelectorAll(".topo-marker, .topo-number").forEach((marker) => {
    marker.addEventListener("click", (event) => {
      event.stopPropagation();
      updateProblemSelectionInPlace(marker.dataset.problemId === state.selectedProblemId ? null : marker.dataset.problemId);
    });
  });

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
    state.showAllTopoLines = !state.showAllTopoLines;
    render();
  });

  els.detail.querySelector("#topoStage")?.addEventListener("click", (event) => {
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
      updateProblemSelectionInPlace(problemId === state.selectedProblemId ? null : problemId);
      return;
    }
    if (event.target.closest(".topo-selected-caption")) return;
    selectNearestProblemFromPhoto(event);
  });
}

function renderTopoScreen(area) {
  const boulders = area.boulders ?? [];

  if (boulders.length === 0) {
    return `
      <div class="topo-screen">
        <div class="topo-screen-head">
          <div>
            <p class="eyebrow">${t("topo.workspace")}</p>
            <h2>${areaName(area)}</h2>
            <p class="subtitle">${t("topo.noBoulderData")}</p>
          </div>
          <div class="topo-head-actions">
            <button class="secondary-action" id="browseBack">${t("action.areaSearch")}</button>
          </div>
        </div>
        <div class="detail-empty">${t("topo.addBoulders")}</div>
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
  const mapExpanded = isMobileViewport() ? state.mobileTopoMapOpen : !state.topoMapCollapsed;

  return `
    <div class="topo-screen ${state.mobileTopoExpanded ? "topo-expanded" : ""}">
      <div class="topo-screen-head">
        <div>
          <p class="eyebrow">${t("topo.workspace")}</p>
          <h2>${areaName(area)}</h2>
          <p class="subtitle">${t("topo.matching", { problems: visibleProblems.length, boulders: visibleBoulders.length })}</p>
        </div>
        <div class="topo-head-actions">
          <button class="secondary-action" id="browseBack">${t("action.areaSearch")}</button>
          <button class="secondary-action mobile-topo-map-toggle" id="topoMapToggle" type="button" aria-expanded="${mapExpanded}">${isMobileViewport() ? (state.mobileTopoMapOpen ? t("topo.hideMap") : t("topo.showMap")) : (state.topoMapCollapsed ? t("topo.showMap") : t("topo.hideMap"))}</button>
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

      <div class="topo-layout ${state.mobileTopoMapOpen ? "mobile-map-open" : ""} ${state.topoMapCollapsed ? "map-collapsed" : ""}">
        <aside class="topo-map-panel">
          <button class="topo-panel-head topo-map-head topo-map-collapse-toggle" type="button" aria-expanded="${mapExpanded}">
            <p class="eyebrow">${t("topo.boulderMap")}</p>
            <span class="topo-map-head-meta">
              <strong>${visibleBoulders.length}</strong>
              <span class="topo-map-head-indicator" aria-hidden="true">${mapExpanded ? "▾" : "▸"}</span>
            </span>
          </button>
          ${renderLocalMap(area, boulders, selectedBoulder, visibleBoulderIds, "topo-local-map")}
        </aside>

        <aside class="topo-problem-panel">
          <div class="topo-panel-head">
            <p class="eyebrow">${t("nav.problems")}</p>
            <strong>${visibleProblems.length}</strong>
          </div>
          <div class="problem-index-list topo-index-list">
            ${visibleProblems.map((problem) => `
              <button class="boulder-row problem-index-row ${problem.id === state.selectedProblemId ? "active" : ""}" data-search-text="${[problem.nameJa, problem.nameEn, gradeSearchText(problem.grade), problem.style, problem.boulderNameJa, problem.boulderNameEn].join(" ").toLowerCase()}" data-boulder-id="${problem.boulderId}" data-problem-id="${problem.id}">
                <div>
                  <strong>${localName(problem)}</strong>
                  <p class="subtitle">${secondaryName(problem)} · ${localName({ nameJa: problem.boulderNameJa, nameEn: problem.boulderNameEn })} · ${styleText(problem.style)}</p>
                </div>
                <div class="chips">
                  <span class="chip">${gradeDisplay(problem.grade)}</span>
                </div>
              </button>
            `).join("") || `<div class="topo-empty small">${t("topo.noFilterMatches")}</div>`}
          </div>
        </aside>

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
      </div>
    </div>
    <div class="area-facts">
      ${area.accessStatus && area.accessStatus !== "open" ? `<div class="fact-card"><span>${t("detail.status")}</span><strong>${accessLabel(area.accessStatus)}</strong></div>` : ""}
      <div class="fact-card"><span>${t("detail.problems")}</span><strong>${area.problemsPublished === false ? t("detail.problemsNotPublished") : area.problemCount}</strong></div>
      <div class="fact-card"><span>${t("detail.approach")}</span><strong>${approachText(area)}</strong></div>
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
              <p class="subtitle">${secondaryName(problem)} · ${localName({ nameJa: problem.boulderNameJa, nameEn: problem.boulderNameEn })} · ${styleText(problem.style)}</p>
            </div>
            <span class="chip">${gradeDisplay(problem.grade)}</span>
          </button>
        `}).join("") || `<div class="topo-empty small">${t("detail.noProblemsLoaded")}</div>`}
        <div class="topo-empty small area-problem-empty" ${visibleOverviewCount > 0 || selectedGradeProblems.length === 0 ? "hidden" : ""}>${t("detail.noProblemsMatch")}</div>
      </div>
    </div>`}

    <div class="detail-section">
      <h3>${t("detail.contribution")}</h3>
      <p class="summary">${t(area.problemsPublished === false ? "detail.contributionInfoSummary" : "detail.contributionSummary", { date: area.updated })}</p>
      <a class="contribute" href="https://github.com/mlioo/opentopo" target="_blank" rel="noopener noreferrer">${t("detail.improveArea")}</a>
    </div>
  `;

  bindTopoEvents();
}

function bindTopoEvents() {
  const toggleTopoMap = () => {
    if (isMobileViewport()) {
      state.mobileTopoMapOpen = !state.mobileTopoMapOpen;
    } else {
      state.topoMapCollapsed = !state.topoMapCollapsed;
    }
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
    state.showAllTopoLines = true;
    render();
  });

  els.detail.querySelector("#topoGradeFilter")?.addEventListener("change", (event) => {
    state.selectedGrade = event.target.value || null;
    state.selectedProblemId = null;
    state.selectedPhotoId = null;
    state.showAllTopoLines = true;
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
    state.showAllTopoLines = true;
    render();
  });

  els.detail.querySelector("#topoProblemSort")?.addEventListener("change", (event) => {
    state.topoProblemSort = event.target.value;
    render();
  });

  els.detail.querySelector("#problemSearch")?.addEventListener("input", (event) => {
    state.problemSearch = event.target.value;
    const query = state.problemSearch.trim().toLowerCase();
    els.detail.querySelectorAll(".problem-index-row").forEach((row) => {
      const searchText = row.dataset.searchText ?? "";
      row.hidden = query.length > 0 && !searchText.includes(query);
    });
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
      state.showAllTopoLines = !state.selectedProblemId;
      state.areaView = "topo";
      state.mobileTopoMapOpen = false;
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

  els.detail.querySelector("#openTopo")?.addEventListener("click", () => {
    state.areaFocused = true;
    state.areaView = "topo";
    state.mobileTopoMapOpen = false;
    state.mobileTopoExpanded = false;
    state.selectedProblemId = null;
    state.showAllTopoLines = true;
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

  els.detail.querySelector("#topoMapToggle")?.addEventListener("click", toggleTopoMap);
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
  renderResults();
  syncGradeScaleControls();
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
  state.mobileTopoMapOpen = false;
  render();
}

function bindEvents() {
  [els.search, els.train, els.toilets, els.sort, ...els.access, ...els.approach, ...els.rock, ...els.style, ...els.parking].forEach((input) => {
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

  [els.langEn, els.langJa].forEach((button) => {
    button.addEventListener("click", () => {
      const nextLanguage = button.dataset.lang;
      if (!nextLanguage || nextLanguage === state.language) return;
      state.language = nextLanguage;
      localStorage.setItem("opentopo-language", state.language);
      updateStaticTranslations();
      render();
    });
  });

  els.settingsToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    setSettingsOpen(!state.settingsOpen);
  });

  els.settingsMenu?.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  [els.themeLight, els.themeDark].forEach((button) => {
    button?.addEventListener("click", () => {
      const nextTheme = button.dataset.theme;
      if (!nextTheme || nextTheme === state.theme) return;
      state.theme = nextTheme;
      applyTheme();
    });
  });

  els.disclaimerDetails?.addEventListener("toggle", () => {
    if (els.disclaimerDetails.open) setSettingsOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!state.settingsOpen) return;
    if (els.siteSettings?.contains(event.target)) return;
    setSettingsOpen(false);
  });

  els.mobileFiltersToggle.addEventListener("click", openMobileFilters);
  els.mobileFiltersClose.addEventListener("click", closeMobileFilters);
  els.mobileFiltersDone.addEventListener("click", closeMobileFilters);
  els.filterBackdrop.addEventListener("click", closeMobileFilters);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (state.settingsOpen) {
      setSettingsOpen(false);
      return;
    }
    if (!state.mobileFiltersOpen) return;
    closeMobileFilters();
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
