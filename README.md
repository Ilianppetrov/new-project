# My Backgammon Tour

Backgammon tournaments, ranked by ELO. Players enter tournaments, play matches, and gain or lose ELO points. This system covers the tournament app on phone and desktop.

## Logo

One mark: the board with the "My Backgammon Tour" lettering, ribbon and dice (`assets/logo.svg`, taken unchanged from the supplied logo PDF). It carries its own white and black outlines, so it sits directly on `bg` in both themes. Use it whole, never recoloured, redrawn or cropped; 44px tall in the phone header, 56px on desktop, and never below 40px, where the lettering stops being readable. Where the logo will not fit, write the name in plain text.

## What the product is

- **Two game types: Classic and Sport.** Every tournament, match and ranking belongs to exactly one.
- **Two official rankings**, one per game type, maintained by the system.
- **Custom rankings.** An admin can create any number of extra rankings (a club ladder, a national league) and picks the game type each one counts.
- **Tournaments** move through stages: registration open, registration closed, in progress, finished. The next stage change always has a countdown.

## Voice

Short and plain, in the second person. Headlines are two beats ("Roll the dice. Claim the table."). Buttons are a verb and an object: "Register", "Browse tournaments", "View ranking". Numbers are exact: "26 / 32 players", "1,842 ELO", never "almost full" on its own without the count. Dates read "12 Apr 2026" or a range "12–14 Apr 2026".

## Colour

Every colour comes from the logo: black, white, one red (`#c30f0f`) and its two greys (`#d9d9d9`, `#a8a8a8`).

The app has ONE look, no user-facing dark mode: a light grey page (`bg`) with white cards (`surface`), so cards, banners and dark tiles pop with depth and contrast. The header, the hero / page-title band and the footer are always dark, with a 3px `accent` rule between them and the page. The "Dark" theme holds the token values for those dark bands; the "Light" theme is the app.

Rules:

- `bg` is the page, `surface` is a card on it, `surface-raised` is a control or tile on a card. Depth comes from these three steps and a `border` hairline, not from shadows.
- Red is the only brand colour. `accent` is a fill (primary button, selected chip) with `on-accent` text; `accent-ink` is red text and icons (links, eyebrows, active nav, countdown digits). One primary button per view.
- `classic` and `sport` are the only colours outside the logo, kept because the two game types must be told apart at a glance. Classic is warm, Sport is cool. A game type is never shown by colour alone: the badge always carries the word and its icon (a point for Classic, a cube for Sport).
- `success`, `warning`, `danger` are states: registration open, closing soon or almost full, ELO lost. Each comes with a label or an arrow; `danger` sits close to the brand red, so it never stands alone.
- Text is `ink`, `ink-muted` or `ink-subtle` on the three grounds.

## Type

Three families, all on Google Fonts:

- **Saira 800, uppercase** (squared, wide letterforms) for headlines, card titles and every number that matters: countdown digits, ELO, ranks, stats, date tiles.
- **Barlow Condensed 700, uppercase** for buttons, nav, filter pills, status chips, eyebrows and tile units.
- **Barlow** for body copy and meta rows.

## Layout

Mobile first. Phone: 16px margins (`space-4`), one column, a bottom tab bar (Home, Tournaments, Ranking, Account) on `surface`. Desktop: 1240px max content width, 24px gutter (`space-6`), top navigation. Section padding is `space-12` on phone and `space-20` on desktop.

## Tournament card

The main object of the app: a white card with a soft shadow on the grey page. From top to bottom:

1. **Banner**, 16:9, uploaded by the organiser. Top-left the status chip (red: registration open; white with red dot: live; dark: coming soon; white: finished, and the banner turns greyscale). Top-right the entry fee. Bottom-right the game type badge.
2. **Date tile** overlapping the banner's bottom edge: near-black, 2px white border and a shadow, Saira date or range over the month and year.
3. Title (uppercase) and location.
4. **State panel**, one per stage: registration open (countdown to close on a grey panel); last call (red-tinted panel, red tiles, "2 spots left"); coming soon (dashed panel, countdown to registration opening); live (near-black "Now playing" panel with stage, round and next-round countdown); finished (champion row).
5. Footer: places bar and Register; or players and Watch live; or seats and Notify me; or View results.

## Countdown

On dark sections the countdown is a frosted-glass card: a white 9% → 3% gradient over the dark ground, a 1px white 14% border and a soft shadow. Inside are four tiles (days, hours, minutes, seconds) on white 7% with a white 12% border and a 12px radius; digits are Saira 800 in white, units Barlow Condensed in `ink-muted`. Under the tiles go places registered with a red bar on white 12% (only when places are limited), then "N places left · N joined today" with a flame icon. A level restriction shows as "Open to" pills, filled in the level colour for allowed levels and struck through for the rest.

## Shape

`radius-lg` (16px) for cards and banners, `radius-md` (10px) for buttons and inputs, `radius-sm` (6px) for badges and countdown tiles, `radius-pill` for filter chips and status pills. Touch targets are at least 44px tall.

## Iconography

Simple 1.5px stroke icons, drawn inline, in the colour of the text beside them. No icon set is installed yet.

## Components

The components follow shadcn/ui (Radix UI) one to one, styled with these tokens: see the **shadcn/ui setup** section for the `globals.css` mapping, and each component's guidelines for the Radix parts, variants, states and a Tailwind recipe.

- **Actions & forms:** Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch, ToggleGroup.
- **Navigation:** Tabs, Breadcrumb, Pagination.
- **Status & data:** Badge, GameTypeBadge, LevelBadge, Avatar, Progress, Countdown, Card, Table, Skeleton.
- **Feedback & overlays:** Alert, Toast (Sonner), Tooltip, DropdownMenu, AlertDialog (confirmations), Dialog, Sheet.

GameTypeBadge, LevelBadge and Countdown are tour additions, built from the same parts. Buttons, labels, badges and tabs are Barlow Condensed 700 uppercase; titles in cards and dialogs are Saira 800 uppercase; one red (`default`) button per view.
