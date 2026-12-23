# Pagination

Pages through long lists (admin tables, leaderboards): 44px squares, 1px `border-strong`, `surface`; current page `ink` fill with `bg` text and `aria-current="page"`; ellipsis has no border.

**shadcn:** `components/ui/pagination.tsx`. Public player-facing lists (tournaments, registrations) use a "Load more" secondary button with a 2px `ink` border instead.
