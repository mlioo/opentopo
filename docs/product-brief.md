# Product Brief

## Vision

Build the easiest public place to find and improve bouldering topo information in Japan.

OpenTopo Japan should feel more like a focused field tool than a social network. A climber should be able to answer the practical questions quickly:

- Where can I climb today?
- What grades and styles are there?
- How do I get there without causing access problems?
- Which problems fit my level?
- Is this information current?
- How can I fix an error?

## Audience

- Local climbers maintaining area knowledge.
- Visiting climbers who need reliable access and etiquette information.
- First-time contributors who can improve data but may not be developers.
- Area stewards who need closures, parking changes, and sensitive notes surfaced clearly.

## UX Principles

- Search is the front door. Maps, prefectures, grades, and tags should all feed the same result set.
- Access status must be visible before problem lists.
- Contribution actions should be near the thing being corrected.
- No feature should require a paid membership.
- Japanese is the primary language, with English support designed into the data model.
- Mobile layouts matter because the product will be used in parking lots, trains, and at the crag.

## Core Views

### Search

The default screen combines a keyword search, filters, and a results list. Results should support area and problem matches in the same flow.

Filters:

- Prefecture
- Grade band
- Approach time
- Season
- Style
- Landing quality
- Access status
- Public transport friendliness

### Area Page

An area page should prioritize:

1. Access status and local ethics.
2. Map and approach summary.
3. Parking/public transport/toilets/water notes.
4. Sector list.
5. Problems.
6. Recent updates and open corrections.

### Problem Page

A problem page should prioritize:

- Name in Japanese and English where available.
- Grade and grade-system confidence.
- Boulder/sector.
- Start holds, line description, topout, descent.
- Landing and pad notes.
- Photo topo or sketch.
- First ascent where known.
- History of edits.

### Contribution Flow

Offer three levels of contribution:

- Quick correction: typo, grade suggestion, parking note, closure note.
- Structured edit: add or update an area, sector, boulder, or problem.
- Maintainer review: access-sensitive changes, disputes, or new areas.

The technical implementation can start with GitHub pull requests and issues, then add a friendly web form that creates pull requests later.

## What Existing Sites Suggest

Rocktopo has strong data breadth and useful entry points like area, map, keyword, route, reports, and offline viewing, but the navigation is dense and contribution requires login. Yamalab appears JavaScript-only from a non-JS fetch, which is a reminder that public topo data should remain accessible and indexable. Topo Navi’s problem search points toward problem-level discovery, but OpenTopo should combine problem search with area context and access state.

## Initial MVP

- Static area/problem data files.
- Searchable list UI.
- Area detail pages generated from data.
- Contributor guide and review policy.
- Clear data license.
- No paid features.

