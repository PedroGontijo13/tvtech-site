---
name: TVTech
description: A rainy 2070 neon city you scroll down into, with the sales funnel playable on the way.
colors:
  void-navy: "#0a0a0f"
  panel-navy: "#12121a"
  raised-indigo: "#1c1c2e"
  terminal-black: "#050508"
  fog-violet: "#0d0b22"
  rule-slate: "#2a2a3a"
  signal-white: "#e0e0e0"
  muted-steel: "#9aa3b2"
  neon-green: "#00ff88"
  neon-magenta: "#ff2bd6"
  neon-cyan: "#22d3ee"
  sign-amber: "#ff9a3c"
  alert-red: "#ff3366"
  scrollbar-moss: "#1f3d2f"
typography:
  display:
    fontFamily: "Orbitron, Share Tech Mono, monospace"
    fontSize: "clamp(30px, 5vw, 72px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Orbitron, Share Tech Mono, monospace"
    fontSize: "clamp(30px, 5vw, 60px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "0.04em"
  sign:
    fontFamily: "Orbitron, Share Tech Mono, monospace"
    fontSize: "clamp(26px, 5.4vw, 68px)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "0.03em"
  title:
    fontFamily: "Orbitron, Share Tech Mono, monospace"
    fontSize: "clamp(26px, 4vw, 46px)"
    fontWeight: 900
    lineHeight: 1.05
  body:
    fontFamily: "JetBrains Mono, Fira Code, Consolas, monospace"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Share Tech Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.18em"
rounded:
  none: "0px"
  dot: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "96px"
  xl: "144px"
components:
  button-primary:
    backgroundColor: "{colors.neon-green}"
    textColor: "{colors.void-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
  button-outline-hover:
    textColor: "{colors.neon-cyan}"
  chip-command:
    backgroundColor: "transparent"
    textColor: "{colors.neon-cyan}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  chip-command-hover:
    backgroundColor: "{colors.neon-cyan}"
    textColor: "{colors.void-navy}"
  card-panel:
    backgroundColor: "{colors.panel-navy}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.none}"
  terminal:
    backgroundColor: "{colors.terminal-black}"
    textColor: "{colors.neon-green}"
    rounded: "{rounded.none}"
  header:
    backgroundColor: "{colors.void-navy}"
    textColor: "{colors.muted-steel}"
    height: "69px"
---

# Design System: TVTech

## Overview

**Creative North Star: "The Descent"**

The page is one fall into a rainy low-fi city in 2070. A WebGL city stays fixed behind everything while the camera drops from the sky to the street as the visitor scrolls. Every section is something standing in that city: a mock client site, a row of neon signs, billboards, a terminal. Light comes from the city (sign colours tint the buildings), not from glow boxes on the interface. Surfaces are dark, flat and chamfered; colour is rationed to three neons.

Density is generous and large-scale. Headlines are billboard-sized Orbitron in capitals, body is monospace, and nothing is a same-size card grid. Each section is interactive in its own way (flip, hover, tilt, type), and each one speaks to the city by dispatching its colour.

The world comes from the owner's "Cyberpunk Glitch" system (ds/). The build keeps its palette, chamfers, scanlines and fonts and drops its habit of putting glow on UI chrome in favour of glow on type and signs.

**Key Characteristics:**
- Fixed full-bleed city canvas; all content sits over it on dark scrims.
- Chamfered 10px/6px corners, never rounded.
- Orbitron 900 caps for every heading, mono for everything read.
- Three neon light sources (green leads, magenta, cyan), amber only as one sign colour.
- Scanline overlay over the whole viewport; glitch text-shadow on the hero headline only.
- Headings stand alone: no kicker, eyebrow or number above any heading.

## Colors

A near-black navy ground with one lead neon and two supporting light sources. Neon appears as text, rules and sign colour, rarely as large fills.

### Primary
- **Neon Green** (#00ff88): the lead. Section headings (h2), primary button fill, links, focus-adjacent accents, terminal output, selection, caret, scrollbar thumb on hover, header logo border.

### Secondary
- **Neon Magenta** (#ff2bd6): the second light source. Custom-software sign, Jota billboard, the "In conversation" demo tint, lead card border in the CRM, hero glitch fringe. Tailwind's `accentSecondary` is still the older #ff00ff (see drift); use #ff2bd6.
- **Neon Cyan** (#22d3ee): the third light source. Focus ring, command chips, outline button hover, footer column labels, terminal prompt, demo site tint, Health-plan billboard. Tailwind's `accentTertiary` is still #00d4ff (see drift); use #22d3ee.

### Tertiary
- **Sign Amber** (#ff9a3c): used once, as the "AI agents & chatbots" sign colour. Not a UI colour.

### Neutral
- **Void Navy** (#0a0a0f): page ground, header, button text on neon fills, scrim base.
- **Panel Navy** (#12121a): demo cards (site, CRM, WhatsApp).
- **Raised Indigo** (#1c1c2e): bot message bubbles and CRM lead cards.
- **Terminal Black** (#050508): terminal body at 95% opacity.
- **Fog Violet** (#0d0b22): the city's fog colour in the scene, so the street dissolves into violet, not black.
- **Rule Slate** (#2a2a3a): hairline borders on cards, header, footer, inputs.
- **Signal White** (#e0e0e0): body text, usually at /90, /80, /70 or /60 opacity for hierarchy.
- **Muted Steel** (#9aa3b2): nav links at rest.
- **Alert Red** (#ff3366): terminal errors and the first window dot in the mock browser.
- **Scrollbar Moss** (#1f3d2f): scrollbar thumb at rest.

### Named Rules
**The City Is The Light Rule.** Neon colour is delivered to the city through `city:tint`, not smeared onto panels. A section that owns a colour (sign, billboard, demo state) must tint the city while hovered, focused or active, and clear it on leave or blur.

**The Green Leads Rule.** Green is the only colour on h2 headings and the only primary-button fill. Magenta and cyan never replace it for those roles.

## Typography

**Display Font:** Orbitron (700/900, fallback Share Tech Mono, monospace)
**Body Font:** JetBrains Mono (400/500/700, fallback Fira Code, Consolas, monospace); this is the body default.
**Label/Mono Font:** Share Tech Mono (400)

**Character:** Orbitron is the sign-painter: wide, geometric, always uppercase and black weight. The two monos are the terminal underneath, a technical voice for every sentence a person reads.

### Hierarchy
- **Display** (900, clamp(30px, 5vw, 72px), 1.02, +0.02em, uppercase): the hero h1 only, with the glitch text-shadow animation and a trailing green underscore.
- **Headline** (900, clamp(30px, 5vw, 60px), 1.02, +0.04em, uppercase, green): every h2, with a `0 2px 16px #000` text-shadow for legibility over the city.
- **Sign** (900, clamp(26px, 5.4vw, 68px), 1.05, +0.03em, uppercase): service names; at rest in the colour mixed 74% toward the ground, active at full colour with a glow and a one-shot flicker. Billboard titles use the same face at clamp(36px, 6.5vw, 84px) as outlined (2px stroke) type that fills on hover.
- **Title** (900, clamp(26px, 4vw, 46px), 1.05, uppercase): the mock client site's headline inside the demo.
- **Body** (400, 16px, 1.7, JetBrains Mono): paragraphs at 52 to 58ch, foreground at 85 to 90 percent; lead paragraph in the hero is 18px.
- **Label** (Share Tech Mono, 12 to 15px): nav at 12px with +0.18em uppercase tracking, chips and meta lines at 12 to 14px, terminal at 15px.
- **Button text** (Orbitron 700, 14px, +0.1em, uppercase) on the primary buttons in Contact and the demo; the shared `ButtonLink` inherits body mono at 14px bold with the same tracking.

### Named Rules
**The Capitals Rule.** Orbitron is only ever uppercase and weight 700 or 900. Sentence case belongs to the monos.

**The Standalone Heading Rule.** No kicker, eyebrow, numbered label or small caps line sits above a heading. The heading opens the section by itself.

## Layout

One centred column, `max-w-6xl` (1152px) with 24px side padding. Sections are separated by large vertical space (96px on mobile, 144px from `md`), not dividers. The hero is a minimum-100svh section, text bottom-aligned on phones and centred from `md`. Two-column splits are asymmetric: demo 1.4fr to 1fr, terminal 1.3fr to 1fr, billboard 1.5fr to 1fr. Billboards deliberately vary in width (100%, 84% right-aligned, 70%). Breakpoints are Tailwind defaults; `md` (768px) is the main switch (header nav, hero alignment, billboard plate) and `lg` the demo and terminal split.

Anything with text over the city sits on a dark scrim: the hero uses a left-to-right gradient (rgba(10,10,15,.86) to transparent), the service list a 90deg gradient (.84 to .2), demo intro and notes use `bg-background/70` to `/90`, the contact copy `bg-background/75`. Expanded service copy sits on `bg-background/80`.

The header is sticky, opaque Void Navy with a bottom Rule Slate hairline (no blur, no transparency). On phones it collapses to a 40px chamfered menu button and a drawer that animates max-height over 300ms.

## Elevation & Depth

Depth is atmospheric, not stacked. The city supplies depth (fog, parallax descent); the interface is flat, bordered and chamfered. Shadows exist only as neon glow with zero offset, and mostly on type: `text-shadow` for glitch fringes, flicker and legibility halos. The five `neon-*` box-shadow tokens are defined, with `neon-lg` used on the primary button and `neon-tertiary` on outline hover.

### Shadow Vocabulary
- **Neon (small and default)** (`0 0 5px #00ff88, 0 0 10px rgba(0,255,136,.25)`): header logo mark.
- **Neon large** (`0 0 10px #00ff88, 0 0 20px rgba(0,255,136,.38), 0 0 40px rgba(0,255,136,.19)`): primary button; header CTA on hover.
- **Neon tertiary** (`0 0 5px #00d4ff, 0 0 20px rgba(0,212,255,.38)`): outline button hover.
- **Legibility halo** (`text-shadow: 0 2px 16px #000`): h2 over the city.
- **Glitch fringe** (`-2px 0 #ff00ff, 2px 0 #00d4ff` shifting to +-4px at 92 to 96 percent of a 6s loop): hero h1 only.
- **Hint pulse** (`0 0 0 14px rgba(0,255,136,0)` expanding ring): defined keyframe for call-to-action hints.

### Named Rules
**The No Offset Shadow Rule.** Shadows have zero offset and are glow only. There is no hard drop shadow anywhere.

**The Hairline Over Fill Rule.** Panels are separated from the city by a 1px Rule Slate border plus a dark fill, never by elevation.

## Shapes

Every panel, button and chip is cut with a 45-degree chamfer through `clip-path`: 10px (`chamfer`) for panels, billboards and the terminal, 6px (`chamfer-sm`) for buttons, chips and the logo mark. Radius is zero. The only circles are the three mock-browser dots and the typing dots. Because clip-path crops borders, a border on a chamfered element is cut at the corners, which is intended. Corner brackets (`corner-tl/tr/bl/br`, 10px, 2px green) are defined as utilities. Billboards add hardware: two 6px mounting posts under the frame and a 3px lit bar on top, plus an emissive stack plate (diagonal hatch plus radial glow in the billboard colour).

A 32px green grid (6 percent alpha) under the canvas is the no-WebGL fallback ground. A repeating 2px/4px scanline (black at 10 percent) is fixed over the entire viewport at z-50.

## Components

### Buttons
- **Shape:** 6px chamfer, 16px by 32px padding, 14px bold uppercase, +0.1em tracking.
- **Primary** (`default`): Neon Green fill, Void Navy text, neon-lg glow; hover brightens and lifts 1px (2px in the demo and contact variants).
- **Outline:** 1px Rule Slate border, white text; hover turns border and text cyan and adds the cyan glow.
- **Secondary:** 2px cyan border, cyan text, fills cyan on hover (defined but not used in the page).
- **Header CTA:** 2px green border, green text, fills green on hover with neon-lg.

### Chips
Command and answer chips: 1px cyan border, cyan label text (Share Tech Mono 12px), 6px chamfer, 12px by 6px padding. Hover inverts to a cyan fill with navy text.

### Cards / Containers
Demo panels are 10px chamfer, Panel Navy fill, 1px Rule Slate border, 500px tall, with an 80%-navy title bar and a bottom hairline. Inner CRM columns are square with a Rule Slate border, turning green when the deal is won. Lead and message objects stay square. There are no nested card grids.

### Inputs / Fields
Square, Void Navy fill, 1px Rule Slate border, 14px text, 40% white placeholder, 50% opacity when disabled. The terminal input is borderless and transparent on the terminal body with a green caret. Focus is the global 2px cyan outline offset 3px (`:focus-visible`).

### Navigation
Header: chamfered 30px "TV" mark with 2px green border and neon glow, "TVTECH" in Orbitron bold; links in Share Tech Mono 12px uppercase +0.18em tracking, Muted Steel at rest, green on hover. Footer repeats the mark, with cyan 12px column labels and 13px links at 70 percent white.

### Neon Sign Index (Services)
A vertical list separated by 10 percent white hairlines. Each name is a Sign-size Orbitron line in its own colour. Hover (mouse), focus or click activates it: the name goes to full colour with a glow and a 3.2s flicker, the description expands from 0fr to 1fr over 500ms (`cubic-bezier(.16,1,.3,1)`), and the city is tinted. Pointer leave or blur clears the tint.

### Funnel Demo
A card flips 180 degrees on Y over 900ms from the mock client site to the CRM when "Request a quote" is clicked. The CRM has three columns (New, In conversation, Won); a lead card drops in with `leadDrop` (700ms). A WhatsApp-style assistant panel types with three bouncing dots, shows answer chips and a free-text field, and closes the chat after two answers. The city tints cyan, then magenta, then green as the lead progresses. All demo data is labelled "illustrative" in the UI.

### Billboards (Work)
Wide chamfered frames with an 85-percent navy fill and a 1px border in the project colour. Title is outlined and fills on hover; the frame tilts up to 2 degrees toward the pointer in 3D perspective; hover or focus tints the city. A looping ticker of stack names runs in a hairline-bordered band and pauses on hover.

### Terminal (Contact)
A 300px log with live-region semantics: green output, white input lines with a cyan `$`, red errors, links underlined. Commands: help, services, work, stack, whoami, contact, clear; history with arrow keys; tap-chips for the main commands. Beside it, a short paragraph on a navy scrim and a primary button.

### City Scene
A fixed three.js canvas (no antialiasing, chunky pixels, FogExp2 in Fog Violet at 0.011 density) with a camera descent tied to scroll, neon signs in the scene (TV_TECH green, LEAD_FLOW magenta, LET'S_TALK cyan), rain, and an event listener for `city:tint` that takes a hex or null. If WebGL is missing it falls back to the grid ground; reduced-motion is read in the scene.

### Motion
Standard transitions are 150 to 300ms; big moves use `cubic-bezier(.16,1,.3,1)`. Keyframes: glitch (6s), neonFlicker, leadDrop, msgIn, typingDot, ticker (28s), fadeUp, floatY, blink, hintPulse. `prefers-reduced-motion` collapses all animation and transition durations to 0.001ms.

## Do's and Don'ts

### Do:
- **Do** tint the city (`tintCity(hex)`) from any new hoverable, focusable or stateful element that owns a colour, and clear it with `tintCity(null)` on leave and blur.
- **Do** put every block of text that sits over the city on a navy scrim (`bg-background` at /70 to /90, or a gradient from .86 to .2 alpha).
- **Do** use the drawn SVG icons in `components/ui/Icons.tsx` (ArrowUpRight, MenuIcon, CloseIcon), `currentColor`-stroked, sized by class.
- **Do** keep the header opaque Void Navy.
- **Do** use only Tailwind opacity steps the installed version generates (3.4.19: every 5% step from 0 to 100, e.g. /85, /65, /35). `/92` and `/96` do not exist and silently produce no CSS. A colour taken from a CSS variable cannot take an opacity modifier (`border-[var(--c)]/45` emits nothing): use `color-mix(in srgb, var(--c) 45%, transparent)` instead.
- **Do** cut panels and buttons with `chamfer` (10px) or `chamfer-sm` (6px).
- **Do** label any synthetic data in the UI as illustrative.

### Don't:
- **Don't** put a kicker, eyebrow, number or tag line above a heading.
- **Don't** use glyph or emoji characters as icons (the old `font-heading` glyph button pattern is gone).
- **Don't** use rounded corners or hard offset shadows; glow only, zero offset.
- **Don't** put an unscrimmed paragraph over the canvas.
- **Don't** make the header translucent or blurred.
- **Don't** build same-size card grids, stat rows or numbered sections; vary widths and scale as the billboards do.
- **Don't** use amber as a UI colour; it belongs to one sign.
