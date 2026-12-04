// Tailwind preset: load tokens.css first, then use e.g. bg-surface text-ink border-border font-display
module.exports = {
  "theme": {
    "extend": {
      "colors": {
        "bg": "var(--bg)",
        "surface": "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "border": "var(--border)",
        "border-strong": "var(--border-strong)",
        "ink": "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        "ink-subtle": "var(--ink-subtle)",
        "accent": "var(--accent)",
        "on-accent": "var(--on-accent)",
        "accent-ink": "var(--accent-ink)",
        "classic": "var(--classic)",
        "sport": "var(--sport)",
        "success": "var(--success)",
        "warning": "var(--warning)",
        "danger": "var(--danger)",
        "tile": "var(--tile)",
        "gold": "var(--gold)",
        "silver": "var(--silver)",
        "bronze": "var(--bronze)",
        "platinum": "var(--platinum)",
        "band": "var(--band)"
      },
      "fontFamily": {
        "display": [
          "Saira",
          "system-ui",
          "sans-serif"
        ],
        "condensed": [
          "Barlow Condensed",
          "system-ui",
          "sans-serif"
        ],
        "sans": [
          "Barlow",
          "system-ui",
          "sans-serif"
        ]
      },
      "borderRadius": {
        "sm": "6px",
        "md": "10px",
        "lg": "16px",
        "pill": "999px"
      },
      "boxShadow": {
        "card": "0 1px 2px rgba(0,0,0,0.05), 0 10px 28px rgba(0,0,0,0.07)",
        "raised": "0 2px 4px rgba(0,0,0,0.06), 0 24px 60px rgba(0,0,0,0.18)"
      }
    }
  }
};
