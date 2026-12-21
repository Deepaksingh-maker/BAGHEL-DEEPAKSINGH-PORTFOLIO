---
name: DEEPAK SINGH — Kinetic Monochrome Portfolio
description: Pitch-black editorial developer showcase with kinetic PORTFOLIO-to-DEEPAK-SINGH morphing hero, education overview, opposing tech marquees, alternating 11-project showcase, and interactive LED dot-matrix physics canvas.
colors:
  obsidian-ground: "#000000"
  card-obsidian: "#09090b"
  elevated-surface: "#111114"
  signal-vermilion: "#ff3b1d"
  signal-vermilion-hover: "#ff5238"
  bone-white: "#ffffff"
  zinc-secondary: "#a1a1aa"
  zinc-muted: "#71717a"
  hairline-border: "rgba(255, 255, 255, 0.12)"
  light-ground: "#f4f4f1"
  light-elevated: "#ecece6"
  light-track: "#e9e9e3"
  light-ink: "#09090b"
  light-ink-secondary: "#18181b"
  light-ink-tertiary: "#27272a"
  light-ink-muted: "#52525b"
  light-vermilion: "#d9260a"
  light-selection: "rgba(217, 38, 10, 0.22)"
  light-backdrop: "rgba(20, 20, 24, 0.45)"
  light-header: "rgba(244, 244, 241, 0.88)"
  light-border: "rgba(9, 9, 11, 0.14)"
  light-divider: "rgba(9, 9, 11, 0.12)"
  light-tint-soft: "rgba(9, 9, 11, 0.05)"
  light-tint-active: "rgba(9, 9, 11, 0.09)"
  emerald-ground: "#030906"
  emerald-card: "#07130d"
  emerald-elevated: "#0b1c14"
  emerald-header: "rgba(3, 9, 6, 0.85)"
  emerald-accent: "#10b981"
  emerald-accent-hover: "#34d399"
  emerald-ink-inverse: "#02140c"
  emerald-ink: "#ecfdf5"
  cobalt-ground: "#030712"
  cobalt-card: "#091122"
  cobalt-elevated: "#0f1930"
  cobalt-header: "rgba(3, 7, 18, 0.86)"
  cobalt-accent: "#2563eb"
  cobalt-accent-bright: "#3b82f6"
  cobalt-accent-hover: "#60a5fa"
  cobalt-ink: "#f8fafc"
typography:
  display:
    fontFamily: "\"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 11.5vw, 9.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "\"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  title:
    fontFamily: "\"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.18em"
rounded:
  md: "8px"
  lg: "16px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal-vermilion}"
    textColor: "{colors.bone-white}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-vermilion-hover}"
  button-bone:
    backgroundColor: "{colors.bone-white}"
    textColor: "{colors.obsidian-ground}"
    rounded: "{rounded.full}"
    padding: "10px 22px"
---

# Design System: DEEPAK SINGH — Kinetic Monochrome Portfolio

## Overview

**Creative North Star: "Nothing-Monochrome Kinetic Showcase"**

Built to match the user's reference reel, this portfolio operates on a pure obsidian black canvas anchored by crisp bone-white display typography, subtle analog film grain, hairline dividers, and deliberate Signal Vermilion (`signal-vermilion`) accents.

The page paces between dramatic high-scale editorial statements (`DEEPAK SINGH`, `Intro`, `EDUCATION`, `WHAT I CAN DO`, `FEATURED ENGINEERING`, `LET'S BUILD INTELLIGENT SYSTEMS.`) and kinetic interactive moments—the dropping-dot character-morph opener (`PORTFOLIO` to `DEEPAK SINGH`), dual opposing stack marquees, alternating browser-framed project plates for all 11 live apps, and the physics-scattering LED dot-matrix `AI THAT SHIPS` canvas.

**Key Characteristics:**
- Pure `#000000` obsidian ground with `#09090b` hairline-framed showcase cards.
- Signal Vermilion (`signal-vermilion`) reserved for active navigation (`CONTACT`), `LIVE DEMO` actions, status dots, and pixel-scatter energy flashes.
- Self-hosted `Hanken Grotesk` bold uppercase display paired with `JetBrains Mono` labels and tabular indices.

## Colors

### Primary
- **Signal Vermilion** (`signal-vermilion`): Active `CONTACT` nav item, `LIVE DEMO` pill buttons, `BREAK IT IF YOU CAN` label, status dots, and LED scatter impact flashes.
- **Signal Vermilion Hover** (`signal-vermilion-hover`): Hover state for primary red-orange buttons.

### Neutral
- **Obsidian Ground** (`obsidian-ground`): Root canvas across every section.
- **Card Obsidian / Elevated Surface** (`card-obsidian`, `elevated-surface`): Framed bio card, browser-bezel project showcase frames, and specification modal.
- **Bone White** (`bone-white`): Primary display headings, hero portrait rim highlights, and high-contrast pill buttons.
- **Zinc Secondary / Muted** (`zinc-secondary`, `zinc-muted`): Body copy, descriptions, and tabular index metadata.
- **Hairline Border** (`hairline-border`): Crisp 1px section dividers and card borders.

## Typography

**Display Font:** Hanken Grotesk (self-hosted variable `400–700`)
**Body Font:** Hanken Grotesk (self-hosted variable `400–700`)
**Label/Mono Font:** JetBrains Mono (self-hosted variable `400–700`, tabular-nums enabled)

## Layout

Fixed `64px` translucent obsidian top bar above full-width stacked editorial sections (`max-w-[1320px]` inner container): `KineticHero` -> `IntroSection` -> `EducationSection` -> `CapabilitiesMarquee` -> `FeaturedEngineering` (alternating 2-column showcase rows for all 11 projects) -> `DotMatrixBreaker` -> `EditorialContact`.

## Elevation & Depth

Depth relies on crisp hairline borders (`1px solid rgba(255, 255, 255, 0.12)`), tonal separation between `#000000` and `#09090b`, grayscale rim-lit portrait layering, and browser-bezel framing rather than drop shadows.

## Shapes

Pill-first controls (`9999px` full radius on buttons, filter tabs, and tech marquee chips) contrasted against `16px` (`lg`) radius showcase frames and `8px` (`md`) form inputs.

## Do's and Don'ts

### Do:
- **Do** preserve pure `#000000` ground and high-contrast `#ffffff` display typography.
- **Do** keep Signal Vermilion (`#ff3b1d`) focused on primary actions, active markers, and kinetic impact flashes.
- **Do** support `prefers-reduced-motion` across hero morphs, marquee animations, and the dot-matrix canvas.

### Don't:
- **Don't** introduce neon cyan/blue gradients or bright light-mode backgrounds.
- **Don't** hide any of the 11 live project links behind extra clicks.
