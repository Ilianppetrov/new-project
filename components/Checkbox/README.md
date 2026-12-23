# Checkbox

Turns a single option on or off inside a form, or selects items in a list; label sits to the right and is part of the click target.

**shadcn:** `components/ui/checkbox.tsx` (Radix Checkbox: `Root`, `Indicator`).

## States (Radix `data-state`)
- `unchecked`: 22px box, 2px `border-strong`, 6px radius, `surface` fill.
- `checked`: `accent` fill and border, white check (14px, stroke 3).
- `indeterminate`: same fill with a white dash.
- Focus: 3px `accent-ink` outline, 2px offset. Disabled: 45% opacity on box and label.

Use a **Switch** instead for settings that apply immediately; use a checkbox for choices submitted with a form (terms, "Keep me logged in").
