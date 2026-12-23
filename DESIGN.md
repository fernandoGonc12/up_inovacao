---
name: "UP Inovação Tecnológica — Atlas Arquitetônico UP"
description: "An architectural monograph design system for Brazilian bespoke software engineering, pairing deep-navy photographic depth with sunlit mineral paper, hairline grids, and disciplined UP cobalt."
colors:
  cobalt: "#1D5BFF"
  cobalt-deep: "#1443C7"
  cobalt-soft: "#E8F0FF"
  cobalt-border: "#C3D7FF"
  whatsapp: "#15803D"
  whatsapp-hover: "#116831"
  mineral-paper: "#F5F6F8"
  plate-white: "#FFFFFF"
  blueprint-tint: "#EDF2FA"
  navy-midnight: "#07132B"
  navy-structural: "#0E234B"
  ink-primary: "#0A1833"
  ink-secondary: "#3E4F6B"
  ink-muted: "#556782"
  ink-on-dark: "#F8FAFF"
  ink-on-dark-muted: "#DCE8FF"
  ink-on-dark-soft: "#E2EEFF"
  line-subtle: "#DFE5EF"
  line-strong: "#C5D0E2"
  line-on-dark: "rgba(214, 231, 255, 0.18)"
typography:
  display:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(2.65rem, 11vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(2rem, 7.6vw, 3.35rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Manrope", system-ui, -apple-system, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: '"Manrope", system-ui, -apple-system, sans-serif'
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "22px"
  pill: "999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "44px"
  card-pad: "20px"
  section-sm: "56px"
  section-md: "72px"
  section-lg: "92px"
components:
  button-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.plate-white}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.plate-white}"
  button-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.plate-white}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-cobalt-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.plate-white}"
  button-light:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.navy-midnight}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-light-hover:
    backgroundColor: "{colors.cobalt-soft}"
    textColor: "{colors.navy-midnight}"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-outline-light:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  dock-cta:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.navy-midnight}"
    padding: "16px 24px"
    height: "58px"
  dock-cta-hover:
    backgroundColor: "{colors.cobalt-soft}"
    textColor: "{colors.navy-midnight}"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "8px 15px"
    height: "40px"
  filter-pill-active:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.plate-white}"
  solution-plate:
    backgroundColor: "{colors.mineral-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  site-header-scrolled:
    backgroundColor: "rgba(255, 255, 255, 0.94)"
    textColor: "{colors.ink-primary}"
    height: "68px"
---

# Design System: UP Inovação Tecnológica

## Overview

**Creative North Star: "Atlas Arquitetônico UP"**

Atlas Arquitetônico UP translates the spatial contrast, hairline discipline, and editorial calm of a modern architectural monograph into bespoke Brazilian software engineering. Every page opens with an assured deep-navy architectural field—photographic on the flagship home hero and gradient-grounded on service and institutional headers—before stepping into sunlit mineral paper, crisp elevated white plates, and ledger-style typographic lists. The visual register communicates fixed-scope reliability, structural clarity, and zero vendor lock-in without resorting to ornamental tech tropes.

Density is calibrated for operational decision-makers: generous vertical breathing room surrounds large, tightly tracked display headlines while technical commitments (sprint cadence, delivery windows, code ownership) sit inside structured, scannable specification cells and ruled ledgers. The system explicitly rejects glowing dark-slate SaaS templates, neon gradients, generic B2B icon-card grids, eyebrow kickers above headings, and modal friction. Motion stays restrained and architectural, anchored on a single fast ease-out curve with full respect for `prefers-reduced-motion`.

**Key Characteristics:**
- High-contrast two-register architecture pairing deep midnight-navy hero and closing bands with sunlit mineral-paper and white editorial sections.
- Navy-tinted neutral ink and rule hierarchy throughout—never flat black or neutral gray.
- Expressive self-hosted `Bricolage Grotesque` display typography paired with geometric-humanist `Manrope` body copy and tabular numerals for timeframes and indices.
- Structural `1px` blueprint hairlines and flat tonal layering at rest, reserving ambient shadows for hover lift and floating controls.
- Full-bleed interactive Hero Specification Dock uniting live scope selection with a crisp solid-white conversion block.
- Photography shows real Brazilian SME operations (warehouse, office, meetings, code on screen, cattle for Fehu), sourced from Pexels and listed in `images/CREDITOS.md`. No AI-generated architecture or abstract objects; never stock people on the Sobre page, where they would read as the UP team.

## Colors

A disciplined architectural palette built on deep midnight navy and sunlit mineral paper, punctuated by high-clarity UP cobalt for technical emphasis and a single dedicated forest green reserved exclusively for direct WhatsApp actions.

### Primary
- **UP Cobalt** (`#1D5BFF`): Primary brand accent used for italic editorial emphasis, ledger icons, sequential process numbers, active button hover fills, text selection, caret color, and keyboard focus rings.
- **Deep Cobalt** (`#1443C7`): Darkened interactive state for cobalt buttons, inline legal and contact links, active gallery titles, and high-contrast pill text on soft cobalt washes.
- **Cobalt Wash** (`#E8F0FF`): Tinted surface fill for solution timeframe badges and hover fills on white light buttons and the hero dock CTA.
- **Cobalt Hairline** (`#C3D7FF`): Subtle accent border used on tinted strategic bands, callout panels, and solution plate hover edges.

### Secondary
- **WhatsApp Forest Green** (`#15803D`): Functional channel accent reserved strictly for the floating WhatsApp action button and dedicated WhatsApp button variants.
- **Deep WhatsApp Green** (`#116831`): Hover fill state for WhatsApp conversion triggers.

### Neutral
- **Mineral Paper** (`#F5F6F8`): Primary light page canvas, scrollbar track, filter bar container, and solution plate background on white bands.
- **Elevated Plate White** (`#FFFFFF`): Pure white surface for alternating catalog and FAQ bands, mobile navigation drawer, callout panels, founder profile card, contact cards, and high-contrast light CTAs on navy.
- **Cool Blueprint Wash** (`#EDF2FA`): Soft cool-tinted band surface used on internal service pages to highlight comparative investment callouts.
- **Architectural Midnight Navy** (`#07132B`): Primary dark field grounding the home hero, internal page hero gradient origin, site footer, skip link, and translucent navigation/dock surfaces.
- **Deep Structural Navy** (`#0E234B`): Mid-tone structural navy forming the middle stop of internal hero and closing CTA gradients.
- **Deep Navy Ink** (`#0A1833`): Primary body text, headings, primary pill buttons at rest, active filter pills, and scrolled navigation CTA fill.
- **Slate Blueprint Ink** (`#3E4F6B`): Secondary prose color for leads, solution descriptions, ledger copy, FAQ answers, and legal reading paragraphs.
- **Muted Steel Ink** (`#556782`): Supporting metadata color for partner captions, gallery counters, spec-pair labels, and document dates.
- **Starlight White** (`#F8FAFF`): High-luminance primary text on dark navy headers, heroes, footers, and light outline buttons.
- **Ice Blueprint Text** (`#DCE8FF`): Secondary body copy on dark closing CTAs, internal page heroes, and footer columns.
- **Soft Frost Label** (`#E2EEFF`): Supporting metadata color for inline hero meta lines, inactive dock tabs, dock labels, and footer copyright text.
- **Subtle Blueprint Rule** (`#DFE5EF`): Default `1px` divider separating horizontal ledger rows, FAQ items, solution plate footers, and light section boundaries.
- **Structural Rule** (`#C5D0E2`): Stronger `1px` architectural line anchoring top borders of ledgers and FAQ lists, outline button strokes, and scrolled mobile menu toggles.
- **On-Dark Hairline** (`rgba(214, 231, 255, 0.18)`): Translucent `1px` architectural rule dividing hero dock cells, dark header bottom edge, hero media frames, and footer baselines.

### Named Rules
**The Navy-Tinted Ink Rule.** Every neutral ink, rule, and shadow in the system carries a cool navy undertone (`#07132B`–`#556782`, `#C5D0E2`–`#F5F6F8`). Pure `#000000` black and warm or flat neutral grays are never used on surfaces or typography.

**The Two-Register Contrast Rule.** Pages open and close on dark Architectural Midnight Navy (`#07132B`) with solid-white primary CTAs, while all analytical reading and catalog sections live on alternating Mineral Paper (`#F5F6F8`) and Elevated Plate White (`#FFFFFF`) bands. UP Cobalt (`#1D5BFF`) acts as a precise architectural pointer rather than a full-section background flood.

### Frentes da UP
A UP se apresenta em três frentes. A cor identifica a frente e mais nada: o navy, o papel mineral, as fontes e o desenho do logo continuam os mesmos.
- **UP Software** (`#1D5BFF`, = UP Cobalt; soft `#E8F0FF`; sobre navy `#60A5FA`): empresas, ONGs e institutos. ERP, sistemas web, integrações, projetos sociais e consultoria.
- **UP Agro** (`#4D7C0F`, verde-pasto; soft `#EEF5E3`; sobre navy `#A3D977`): consultorias pecuárias e produtores. Fehu e sistemas para o campo.
- **UP IA** (`#7C3AED`; soft `#F1EBFE`; sobre navy `#B9A3FB`): assistentes no WhatsApp, automações e modelos treinados nos dados do cliente.

Uso: `data-front="software|agro|ia"` em um elemento expõe `--front`, `--front-soft` e `--front-on-dark` (ver `styles.css`). A cor aparece em nome da frente, etiqueta (`.front-tag`), marcadores, filtro ativo e indicador do dock — nunca como fundo de seção inteira.

**Logo por frente.** `images/up-logo-software.png`, `images/up-logo-agro.png` e `images/up-logo-ia.png` são o símbolo oficial (`images/up-logo2.png`) com desenho e proporções idênticos: só a cor muda, e muda no símbolo inteiro. Software mantém o azul original do logo (`#007BFF`); Agro e IA usam a cor da frente. Nunca redesenhar nem recolorir só uma parte. O cabeçalho e o rodapé seguem com o logo original.

**The Front Color Rule.** O verde da UP Agro (`#4D7C0F`) é deliberadamente diferente do verde do WhatsApp (`#15803D`), que continua exclusivo das ações de WhatsApp. Toda cor de frente vem sempre acompanhada do nome da frente, para não depender só da cor.

## Typography

**Display Font:** `Bricolage Grotesque` (self-hosted WOFF2 variable font, weights `500`–`800`, fallback `system-ui, -apple-system, sans-serif`)
**Body Font:** `Manrope` (self-hosted WOFF2 variable font, weights `400`–`700`, fallback `system-ui, -apple-system, sans-serif`)

**Character:** `Bricolage Grotesque` delivers expressive, tightly tracked architectural weight with sculpted letterforms that command authority at hero and section scale, while `Manrope` keeps operational copy, specification cells, and legal documentation crisp, even, and effortless to scan.

### Hierarchy
- **Display** (`700`, `clamp(2.65rem, 11vw, 5.4rem)`, line-height `0.96`, tracking `-0.04em`): Flagship home hero `<h1>` ("Software Sob Medida") over the photographic architectural field, balanced with `text-wrap: balance`.
- **Headline** (`600`–`700`, `clamp(2rem, 7.6vw, 3.35rem)` for catalog/process bands up to `clamp(2rem, 8.2vw, 3.85rem)` for the centered editorial statement, line-height `1.04`, tracking `-0.035em`): Major band headings, internal page hero `<h1>` (`clamp(2.1rem, 8vw, 3.6rem)`), and closing CTA headings (`clamp(1.9rem, 7vw, 3.1rem)`).
- **Title** (`600`–`700`, `1.08rem`–`1.5rem`, line-height `1.18`–`1.35`, tracking `-0.025em` to `-0.02em`): Solution plate headings (`1.35rem`), founder name (`1.5rem`), process step titles (`1.2rem`), FAQ summaries (`1.08rem`), and ledger item titles (`1.05rem`).
- **Body** (`400`–`500`, `0.9375rem`–`1.025rem` over `16px` root, line-height `1.62`–`1.78`): Operational explanations, solution descriptions, FAQ answers, and legal prose. Reading measures are constrained to `52ch`–`66ch` on narrative blocks and `72ch` on legal documents.
- **Label** (`600`–`700`, `0.72rem`–`0.875rem`, line-height `1.35`): Navigation links, dock tabs, specification cell labels, solution timeframe tags, filter pills, and gallery counters. Sentence case is preserved—uppercase tracking is never forced onto headings or labels.

### Named Rules
**The Zero-Kicker Heading Rule.** Headings speak directly without small uppercase eyebrows, category tags, or decorative section numbers stacked above them. Hierarchy is established exclusively through `Bricolage Grotesque` scale, tight negative tracking, and band whitespace.

**The Tabular Metric Rule.** Every timeframe, step index (`01`–`05`), gallery counter (`1 / 3`), CNPJ identifier, and specification duration renders with `font-variant-numeric: tabular-nums` so columns and live-updated dock values never jitter horizontally.

## Layout

Atlas Arquitetônico UP is engineered mobile-first from a `390px` baseline and enhances progressively across three structural breakpoints: `640px` (tablet), `900px` (desktop), and `1180px` (wide editorial). All horizontal padding flows from a single responsive gutter (`20px` mobile → `32px` at `640px` → `44px` at `900px`), while the fixed header scales from `68px` to `74px` at `900px`.

Three container tiers govern horizontal measure:
- **Standard Editorial Container** (`max-width: 1240px`): Wraps navigation, hero grids, value split layouts, 2-column solution catalogs, 5-step process ledgers, contact grids, closing CTAs, and the 3-column footer.
- **Narrow Analytical Container** (`max-width: 820px`): Frames FAQs, service detail ledgers, investment callouts, and founder profile bands so single-column scans remain tight and authoritative.
- **Long-Form Reading Container** (`max-width: 72ch`): Dedicated to LGPD privacy policy and terms of use pages (`page-read` mode).
- **Dock Grid Cap** (`max-width: 1440px` at `1180px+`): Allows the full-bleed bottom specification dock to align generously across wide monitors.

Section rhythm scales cleanly from `56px`–`72px` vertical padding on mobile to `88px`–`92px` at `1180px+`. On desktop (`900px+`), complex blocks shift from single-column stacks to asymmetric architectural compositions: `0.92fr 1.18fr` split for value copy plus staggered 3-plate gallery (`1.25fr 0.95fr 0.95fr` with stepped aspect ratios `4/5`, `4/4.2`, and `4/3.6`), `repeat(2, 1fr)` solution grid (collapsing to a focused `780px` single column when filtered), `80px 260px 1fr` process ledger rows, and a 5-track hero dock (`repeat(4, 1fr) 260px`).

### Named Rules
**The Alternating Monograph Band Rule.** Consecutive light sections never share the same background without structural separation: bands alternate between Mineral Paper (`#F5F6F8`), Elevated Plate White (`#FFFFFF`) bounded top and bottom by `1px` Subtle Blueprint Rules (`#DFE5EF`), and occasional Cool Blueprint Wash (`#EDF2FA`) bands bounded by Cobalt Hairlines (`#C3D7FF`).

## Elevation & Depth

Surfaces sit flat by default and establish hierarchy through background tone shifts (`#F5F6F8` vs. `#FFFFFF` vs. `#07132B`) and `1px` architectural hairlines rather than drop shadows. Ambient elevation is reserved for three purposeful situations: framing photographic plates, rewarding pointer hover with a subtle `-1px` to `-3px` vertical lift, and lifting transient or persistent overlays (scrolled header, mobile drawer, floating WhatsApp button) above page content. Over photographic hero fields, frosted translucency (`rgba(7, 19, 43, 0.42)` to `0.84` paired with `backdrop-filter: blur(14px)`–`18px`) anchors chrome without obliterating architectural depth.

### Shadow Vocabulary
- **Card Ambient** (`box-shadow: 0 10px 30px -12px rgba(7, 19, 43, 0.1)`): Grounds photographic gallery plate frames at rest and appears on solution plate hover alongside a Cobalt Hairline border shift.
- **Float Elevation** (`box-shadow: 0 14px 36px -10px rgba(7, 19, 43, 0.22)`): Lifts the floating WhatsApp action button, open mobile navigation drawer, and internal page hero photographic frames.
- **Scrolled Header Hairline** (`box-shadow: 0 4px 20px -10px rgba(7, 19, 43, 0.14)`): Separates the frosted white scrolled header (`rgba(255, 255, 255, 0.94)`) from light content passing underneath.
- **Primary Button Hover Glow** (`box-shadow: 0 10px 24px -10px rgba(29, 91, 255, 0.55)`): Appears exclusively when hovering primary dark buttons as their fill shifts to UP Cobalt.

### Named Rules
**The Flat-By-Default Rule.** Content plates, callout panels, contact cards, and ledger rows carry zero drop shadow at rest. Depth comes from tonal contrast and `1px` rules; shadows activate only on interactive lift or true floating chrome.

**The Navy-Tinted Shadow Rule.** Every shadow is mixed from Architectural Midnight Navy (`rgba(7, 19, 43, ...)`) or UP Cobalt (`rgba(29, 91, 255, ...)`) with negative spread so elevation reads crisp and atmospheric rather than muddy gray.

## Shapes

The system uses a deliberate four-step corner ladder paired with sharp `0px` architectural planes where elements span full viewport edges:

- **Sharp Architectural Planes (`0px`)**: Full-width header bar, bottom-anchored Hero Specification Dock cells and CTA block, full-bleed hero fields, and ruled horizontal ledger rows.
- **Tight Controls (`10px`, `--radius-sm`)**: Filter pills inside the segmented filter bar and revealed keyboard skip link.
- **Medium Frames & Containers (`16px`, `--radius-md`)**: Segmented filter bar shell, solution plate inner photographic frames (`16/10`), callout panels, contact channel cards, and founder portrait (`148px` square).
- **Large Editorial Plates (`22px`, `--radius-lg`)**: Outer solution plates, staggered gallery photographic frames, internal page hero media frames (`4/3`), and the founder profile card.
- **Full Capsules (`999px`, `--radius-pill`)**: Every pill button (primary, cobalt, light, outline), desktop nav CTA, mobile menu toggle, gallery navigation controls, solution timeframe tags, card expand buttons, and circular `50%` FAQ icons / floating WhatsApp button.

All borders are uniform `1px` strokes around the full perimeter or clean full-width horizontal rules—never decorative one-sided thick accent bars. Icons are crisp inline SVGs using `1.8`–`2.4px` strokes with round caps and joins (`stroke-linecap="round"`, `stroke-linejoin="round"`).

### Named Rules
**The Architectural Radius Ladder Rule.** Nested rounded corners step down one rung from outer plate to inner frame (`22px` outer plate → `16px` inner media frame; `16px` filter bar → `10px` inner filter pills), keeping corner concentricity visually balanced while reserving `999px` capsules for interactive triggers and metadata badges.

## Components

Every component is tactile, restrained, and directly serviceable without modal detours—using fast ease-out transitions (`cubic-bezier(0.16, 1, 0.3, 1)`, `0.2s`–`0.28s`) and a universal `2px solid #1D5BFF` keyboard `:focus-visible` ring with `3px` offset.

**Motion vocabulary — "rule first, then set the type":** hairlines are drawn (`scaleX` from their origin) and text rises from its own baseline through a fixed mask (`type-set`: `translateY` + `clip-path` interpolated together so the mask edge holds still). The home hero is the single authored entrance (~1s, CSS-only, ends at the default state); everything else is a routine state change (`0.2s`–`0.36s`) or a capped list stagger (`≤280ms`). Exits are faster than entrances. Every effect has an explicit `prefers-reduced-motion` path (static, or opacity-only); note the universal reduced-motion rule does not reach `::details-content`, which needs its own override.

### Buttons
Crisp capsule actions (`46px` minimum touch target, `12px 22px` padding, `0.9375rem` `Manrope` semibold) engineered for immediate legibility across both dark and light registers.
- **Shape:** Full capsule (`999px` radius) with optional `18px` inline SVG icon (`9px` gap).
- **Primary:** Deep Navy Ink (`#0A1833`) fill with Pure White (`#FFFFFF`) text. On hover, shifts to UP Cobalt (`#1D5BFF`), lifts `-1px`, and activates the subtle cobalt hover shadow.
- **Cobalt:** UP Cobalt (`#1D5BFF`) fill with Pure White text, darkening to Deep Cobalt (`#1443C7`) with `-1px` lift on hover; used inside the mobile drawer CTA.
- **Light (On-Dark Primary):** Pure White (`#FFFFFF`) fill with Architectural Midnight Navy (`#07132B`) text for dark hero and closing bands; shifts to Cobalt Wash (`#E8F0FF`) with `-1px` lift on hover.
- **Outline Dark / Outline Light:** Transparent or `rgba(255, 255, 255, 0.08)` fills framed by `1px` Structural Rule (`#C5D0E2`) or translucent ice border (`rgba(214, 231, 255, 0.34)`), tightening border contrast on hover.
- **Floating WhatsApp Action:** Fixed `54px × 54px` circle (`bottom: 18px; right: 18px`) in WhatsApp Forest Green (`#15803D`) with Float Elevation shadow; hidden above the home hero dock until `280px` scroll, scaling to `1.06` in Deep WhatsApp Green (`#116831`) on hover.

### Filter Bar & Chips
Quiet, scrollable segmented filtering paired with understated metadata tags.
- **Filter Bar:** Horizontally scrollable flex container on Mineral Paper (`#F5F6F8`) with `1px` Subtle Blueprint Rule (`#DFE5EF`), `16px` radius, and `6px` internal padding.
- **Filter Pills:** `40px` minimum height, `8px 15px` padding, `10px` radius, Slate Blueprint Ink (`#3E4F6B`) text at rest; active (`aria-pressed="true"`) fills solid Deep Navy Ink (`#0A1833`) with Pure White text.
- **Solution Timeframe Tag:** Compact capsule (`999px` radius, `5px 11px` padding) in Cobalt Wash (`#E8F0FF`) with Deep Cobalt (`#1443C7`) `0.75rem` bold tabular numerals.
- **Capability Tag Strip:** Inline horizontal list of `0.8125rem` semibold Deep Cobalt labels, each preceded by a `4px` UP Cobalt dot—no boxed pill clutter.

### Cards / Containers
Structured editorial plates that elevate through crisp photography, hairline borders, and disciplined metadata footers.
- **Solution Plate:** `22px` outer radius, `20px` padding, Mineral Paper (`#F5F6F8`) fill resting on a white catalog band with `1px` Subtle Blueprint Rule (`#DFE5EF`). Contains a split header (title + timeframe pill), `16/10` photographic frame (`16px` radius, subtle `1.03` image zoom on hover), dot-prefixed capability tags, descriptive copy, and a top-ruled footer pairing two compact `spec-pair` metrics with a `44px`-tall capsule `Detalhes` expand link. On hover, lifts `-3px`, shifts border to Cobalt Hairline (`#C3D7FF`), and activates Card Ambient shadow.
- **Staggered Editorial Gallery Plate:** Horizontal snap-scrolling plates on mobile (`82%` width) converting to a stepped 3-column architectural triptych at `900px+` (`4/5`, `4/4.2`, `4/3.6` aspect ratios, `22px` radius frames with bottom dark navy gradient scrim caption). Inactive plates sit at `0.78` opacity while the active plate rises `-6px` at full opacity.
- **Callout Panel, Founder Card & Contact Card:** Flat Elevated Plate White (`#FFFFFF`) containers (`16px` or `22px` radius, `22px`–`36px` padding) bounded by `1px` Subtle Blueprint or Cobalt Hairline borders.

### Lists & Ledgers
High-density architectural rows replacing repetitive boxed cards for processes, pains, modules, and FAQs.
- **Process Ledger (`01`–`05`):** Ordered list anchored by a `1px` Structural Rule (`#C5D0E2`) top border and Subtle Blueprint Rule (`#DFE5EF`) row dividers. Each row pairs a `1.5rem` bold tabular UP Cobalt index, `Bricolage Grotesque` step title (`1.2rem`), and concise explanation (`max-width: 62ch`), shifting from a 2-column mobile grid (`44px 1fr`) to a 3-column desktop ledger (`80px 260px 1fr`).
- **Pain & Feature Ledgers:** Clean top- and bottom-ruled vertical lists prefixed by `18px`–`20px` UP Cobalt inline SVG icons (`check` or `alert-circle`), keeping vertical rhythm dense and scannable.
- **FAQ Accordion:** Native HTML `<details>`/`<summary>` rows (`20px` vertical padding, `1.08rem` `Bricolage Grotesque` questions) paired with a `28px` circular plus icon that rotates `45deg` and fills UP Cobalt when `[open]`.

### Navigation
Adaptive single-row top bar that harmonizes with both dark architectural heroes and sunlit reading pages.
- **Default (Over Dark Hero):** Fixed full-width bar (`68px` mobile / `74px` desktop) in translucent dark navy (`rgba(7, 19, 43, 0.42)`, `blur(14px)`) with On-Dark Hairline bottom rule, Starlight White links (`0.9rem`, `0.86` opacity → `1` on hover), and a crisp white pill CTA (`Agendar diagnóstico`).
- **Scrolled & Reading Pages (`is-scrolled` / `page-read`):** Transitions smoothly (`0.28s`) to frosted white (`rgba(255, 255, 255, 0.94)`), Subtle Blueprint Rule bottom border, Scrolled Header Hairline shadow, Deep Navy Ink text, and inverted Deep Navy Ink pill CTA (shifting to UP Cobalt on hover).
- **Mobile Drawer (`< 900px`):** Translucent capsule `Menu` button opens a full-width Pure White drawer (`20px`–`28px` padding, Float Elevation shadow) with large `1.2rem` `Bricolage Grotesque` ruled links and a full-width Cobalt pill CTA.
- **Footer:** Deep Architectural Midnight Navy (`#07132B`) band structured as a `1.4fr 1fr 1fr` grid at `640px+`, closing with a subtle On-Dark Hairline legal baseline.

### Hero Specification Dock
The system's signature interactive console, anchored flush to the bottom edge of the full-bleed home hero.
- **Structure:** Two-tier frosted midnight navy bar (`rgba(7, 19, 43, 0.84)`, `backdrop-filter: blur(18px)`) separated by `1px` On-Dark Hairlines (`rgba(214, 231, 255, 0.18)`).
- **Tab Rail:** Four horizontal tabs (`ERP`, `Software`, `IA`, `Consultoria`) using a crisp `2px` luminous blue bottom indicator (`#60A5FA`) on `aria-selected="true"`.
- **Specification Grid & CTA Block:** Displays four live-updating parameter cells (`Escopo típico`, `Prazo médio`, `Propriedade`, `Explorar serviço`) in a `2×2` grid on mobile or a 4-column horizontal strip at `900px+`, terminated by a solid Pure White (`#FFFFFF`) full-height `Agendar diagnóstico` CTA block (`260px` wide on desktop) whose WhatsApp URL dynamically reflects the selected solution.

## Do's and Don'ts

### Do:
- **Do** open flagship and service pages with a dark Architectural Midnight Navy (`#07132B`) hero band and transition into alternating Mineral Paper (`#F5F6F8`) and Elevated Plate White (`#FFFFFF`) editorial bands below.
- **Do** use navy-tinted neutral inks (`#0A1833`, `#3E4F6B`, `#556782`) and cool blueprint hairlines (`#DFE5EF`, `#C5D0E2`) for all light-surface hierarchy instead of flat grays or pure black.
- **Do** apply `font-variant-numeric: tabular-nums` to all timeframes, step indices (`01`–`05`), counters, and legal identifiers so numbers align cleanly across grids and live dock updates.
- **Do** keep cards and panels flat at rest with `1px` borders, activating navy-tinted ambient elevation (`--shadow-card`) only on hover lift or photographic frames.
- **Do** maintain the corner radius ladder (`22px` outer plates → `16px` inner frames/containers → `10px` nested pills → `999px` interactive capsules) and sharp `0px` planes on full-bleed docks and ruled ledgers.
- **Do** use inline SVGs (`1.8`–`2.4px` stroke, round caps/joins) for all interface icons and preserve `2px solid #1D5BFF` `:focus-visible` rings (`3px` offset) across every interactive control.

### Don't:
- **Don't** place uppercase eyebrow kickers, pill badges, or decorative section numbers above section headings; let `Bricolage Grotesque` scale and band whitespace carry the hierarchy.
- **Don't** add glowing neon blurs, dark-slate SaaS card grids, or decorative one-sided thick accent stripes on cards or callout panels.
- **Don't** flood full content sections with UP Cobalt (`#1D5BFF`) or use WhatsApp Forest Green (`#15803D`) on non-WhatsApp actions.
- **Don't** introduce boxed cards for sequential process steps, feature lists, or FAQs when a hairline-ruled horizontal ledger (`1px` borders) provides faster executive scanning.
- **Don't** hide primary contact paths behind multi-step forms or modal dialogs; keep direct WhatsApp and email conversion immediately accessible.
- **Don't** disable or override `prefers-reduced-motion` safeguards or drop below `40px`–`46px` touch targets on mobile controls.
