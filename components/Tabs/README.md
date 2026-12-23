# Tabs

Switches between sections of one object (tournament: Details / Registrations / Draw; user: Details / Clubs / Password).

**shadcn:** `components/ui/tabs.tsx` (Radix Tabs: `List`, `Trigger`, `Content`).
- **Underline (default for page sections):** List has a 2px `border` bottom; Trigger 52px, Barlow Condensed 700 18px uppercase, `ink-muted`; `data-state="active"` → `ink` text + 3px `accent` underline. Optional count chip: `surface-raised` pill, turns `accent` when active.
- **Contained:** reuse the ToggleGroup segmented look for tabs inside a card.
- Focus: 3px `accent-ink` outline inside the trigger. On phone the list scrolls horizontally, never wraps.
When each tab is its own URL (admin tournament pages), render triggers as links with `aria-current="page"` and the same styling.
