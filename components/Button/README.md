# Button

Triggers an action; the label is a verb in UPPERCASE Barlow Condensed 700 ("Register", "Save changes").

**shadcn:** `components/ui/button.tsx` (`Button`, `buttonVariants`). Radix `Slot` via `asChild` for links.

## Variants (`variant` prop)
| shadcn variant | Use | Colours |
| --- | --- | --- |
| `default` | The one main action of a view: Register, Save changes, Create account | `accent` fill, `on-accent` text |
| `secondary` | Second actions next to a primary: View rankings, Export CSV, Change avatar | `surface` fill, 1px `border-strong`, `ink` text |
| `ghost` | Low-emphasis actions in toolbars and dialogs | transparent, `ink`; hover `surface-raised` |
| `inverse` *(added)* | High-contrast action on light cards: Watch live | `ink` fill, `bg` text |
| `destructive` | Irreversible actions: Suspend, Remove, Delete | `danger` fill, white text (black on dark) |
| `link` | Inline navigation: All tournaments → | `accent-ink` text, underline on hover |

## Sizes (`size` prop)
`sm` 36px (dense admin tables only) · `default` 44px · `lg` 52px (hero CTAs, may add the red glow shadow) · `icon` 44×44 (needs `aria-label`).

## Rules
- At most one `default` (red) button per view; everything else is `secondary`, `ghost` or `link`.
- Radius `radius-md` (10px); icons 18px (16px in `sm`), 8px gap.
- Hover darkens with an inset black 14% overlay; focus is a 3px `accent-ink` outline with 2px offset; disabled is 45% opacity.
- Loading: replace the icon with a 16px spinner, keep the label ("Saving"), disable the button.

## Tailwind (cva) recipe
```ts
base: "inline-flex items-center justify-center gap-2 h-11 px-[18px] rounded-[10px] font-condensed font-bold text-base uppercase tracking-[.04em] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-45"
default: "bg-primary text-primary-foreground hover:shadow-[inset_0_0_0_999px_rgba(0,0,0,.14)]"
secondary: "bg-card text-foreground border border-input hover:bg-muted"
ghost: "hover:bg-muted"   inverse: "bg-foreground text-background"
destructive: "bg-destructive text-white dark:text-black"   link: "h-auto p-0 text-ring hover:underline underline-offset-4"
sm: "h-9 px-3 text-sm"   lg: "h-[52px] px-[26px] text-lg"   icon: "size-11 p-0"
```
