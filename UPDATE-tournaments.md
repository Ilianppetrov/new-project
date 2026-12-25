# Update · Public tournaments list (25 Dec 2026)

Unzip over your existing `design/` folder. It replaces the two old Tournaments screens and adds six new states. Assets are unchanged: everything these screens use is already in `assets/` from the full export.

## Screens

| Screen | File |
| --- | --- |
| Active tab · desktop | `screens/TournamentsDesktop.html` |
| Finished tab · desktop | `screens/TournamentsDesktopFinished.html` |
| Search with active matches · desktop | `screens/TournamentsDesktopSearchHit.html` |
| Search, no active match · desktop | `screens/TournamentsDesktopSearch.html` |
| Active tab · phone | `screens/Tournaments.html` |
| Finished tab · phone | `screens/TournamentsFinished.html` |
| Search with active matches · phone | `screens/TournamentsSearchHit.html` |
| Search, no active match · phone | `screens/TournamentsSearch.html` |

Each screen has a matching picture in `previews/screens/`. In the screen files, the `data-props` block holds the variants: `tab` (active / finished), `q` (search text), and `menu` (none / status / level, to show a dropdown open).

## What changed

- **Header:** only the "Tournaments" title on the dark band. The season badge, description and stat boxes are gone. The same rotating sponsor carousel as the tournament page sits across the dark-to-light boundary.
- **Active | Finished tabs** at the top. On phones each tab takes half the width.
  - **Active** (default) covers Announced, Registration open, Registration closed and Live. Fetch it once and filter it in the browser.
  - **Finished** is fetched separately on demand, newest first, paginated with "Load more", with the champion shown on each card.
- **Filters under the tabs.** On phones, in this order: search, game type, then Status and Level side by side.
  - **Search** stays inside the selected tab and keeps its text when you switch tabs. Active filters locally; Finished searches on the server (debounced).
  - **Game type:** All · Classic · Sport segmented toggle, full width on phones. Shown on both tabs.
  - **Status** (Active only): a small "Status" label above a dropdown that shows only the current status badge. Options are All statuses, Live, Registration open and Upcoming (Announced + Registration closed), each as its badge with a count.
  - **Level:** a small "Level" label above a multi-select dropdown. The trigger shows the selected level badges ("All levels" when none; the first two plus "+N" when there are more). It shows tournaments open to any selected level, including tournaments with no level restriction. Shown on both tabs.
  - **Country filter removed:** search covers cities.
- **Search states**
  - Active with matches: under the results, "Looking for past results? Search "…" in finished →".
  - Active with no match: "No active tournaments match "…". It may have already been played." with a "Search finished tournaments →" link.
  - Finished with no match: "Search active tournaments →" and "Clear search".
  - There are no counts on the tabs and no count in the hints, so Finished never has to be fetched just to show a number.

## Add to AGENTS.md / PRODUCT.md

> Public tournaments list: Active | Finished tabs. Active (Announced, Registration open, Registration closed, Live) is loaded once and filtered locally by status, level, game type and search. Finished is fetched separately, paginated, and searched on the server. Search is scoped to the selected tab and links to the other tab when needed; no cross-tab counts. Level filter = tournaments open to any selected level (unrestricted tournaments always match).
