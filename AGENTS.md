# My Backgammon Tour — guide for coding agents

Start with `README.md`: the brand book (product model, colour rules, type, tournament card states, levels).

## Files
- `tokens.json` — source of truth for colours (light app theme + dark band theme), type styles, spacing and radius, each with a usage note.
- `tokens.css` — the same tokens as CSS custom properties. `:root` is the light app; add `class="theme-dark"` to the header, hero / page-title band, sidebar and footer. Loads the Google Fonts and defines `.text-*` type classes.
- `tailwind.config.js` — optional Tailwind preset mapping the tokens (use with `tokens.css`).
- `assets/logo.svg` — the logo. Use whole, never recoloured; min height 40px.
- `assets/avatars/` — the 24 predefined player avatars (no uploads). Categories: Dice (01–06), Cubes (07–12), Checkers (13–16), Board (17–20), Badges (21–24).
- `assets/flags/` — sample nationality flags (simplified; use a full flag icon set in production).
- `assets/banners/` — placeholder tournament banners (organisers upload real ones).
- `screens/*.html` — the approved designs as reference markup. Image paths already point at `assets/`. They are Claude Design canvas files: HTML with inline styles plus `{{ holes }}`, `<sc-for>` loops and `<sc-if>` branches filled by the script at the bottom of each file (that script also holds the sample data). Read them for exact layout, spacing, copy and states; do not ship them as-is.

## Screens
| Area | Desktop | Phone |
| --- | --- | --- |
| Home | HomeDesktop | Main |
| Tournaments list | TournamentsDesktop | Tournaments |
| Ranking (official Classic/Sport + custom) | Ranking | RankingMobile |
| Player profile (public) | Profile | ProfileMobile |
| Log in | Login | LoginMobile |
| Sign up (+ avatar picker open) | SignUp, SignUpAvatar | SignUpMobile, SignUpAvatarMobile |
| Admin · Users list | AdminUsers | AdminUsersMobile |
| Admin · User (tabs: Details / Clubs / Password) | AdminUser, AdminUserClubs, AdminUserPassword | AdminUserMobile, AdminUserClubsMobile, AdminUserPasswordMobile |

## Rules that matter
- One look: light grey page (`--bg`), white cards (`--surface`) with `--shadow-card`; header, hero, admin sidebar and footer are dark with a 3px `--accent` rule.
- Red (`--accent` #c30f0f) is the only brand colour: fills with `--on-accent` text; red text uses `--accent-ink`.
- Game types: Classic = `--classic` + point icon, Sport = `--sport` + cube icon; always with the word.
- Two official rankings (one per game type) plus admin-created custom rankings, each tied to one game type.
- Levels per game type, from ELO: Bronze < 1600, Silver 1600–1749, Gold 1750–1899, Platinum ≥ 1900. Profile avatar shows two arcs (left Classic, right Sport) filled to progress within the level.
- A player can belong to several clubs, with a role per club (Member / Organizer).
- Headlines and labels uppercase: Rubik 800 for titles and numbers, Barlow Condensed 700 for buttons/nav/chips/eyebrows, Barlow for body.
- Touch targets ≥ 44px; text contrast ≥ 4.5:1.
