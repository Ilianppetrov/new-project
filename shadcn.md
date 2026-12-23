# shadcn/ui setup

How to map the tour tokens onto shadcn/ui (Radix) so the stock components render in My Backgammon Tour style.

## Theme variables (`app/globals.css`, Tailwind v4)

```css
@import "tailwindcss";

:root {
  --radius: 0.625rem;                 /* 10px = radius-md */
  --background: #ededed;              /* bg */
  --foreground: #0b0b0b;              /* ink */
  --card: #ffffff;                    /* surface */
  --card-foreground: #0b0b0b;
  --popover: #ffffff;
  --popover-foreground: #0b0b0b;
  --primary: #c30f0f;                 /* accent */
  --primary-foreground: #ffffff;      /* on-accent */
  --secondary: #f1f1f1;               /* surface-raised */
  --secondary-foreground: #0b0b0b;
  --muted: #f1f1f1;
  --muted-foreground: #555555;        /* ink-muted */
  --accent: #f1f1f1;                  /* shadcn "accent" = hover fill, NOT brand red */
  --accent-foreground: #0b0b0b;
  --destructive: #a30c0c;             /* danger */
  --border: #e0e0e0;                  /* border */
  --input: #7a7a7a;                   /* border-strong: control outlines */
  --ring: #c30f0f;                    /* accent-ink */
  /* tour extras */
  --surface-raised: #f1f1f1;
  --ink-subtle: #6b6b6b;
  --classic: #8a5a00;  --sport: #1d4a6e;
  --success: #1c7550;  --warning: #8a4b00;
}

.dark, [data-theme="dark"] {          /* header, hero, footer, admin sidebar */
  --background: #0b0b0b;  --foreground: #ffffff;
  --card: #161616;        --card-foreground: #ffffff;
  --popover: #161616;     --popover-foreground: #ffffff;
  --primary: #c30f0f;     --primary-foreground: #ffffff;
  --secondary: #222222;   --secondary-foreground: #ffffff;
  --muted: #222222;       --muted-foreground: #a8a8a8;
  --accent: #222222;      --accent-foreground: #ffffff;
  --destructive: #ff8a80;
  --border: #2e2e2e;      --input: #6e6e6e;  --ring: #ff6b5e;
  --surface-raised: #222222; --ink-subtle: #8c8c8c;
  --classic: #e6b450; --sport: #8fc1f0; --success: #5ecb8a; --warning: #f0a04b;
}

@theme inline {
  --color-background: var(--background);   --color-foreground: var(--foreground);
  --color-card: var(--card);               --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);         --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);         --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);     --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);             --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);           --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive); --color-border: var(--border);
  --color-input: var(--input);             --color-ring: var(--ring);
  --color-classic: var(--classic);         --color-sport: var(--sport);
  --color-success: var(--success);         --color-warning: var(--warning);
  --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-xl: 20px;
  --font-display: "Saira", system-ui, sans-serif;
  --font-condensed: "Barlow Condensed", system-ui, sans-serif;
  --font-sans: "Barlow", system-ui, sans-serif;
}
```

The app is a single light look; `dark` is used only as a scope on dark sections (hero, header, footer, admin sidebar), never as a user toggle.

**Tailwind v3:** put the same values as HSL triplets (`--primary: 0 86% 41%`) and keep the default `hsl(var(--primary))` config shadcn generates.

## Fonts (`next/font/google`)
Saira 700/800 (headings, numbers) · Barlow Condensed 600/700 (buttons, labels, badges, tabs) · Barlow 400–700 (body). Expose them as `--font-display`, `--font-condensed`, `--font-sans`.

## Changes to the stock components
| Component | Change from shadcn default |
| --- | --- |
| Button | `font-condensed uppercase tracking-[.04em] font-bold`, h-11 (44px); adds `inverse` variant; `secondary` gets a 1px `border-input` outline |
| Input / Select trigger / Textarea | h-[50px], text-base, border `input`, focus ring `ring/20` 3px; adds read-only **locked** style |
| Badge | radius 6px, condensed uppercase; adds `success`, `warning`, `inverse` |
| Card | radius 16px, soft two-layer shadow; title in Saira 800 uppercase |
| Tabs | underline style (3px `primary` bar) instead of the pill list |
| AlertDialog / Dialog | radius 20px, 4px red top edge, footer band in `muted`, title Saira uppercase |
| Alert | adds `accent`, `success`, `warning` variants |
| Sonner | dark toast in both themes |

Custom components built on these: **GameTypeBadge**, **LevelBadge**, **Countdown**. Specs for every component are in `components/<Name>/README.md`.
