# Alert

An inline message inside the page that stays until the situation changes (provisional draw, payment problem, locked settings).

**shadcn:** `components/ui/alert.tsx` (`Alert`, `AlertTitle`, `AlertDescription`). 12px radius, 1px border, 20px icon, title 700 + description `ink-muted`.

| Variant | Look |
| --- | --- |
| `default` (info) | `surface` + `border`, icon `ink` |
| `accent` *(added)* | red 7% tint, red 30% border, icon `accent-ink` — tour notices |
| `success` / `warning` *(added)* | 8% tint of `success` / `warning`, icon in that colour |
| `destructive` | red 7% tint, icon and title `danger`, `role="alert"` |

Use a Toast for short confirmations of something the user just did.
