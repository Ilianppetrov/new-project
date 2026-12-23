# Countdown

Counts down to a tournament's next stage: registration closing, registration opening, start, next round. Always labelled with what it counts to.

*(Intentional addition: not in shadcn; build as a small component using the tokens below.)*

## Variants
- **Panel** (cards on light pages): `surface-raised` panel, 12px radius; four tiles in `ink` with `bg` digits.
- **Urgent / last call** (< 90% places or < 24h): red-tinted panel (`accent` 10%, border 45%), label in `accent-ink` with a flame icon, tiles `accent`.
- **Glass** (dark hero): white 9%→3% gradient, 1px white 14% border, 18px radius, blur; tiles white 7% with white 12% border; then places (only when limited) and "N places left · N joined today".

## Type
Digits Saira 800, 26px (30px glass), tabular numbers; units Barlow Condensed 600 12px uppercase.

## Accessibility
Wrap tiles in `role="timer"` with one `aria-label` sentence ("Registration closes in 6 days, 4 hours"); hide the individual tiles from screen readers; don't announce every second.
