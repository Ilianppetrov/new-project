# Table

Dense lists people scan and sort: leaderboards, registrations, admin users. Rows that open something are links (whole row clickable, chevron at the end).

**shadcn:** `components/ui/table.tsx` (+ TanStack Table for sorting/pagination).
- Header row 44px, `surface-raised`, Barlow Condensed 700 13px uppercase `ink-muted`.
- Body rows 64px (56px dense), 1px `border` dividers; hover `surface-raised`; selected (`data-state="selected"`) red 6% tint with a 3px `accent` bar on the left.
- Numbers (rank, ELO) in Saira 800 with tabular figures, right-aligned. Avatars 40px.
- Wrap in a Card with 16px radius; on phone switch to stacked list cards rather than scrolling sideways.
