# Dialog

A focused task on top of the page that needs a few inputs (add to club, choose avatar, invite user).

**shadcn:** `components/ui/dialog.tsx` (Radix Dialog: `Overlay`, `Content`, `Header`, `Title`, `Description`, `Footer`, `Close`). Same shell as AlertDialog (20px radius, 4px `accent` top edge, `surface-raised` footer) plus a 40px close button top-right; max 520px (720px for pickers like the avatar grid). Overlay click and Esc close it. On phone use **Sheet** (bottom) instead.
