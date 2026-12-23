# Avatar

A player's picture: always one of the 24 predefined tour avatars (assets/Avatars), never an upload; initials are the fallback while loading or for system accounts.

**shadcn:** `components/ui/avatar.tsx` (Radix Avatar: `Root`, `Image`, `Fallback`). Circle, sizes 28 (tables, dense), 40 (lists, rows), 56 (cards), 96+ (profile, podium).

- Fallback: two initials, 700 weight, on `#0b0a0a`/white, `#c30f0f`/white or `#d9d9d9`/black.
- Medal rings for podium places (gold `#e6b450`, silver `#cfd2d6`, bronze `#c77a4a`), 3px. On the profile hero the level arcs replace the ring.
- Group: overlap −10px with a 3px `surface` ring, last item "+N".
- Decorative next to a name → `alt=""`; on its own → `alt` is the player's name.
