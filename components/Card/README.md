# Card

The white container for content on the light grey page: tournament cards, profile sections, admin forms.

**shadcn:** `components/ui/card.tsx` (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`).

- `surface` fill, 1px `border`, `radius-lg` (16px), shadow `0 1px 2px rgba(0,0,0,.05), 0 10px 28px rgba(0,0,0,.07)`.
- Title: Saira 800 uppercase 22px; description 15px `ink-muted`. Padding 24px desktop, 16–18px phone.
- Footer: `surface-raised` band with a top border; actions right-aligned (primary last).
- Elevation: **flat** (no shadow) inside other cards; **raised** (`0 24px 60px rgba(0,0,0,.18)`) only for elements that overlap the dark hero, like the sponsor strip.
