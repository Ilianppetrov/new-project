# ToggleGroup

Switches a view or filter in place: game type (Classic/Sport), status filters with counts, avatar categories.

**shadcn:** `components/ui/toggle-group.tsx` (Radix ToggleGroup, `type="single"`). Two looks:
- **Segmented:** container `surface-raised` with 1px `border`, 12px radius, 4px padding; items 40px, Barlow Condensed 16px uppercase `ink-muted`; `data-state="on"` → `ink` fill, `bg` text.
- **Pills:** separate 44px chips, 1px `border-strong`, `surface`; count after the label in `ink-subtle` (`accent-ink` for Live / Registration open); `on` → `ink` fill.

Game-type options always carry their icon (point = Classic, cube = Sport). Don't use for navigation between pages (use Tabs).
