# Contributing

Thank you for helping OpenTopo Japan. The project only works if it is useful to climbers and respectful to local communities.

## Ways To Contribute

- Fix a typo or translation.
- Add access, parking, toilet, or public transport notes.
- Update closure or seasonal restriction information.
- Add a sector, boulder, or problem.
- Improve photos, topo drawings, or problem descriptions.
- Review changes for an area you know well.

## Contribution Values

- Access comes first.
- Prefer clear practical notes over personal opinion.
- Credit sources when possible.
- Keep sensitive information out of public files when sharing it could harm access.
- Be kind during grade and naming disagreements.

## Suggested Pull Request Format

```md
## What changed

## Area / sector / problem

## Source or reason

## Access impact

## Screenshots or photos, if relevant
```

## Data Guidelines

- Use stable lowercase IDs such as `mitake` or `mizugaki-whale-rock`.
- Edit area metadata in `content/areas/<area>/area.json`.
- Edit boulder metadata, photos, problems, and topo lines in `content/areas/<area>/boulders/<boulder>.json`.
- Add topo photos under `assets/areas/<area>/boulders/<boulder>/`.
- Cap committed photos at **1200px** on the long edge (JPEG). Run `npm run optimize:photos` (or `python3 scripts/optimize-photos.py`) before opening a PR; it archives full-resolution masters under gitignored `assets/raw/`.
- Do not commit raw camera originals, watermark experiments, or branding source files.
- Keep Japanese names when known.
- Add English names or romanization when helpful.
- Use the existing grade and landing vocabularies so validation passes.
- Keep coordinates at area or parking level unless exact boulder coordinates are appropriate and locally accepted.
- Never copy copyrighted guidebook text or images.

Before opening a pull request, run:

```sh
npm run validate
npm run build
```

## Review Labels

- `access`
- `area`
- `problem`
- `translation`
- `grade`
- `media`
- `needs-local-review`

## License

By contributing, you agree that your contribution may be distributed under the repository's split license:

- Code contributions are licensed under GNU AGPLv3.
- Non-code content and resource contributions are licensed under CC BY-NC-SA 4.0.

Do not contribute content, photos, copied descriptions, guidebook scans, or topo resources unless you created them yourself or have permission to license them under CC BY-NC-SA 4.0. See [LICENSES.md](LICENSES.md) for details.
