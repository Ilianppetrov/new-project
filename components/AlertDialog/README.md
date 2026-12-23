# AlertDialog (confirmation dialog)

Asks the user to confirm an important or irreversible action before it happens: publish, unpublish, suspend, remove from club, delete.

**shadcn:** `components/ui/alert-dialog.tsx` (Radix AlertDialog: `Overlay`, `Content`, `Title`, `Description`, `Cancel`, `Action`).

## Look
- Overlay `rgba(11,10,10,.62)`. Content: `surface`, 20px radius, 4px `accent` top edge, shadow `0 30px 80px rgba(0,0,0,.45)`, max 460px.
- Title: Saira 800 uppercase 24px, a question naming the object ("Suspend Dimitar Petrov?"). Description says what happens and what doesn't.
- Footer: `surface-raised` band; Cancel (`secondary`) then the action, right-aligned. On phone the buttons stretch full width, action on top.
- **Destructive:** top edge `danger`, 48px red-tinted alert icon, action button `destructive` with the verb ("Suspend user", never "OK").

## Behaviour
Focus starts on Cancel for destructive dialogs and on the action otherwise; Esc and Cancel close it; clicking the overlay does not (AlertDialog). Use **Dialog** (below) for forms.
