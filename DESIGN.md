# DESIGN.md

## Identity
Fomin is an independent developer's portfolio and service site for people looking for a website, Telegram bot, Python script, or ongoing technical support. The site should feel personal, capable, and clear about scope and cost.

## Personality
Professional, direct, and considered. Prefer concrete descriptions of deliverables and working terms over grand promises. Keep the author's independent-developer identity visible; do not imitate an agency template.

## Palette
- Warm paper `#f7f4ec` is the main canvas. It carries the site's existing editorial character and keeps long-form text comfortable to read.
- Deep ink `#15130d` is the primary text and high-contrast surface color.
- Muted brown-grey `#6b6354` is supporting text, not a low-contrast decorative tone.
- Vermilion `#cf2e18` is the single accent. Reserve it for key actions, selected phrases, and meaningful active states so it remains a signal.
- The existing dark system theme uses `#121009` canvas, `#1a1711` cards, `#f3efe4` text, and `#ff5536` accent. Keep contrast and component states usable in both system color schemes.

## Typography
- Alegreya is the display face for headings. Its editorial serif character differentiates the independent portfolio from a generic software-agency landing page.
- Use a readable system sans-serif stack for body copy and controls. It is less tiring for descriptions, prices, and navigation than using a coding typeface for every line.
- Reserve JetBrains Mono for short technical labels and metadata, where its coding origin is relevant.

## Mood and composition
The visual language is editorial and portfolio-led, not a product-dashboard or agency-template clone. Let the real portfolio screenshots provide visual evidence. Use a clear typographic hero, a practical service list, image-led project features, a process timeline, and a compact question-and-answer section. Vary section composition to match the content instead of repeating the same centered heading and card grid. Keep page decoration sparse; do not use background grids, drifting ornaments, faux browser chrome, or moving promotional strips as filler.

## Design Read
Reading this as: a personal developer service portfolio for prospective clients, in an editorial portfolio language, with ENERGY 2 / RHYTHM 3 / MOTION 1.

## Dials
ENERGY 2 / RHYTHM 3 / MOTION 1.

## Source
This project-specific direction is based on the existing palette, typefaces, and content of [fomin-dev/personal-site](https://github.com/fomin-dev/personal-site). The [anti-slop repository](https://github.com/miqdadbadjuber/anti-slop) provides the design and copy quality filter; it is not a brand or visual theme.

## Motion and accessibility
Use short hover, active, and focus transitions only. Do not run looping or scroll-triggered entrance animations. Honor `prefers-reduced-motion`. Keep keyboard focus visible, touch targets at least 44 px, links tied to real sections or destinations, and all interactive controls named and functional.

## Decision reasons
- The warm paper, ink, and red palette is retained from the current site, preserving recognizable brand identity while giving the portfolio a calm, professional canvas.
- Alegreya remains on display headings because its serif voice gives the developer portfolio an editorial character; JetBrains Mono is restricted to technical metadata so it supports rather than dominates the page.
- The body uses a system sans-serif stack because service descriptions, prices, and navigation need fast, comfortable reading.
- The service list uses aligned rows because visitors compare scope and starting prices; it does not need four interchangeable decorative cards.
- Real project imagery remains the primary visual proof because it shows work the developer has actually built.
- Section rhythm varies because services, project evidence, process, and questions have different reading tasks.
- The working-terms section uses a full-width ink and paper reversal to mark a pause in the reading flow; the semantic colors exchange values with the system theme so the section stays distinct and readable in both modes.
- Motion stays quiet because it should communicate interaction, not compete with project details or copy.
