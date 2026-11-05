# OpenTopo Architecture

OpenTopo uses contributor-friendly source files and generated static bundles.

## Source Content

```text
content/
  areas/
    mitake/
      area.json
      attractions.json
      boulders/
        ninja-iwa.json
        dead-end-boulder.json
```

`area.json` stores area-level metadata and references boulder files. Optional nearby places live in a linked `attractions.json` so food/onsen edits stay separate from climb logistics. Problems do not live in `area.json`; every problem belongs to a boulder file. Each boulder file stores boulder metadata, photos, problems, and topo line coordinates together because those records are usually edited together.

## Source Assets

```text
assets/
  areas/
    mitake/
      boulders/
        ninja-iwa/
          main.jpg
          side.jpg
      maps/
  shared/
    japan-outline.svg
```

Assets are area-first to avoid filename collisions as the project grows.

Committed photos under `assets/areas/` should stay web-sized (max 1200px on the long edge, JPEG). Full-resolution camera originals belong in gitignored `assets/raw/` — run `npm run optimize:photos` to archive masters and rewrite the committed copies. Topo lines use percentage coordinates, so proportional resize does not require redrawing lines.

## Generated Runtime Files

```text
public/
  data/
    areas.index.json
    areas.json
    areas/
      mitake.json
  assets/
    areas/
    shared/
```

`npm run build:content` compiles source content into runtime bundles and, when `sharp` is available, emits WebP display/thumb variants under `public/assets`.

## Static Site Build

`npm run build` runs validation, content generation, and static output generation into `dist/`. GitHub Actions publishes `dist/` to GitHub Pages. The static copy includes `robots.txt` at the site root.

The same build writes crawlable area pages at `areas/<id>/index.html`, a directory at `areas/index.html`, `sitemap.xml`, and `llms.txt`. People stay in the app. A crawler that opens the app is sent to those pages, and a person who opens a crawled page is sent back into the app with `?area=`. `llms.txt` is the plain-text brief for AI assistants. Set `OPENTOPO_SITE_URL` if the public origin is not `https://opentopo.rocks`.
