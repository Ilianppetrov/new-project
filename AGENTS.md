# My Backgammon Tour — guide for coding agents

Start with `README.md`: the brand book (product model, colour rules, type, tournament card states, countdown, levels).

## Files
- `tokens.json` — source of truth for colours (light app theme + dark band theme), type styles, spacing and radius, each with a usage note.
- `tokens.css` — the same tokens as CSS custom properties. `:root` is the light app; add `class="theme-dark"` to the header, hero / page-title band, admin sidebar and footer (also defines the glass countdown variables). Loads the Google Fonts and defines `.text-*` type classes.
- `tailwind.config.js` — optional Tailwind preset mapping the tokens (use with `tokens.css`).
- `assets/logo.svg` — the logo. Use whole, never recoloured; min height 40px.
- `assets/avatars/` — the 24 predefined player avatars (no uploads). Dice 01–06, Cubes 07–12, Checkers 13–16, Board 17–20, Badges 21–24.
- `assets/sponsors/` — fictional placeholder sponsor logos (replace with real sponsors).
- `assets/flags/` — sample nationality flags (simplified; use a full flag icon set in production).
- `assets/banners/` — placeholder tournament banners (organisers upload real ones; used on tournament cards only).
- `screens/*.html` — the approved designs as reference markup. Image paths point at `assets/`, links point at sibling screens. They are Claude Design canvas files: HTML with inline styles plus `{{ holes }}`, `<sc-for>` loops and `<sc-if>` branches filled by the script at the bottom of each file (which also holds sample data and the `data-props` variants). Read them for exact layout, spacing, copy and states; do not ship them as-is.

## Screens
| Area | Desktop | Phone |
| --- | --- | --- |
| Home | HomeDesktop | Main |
| Tournaments list | TournamentsDesktop | Tournaments |
| Tournament page (tabs: Details / Registrations / Draw) | TournamentDetail, TournamentRegistrations, TournamentDraw | TournamentDetailMobile, TournamentRegistrationsMobile, TournamentDrawMobile |
| Ranking (official Classic/Sport + custom) | Ranking | RankingMobile |
| Player profile (public) | Profile | ProfileMobile |
| Log in | Login | LoginMobile |
| Sign up (+ avatar picker open) | SignUp, SignUpAvatar | SignUpMobile, SignUpAvatarMobile |
| Admin · Users list | AdminUsers | AdminUsersMobile |
| Admin · User (tabs: Details / Clubs / Password) | AdminUser, AdminUserClubs, AdminUserPassword | AdminUserMobile, AdminUserClubsMobile, AdminUserPasswordMobile |

## Rules that matter
- One look: light grey page (`--bg`), white cards (`--surface`) with `--shadow-card`; header, hero, admin sidebar and footer are dark with a 3px `--accent` rule.
- Phone: no header bar on public pages; the logo sits at the top of the first dark section. A sticky bottom tab bar (Home, Tournaments, Rankings, Log in → Account when signed in). Language picker in the footer and on log-in/sign-up; on desktop in the header.
- Red (`--accent` #c30f0f) is the only brand colour: fills with `--on-accent` text; red text uses `--accent-ink`.
- Game types: Classic = `--classic` + point icon, Sport = `--sport` + cube icon; always with the word.
- Two official rankings (one per game type) plus admin-created custom rankings, each tied to one game type.
- Levels per game type, from ELO: Bronze < 1600, Silver 1600–1749, Gold 1750–1899, Platinum ≥ 1900. Profile avatar shows two arcs (left Classic, right Sport) filled to progress within the level.
- Tournaments can restrict entry to any set of levels (shown as a "Levels" chip and "Open to" pills) and may or may not limit places (only show places when limited).
- Sponsors are a priority: on the tournament page a raised white card overlapping the hero with an endlessly scrolling row of logo tiles (pause on hover, still for reduced motion).
- A player can belong to several clubs, with a role per club (Member / Organizer).
- Type: Saira 800 uppercase for titles and numbers, Barlow Condensed 700 uppercase for buttons/nav/chips/eyebrows, Barlow for body.
- Touch targets ≥ 44px; text contrast ≥ 4.5:1.
