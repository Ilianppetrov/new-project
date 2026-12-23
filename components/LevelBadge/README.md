# LevelBadge

Shows a player level (Bronze < 1600, Silver 1600–1749, Gold 1750–1899, Platinum ≥ 1900 ELO, per game type) or which levels may enter a tournament.

- Filled: level colour background (`#d98d5f`, `#cfd2d6`, `#e6b450`, `#a6e3ef`) with near-black text; 32px tall, 8px radius, Barlow Condensed uppercase.
- Blocked (not allowed in this tournament): transparent, 1px `border`, `ink-subtle`, struck through; add `title`/sr-only text "… cannot register".
- As text on light grounds use the dark shades (`#8f4a1d`, `#5f6368`, `#8a5a00`, `#0f6e80`); on dark grounds the light ones.
