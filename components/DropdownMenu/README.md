# DropdownMenu

A list of actions on one item (row "⋯" menus, account menu).

**shadcn:** `components/ui/dropdown-menu.tsx` (Radix DropdownMenu: `Trigger`, `Content`, `Label`, `Item`, `CheckboxItem`, `Separator`, `Shortcut`).
- Content: same surface as Select content (`surface`, `border`, `radius-md`, large soft shadow, 6px padding), `align="end"`.
- Items 40px with an 18px icon; `data-highlighted` → `surface-raised`; shortcut right in `ink-subtle`.
- Destructive items (Suspend, Remove) go last after a separator, text `danger`, and open a ConfirmDialog.
