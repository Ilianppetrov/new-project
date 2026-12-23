# Input

Single-line text entry with a visible label above it; 50px tall, 16px text so phones don't zoom.

**shadcn:** `components/ui/input.tsx` + `label.tsx` (Radix `Label`); use `Form`/`FormMessage` for errors.

## Anatomy
Label (15px, 600) · optional label action on the right ("Forgot password?") · field box (icon 18px `ink-muted`, value 16px `ink`, placeholder `ink-subtle`) · hint or error message (13px).

## States
| State | Box |
| --- | --- |
| Default | 1px `border-strong`, `surface` fill, `radius-md` |
| Focus (`:focus-visible`) | border `accent-ink` + 3px ring `rgba(195,15,15,.18)` |
| Error (`aria-invalid`) | border `danger`; message in `danger` 600 with alert icon |
| Disabled | `surface-raised` fill, 60% opacity |
| Locked *(added)* | dashed `border-strong`, `surface-raised` fill, "🔒 Locked" tag on the right, hint explains why. Render as read-only text, not a disabled input, so it stays readable and focusable. |

## Rules
- Always a visible `<Label>`; placeholders show an example, never the label.
- Pair related fields two per row on desktop (First/Last name, Password/Confirm), one per row on phone.
- Error text says how to fix it ("must be at least 5 characters"), appears under the field and is linked with `aria-describedby`.

## Tailwind
`flex h-[50px] w-full items-center gap-2.5 rounded-[10px] border border-input bg-card px-3.5 text-base placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/20 aria-invalid:border-destructive disabled:bg-muted disabled:opacity-60`
