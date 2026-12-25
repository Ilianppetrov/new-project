# My Backgammon Tour — export for designers and coding agents

Start with `README.md` (the brand book: product model, colour, type, tournament card, countdown, levels, components) and `shadcn.md` (how the tokens map onto shadcn/ui + Radix).

## What's in here

- `tokens.json` — source of truth: colours (light app + dark bands), type styles, spacing, radius, each with a usage note.
- `tokens.css` — the same tokens as CSS variables. `:root` is the light app; wrap the header, hero / page-title band, admin sidebar and footer in `.theme-dark` (or `data-theme="dark"`). Loads the Google Fonts and defines `.text-*` type classes.
- `tailwind.config.js` — optional Tailwind preset mapping the tokens.
- `components/` — 27 shadcn/ui-based component specs (`README.md` with Radix parts, variants, states and a Tailwind recipe, plus `preview.html`). `bundle.css` holds their static styles; `design-system.json` is the design-system manifest. Open any `preview.html` in a browser.
- `screens/*.html` — every approved screen (87) as reference markup. They are Claude Design canvas files: inline-styled HTML with `{{ holes }}`, `<sc-for>` loops and `<sc-if>` branches filled by the script at the bottom (which also carries the sample data and the `data-props` variants, e.g. a dialog open or closed). Image paths point at `../assets/`, links at sibling screens. Read them for exact layout, spacing, copy and states; don't ship them as-is.
- `previews/screens/*.jpg` and `previews/components/*.png` — rendered pictures of every screen and component. `index.html` shows them all on one page.
- `assets/` — `logo.svg`; `avatars/` (the 24 predefined avatars, no uploads); `clubs/` (12 sample 1:1 club logos); `sponsors/` (wide logos for the tournament-page carousel) and `sponsors-square/` (1:1 logos used in admin); `flags/`; `banners/` (placeholder tournament banners). Sponsors, clubs and banners are fictional placeholders.

## Screens

### Home

| Screen | File |
| --- | --- |
| Home · desktop | `screens/HomeDesktop.html` |
| Home · phone | `screens/Main.html` |

### Tournaments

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

### Tournament page

| Screen | File |
| --- | --- |
| Tournament · details · desktop | `screens/TournamentDetail.html` |
| Tournament · registrations · desktop | `screens/TournamentRegistrations.html` |
| Tournament · draw · desktop | `screens/TournamentDraw.html` |
| Tournament · details · phone | `screens/TournamentDetailMobile.html` |
| Tournament · registrations · phone | `screens/TournamentRegistrationsMobile.html` |
| Tournament · draw · phone | `screens/TournamentDrawMobile.html` |

### Ranking

| Screen | File |
| --- | --- |
| Ranking · desktop | `screens/Ranking.html` |
| Ranking · phone | `screens/RankingMobile.html` |

### Player profile

| Screen | File |
| --- | --- |
| Player profile · desktop | `screens/Profile.html` |
| Player profile · phone | `screens/ProfileMobile.html` |

### Log in & sign up

| Screen | File |
| --- | --- |
| Log in · desktop | `screens/Login.html` |
| Sign up · desktop | `screens/SignUp.html` |
| Sign up · avatar dialog · desktop | `screens/SignUpAvatar.html` |
| Log in · phone | `screens/LoginMobile.html` |
| Sign up · phone | `screens/SignUpMobile.html` |
| Sign up · avatar sheet · phone | `screens/SignUpAvatarMobile.html` |

### Admin · Users

| Screen | File |
| --- | --- |
| Admin · Users · desktop | `screens/AdminUsers.html` |
| Admin · User · details · desktop | `screens/AdminUser.html` |
| Admin · User · password · desktop | `screens/AdminUserPassword.html` |
| Admin · User · clubs · desktop | `screens/AdminUserClubs.html` |
| Admin · Users · phone | `screens/AdminUsersMobile.html` |
| Admin · User · details · phone | `screens/AdminUserMobile.html` |
| Admin · User · password · phone | `screens/AdminUserPasswordMobile.html` |
| Admin · User · clubs · phone | `screens/AdminUserClubsMobile.html` |

### Admin · Tournaments

| Screen | File |
| --- | --- |
| Admin · Tournaments · desktop | `screens/AdminTournaments.html` |
| Admin · Tournaments · create tournament · desktop | `screens/AdminTournamentsAdd.html` |
| Admin · Tournaments · phone | `screens/AdminTournamentsMobile.html` |
| Admin · Tournaments · create tournament · phone | `screens/AdminTournamentsAddMobile.html` |

### Admin · Tournament

| Screen | File |
| --- | --- |
| Admin · Tournament · details · desktop | `screens/AdminTournament.html` |
| Admin · Tournament · restrictions · desktop | `screens/AdminTournamentRestrictions.html` |
| Admin · Tournament · registrations · desktop | `screens/AdminTournamentRegistrations.html` |
| Admin · Tournament · add players · desktop | `screens/AdminTournamentRegistrationsAdd.html` |
| Admin · Tournament · manage · desktop | `screens/AdminTournamentManage.html` |
| Admin · Tournament · add organizers · desktop | `screens/AdminTournamentManageAdd.html` |
| Admin · Tournament · details · phone | `screens/AdminTournamentMobile.html` |
| Admin · Tournament · restrictions · phone | `screens/AdminTournamentRestrictionsMobile.html` |
| Admin · Tournament · registrations · phone | `screens/AdminTournamentRegistrationsMobile.html` |
| Admin · Tournament · add players · phone | `screens/AdminTournamentRegistrationsAddMobile.html` |
| Admin · Tournament · manage · phone | `screens/AdminTournamentManageMobile.html` |
| Admin · Tournament · add organizers · phone | `screens/AdminTournamentManageAddMobile.html` |
| Admin · Tournament · sponsors · desktop | `screens/AdminTournamentSponsors.html` |
| Admin · Tournament · add sponsor · desktop | `screens/AdminTournamentSponsorsAdd.html` |
| Admin · Tournament · sponsors · phone | `screens/AdminTournamentSponsorsMobile.html` |
| Admin · Tournament · add sponsor · phone | `screens/AdminTournamentSponsorsAddMobile.html` |

### Admin · Clubs

| Screen | File |
| --- | --- |
| Admin · Clubs · desktop | `screens/AdminClubs.html` |
| Admin · Clubs · add club · desktop | `screens/AdminClubsAdd.html` |
| Admin · Clubs · crop logo · desktop | `screens/AdminClubsCrop.html` |
| Admin · Clubs · logo cropped · desktop | `screens/AdminClubsCropped.html` |
| Admin · Clubs · phone | `screens/AdminClubsMobile.html` |
| Admin · Clubs · crop logo · phone | `screens/AdminClubsCropMobile.html` |
| Admin · Clubs · logo cropped · phone | `screens/AdminClubsCroppedMobile.html` |
| Admin · Club · manage · desktop | `screens/AdminClub.html` |
| Admin · Club · rename · desktop | `screens/AdminClubRename.html` |
| Admin · Club · change logo · desktop | `screens/AdminClubLogo.html` |
| Admin · Club · members · desktop | `screens/AdminClubMembers.html` |
| Admin · Club · add member · desktop | `screens/AdminClubMembersAdd.html` |
| Admin · Club · manage · phone | `screens/AdminClubMobile.html` |
| Admin · Club · members · phone | `screens/AdminClubMembersMobile.html` |
| Admin · Club · add member · phone | `screens/AdminClubMembersAddMobile.html` |

### Admin · Sponsors

| Screen | File |
| --- | --- |
| Admin · Sponsors · desktop | `screens/AdminSponsors.html` |
| Admin · Sponsors · add sponsor · desktop | `screens/AdminSponsorsAdd.html` |
| Admin · Sponsors · add official sponsor · desktop | `screens/AdminSponsorsAddOfficial.html` |
| Admin · Sponsors · edit sponsor · desktop | `screens/AdminSponsorsEdit.html` |
| Admin · Sponsors · deactivate · desktop | `screens/AdminSponsorsDeactivate.html` |
| Admin · Sponsors · phone | `screens/AdminSponsorsMobile.html` |
| Admin · Sponsors · add official sponsor · phone | `screens/AdminSponsorsAddMobile.html` |

### Admin · Rankings

| Screen | File |
| --- | --- |
| Admin · Rankings · desktop | `screens/AdminRankings.html` |
| Admin · Rankings · add ranking · desktop | `screens/AdminRankingsAdd.html` |
| Admin · Rankings · phone | `screens/AdminRankingsMobile.html` |
| Admin · Rankings · add ranking · phone | `screens/AdminRankingsAddMobile.html` |
| Admin · Ranking · manage · desktop | `screens/AdminRanking.html` |
| Admin · Ranking · add organizer · desktop | `screens/AdminRankingAddOrganizer.html` |
| Admin · Ranking · tournaments · desktop | `screens/AdminRankingTournaments.html` |
| Admin · Ranking · disable · desktop | `screens/AdminRankingDisable.html` |
| Admin · Ranking · disabled · desktop | `screens/AdminRankingDisabled.html` |
| Admin · Ranking · manage · phone | `screens/AdminRankingMobile.html` |
| Admin · Ranking · tournaments · phone | `screens/AdminRankingTournamentsMobile.html` |

### Prototype · Swiss system

| Screen | File |
| --- | --- |
| Prototype A · Standings table · desktop | `screens/ProtoSwissA.html` |
| Prototype A · Standings table · phone | `screens/ProtoSwissAMobile.html` |
| Prototype B · Swiss board · desktop | `screens/ProtoSwissB.html` |
| Prototype B · Swiss board · phone | `screens/ProtoSwissBMobile.html` |
| Prototype C · Rounds & my match · desktop | `screens/ProtoSwissC.html` |
| Prototype C · Rounds & my match · phone | `screens/ProtoSwissCMobile.html` |

## Product rules that matter

- **One look:** light grey page (`--bg`), white cards (`--surface`); header, hero, admin sidebar and footer are dark with a 3px `--accent` rule. Red `#c30f0f` is the only brand colour.
- **Type:** Saira 800 uppercase for titles and numbers; Barlow Condensed 700 uppercase for buttons, nav, chips, eyebrows; Barlow for body.
- **Game types:** Classic (`--classic`, point icon) and Sport (`--sport`, cube icon), always with the word. Set when a tournament or ranking is created and never changed.
- **Rankings:** one official ranking per game type, plus admin-created custom rankings (name + fixed type), which keep their own ELO. Custom rankings can be disabled (soft delete).
- **Levels** per game type from ELO: Bronze < 1600, Silver 1600–1749, Gold 1750–1899, Platinum ≥ 1900. Avatars show a progress ring for the level with the level badge underneath.
- **Tournaments:** states Announced, Registration open, Registration closed, Live, Finished; public or hidden (new tournaments start hidden). Locked at creation: game type, play mode (in person / online), organizing club, ranked, payment type (Free / Cash / Online) and entry fee. Places and location are optional; entry can be limited to levels.
- **Payment column** in registrations follows the payment type: Online = paid when self-registered, Unpaid + Mark paid when added manually; Cash = admin marks paid; Free = no column.
- **Sponsors:** set up only by site admins (name is internal, 1:1 logo, website; official sponsors add Facebook/Instagram and appear on the public sponsors page). Organizers pick from active sponsors per tournament and order them; on the public tournament page sponsors appear only in the rotating logo carousel.
- **Clubs:** 1:1 logo and name; organizers and members. Players can belong to several clubs.
- **Admin:** no right-hand sidebars (except the live preview on a tournament's Details tab); dialogs are single-select; confirmations are one short line with no icon.
- **Swiss draw (prototype, not final):** rounds = log₂(players) rounded up; round 1 paired by ELO (top half vs bottom half); from round 2 players with the same record meet, ordered by point difference, then opponents' wins (Buchholz), then ELO; no rematches; odd groups float the lowest player down; a bye counts as a win. Three visual options are in the Prototype row.
- **Phone:** no header bar on public pages, logo at the top of the first dark section, sticky bottom tab bar. Touch targets ≥ 44px; text contrast ≥ 4.5:1.
