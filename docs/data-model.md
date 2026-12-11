# Data Model

This is a starting schema for topo content. It favors human-editable files and stable IDs.

## Area

```json
{
  "id": "mitake",
  "name": {
    "ja": "御岳",
    "en": "Mitake"
  },
  "prefecture": "Tokyo",
  "accessStatus": "open",
  "accessNotes": {
    "ja": "地域のルールに従い、騒音とゴミに注意してください。",
    "en": "Follow local rules and keep noise and trash under control."
  },
  "season": ["autumn", "winter", "spring"],
  "approachMinutes": 10,
  "transport": {
    "trainFriendly": true,
    "parking": "limited",
    "toilets": true
  },
  "location": {
    "lat": 35.801,
    "lng": 139.178
  },
  "sectors": []
}
```

## Sector

```json
{
  "id": "ninja-gaeshi",
  "areaId": "mitake",
  "name": {
    "ja": "忍者返し周辺",
    "en": "Ninja-gaeshi Area"
  },
  "approachNotes": {
    "ja": "駅から川沿いに歩く。",
    "en": "Walk along the river from the station."
  },
  "boulders": []
}
```

## Boulder

```json
{
  "id": "ninja-gaeshi-boulder",
  "sectorId": "ninja-gaeshi",
  "name": {
    "ja": "忍者返しの岩",
    "en": "Ninja-gaeshi Boulder"
  },
  "landing": "uneven",
  "heightMeters": 4,
  "problems": []
}
```

Boulders use the same `accessStatus` values as areas. Include a bilingual access note when a boulder is closed, restricted, or otherwise unsafe to approach.

```json
{
  "accessStatus": "closed",
  "accessNoteEn": "Not accessible because of rock-slide danger. Do not approach.",
  "accessNoteJa": "落石・崩落の危険があるためアクセスできません。近づかないでください。"
}
```

## Train Station and Mat Rentals

Train-friendly areas can name the nearest station. Optional mat rental listings can point climbers to a verified local shop.

```json
{
  "trainFriendly": true,
  "station": {
    "nameEn": "Mitake Station",
    "nameJa": "御嶽駅"
  },
  "matRentals": [
    {
      "nameEn": "maunga",
      "nameJa": "maunga（マウンガ）",
      "url": "https://www.maunga.jp/?mode=f2",
      "notesEn": "Crash pad rentals near JR Mitake Station.",
      "notesJa": "JR御嶽駅近くでクラッシュパッドをレンタルできます。"
    }
  ]
}
```

## Nearby Attractions

Keep climb logistics in `area.json`. Curated nearby places (food, onsen, cafe, shop, viewpoint, other) live in a separate file linked by a relative path:

```json
{
  "attractions": "attractions.json"
}
```

Omit the field when an area has no curated nearby places. Example `attractions.json`:

```json
{
  "places": [
    {
      "id": "mitake-onsen",
      "type": "onsen",
      "nameEn": "Mitake Onsen",
      "nameJa": "御岳温泉",
      "coordinates": { "lat": 35.801, "lng": 139.184 },
      "googleMapsUrl": "https://maps.app.goo.gl/...",
      "notesEn": "Day-use baths; confirm hours.",
      "notesJa": "日帰り入浴あり。営業時間を確認してください。"
    }
  ],
  "maps": [
    {
      "type": "food",
      "nameEn": "Mitake food map",
      "nameJa": "御岳フードマップ",
      "url": "https://www.google.com/maps/d/..."
    }
  ]
}
```

Place `type` should be `food`, `onsen`, `cafe`, `shop`, `viewpoint`, or `other`. Prefer explicit coordinates for map pins; always include a Google Maps link when possible. Use `maps` for external My Maps / food maps rather than inventing fake place rows. The build step inlines the linked file onto the runtime area as `{ sourceFile, places, maps }`.

## Map Facilities

Area parking and washroom pins use explicit latitude/longitude coordinates. Parking can also include paid/free status, capacity, notes, warnings, and a Google Maps link.

```json
{
  "parkingLots": [
    {
      "name": "Station parking",
      "type": "paid",
      "capacity": 20,
      "coordinates": { "lat": 35.8014, "lng": 139.1825 },
      "googleMapsUrl": "https://maps.google.com/...",
      "notes": "Confirm current hours and fees."
    }
  ],
  "washrooms": [
    {
      "name": "Station toilet",
      "coordinates": { "lat": 35.8014, "lng": 139.1825 },
      "googleMapsUrl": "https://maps.google.com/...",
      "notes": "Confirm current opening and access."
    }
  ]
}
```

Parking `type` should be `free`, `paid`, `limited`, `forbidden`, or `unknown`. Use `forbidden` for lots that climbers must not use. Do not add approximate or private facility coordinates without local confirmation.

## Physical Guidebooks

Areas can list one or more locally produced physical guidebooks. Purchase links should point to the publisher, developer, local climbing shop, or another verified seller whenever possible.

```json
{
  "guidebooks": [
    {
      "nameJa": "御岳ボルダーガイド",
      "nameEn": "Mitake Boulder Guide",
      "publisher": "Local guidebook publisher",
      "purchaseUrl": "https://example.com/guidebook",
      "notesEn": "Purchase the current edition directly from the publisher.",
      "notesJa": "出版社から最新版を直接購入できます。"
    }
  ]
}
```

A guidebook can instead provide a verified seller directory. This is useful when there is no single official online store. Set `required` when purchasing the guidebook is an access requirement.

```json
{
  "guidebooks": [
    {
      "nameJa": "地域トポ",
      "nameEn": "Local Topo",
      "required": true,
      "sellers": [
        {
          "regionJa": "山形県",
          "regionEn": "Yamagata",
          "name": "Local climbing shop",
          "handle": "@local_shop",
          "purchaseUrl": "https://www.instagram.com/local_shop/"
        }
      ]
    }
  ]
}
```

Do not add unverified marketplace listings. OpenTopo is a community-maintained convenience for current access information and new lines, not a replacement for local guidebooks.

## Boulder Photo

Large boulders can have multiple photos. Problem lines reference a specific `photoId`, and line points are stored as percentage coordinates in the rendered image space. This keeps the overlay aligned when the image scales on mobile or desktop. Committed photos should be JPEG, max 1200px on the long edge; proportional resize does not require changing `line` points.

```json
{
  "id": "ninja-iwa-main",
  "src": "assets/mitake-ninja-iwa-main.jpg",
  "caption": "Main face of 忍者岩."
}
```

## Problem

```json
{
  "id": "ninja-gaeshi",
  "boulderId": "ninja-gaeshi-boulder",
  "name": {
    "ja": "忍者返し",
    "en": "Ninja-gaeshi"
  },
  "grade": {
    "system": "dan-kyu",
    "value": "1級",
    "confidence": "consensus"
  },
  "style": ["compression", "slab"],
  "description": {
    "ja": "低いスタートから特徴的なフェイスを登る。",
    "en": "Climb the distinctive face from a low start."
  },
  "firstAscensionist": "Toru Nakajima",
  "start": {
    "ja": "指定された下部ホールドから。",
    "en": "Start on the assigned lower holds."
  },
  "topout": {
    "ja": "上部は慎重に抜ける。",
    "en": "Top out carefully."
  },
  "descent": {
    "ja": "裏側から降りる。",
    "en": "Descend from the back."
  },
  "risk": {
    "landing": "uneven",
    "padsRecommended": 2,
    "spotterRecommended": true
  },
  "media": [],
  "photoId": "ninja-iwa-main",
  "line": [[45, 91], [49, 76], [54, 61], [62, 48], [70, 35], [78, 20]],
  "startHolds": [[45, 91], [52, 90, 4.5]],
  "restrictedHolds": [],
  "restrictedLines": [],
  "restrictionNote": "",
  "sources": []
}
```

`line` points use `[x, y]` percentages from the top-left corner of the photo. A line starts at the problem start and moves upward toward the topout.

A long traverse can continue across more photos of the same boulder. `photoId` and `line` stay the first piece, where the problem starts. Extra pieces live in `segments`, in climb order from the start toward the topout. That order can run against the photo order, for example from the second photo back to the first. Omit `segments` when the line fits on one photo.

```json
{
  "photoId": "traverse-left",
  "line": [[12, 78], [48, 62], [94, 48]],
  "segments": [
    { "photoId": "traverse-left", "line": [[12, 78], [48, 62], [94, 48]] },
    { "photoId": "traverse-right", "line": [[6, 50], [28, 36], [41, 18]] }
  ]
}
```

`startHolds` marks the holds or matched start areas used for the problem. Each entry is `[x, y]` for a point hold, or `[x, y, r]` when the start is a matched area. The optional `r` is a radius in the same 0–100 photo percentage space. If `startHolds` is omitted or empty, the viewer falls back to the first `line` point.

`restrictedHolds` and `restrictedLines` mark off-limits holds or sections. They are shown only for the selected problem. `restrictedLines` is an array of polylines, so one problem can have several disconnected off-limits sections.

`firstAscensionist` is optional. Include it only when the first ascent is known and publishable; omit it when unknown.

`dangerousLanding` is an optional boolean. Set it to `true` on a problem when that line has a dangerous landing, or on the boulder when the landing is dangerous for every problem on it. The topo draws a skull beside the line number and in the problem list. Keep `landing` for the surface: `flat`, `rocky`, `uneven`, `pads needed`, or `unknown`.

## Access Status Values

- `open`
- `seasonal`
- `sensitive`
- `restricted`
- `closed`
- `unknown`

## Review Rules

- Access changes require a source or maintainer confirmation.
- New areas should be reviewed by someone familiar with the local situation.
- Do not publish private land, sensitive coordinates, or restricted areas without permission.
- Problem grades can record disagreement, but the main displayed grade should be the current consensus.
