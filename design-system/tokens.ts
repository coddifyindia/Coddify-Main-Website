// Coddify design system: GENERATED from tokens.json by build.mjs. Do not edit by hand.
export const themes = ["light","ink"] as const;
export type Theme = (typeof themes)[number];

/** Colour per theme. Raw palette entries are the same in every theme. */
export const color = {
  "bg": {
    "light": "#f6f3fc",
    "ink": "#150c27"
  },
  "surface": {
    "light": "#fdfcff",
    "ink": "#221640"
  },
  "tint": {
    "light": "#ede5fb",
    "ink": "#2e1f55"
  },
  "line": {
    "light": "#e4ddf3",
    "ink": "#3a2a63"
  },
  "line-strong": {
    "light": "#8b82a8",
    "ink": "#776f93"
  },
  "fg": {
    "light": "#1b1233",
    "ink": "#f4f0fb"
  },
  "fg-muted": {
    "light": "#4e4766",
    "ink": "#c7bfdd"
  },
  "fg-subtle": {
    "light": "#6f6889",
    "ink": "#8f86ad"
  },
  "accent": {
    "light": "#7442db",
    "ink": "#b794f6"
  },
  "accent-strong": {
    "light": "#5b2fb8",
    "ink": "#b794f6"
  },
  "action": {
    "light": "#7442db",
    "ink": "#7442db"
  },
  "action-hover": {
    "light": "#5b2fb8",
    "ink": "#5b2fb8"
  },
  "on-action": {
    "light": "#ffffff",
    "ink": "#ffffff"
  },
  "focus": {
    "light": "#7442db",
    "ink": "#b794f6"
  },
  "mint": {
    "light": "#17705f",
    "ink": "#3ccfb4"
  },
  "mint-soft": {
    "light": "#ddf5ef",
    "ink": "#143a35"
  },
  "brand-ink-950": {
    "light": "#150c27",
    "ink": "#150c27"
  },
  "brand-ink-900": {
    "light": "#1b1233",
    "ink": "#1b1233"
  },
  "brand-ink-800": {
    "light": "#221640",
    "ink": "#221640"
  },
  "brand-ink-700": {
    "light": "#3a2a63",
    "ink": "#3a2a63"
  },
  "brand-violet-700": {
    "light": "#5b2fb8",
    "ink": "#5b2fb8"
  },
  "brand-violet-600": {
    "light": "#7442db",
    "ink": "#7442db"
  },
  "brand-violet-400": {
    "light": "#b794f6",
    "ink": "#b794f6"
  },
  "brand-violet-100": {
    "light": "#ede5fb",
    "ink": "#ede5fb"
  },
  "brand-mint-700": {
    "light": "#17705f",
    "ink": "#17705f"
  },
  "brand-mint-400": {
    "light": "#3ccfb4",
    "ink": "#3ccfb4"
  },
  "brand-mint-100": {
    "light": "#ddf5ef",
    "ink": "#ddf5ef"
  },
  "brand-muted-600": {
    "light": "#4e4766",
    "ink": "#4e4766"
  },
  "brand-muted-400": {
    "light": "#6f6889",
    "ink": "#6f6889"
  },
  "brand-muted-200": {
    "light": "#c7bfdd",
    "ink": "#c7bfdd"
  },
  "brand-bg": {
    "light": "#f6f3fc",
    "ink": "#f6f3fc"
  },
  "brand-surface": {
    "light": "#fdfcff",
    "ink": "#fdfcff"
  },
  "brand-border": {
    "light": "#e4ddf3",
    "ink": "#e4ddf3"
  },
  "brand-paper": {
    "light": "#f4f0fb",
    "ink": "#f4f0fb"
  },
  "illus-sun": {
    "light": "#f5c451",
    "ink": "#f5c451"
  },
  "illus-coral": {
    "light": "#f27c8e",
    "ink": "#f27c8e"
  }
} as const satisfies Record<string, Record<Theme, string>>;

export const font = {
  "sans": "\"DM Sans\", Arial, Helvetica, sans-serif",
  "mono": "\"JetBrains Mono\", \"Courier New\", monospace"
} as const;

export const typeStyles = {
  "display": {
    "family": "sans",
    "name": "display",
    "fontSize": "56px",
    "lineHeight": 1.05,
    "fontWeight": 700,
    "letterSpacing": "-0.025em"
  },
  "h1": {
    "family": "sans",
    "name": "h1",
    "fontSize": "48px",
    "lineHeight": 1.05,
    "fontWeight": 800,
    "letterSpacing": "-0.02em"
  },
  "h2": {
    "family": "sans",
    "name": "h2",
    "fontSize": "36px",
    "lineHeight": 1.1,
    "fontWeight": 700,
    "letterSpacing": "-0.025em"
  },
  "h3": {
    "family": "sans",
    "name": "h3",
    "fontSize": "18px",
    "lineHeight": 1.3,
    "fontWeight": 700
  },
  "price": {
    "family": "sans",
    "name": "price",
    "fontSize": "30px",
    "lineHeight": 1.1,
    "fontWeight": 800
  },
  "body-lg": {
    "family": "sans",
    "name": "body-lg",
    "fontSize": "18px",
    "lineHeight": 1.55,
    "fontWeight": 400
  },
  "body": {
    "family": "sans",
    "name": "body",
    "fontSize": "16px",
    "lineHeight": 1.55,
    "fontWeight": 400
  },
  "small": {
    "family": "sans",
    "name": "small",
    "fontSize": "14px",
    "lineHeight": 1.45,
    "fontWeight": 400
  },
  "label": {
    "family": "sans",
    "name": "label",
    "fontSize": "14px",
    "lineHeight": 1.2,
    "fontWeight": 600
  },
  "eyebrow": {
    "family": "sans",
    "name": "eyebrow",
    "fontSize": "12px",
    "lineHeight": 1.3,
    "fontWeight": 700,
    "letterSpacing": "0.14em"
  },
  "caption": {
    "family": "sans",
    "name": "caption",
    "fontSize": "12px",
    "lineHeight": 1.4,
    "fontWeight": 500
  },
  "wordmark": {
    "family": "sans",
    "name": "wordmark",
    "fontSize": "18px",
    "lineHeight": 1,
    "fontWeight": 600,
    "letterSpacing": "0.22em"
  },
  "slide-title": {
    "family": "sans",
    "name": "slide-title",
    "fontSize": "96px",
    "lineHeight": 1.05,
    "fontWeight": 700
  },
  "slide-h2": {
    "family": "sans",
    "name": "slide-h2",
    "fontSize": "64px",
    "lineHeight": 1.1,
    "fontWeight": 700
  },
  "slide-h3": {
    "family": "sans",
    "name": "slide-h3",
    "fontSize": "40px",
    "lineHeight": 1.15,
    "fontWeight": 700
  },
  "slide-body": {
    "family": "sans",
    "name": "slide-body",
    "fontSize": "30px",
    "lineHeight": 1.35,
    "fontWeight": 400
  },
  "slide-label": {
    "family": "sans",
    "name": "slide-label",
    "fontSize": "24px",
    "lineHeight": 1.2,
    "fontWeight": 700,
    "letterSpacing": "0.14em"
  },
  "slide-code": {
    "family": "mono",
    "name": "slide-code",
    "fontSize": "28px",
    "lineHeight": 1.6,
    "fontWeight": 400
  }
} as const;

export const spacing = {
  "space-1": "4px",
  "space-2": "8px",
  "space-3": "12px",
  "space-4": "16px",
  "space-6": "24px",
  "space-8": "32px",
  "space-12": "48px",
  "space-20": "80px",
  "space-28": "112px",
  "slide-gap-s": "16px",
  "slide-gap-m": "32px",
  "slide-gap-l": "56px",
  "slide-gap-xl": "96px",
  "slide-margin": "128px"
} as const;

export const radius = {
  "radius-md": "6px",
  "radius-lg": "8px",
  "radius-xl": "12px",
  "radius-2xl": "16px",
  "radius-3xl": "24px",
  "radius-4xl": "32px",
  "radius-badge": "18px",
  "radius-full": "9999px"
} as const;

export const shadow = {
  "shadow-action": "0 4px 6px -1px rgba(116, 66, 219, 0.25), 0 2px 4px -2px rgba(116, 66, 219, 0.25)",
  "shadow-pick": "0 10px 15px -3px rgba(116, 66, 219, 0.1), 0 4px 6px -4px rgba(116, 66, 219, 0.1)",
  "shadow-float": "0 16px 48px rgba(27, 18, 51, 0.12)",
  "shadow-mockup": "0 24px 64px rgba(27, 18, 51, 0.16)"
} as const;

export const layout = {
  "container": "1152px",
  "container-doc": "1240px",
  "measure": "70ch",
  "slide-width": "1920px"
} as const;
