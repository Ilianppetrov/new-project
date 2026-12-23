# Badge

A short status or label (one to three words): tournament status, user status, role, counts.

**shadcn:** `components/ui/badge.tsx`. 26px tall, `radius-sm` (6px), Barlow Condensed 700 14px uppercase, optional 7px dot in `currentColor`.

| Variant | Use |
| --- | --- |
| `default` | `accent` fill: Registration open, counts on active tabs |
| `secondary` | `surface-raised`: neutral meta (Club, Major) |
| `outline` | `surface` + 1px `border`: format, game type on light cards |
| `success` / `warning` / `destructive` *(added)* | 12% tint + 35% border + text in `success` / `warning` / `danger`: Active / Pending / Suspended, Public |
| `inverse` *(added)* | `ink` fill: Admin role, Seed |
| on-image | `rgba(11,10,10,.85)` + white: chips over tournament banners |

Status badges always have a word (and usually a dot); colour is never the only signal.
