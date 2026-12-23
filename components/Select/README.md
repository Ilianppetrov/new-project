# Select

Pick one option from a short list (role, status, nationality, format); the trigger looks exactly like an Input with a chevron.

**shadcn:** `components/ui/select.tsx` on Radix Select: `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`.

## Styling the Radix parts
- **Trigger:** Input frame (50px, `border-strong`, `radius-md`), value `ink`, placeholder `ink-subtle`, chevron 18px `ink-muted`; `data-state="open"` uses the focus ring.
- **Content:** `surface`, 1px `border`, `radius-md`, 6px padding, shadow `0 16px 40px rgba(0,0,0,.16)`; `position="popper"` with 6px side offset; min width = trigger width.
- **Item:** 40px, 7px radius; `data-highlighted` → `surface-raised`; selected shows a check in `accent-ink` on the right (`SelectItemIndicator`); `data-disabled` 45% opacity.
- **Label:** Barlow Condensed 700, 12px, uppercase, `ink-subtle`. **Separator:** 1px `border`.

Use a native `<select>` styled the same way on phone filter bars if you need the system picker; use Radix Select in forms. More than ~10 options with search → use a Combobox (Command + Popover) with the same item styling.
