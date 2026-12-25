import type { SiteConfig } from "@ragab/content-schema";

/** Site identity */
export const site: SiteConfig = {
  name: "Ahmed Ragab",
  role: "Software Engineer",
  location: "Egypt",
  status: "Available",
  bio: [
    "I build AI-integrated developer tools and fast, honest systems.",
    "Fullstack engineer at Foodics — 7+ years in software",
  ],
  stack: [
    "languages   typescript · go · rust · php",
    "frontend    react · next · astro · vue · nuxt · solidjs · tailwind · storybook",
    "backend     node · bun · hono · laravel · directus · postgres · mysql · redis",
    "ai          mcp · coding agents · llm tooling",
    "infra       docker · cloudflare",
  ],
  contact: {
    email: "hi@ragab.dev",
    github: "github.com/ahmedragab20",
    twitter: "x.com/___rgbx",
    linkedin: "linkedin.com/in/ahmed-ragab-bb75541b3",
  },
  founders: "https://business.ragab.dev",
  experience: [
    {
      role: "Full-stack engineer",
      org: "Foodics Pay",
      period: "2024 to now",
      note: "Payments, restaurant management and financial services.",
    },
    {
      role: "Senior frontend engineer",
      org: "BuildScan",
      note: "Moving construction workflows off paper.",
    },
    {
      role: "Frontend engineer",
      org: "Abwaab",
      note: "An ed-tech platform for students across MENA.",
    },
    {
      role: "Senior frontend developer",
      org: "Jetorder",
      note: "Online ordering for shops.",
    },
  ],
  projects: [
    {
      name: "sawt",
      description:
        "Open source Mac dictation app. Hold Option, talk, and it types what you meant. Nine speech models, all running on your Mac.",
      url: "https://github.com/ahmedragab20/sawt",
      tech: ["swift", "rust", "macos", "speech"],
    },
    {
      name: "gx-ui",
      description:
        "A client's design system and UI library, built in full: 89 components, Arabic and English, light and dark. Closed source, open to try.",
      url: "https://gx-ui.ragab.dev",
      tech: ["react", "react aria", "stylex", "rtl"],
    },
    {
      name: "roto",
      description:
        "Native, local-only macOS menu bar agent — window layout, focus, app hotkeys, clipboard history, emoji picker. Swift/AppKit, ~10 MB, no Electron.",
      url: "https://github.com/ahmedragab20/roto",
      tech: ["swift", "appkit", "macos", "native"],
    },
    {
      name: "diffing",
      description:
        "Local-first code review + planning tool — human ↔ AI realtime. Web UI, inline comments, plan review, MCP server (55 tools), Rust TUI.",
      url: "https://github.com/ahmedragab20/diffing",
      tech: ["typescript", "rust", "node", "mcp", "cli"],
    },
    {
      name: "ragab.dev",
      description:
        "This site — a keyboard you can press, with the terminal still at /terminal. Astro + React islands, 66-palette token theme engine, Cloudflare edge.",
      url: "https://ragab.dev",
      tech: ["astro", "react", "cloudflare"],
    },
    {
      name: "vue-use-state",
      description:
        "Elevate a reactive variable to global scope shared across a Vue app — tiny, composable state.",
      url: "https://github.com/ahmedragab20/vue-use-state",
      tech: ["vue", "typescript"],
    },
    {
      name: "leptos-axum-tailwind",
      description: "Starter template for Axum + Leptos + Tailwind — full-stack Rust web apps.",
      url: "https://github.com/ahmedragab20/leptos-axum-tailwind",
      tech: ["rust", "leptos", "axum", "tailwind"],
    },
  ],
  tools: [
    {
      name: "macOS",
      category: "os",
      tagline: "daily driver — silicon, native apps, fast terminal I/O",
      url: "https://www.apple.com/macos/",
    },
    {
      name: "Rex",
      category: "terminal",
      tagline: "terminal with a multiplexer built in — sessions keep running after you close it",
      url: "https://www.superlogical.com/rex/download",
      tech: ["macos", "libghostty", "terminal"],
    },
    {
      name: "neovim",
      category: "editor",
      tagline: "my editor — lazy.nvim config, lua, keyboard-driven",
      url: "https://github.com/ahmedragab20/nvim-config",
      tech: ["lua", "neovim", "lazy.nvim"],
    },
    {
      name: "pi",
      category: "agent",
      tagline: "the coding agent harness this site is built with — my ~/.pi setup",
      url: "https://github.com/ahmedragab20/pi",
      tech: ["typescript", "cli", "mcp", "diffing"],
      note: [
        "how diffing is wired in",
        "plan   · implementation plans get human approval before any code",
        "review · every change set opens a review UI with inline comments",
        "finish · human handoff → agent applies the requested edits",
        "mcp    · 55-tool diffing server — the review loop is core, not an add-on",
      ],
    },
  ],
};
