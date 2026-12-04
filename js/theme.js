/**
 * BookMyShowcase — Theme Engine (Light Mode, Dark Mode & 50 Color Themes)
 *
 * Loaded synchronously in <head> across all pages so the active mode and palette
 * apply before first paint with zero flash. Persists in localStorage across
 * page refreshes, navigation, login, and logout.
 */

(function () {
  "use strict";

  const MODE_KEY = "bookMyShowcase_themeMode";
  const LIGHT_THEME_KEY = "bookMyShowcase_lightThemeId";
  const DARK_THEME_KEY = "bookMyShowcase_darkThemeId";

  const DEFAULT_MODE = "dark";
  const DEFAULT_LIGHT_ID = "lavender-dream";
  const DEFAULT_DARK_ID = "midnight-royal";

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return "rgba(124, 58, 237, " + alpha + ")";
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
  }

  function makeLightTheme(cfg) {
    return {
      id: cfg.id,
      name: cfg.name,
      mode: "light",
      subtitle: cfg.subtitle,
      swatches: cfg.swatches,
      vars: {
        "--bg-canvas": cfg.canvas,
        "--bg-band": cfg.band,
        "--bg-surface": cfg.surface,
        "--bg-surface-hover": cfg.surfaceHover,
        "--bg-input": cfg.input,
        "--header-bg": hexToRgba(cfg.surface, 0.92),
        "--surface-subtle-hover": hexToRgba(cfg.accentPrimary, 0.07),
        "--hero-glow": hexToRgba(cfg.accentPrimary, 0.14),
        "--border-hairline": hexToRgba(cfg.accentText, 0.13),
        "--border-strong": hexToRgba(cfg.accentText, 0.24),
        "--text-primary": cfg.textPrimary || "#0f172a",
        "--text-secondary": cfg.textSecondary || "#334155",
        "--text-muted": cfg.textMuted || "#475569",
        "--accent-primary": cfg.accentPrimary,
        "--accent-hover": cfg.accentHover,
        "--accent-soft": cfg.accentText,
        "--accent-tint": hexToRgba(cfg.accentPrimary, 0.11),
        "--accent-border": hexToRgba(cfg.accentPrimary, 0.34),
        "--focus-ring": hexToRgba(cfg.accentPrimary, 0.25),
        "--button-text": cfg.buttonText || "#ffffff",
        "--banner-bg":
          "linear-gradient(135deg, rgba(5, 150, 105, 0.1) 0%, " +
          hexToRgba(cfg.accentPrimary, 0.14) +
          " 100%)",
        "--success-text": "#047857",
        "--success-bg": "rgba(5, 150, 105, 0.1)",
        "--success-border": "rgba(5, 150, 105, 0.34)",
        "--error-text": "#b91c1c",
        "--error-bg": "rgba(220, 38, 38, 0.08)",
        "--error-border": "rgba(220, 38, 38, 0.36)"
      }
    };
  }

  function makeDarkTheme(cfg) {
    return {
      id: cfg.id,
      name: cfg.name,
      mode: "dark",
      subtitle: cfg.subtitle,
      swatches: cfg.swatches,
      vars: {
        "--bg-canvas": cfg.canvas,
        "--bg-band": cfg.band,
        "--bg-surface": cfg.surface,
        "--bg-surface-hover": cfg.surfaceHover,
        "--bg-input": cfg.input,
        "--header-bg": hexToRgba(cfg.canvas, 0.92),
        "--surface-subtle-hover": "rgba(255, 255, 255, 0.05)",
        "--hero-glow": hexToRgba(cfg.accentPrimary, 0.18),
        "--border-hairline": "rgba(148, 163, 184, 0.17)",
        "--border-strong": "rgba(148, 163, 184, 0.29)",
        "--text-primary": cfg.textPrimary || "#f8fafc",
        "--text-secondary": cfg.textSecondary || "#cbd5e1",
        "--text-muted": cfg.textMuted || "#94a3b8",
        "--accent-primary": cfg.accentPrimary,
        "--accent-hover": cfg.accentHover,
        "--accent-soft": cfg.accentSoft,
        "--accent-tint": hexToRgba(cfg.accentPrimary, 0.16),
        "--accent-border": hexToRgba(cfg.accentSoft, 0.38),
        "--focus-ring": hexToRgba(cfg.accentPrimary, 0.28),
        "--button-text": cfg.buttonText || "#ffffff",
        "--banner-bg":
          "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, " +
          hexToRgba(cfg.accentPrimary, 0.18) +
          " 100%)",
        "--success-text": "#6ee7b7",
        "--success-bg": "rgba(16, 185, 129, 0.12)",
        "--success-border": "rgba(52, 211, 153, 0.32)",
        "--error-text": "#fca5a5",
        "--error-bg": "rgba(239, 68, 68, 0.12)",
        "--error-border": "rgba(248, 113, 113, 0.45)"
      }
    };
  }

  // 25 Light Mode Color Themes
  const LIGHT_THEMES = [
    makeLightTheme({
      id: "lavender-dream",
      name: "Lavender Dream",
      subtitle: "Lavender, White, Violet",
      swatches: ["#e9d5ff", "#ffffff", "#7c3aed"],
      canvas: "#f5f2ff",
      band: "#ede7fe",
      surface: "#ffffff",
      surfaceHover: "#f8f5ff",
      input: "#fbfaff",
      accentPrimary: "#7c3aed",
      accentHover: "#6d28d9",
      accentText: "#5b21b6"
    }),
    makeLightTheme({
      id: "rose-blossom",
      name: "Rose Blossom",
      subtitle: "Baby Pink, Rose, Cream",
      swatches: ["#fbcfe8", "#e11d48", "#fff7ed"],
      canvas: "#fff7f9",
      band: "#fdf0f3",
      surface: "#fffcfc",
      surfaceHover: "#fff2f6",
      input: "#fffafb",
      accentPrimary: "#e11d48",
      accentHover: "#be123c",
      accentText: "#9f1239"
    }),
    makeLightTheme({
      id: "ocean-breeze",
      name: "Ocean Breeze",
      subtitle: "Sky Blue, Aqua, White",
      swatches: ["#bae6fd", "#06b6d4", "#ffffff"],
      canvas: "#f0f9ff",
      band: "#e4f4fe",
      surface: "#ffffff",
      surfaceHover: "#f2faff",
      input: "#f8fcff",
      accentPrimary: "#0284c7",
      accentHover: "#0369a1",
      accentText: "#0369a1"
    }),
    makeLightTheme({
      id: "peach-paradise",
      name: "Peach Paradise",
      subtitle: "Peach, Coral, Cream",
      swatches: ["#fed7aa", "#ea580c", "#fffaf5"],
      canvas: "#fff7f1",
      band: "#ffede0",
      surface: "#fffdfb",
      surfaceHover: "#fff3eb",
      input: "#fffaf6",
      accentPrimary: "#ea580c",
      accentHover: "#c2410c",
      accentText: "#9a3412"
    }),
    makeLightTheme({
      id: "mint-fresh",
      name: "Mint Fresh",
      subtitle: "Mint Green, Emerald, White",
      swatches: ["#a7f3d0", "#059669", "#ffffff"],
      canvas: "#effdf6",
      band: "#e1faed",
      surface: "#ffffff",
      surfaceHover: "#f2fcf7",
      input: "#f7fefa",
      accentPrimary: "#059669",
      accentHover: "#047857",
      accentText: "#047857"
    }),
    makeLightTheme({
      id: "sunset-glow",
      name: "Sunset Glow",
      subtitle: "Orange, Yellow, Peach",
      swatches: ["#f97316", "#facc15", "#ffedd5"],
      canvas: "#fff8f0",
      band: "#ffefdc",
      surface: "#fffdfb",
      surfaceHover: "#fff4e6",
      input: "#fffaf2",
      accentPrimary: "#d97706",
      accentHover: "#b45309",
      accentText: "#9a3412"
    }),
    makeLightTheme({
      id: "royal-purple",
      name: "Royal Purple",
      subtitle: "Purple, Lavender, White",
      swatches: ["#6d28d9", "#ddd6fe", "#ffffff"],
      canvas: "#f4effe",
      band: "#eae1fd",
      surface: "#ffffff",
      surfaceHover: "#f7f3ff",
      input: "#faf8ff",
      accentPrimary: "#6d28d9",
      accentHover: "#5b21b6",
      accentText: "#4c1d95"
    }),
    makeLightTheme({
      id: "candy-pop",
      name: "Candy Pop",
      subtitle: "Hot Pink, Baby Blue, Purple",
      swatches: ["#ec4899", "#bae6fd", "#9333ea"],
      canvas: "#fdf4ff",
      band: "#f5ebff",
      surface: "#ffffff",
      surfaceHover: "#fcf2ff",
      input: "#fefaff",
      accentPrimary: "#c026d3",
      accentHover: "#a21caf",
      accentText: "#86198f"
    }),
    makeLightTheme({
      id: "turquoise-paradise",
      name: "Turquoise Paradise",
      subtitle: "Turquoise, Cyan, White",
      swatches: ["#5eead4", "#06b6d4", "#ffffff"],
      canvas: "#eefcfb",
      band: "#dff7f6",
      surface: "#ffffff",
      surfaceHover: "#f1fcfb",
      input: "#f7fefe",
      accentPrimary: "#0d9488",
      accentHover: "#0f766e",
      accentText: "#0f766e"
    }),
    makeLightTheme({
      id: "golden-hour",
      name: "Golden Hour",
      subtitle: "Gold, Yellow, Cream",
      swatches: ["#eab308", "#fde047", "#fefce8"],
      canvas: "#fefcf2",
      band: "#fbf5df",
      surface: "#fffef9",
      surfaceHover: "#fef9e7",
      input: "#fffdf5",
      accentPrimary: "#b45309",
      accentHover: "#92400e",
      accentText: "#854d0e"
    }),
    makeLightTheme({
      id: "cherry-blossom",
      name: "Cherry Blossom",
      subtitle: "Soft Pink, Rose, White",
      swatches: ["#f9a8d4", "#db2777", "#ffffff"],
      canvas: "#fff4f8",
      band: "#fce8f0",
      surface: "#ffffff",
      surfaceHover: "#fff1f6",
      input: "#fff9fb",
      accentPrimary: "#db2777",
      accentHover: "#be185d",
      accentText: "#9d174d"
    }),
    makeLightTheme({
      id: "emerald-garden",
      name: "Emerald Garden",
      subtitle: "Emerald, Sage Green, White",
      swatches: ["#10b981", "#bbf7d0", "#ffffff"],
      canvas: "#f1fbf5",
      band: "#e3f5ea",
      surface: "#ffffff",
      surfaceHover: "#f2fbf5",
      input: "#f8fdf9",
      accentPrimary: "#047857",
      accentHover: "#065f46",
      accentText: "#065f46"
    }),
    makeLightTheme({
      id: "blueberry-bliss",
      name: "Blueberry Bliss",
      subtitle: "Baby Blue, Indigo, White",
      swatches: ["#bfdbfe", "#4f46e5", "#ffffff"],
      canvas: "#f1f5ff",
      band: "#e4ebfe",
      surface: "#ffffff",
      surfaceHover: "#f4f7ff",
      input: "#f8faff",
      accentPrimary: "#4338ca",
      accentHover: "#3730a3",
      accentText: "#312e81"
    }),
    makeLightTheme({
      id: "coral-reef",
      name: "Coral Reef",
      subtitle: "Coral, Aqua, Cream",
      swatches: ["#fb7185", "#5eead4", "#fffaf5"],
      canvas: "#fff6f2",
      band: "#feece4",
      surface: "#fffdfb",
      surfaceHover: "#fff3ee",
      input: "#fffaf7",
      accentPrimary: "#e11d48",
      accentHover: "#be123c",
      accentText: "#9f1239"
    }),
    makeLightTheme({
      id: "rainbow-pastel",
      name: "Rainbow Pastel",
      subtitle: "Pink, Yellow, Blue, Lavender",
      swatches: ["#f9a8d4", "#fde68a", "#93c5fd"],
      canvas: "#faf7ff",
      band: "#f2efff",
      surface: "#ffffff",
      surfaceHover: "#f7f3ff",
      input: "#fcfaff",
      accentPrimary: "#6d28d9",
      accentHover: "#5b21b6",
      accentText: "#5b21b6"
    }),
    makeLightTheme({
      id: "strawberry-milk",
      name: "Strawberry Milk",
      subtitle: "Strawberry Pink, White, Cream",
      swatches: ["#f472b6", "#ffffff", "#fff1f2"],
      canvas: "#fff5f7",
      band: "#fde8ee",
      surface: "#fffcfd",
      surfaceHover: "#fff0f4",
      input: "#fff9fb",
      accentPrimary: "#be185d",
      accentHover: "#9d174d",
      accentText: "#831843"
    }),
    makeLightTheme({
      id: "lemon-fresh",
      name: "Lemon Fresh",
      subtitle: "Lemon Yellow, White, Lime",
      swatches: ["#fde047", "#ffffff", "#84cc16"],
      canvas: "#fcfef2",
      band: "#f5f9de",
      surface: "#ffffff",
      surfaceHover: "#f8fbe9",
      input: "#fcfef5",
      accentPrimary: "#4d7c0f",
      accentHover: "#3f6212",
      accentText: "#365314"
    }),
    makeLightTheme({
      id: "tropical-paradise",
      name: "Tropical Paradise",
      subtitle: "Green, Orange, Turquoise",
      swatches: ["#16a34a", "#f97316", "#2dd4bf"],
      canvas: "#effcf7",
      band: "#e0f7ee",
      surface: "#ffffff",
      surfaceHover: "#effbf6",
      input: "#f6fdfb",
      accentPrimary: "#0f766e",
      accentHover: "#115e59",
      accentText: "#115e59"
    }),
    makeLightTheme({
      id: "ocean-pearl",
      name: "Ocean Pearl",
      subtitle: "Pearl White, Blue, Silver",
      swatches: ["#f8fafc", "#2563eb", "#cbd5e1"],
      canvas: "#f5f8fc",
      band: "#e9eff7",
      surface: "#ffffff",
      surfaceHover: "#f3f7fd",
      input: "#f9fbff",
      accentPrimary: "#1d4ed8",
      accentHover: "#1e40af",
      accentText: "#1e40af"
    }),
    makeLightTheme({
      id: "ruby-elegance",
      name: "Ruby Elegance",
      subtitle: "Ruby Red, Rose, Cream",
      swatches: ["#dc2626", "#fda4af", "#fff8f6"],
      canvas: "#fff5f5",
      band: "#fee9ea",
      surface: "#fffdfd",
      surfaceHover: "#fff1f2",
      input: "#fff9fa",
      accentPrimary: "#b91c1c",
      accentHover: "#991b1b",
      accentText: "#991b1b"
    }),
    makeLightTheme({
      id: "orchid-beauty",
      name: "Orchid Beauty",
      subtitle: "Orchid Purple, Pink, White",
      swatches: ["#a855f7", "#f472b6", "#ffffff"],
      canvas: "#faf4ff",
      band: "#f2e7fe",
      surface: "#ffffff",
      surfaceHover: "#f8f1ff",
      input: "#fcf9ff",
      accentPrimary: "#9333ea",
      accentHover: "#7e22ce",
      accentText: "#6b21a8"
    }),
    makeLightTheme({
      id: "sky-paradise",
      name: "Sky Paradise",
      subtitle: "Sky Blue, Cloud White, Navy",
      swatches: ["#38bdf8", "#f8fafc", "#1e3a8a"],
      canvas: "#f1f7fe",
      band: "#e3eefc",
      surface: "#ffffff",
      surfaceHover: "#f2f8ff",
      input: "#f8fbff",
      accentPrimary: "#1e40af",
      accentHover: "#1e3a8a",
      accentText: "#1e3a8a"
    }),
    makeLightTheme({
      id: "mango-magic",
      name: "Mango Magic",
      subtitle: "Mango Yellow, Orange, Cream",
      swatches: ["#fbbf24", "#ea580c", "#fffbeb"],
      canvas: "#fffaf0",
      band: "#fef1d8",
      surface: "#fffefa",
      surfaceHover: "#fff6e3",
      input: "#fffcf3",
      accentPrimary: "#c2410c",
      accentHover: "#9a3412",
      accentText: "#9a3412"
    }),
    makeLightTheme({
      id: "floral-garden",
      name: "Floral Garden",
      subtitle: "Floral Pink, Mint, Lavender",
      swatches: ["#f472b6", "#a7f3d0", "#c4b5fd"],
      canvas: "#fcf6fb",
      band: "#f4ebf6",
      surface: "#ffffff",
      surfaceHover: "#faf2f9",
      input: "#fdf9fc",
      accentPrimary: "#a21caf",
      accentHover: "#86198f",
      accentText: "#701a75"
    }),
    makeLightTheme({
      id: "silver-elegance",
      name: "Silver Elegance",
      subtitle: "Silver, White, Royal Blue",
      swatches: ["#cbd5e1", "#ffffff", "#1d4ed8"],
      canvas: "#f3f5f9",
      band: "#e6eaf2",
      surface: "#ffffff",
      surfaceHover: "#f5f7fb",
      input: "#f9fafc",
      accentPrimary: "#1d4ed8",
      accentHover: "#1e40af",
      accentText: "#1e3a8a"
    })
  ];

  // 25 Dark Mode Color Themes
  const DARK_THEMES = [
    makeDarkTheme({
      id: "midnight-royal",
      name: "Midnight Royal",
      subtitle: "Midnight Blue, Royal Purple, Slate",
      swatches: ["#070b19", "#7c3aed", "#a78bfa"],
      canvas: "#070b19",
      band: "#0b1124",
      surface: "#10172e",
      surfaceHover: "#151e3b",
      input: "#0a0f22",
      accentPrimary: "#7c3aed",
      accentHover: "#6d28d9",
      accentSoft: "#a78bfa"
    }),
    makeDarkTheme({
      id: "obsidian-violet",
      name: "Obsidian Violet",
      subtitle: "Obsidian, Electric Violet, Graphite",
      swatches: ["#09090b", "#8b5cf6", "#c4b5fd"],
      canvas: "#09090d",
      band: "#101018",
      surface: "#161622",
      surfaceHover: "#1e1e2e",
      input: "#0d0d14",
      accentPrimary: "#8b5cf6",
      accentHover: "#7c3aed",
      accentSoft: "#c4b5fd"
    }),
    makeDarkTheme({
      id: "cyber-cyan",
      name: "Cyber Cyan",
      subtitle: "Deep Navy, Electric Cyan, Steel",
      swatches: ["#05101c", "#0891b2", "#22d3ee"],
      canvas: "#050f1a",
      band: "#081726",
      surface: "#0d1f33",
      surfaceHover: "#132942",
      input: "#071422",
      accentPrimary: "#0891b2",
      accentHover: "#0e7490",
      accentSoft: "#22d3ee"
    }),
    makeDarkTheme({
      id: "crimson-shadow",
      name: "Crimson Shadow",
      subtitle: "Charcoal Black, Ruby Crimson, Rose",
      swatches: ["#11090d", "#dc2626", "#fda4af"],
      canvas: "#10080b",
      band: "#180d12",
      surface: "#211219",
      surfaceHover: "#2b1721",
      input: "#140a0e",
      accentPrimary: "#dc2626",
      accentHover: "#b91c1c",
      accentSoft: "#fda4af"
    }),
    makeDarkTheme({
      id: "emerald-night",
      name: "Emerald Night",
      subtitle: "Deep Forest, Emerald, Mint",
      swatches: ["#04120e", "#059669", "#6ee7b7"],
      canvas: "#04120d",
      band: "#071b14",
      surface: "#0c241b",
      surfaceHover: "#123025",
      input: "#061711",
      accentPrimary: "#059669",
      accentHover: "#047857",
      accentSoft: "#6ee7b7"
    }),
    makeDarkTheme({
      id: "amber-noir",
      name: "Amber Noir",
      subtitle: "Espresso Dark, Amber, Warm Gold",
      swatches: ["#120d06", "#d97706", "#fbbf24"],
      canvas: "#120d06",
      band: "#1a1309",
      surface: "#241a0d",
      surfaceHover: "#2e2212",
      input: "#161008",
      accentPrimary: "#d97706",
      accentHover: "#b45309",
      accentSoft: "#fbbf24"
    }),
    makeDarkTheme({
      id: "nebula-magenta",
      name: "Nebula Magenta",
      subtitle: "Deep Space, Magenta, Lilac",
      swatches: ["#11071a", "#c026d3", "#f0abfc"],
      canvas: "#100718",
      band: "#180c24",
      surface: "#221233",
      surfaceHover: "#2c1742",
      input: "#14091f",
      accentPrimary: "#c026d3",
      accentHover: "#a21caf",
      accentSoft: "#f0abfc"
    }),
    makeDarkTheme({
      id: "arctic-abyss",
      name: "Arctic Abyss",
      subtitle: "Abyssal Blue, Sky, Frost",
      swatches: ["#050d1a", "#0284c7", "#7dd3fc"],
      canvas: "#050d1a",
      band: "#091529",
      surface: "#0f1e38",
      surfaceHover: "#16294a",
      input: "#071121",
      accentPrimary: "#0284c7",
      accentHover: "#0369a1",
      accentSoft: "#7dd3fc"
    }),
    makeDarkTheme({
      id: "velvet-plum",
      name: "Velvet Plum",
      subtitle: "Dark Plum, Orchid, Soft Pink",
      swatches: ["#150919", "#9333ea", "#e879f9"],
      canvas: "#140918",
      band: "#1d0e24",
      surface: "#281430",
      surfaceHover: "#331b3d",
      input: "#190b1f",
      accentPrimary: "#9333ea",
      accentHover: "#7e22ce",
      accentSoft: "#e879f9"
    }),
    makeDarkTheme({
      id: "jade-horizon",
      name: "Jade Horizon",
      subtitle: "Deep Teal, Jade, Aqua",
      swatches: ["#041415", "#0d9488", "#5eead4"],
      canvas: "#041314",
      band: "#081d1e",
      surface: "#0d2829",
      surfaceHover: "#133536",
      input: "#061819",
      accentPrimary: "#0d9488",
      accentHover: "#0f766e",
      accentSoft: "#5eead4"
    }),
    makeDarkTheme({
      id: "copper-dusk",
      name: "Copper Dusk",
      subtitle: "Umber Dark, Copper, Peach",
      swatches: ["#140b07", "#ea580c", "#fdba74"],
      canvas: "#140b07",
      band: "#1e110b",
      surface: "#291810",
      surfaceHover: "#362016",
      input: "#190e09",
      accentPrimary: "#ea580c",
      accentHover: "#c2410c",
      accentSoft: "#fdba74"
    }),
    makeDarkTheme({
      id: "sapphire-night",
      name: "Sapphire Night",
      subtitle: "Royal Navy, Sapphire, Sky",
      swatches: ["#060c1f", "#2563eb", "#93c5fd"],
      canvas: "#060c1f",
      band: "#0a132e",
      surface: "#101c40",
      surfaceHover: "#162654",
      input: "#080f26",
      accentPrimary: "#2563eb",
      accentHover: "#1d4ed8",
      accentSoft: "#93c5fd"
    }),
    makeDarkTheme({
      id: "rose-noir",
      name: "Rose Noir",
      subtitle: "Midnight Wine, Hot Rose, Blush",
      swatches: ["#160711", "#e11d48", "#f9a8d4"],
      canvas: "#160711",
      band: "#210b19",
      surface: "#2c1022",
      surfaceHover: "#38162c",
      input: "#1b0915",
      accentPrimary: "#e11d48",
      accentHover: "#be123c",
      accentSoft: "#f9a8d4"
    }),
    makeDarkTheme({
      id: "graphite-gold",
      name: "Graphite Gold",
      subtitle: "Graphite, Burnished Gold, Champagne",
      swatches: ["#111216", "#b45309", "#fde047"],
      canvas: "#101115",
      band: "#181920",
      surface: "#21232c",
      surfaceHover: "#2a2d38",
      input: "#14151a",
      accentPrimary: "#b45309",
      accentHover: "#92400e",
      accentSoft: "#fde047"
    }),
    makeDarkTheme({
      id: "aurora-borealis",
      name: "Aurora Borealis",
      subtitle: "Polar Night, Northern Teal, Violet",
      swatches: ["#051017", "#0f766e", "#5eead4"],
      canvas: "#051017",
      band: "#091924",
      surface: "#0f2433",
      surfaceHover: "#153042",
      input: "#07141e",
      accentPrimary: "#0f766e",
      accentHover: "#115e59",
      accentSoft: "#5eead4"
    }),
    makeDarkTheme({
      id: "cobalt-storm",
      name: "Cobalt Storm",
      subtitle: "Storm Navy, Cobalt Blue, Silver",
      swatches: ["#080f1e", "#1d4ed8", "#93c5fd"],
      canvas: "#080f1e",
      band: "#0e182e",
      surface: "#152240",
      surfaceHover: "#1c2d54",
      input: "#0b1324",
      accentPrimary: "#1d4ed8",
      accentHover: "#1e40af",
      accentSoft: "#93c5fd"
    }),
    makeDarkTheme({
      id: "amethyst-mist",
      name: "Amethyst Mist",
      subtitle: "Deep Indigo, Amethyst, Lavender",
      swatches: ["#0b091c", "#7e22ce", "#d8b4fe"],
      canvas: "#0b091c",
      band: "#120f2b",
      surface: "#1a163b",
      surfaceHover: "#231e4d",
      input: "#0e0c24",
      accentPrimary: "#7e22ce",
      accentHover: "#6b21a8",
      accentSoft: "#d8b4fe"
    }),
    makeDarkTheme({
      id: "sunset-eclipse",
      name: "Sunset Eclipse",
      subtitle: "Dusk Slate, Coral Flame, Amber",
      swatches: ["#140a12", "#e11d48", "#fb923c"],
      canvas: "#140a12",
      band: "#1f101c",
      surface: "#2a1626",
      surfaceHover: "#361d31",
      input: "#180d16",
      accentPrimary: "#e11d48",
      accentHover: "#be123c",
      accentSoft: "#fb923c"
    }),
    makeDarkTheme({
      id: "matcha-shadow",
      name: "Matcha Shadow",
      subtitle: "Moss Black, Forest Lime, Sage",
      swatches: ["#091209", "#4d7c0f", "#bef264"],
      canvas: "#091209",
      band: "#101c0f",
      surface: "#172716",
      surfaceHover: "#20361e",
      input: "#0c170c",
      accentPrimary: "#4d7c0f",
      accentHover: "#3f6212",
      accentSoft: "#bef264"
    }),
    makeDarkTheme({
      id: "neon-berry",
      name: "Neon Berry",
      subtitle: "Dark Berry, Neon Pink, Violet",
      swatches: ["#140717", "#db2777", "#f472b6"],
      canvas: "#140717",
      band: "#1e0b23",
      surface: "#291030",
      surfaceHover: "#35163e",
      input: "#18091c",
      accentPrimary: "#db2777",
      accentHover: "#be185d",
      accentSoft: "#f472b6"
    }),
    makeDarkTheme({
      id: "deep-lagoon",
      name: "Deep Lagoon",
      subtitle: "Ocean Trench, Turquoise, Cyan",
      swatches: ["#04111a", "#0369a1", "#67e8f9"],
      canvas: "#04111a",
      band: "#071a26",
      surface: "#0c2536",
      surfaceHover: "#123247",
      input: "#061520",
      accentPrimary: "#0369a1",
      accentHover: "#075985",
      accentSoft: "#67e8f9"
    }),
    makeDarkTheme({
      id: "volcanic-ember",
      name: "Volcanic Ember",
      subtitle: "Basalt Black, Terracotta, Gold",
      swatches: ["#140b09", "#c2410c", "#fbbf24"],
      canvas: "#140b09",
      band: "#1e110e",
      surface: "#291814",
      surfaceHover: "#36201b",
      input: "#180e0b",
      accentPrimary: "#c2410c",
      accentHover: "#9a3412",
      accentSoft: "#fbbf24"
    }),
    makeDarkTheme({
      id: "twilight-lavender",
      name: "Twilight Lavender",
      subtitle: "Dusk Blue, Periwinkle, Lavender",
      swatches: ["#090c1e", "#6366f1", "#c7d2fe"],
      canvas: "#090c1e",
      band: "#101530",
      surface: "#171e42",
      surfaceHover: "#1f2854",
      input: "#0c1026",
      accentPrimary: "#4f46e5",
      accentHover: "#4338ca",
      accentSoft: "#c7d2fe"
    }),
    makeDarkTheme({
      id: "monochrome-carbon",
      name: "Monochrome Carbon",
      subtitle: "Carbon Black, Slate, Crisp Silver",
      swatches: ["#0a0b0e", "#475569", "#e2e8f0"],
      canvas: "#0a0b0e",
      band: "#12141a",
      surface: "#1a1d24",
      surfaceHover: "#232730",
      input: "#0e1014",
      accentPrimary: "#475569",
      accentHover: "#334155",
      accentSoft: "#e2e8f0"
    }),
    makeDarkTheme({
      id: "starlight-indigo",
      name: "Starlight Indigo",
      subtitle: "Cosmic Indigo, Royal Blue, Pearl",
      swatches: ["#07091f", "#4338ca", "#a5b4fc"],
      canvas: "#07091f",
      band: "#0d1130",
      surface: "#141a42",
      surfaceHover: "#1c2457",
      input: "#0a0d26",
      accentPrimary: "#4338ca",
      accentHover: "#3730a3",
      accentSoft: "#a5b4fc"
    })
  ];

  const ALL_THEMES = LIGHT_THEMES.concat(DARK_THEMES);

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value || fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      // Ignore unavailable storage
    }
  }

  function findThemeById(id, expectedMode) {
    const list = expectedMode === "light" ? LIGHT_THEMES : DARK_THEMES;
    return (
      list.find(function (t) {
        return t.id === id;
      }) || list[0]
    );
  }

  function getSavedState() {
    const rawMode = readStorage(MODE_KEY, DEFAULT_MODE);
    const mode = rawMode === "light" ? "light" : "dark";
    const lightTheme = findThemeById(
      readStorage(LIGHT_THEME_KEY, DEFAULT_LIGHT_ID),
      "light"
    );
    const darkTheme = findThemeById(
      readStorage(DARK_THEME_KEY, DEFAULT_DARK_ID),
      "dark"
    );
    return {
      mode: mode,
      lightThemeId: lightTheme.id,
      darkThemeId: darkTheme.id,
      activeTheme: mode === "light" ? lightTheme : darkTheme
    };
  }

  let transitionTimer = null;

  function enableSmoothTransition() {
    const root = document.documentElement;
    root.classList.add("theme-animated");
    if (transitionTimer) clearTimeout(transitionTimer);
    transitionTimer = setTimeout(function () {
      root.classList.remove("theme-animated");
    }, 320);
  }

  function applyThemeToRoot(theme, animate) {
    const root = document.documentElement;
    if (animate) {
      enableSmoothTransition();
    }
    root.setAttribute("data-theme-mode", theme.mode);
    root.setAttribute("data-theme-id", theme.id);
    Object.keys(theme.vars).forEach(function (prop) {
      root.style.setProperty(prop, theme.vars[prop]);
    });
  }

  // Apply synchronously on <head> evaluation to prevent FOUC
  const initialState = getSavedState();
  applyThemeToRoot(initialState.activeTheme, false);

  function setMode(mode, animate) {
    const nextMode = mode === "light" ? "light" : "dark";
    writeStorage(MODE_KEY, nextMode);
    const state = getSavedState();
    applyThemeToRoot(state.activeTheme, animate !== false);
    syncThemeControls();
    return state;
  }

  function toggleMode() {
    const current = getSavedState().mode;
    return setMode(current === "light" ? "dark" : "light", true);
  }

  function selectTheme(themeId, animate) {
    const match = ALL_THEMES.find(function (t) {
      return t.id === themeId;
    });
    if (!match) return getSavedState();

    writeStorage(MODE_KEY, match.mode);
    writeStorage(
      match.mode === "light" ? LIGHT_THEME_KEY : DARK_THEME_KEY,
      match.id
    );
    applyThemeToRoot(match, animate !== false);
    syncThemeControls();
    return getSavedState();
  }

  function resetThemes() {
    writeStorage(MODE_KEY, DEFAULT_MODE);
    writeStorage(LIGHT_THEME_KEY, DEFAULT_LIGHT_ID);
    writeStorage(DARK_THEME_KEY, DEFAULT_DARK_ID);
    const state = getSavedState();
    applyThemeToRoot(state.activeTheme, true);
    syncThemeControls();
    return state;
  }

  // SVG icon factories using safe DOM helpers
  function createSvgIcon(type) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    if (type === "sun") {
      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", "12");
      circle.setAttribute("cy", "12");
      circle.setAttribute("r", "4");
      svg.appendChild(circle);
      const rays = [
        ["12", "2", "12", "4"],
        ["12", "20", "12", "22"],
        ["4.93", "4.93", "6.34", "6.34"],
        ["17.66", "17.66", "19.07", "19.07"],
        ["2", "12", "4", "12"],
        ["20", "12", "22", "12"],
        ["6.34", "17.66", "4.93", "19.07"],
        ["19.07", "4.93", "17.66", "6.34"]
      ];
      rays.forEach(function (coords) {
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", coords[0]);
        line.setAttribute("y1", coords[1]);
        line.setAttribute("x2", coords[2]);
        line.setAttribute("y2", coords[3]);
        svg.appendChild(line);
      });
    } else if (type === "moon") {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      );
      svg.appendChild(path);
    } else if (type === "check") {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", "m5 12 5 5L20 7");
      svg.appendChild(path);
    }
    return svg;
  }

  let modalEls = null;
  let lastFocusedEl = null;

  function buildThemeSettingsModal() {
    if (modalEls) return modalEls;

    const backdrop = document.createElement("div");
    backdrop.className = "theme-modal-backdrop";
    backdrop.id = "themeSettingsModal";
    backdrop.hidden = true;
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "themeModalTitle");

    const dialog = document.createElement("div");
    dialog.className = "theme-modal";

    // Header
    const header = document.createElement("div");
    header.className = "theme-modal-header";

    const headerCopy = document.createElement("div");
    const kicker = document.createElement("p");
    kicker.className = "section-kicker";
    kicker.textContent = "Appearance Settings";

    const title = document.createElement("h2");
    title.className = "theme-modal-title";
    title.id = "themeModalTitle";
    title.textContent = "Customize Light, Dark & 50 Color Themes";

    const activeSummary = document.createElement("p");
    activeSummary.className = "theme-modal-subtitle";
    activeSummary.id = "themeActiveSummary";

    headerCopy.appendChild(kicker);
    headerCopy.appendChild(title);
    headerCopy.appendChild(activeSummary);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "theme-modal-close";
    closeBtn.setAttribute("aria-label", "Close theme settings");
    closeBtn.textContent = "Close";

    header.appendChild(headerCopy);
    header.appendChild(closeBtn);

    // Controls Bar (Mode Switch + Tabs + Search + Reset)
    const controls = document.createElement("div");
    controls.className = "theme-modal-controls";

    const modeTabs = document.createElement("div");
    modeTabs.className = "theme-tabs";
    modeTabs.setAttribute("role", "tablist");
    modeTabs.setAttribute("aria-label", "Theme mode categories");

    const lightTabBtn = document.createElement("button");
    lightTabBtn.type = "button";
    lightTabBtn.className = "theme-tab-btn";
    lightTabBtn.setAttribute("data-theme-tab", "light");
    lightTabBtn.appendChild(createSvgIcon("sun"));
    const lightLabel = document.createElement("span");
    lightLabel.textContent = "Light Mode (25)";
    lightTabBtn.appendChild(lightLabel);

    const darkTabBtn = document.createElement("button");
    darkTabBtn.type = "button";
    darkTabBtn.className = "theme-tab-btn";
    darkTabBtn.setAttribute("data-theme-tab", "dark");
    darkTabBtn.appendChild(createSvgIcon("moon"));
    const darkLabel = document.createElement("span");
    darkLabel.textContent = "Dark Mode (25)";
    darkTabBtn.appendChild(darkLabel);

    modeTabs.appendChild(lightTabBtn);
    modeTabs.appendChild(darkTabBtn);

    const rightControls = document.createElement("div");
    rightControls.className = "theme-search-reset";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "form-control theme-search-input";
    searchInput.placeholder = "Search 50 themes (e.g. Lavender, Ocean, Midnight)…";
    searchInput.setAttribute("aria-label", "Search color themes");

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-secondary btn-sm";
    resetBtn.textContent = "Reset Default";

    rightControls.appendChild(searchInput);
    rightControls.appendChild(resetBtn);

    controls.appendChild(modeTabs);
    controls.appendChild(rightControls);

    // Grid Body
    const body = document.createElement("div");
    body.className = "theme-modal-body";

    const grid = document.createElement("div");
    grid.className = "theme-grid";

    const emptyMsg = document.createElement("p");
    emptyMsg.className = "theme-empty-msg";
    emptyMsg.textContent = "No color themes match your search.";
    emptyMsg.hidden = true;

    body.appendChild(grid);
    body.appendChild(emptyMsg);

    dialog.appendChild(header);
    dialog.appendChild(controls);
    dialog.appendChild(body);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    let viewingTab = getSavedState().mode;

    function renderGrid() {
      const state = getSavedState();
      const query = searchInput.value.trim().toLowerCase();
      const list = viewingTab === "light" ? LIGHT_THEMES : DARK_THEMES;
      const filtered = list.filter(function (theme) {
        if (!query) return true;
        return (
          theme.name.toLowerCase().indexOf(query) !== -1 ||
          theme.subtitle.toLowerCase().indexOf(query) !== -1
        );
      });

      lightTabBtn.classList.toggle("is-active", viewingTab === "light");
      lightTabBtn.setAttribute(
        "aria-selected",
        viewingTab === "light" ? "true" : "false"
      );
      darkTabBtn.classList.toggle("is-active", viewingTab === "dark");
      darkTabBtn.setAttribute(
        "aria-selected",
        viewingTab === "dark" ? "true" : "false"
      );

      activeSummary.textContent =
        "Active: " +
        state.activeTheme.name +
        " (" +
        (state.mode === "light" ? "Light Mode" : "Dark Mode") +
        ")";

      while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
      }

      emptyMsg.hidden = filtered.length > 0;

      filtered.forEach(function (theme, index) {
        const isCurrent = state.activeTheme.id === theme.id;
        const cardBtn = document.createElement("button");
        cardBtn.type = "button";
        cardBtn.className = "theme-swatch-card" + (isCurrent ? " is-selected" : "");
        cardBtn.setAttribute("data-theme-choice", theme.id);
        cardBtn.setAttribute("aria-pressed", isCurrent ? "true" : "false");

        const topRow = document.createElement("div");
        topRow.className = "theme-swatch-top";

        const dots = document.createElement("div");
        dots.className = "theme-swatch-dots";
        theme.swatches.forEach(function (hex) {
          const dot = document.createElement("span");
          dot.className = "theme-swatch-dot";
          dot.style.backgroundColor = hex;
          dots.appendChild(dot);
        });

        topRow.appendChild(dots);

        if (isCurrent) {
          const checkWrap = document.createElement("span");
          checkWrap.className = "theme-active-badge";
          checkWrap.appendChild(createSvgIcon("check"));
          const activeText = document.createElement("span");
          activeText.textContent = "Active";
          checkWrap.appendChild(activeText);
          topRow.appendChild(checkWrap);
        } else {
          const numBadge = document.createElement("span");
          numBadge.className = "theme-num-badge tabular-nums";
          numBadge.textContent = "#" + (index + 1);
          topRow.appendChild(numBadge);
        }

        const nameEl = document.createElement("span");
        nameEl.className = "theme-card-name";
        nameEl.textContent = theme.name;

        const descEl = document.createElement("span");
        descEl.className = "theme-card-desc";
        descEl.textContent = theme.subtitle;

        cardBtn.appendChild(topRow);
        cardBtn.appendChild(nameEl);
        cardBtn.appendChild(descEl);

        cardBtn.addEventListener("click", function () {
          selectTheme(theme.id, true);
          renderGrid();
        });

        grid.appendChild(cardBtn);
      });
    }

    function openModal() {
      lastFocusedEl = document.activeElement;
      viewingTab = getSavedState().mode;
      searchInput.value = "";
      renderGrid();
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    lightTabBtn.addEventListener("click", function () {
      viewingTab = "light";
      setMode("light", true);
      renderGrid();
    });

    darkTabBtn.addEventListener("click", function () {
      viewingTab = "dark";
      setMode("dark", true);
      renderGrid();
    });

    searchInput.addEventListener("input", renderGrid);

    resetBtn.addEventListener("click", function () {
      const state = resetThemes();
      viewingTab = state.mode;
      searchInput.value = "";
      renderGrid();
    });

    closeBtn.addEventListener("click", closeModal);

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !backdrop.hidden) {
        closeModal();
      }
    });

    modalEls = {
      open: openModal,
      close: closeModal,
      refresh: renderGrid,
      backdrop: backdrop
    };

    return modalEls;
  }

  function syncThemeControls() {
    const state = getSavedState();
    const isLight = state.mode === "light";

    // Sync segmented Sun/Moon controls in header & mobile drawer
    document.querySelectorAll("[data-mode-switch]").forEach(function (btn) {
      const targetMode = btn.getAttribute("data-mode-switch");
      const active = targetMode === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Update any quick single toggle labels/titles if present
    const singleToggle = document.getElementById("themeToggleBtn");
    if (singleToggle) {
      singleToggle.setAttribute(
        "title",
        isLight
          ? "Light Mode (" + state.activeTheme.name + ") — Switch to Dark Mode"
          : "Dark Mode (" + state.activeTheme.name + ") — Switch to Light Mode"
      );
    }

    if (modalEls && !modalEls.backdrop.hidden) {
      modalEls.refresh();
    }
  }

  function initThemeUI() {
    document.querySelectorAll("[data-mode-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-mode-switch");
        setMode(target, true);
      });
    });

    const singleToggle = document.getElementById("themeToggleBtn");
    if (singleToggle && !singleToggle.hasAttribute("data-mode-switch")) {
      singleToggle.addEventListener("click", function () {
        toggleMode();
      });
    }

    document
      .querySelectorAll("[data-open-theme-settings]")
      .forEach(function (trigger) {
        trigger.addEventListener("click", function (event) {
          event.preventDefault();
          const modal = buildThemeSettingsModal();
          modal.open();
        });
      });

    syncThemeControls();
  }

  window.BookMyShowcaseTheme = {
    LIGHT_THEMES: LIGHT_THEMES,
    DARK_THEMES: DARK_THEMES,
    getState: getSavedState,
    setMode: setMode,
    toggleMode: toggleMode,
    selectTheme: selectTheme,
    resetThemes: resetThemes,
    openSettings: function () {
      buildThemeSettingsModal().open();
    }
  };

  document.addEventListener("DOMContentLoaded", initThemeUI);
})();
