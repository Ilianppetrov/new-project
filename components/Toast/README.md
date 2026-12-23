# Toast

A short, temporary confirmation of something the user just did ("Changes saved", "Removed … · Undo").

**shadcn:** `components/ui/sonner.tsx` (Sonner `toast()`), bottom-right on desktop, bottom-center above the tab bar on phone.
- Always dark: `#0b0a0a`, 1px `#302a2a` border, 14px radius, white title, `#b3aaaa` description. Icon in `#5ecb8a` (success), `#ff8a80` (error) or white (info).
- One action at most, as a small white button ("Undo"); close button optional.
- 4–6 s duration; errors stay until dismissed. Announced politely (`role="status"`).
