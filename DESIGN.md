---
name: OrchidByte Solutions
description: A Kano software studio shown as a stockroom of working stock, with live apps hung on a rail, tagged and ready to try.
colors:
  safety-orange: "#ff5a00"
  safety-orange-press: "#e85200"
  ink: "#0a0a0a"
  nylon: "#141414"
  cotton-ground: "#f2f2ef"
  cotton-ground-deep: "#e9e9e5"
  plate-white: "#ffffff"
  label-gray: "#e6e6e6"
  ink-secondary: "#3b3b3b"
  ink-tertiary: "#575757"
  thread-soft: "rgba(10, 10, 10, 0.22)"
  band-text: "#f4f4f2"
  band-muted: "#bdbdb8"
  night-ground: "#0e0e0e"
  night-ground-deep: "#161616"
  night-plate: "#121212"
  night-label: "#2a2a2a"
  night-band: "#1b1b1b"
  night-text-secondary: "#cfcfca"
  night-text-tertiary: "#a6a6a1"
  night-band-muted: "#b8b8b3"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.05rem, 13vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 8.4vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.3rem, 6.6vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title-sm:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 5.2vw, 2.9rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
  button:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.025em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.55vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 87.5"
  scale:
    tag-print: "7.5px"
    label-count: "0.62rem"
    label-copy: "0.64rem"
    label-callout: "0.66rem"
    label-spec: "0.75rem"
    label-drawer: "0.78rem"
    label-link: "0.8rem"
    step-number: "0.85rem"
    fineprint: "0.875rem"
    footer-text: "0.9375rem"
    step-number-wide: "0.95rem"
    input: "1rem"
    button-sm: "1.1rem"
    filter: "1.12rem"
    row-lead-min: "1.125rem"
    menu-button: "1.15rem"
    section-lead-max: "1.1875rem"
    care-value: "1.35rem"
    rights-term: "1.4rem"
    channel-name-max: "1.55rem"
    brand-word: "1.6rem"
    brand-word-wide: "1.75rem"
    heading-sm-min: "2rem"
    drawer-link-min: "2.2rem"
    step-title-max: "2.4rem"
    heading-sm-max: "2.75rem"
    footer-word-min: "3rem"
    drawer-link-max: "3rem"
    page-title-min: "3.25rem"
    cta-max: "5.5rem"
rounded:
  none: "0px"
  plate: "5px"
  pin: "50%"
spacing:
  gutter-phone: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "40px"
  section: "clamp(4rem, 9vw, 7rem)"
  header-phone: "64px"
  header-desktop: "76px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.safety-orange}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "2px 18px 0 20px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.safety-orange-press}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "2px 18px 0 20px"
    height: "56px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cotton-ground}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cotton-ground}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "2px 18px 0 20px"
    height: "56px"
  button-sm:
    rounded: "{rounded.plate}"
    padding: "2px 14px 0 14px"
    height: "44px"
  input:
    backgroundColor: "{colors.cotton-ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
    height: "52px"
  spec-plate:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "14px 18px 13px"
  tab:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 12px"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cotton-ground}"
  callout:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "7px 9px 6px"
  care-label:
    backgroundColor: "{colors.cotton-ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "30px 26px 26px"
  order-form:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "36px 32px 50px"
  nylon-band:
    backgroundColor: "{colors.nylon}"
    textColor: "{colors.band-text}"
---

# Design System: OrchidByte Solutions

## Overview

**Creative North Star: "Quoted Labels"**

The site is a stockroom. Its live apps hang from a rail like stock: framed phone screens with riveted spec plates, and a safety-orange zip-tie tag on whichever item is active. The materials are literal. The ground is cotton twill, a warm off-white with a faint 45-degree weave. The heavy bands (the fine print, the call-to-action band, the footer, the mobile drawer) are black nylon with a ripstop grid. Every edge is a 2px ink line. Hazard stripes sit under whatever matters most: the end of the hero, the process track and the hem of the request form.

The voice is the label's voice. Section headings and nav items name the obvious thing inside straight quotes ("Live apps.", "What we build.", "Questions."), set in a condensed, heavy, uppercase display face. Data sits on plates in a narrow monospace, laid out as label and value pairs (OBJECT: / CLIENT: / STATUS:); the plates name no technology stack. Body copy is a plain grotesque that talks in sentences. Density is medium: big type, generous section padding, and rows ruled by full-width ink lines rather than cards floating in space.

The system has one accent and one authored motion. Safety orange marks the active item and the request action, and nothing else. When a visitor picks something, its orange tag swings once and settles. Everything else is ink on cotton.

**Key Characteristics:**
- Cotton ground, white riveted plates, black nylon bands, 2px ink rules everywhere.
- One accent: safety orange, always carrying ink text, reserved for the active item and the request.
- Condensed heavy uppercase display; quoted section headings; narrow mono for label data.
- 45-degree hazard stripes under what matters, at every width.
- Real app screenshots in thick ink frames, with pinned callouts naming one thing on screen.
- One authored motion: the zip-tie tag swings once on selection.

## Colors

Achromatic stockroom materials with a single safety-orange accent that marks the active item and the request.

### Primary
- **Safety Orange** (safety-orange): the zip-tie tag body, the tie on a selected tab or filter, the primary request button, the text-selection highlight, the caret and the focus outline. It always carries ink text or ink strokes, never white.
- **Pressed Orange** (safety-orange-press): the primary button's hover state only.

### Neutral
- **Ink** (ink): all text, every 2px rule and border, rivets, frame borders around screenshots, and the inverted fill of selected tabs and ghost-button hover.
- **Black Nylon** (nylon): the band surface in light mode (fine print, CTA band, footer, drawer), overlaid with the ripstop grid texture.
- **Cotton Ground** (cotton-ground): the page ground, the header, inputs and the care label. It is also the browser theme colour in light mode.
- **Cotton Deep** (cotton-ground-deep): hover fill on legal contents rows.
- **Plate White** (plate-white): label plates, spec plates, tabs, ghost buttons, callouts, the request form body and the light stripe of hazard tape. The CSS names this material `--cotton`; the ground itself is the `--bg` role.
- **Label Gray** (label-gray): the placeholder fill behind screenshots while they load, the scrollbar track and the busy-button stripe.
- **Ink Secondary / Tertiary** (ink-secondary, ink-tertiary): body copy and leads, then spec keys, field hints and footnotes.
- **Soft Thread** (thread-soft): dashed inner stitching on the care label.
- **Band Text / Band Muted** (band-text, band-muted): text and secondary text on nylon.

### Dark theme
Dark mode swaps the roles, not the accent: the ground becomes night-ground, plates become night-plate, the nylon band lifts to night-band, ink lines become band-text, and the hazard stripes invert to light on night. Both the ground and the bands use the ripstop texture. Safety orange and its ink text stay the same in both themes.

### Named Rules
**The One Tie Rule.** Safety orange marks the active item and the request, and nothing decorative. Any orange on screen should answer "this is selected" or "send your request here".

**The Ink-On-Orange Rule.** Text and strokes on orange are always ink (#0a0a0a) in both themes. White on orange is never used.

**The Materials Rule.** Every surface is a named material: cotton ground, white plate, or black nylon band. Do not add tinted panels, gradients or coloured section fills.

## Typography

**Display Font:** Big Shoulders Display, weights 800 to 900 (with Arial Narrow)
**Body Font:** Archivo, weights 400 to 700 (with system-ui)
**Label/Mono Font:** Martian Mono, weights 500 to 700, at 87.5% width (with ui-monospace)

**Character:** A stencilled warehouse condensed shouting the label, a sober grotesque explaining it, and a narrow monospace for the data stamped on the plate. All three are self-hosted woff2 files under the SIL OFL licence.

### Hierarchy
- **Display** (900, clamp(3.05rem, 13vw, 6rem), 0.88): the home hero and inner page titles, uppercase and quoted with a hanging open quote. It never exceeds 6rem. The footer wordmark shares this ceiling.
- **Headline** (900, clamp(2.6rem, 8.4vw, 4.5rem), 0.9): quoted section headings in a 7/5 split with their intro paragraph.
- **Title** (900, clamp(2.3rem, 6.6vw, 3.6rem), 0.9): app names on work rows.
- **Title Small** (900, clamp(1.9rem, 5.2vw, 2.9rem), 0.9): service rows, process steps and legal section headings.
- **Button** (800, 1.3rem, 0.025em, uppercase): buttons, nav links, filters and the menu button. Display-face controls make every action read as a label.
- **Lead** (400, clamp(1.0625rem, 1.55vw, 1.25rem), 1.5): the hero and page leads, max 31 to 34em. Work-row leads use weight 600.
- **Body** (400, 1.0625rem, 1.55): running copy at 34 to 36em, and legal text at 68ch.
- **Label** (Martian Mono 700, 0.62 to 0.8rem around a 0.7rem base, 0.02 to 0.04em, uppercase): spec plates, callouts, field labels, tabs, care-label keys, footer column heads and the theme switch.
- **Supporting steps** (frontmatter `typography.scale`): fixed sizes between the roles, each named for where it is used. They cover:
  - mono label steps from 0.62 to 0.95rem (filter counts, copy buttons, callouts, spec plates, step numbers);
  - small text from 0.875 to 1rem (fine print, footer text, and form fields at 1rem, the size that stops phones zooming in on focus);
  - control sizes from 1.1 to 1.15rem (small buttons, filters, the menu button);
  - the 1.6 and 1.75rem wordmark;
  - the endpoints of the fluid headings for page titles, the call-to-action band, drawer links, step titles, form status and legal headings.

  The zip tag prints its code line at 7.5px inside its SVG. New sizes should reuse a role or one of these steps.

### Named Rules
**The Quoted Label Rule.** Section and page headings, nav items and footer column heads are wrapped in straight double quotes drawn by CSS (the quote marks are hidden from screen readers). Proper names (app names, service names, step names) are not quoted.

**The Data-Only Mono Rule.** Martian Mono carries data: keys and values, codes, states, field labels and registration lines. It never sets a sentence or a heading for atmosphere.

**The Six-Rem Ceiling.** Display type tops out at 6rem at every width.

## Layout

The page uses one centred container (max 1320px) with a gutter of 16px on phones, 24px from 600px and 40px from 1024px. Sections stack with clamp(4rem, 9vw, 7rem) vertical padding, and a 2px ink rule divides each section from the next. The header is sticky at 64px (76px from 1024px), sits on the ground colour and has a 2px bottom rule.

At 1024px and up, the dominant composition is an asymmetric 7/5 split: the heading or copy on the left, and the supporting paragraph, rail, spec plate or CTA actions on the right. The request and FAQ sections use 5/7, the fine print uses 6/6, and the legal pages use a 250px sticky contents column beside the text. Lists are not card grids. Work rows, service rows, FAQ items, contact channels and legal rights are full-width rows ruled top and bottom by 2px ink lines. Process steps run as five columns along a hazard track on desktop, and as ruled rows on phones.

Breakpoints are 600px (gutter, two-column fields, inline button rows), 768px (theme switch and header CTA appear; the mobile bar gives way to the floating WhatsApp tag), 1024px (splits engage), 1100px (service rows become three columns), 1180px (the full nav replaces the menu button) and 1200px (wider screenshots).

On phones a fixed bottom bar holds the two contact actions, and the body is padded so the bar never covers content. Both the bar and the desktop floating WhatsApp button tuck away whenever the hero actions or the request form are on screen, so an action is never offered twice at once.

## Elevation & Depth

Depth is physical. Objects that hang or rest on the ground cast one soft, downward, blurred shadow, as if lit from above. Plates, rows and bands sitting in the page plane are flat and are separated by ink lines, not shadow. Nothing uses glass, blur or glow.

### Shadow Vocabulary
- **Hung object** (`box-shadow: 0 18px 32px -20px rgba(10, 10, 10, 0.45)`; dark: `rgba(0, 0, 0, 0.9)`): screenshot frames, the rail's spec plate, the request form and the floating WhatsApp button.
- **Care label** (`box-shadow: 0 24px 40px -24px rgba(0, 0, 0, 0.6)`): the fine-print label on the nylon band.
- **Tag drop** (`filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.22))`): the zip-tie tag.

### Named Rules
**The Hung-Not-Floated Rule.** Only things that physically hang or are pinned get a shadow, and every shadow is blurred and falls downward. There are no hard offset shadows and no ambient lift on hover.

## Shapes

Edges are 2px ink lines with one barely softened corner (5px) shared by plates, buttons, tabs, filters, callouts, frames, the care label and the form. Text inputs and selects are square (0). Screenshot frames use a thick 8 to 9px ink border with four rivets drawn in the ground colour at the corners. Label plates carry four 5px rivet dots inset 5 to 6px from each corner. Recurring silhouettes:

- **Hazard stripe:** -45deg repeating bands of 11px ink and 11px white (22px period) with 2px ink rules above and below. Smaller versions use a 4px period for the nav underline and a 6px period for the button hover hem.
- **Zip-tie tag:** a notched orange tag with a punched hole, a looped orange tie, "LIVE" in display type, a mono code line and a barcode. On tabs and filters it shrinks to a 12 to 14px orange pentagon clipped over the active item.
- **Stitching:** a 1.5px dashed inner line on the care label, and a dashed outline on the demo-login plate and the "custom build" placeholder frame.
- **Pins:** an 18px round ink dot with a white and ink double ring. This is the only circle in the system.

## Components

### Buttons
Riveted label plates you press.
- **Shape:** 5px corners, 2px border, min height 56px (44px small, 52px in the mobile bar). Four rivet dots in the text colour sit inside the corners.
- **Primary:** safety-orange fill, ink text and ink border, with a trailing stroked arrow. It is reserved for the project request and the main WhatsApp action.
- **Ghost:** white-plate fill and ink border. On hover it inverts to an ink fill with ground-coloured text. On nylon it becomes transparent with band-text lines.
- **Ink:** a solid ink fill, used for "Open [app]" on work rows.
- **Hover / Focus:** a hazard-stripe hem 7px tall rises from the bottom edge (scaleY, 0.22s), the arrow nudges 3px right, and primary deepens to pressed orange. Focus is a 3px orange outline offset by 3px.
- **Busy:** a disabled submit button fills with label-gray and white stripes.

### Tabs and Filters
- **Style:** a white plate with a 2px ink border. Hero rail tabs use the mono label style, and projects-page filters use the display button style.
- **Selected:** an ink fill with ground-coloured text, plus a small orange tie clipped over the tab (at the top edge on rail tabs, inside the right end on filters). Hover turns a rail tab's border orange.

### Spec Plate
A riveted white plate holding a mono definition list: tertiary-ink keys ending in a colon and bold tabular values. It is used on the hero rail (overlapping the frame), on every work row and in page heads.

### Hero Rail
A ruled hanging bar with two posts and a stroked hook. Below it hangs one framed phone screen (268 to 300px wide) over a slanted band of hazard stripes. The zip-tie tag sits just outside the frame's top-right corner, and the spec plate overlaps the frame's lower left. Beneath it, a row of tabs switches between the four live apps.

### Work Row with Pinned Callout
Each row has the copy (title, weighted lead, body, spec plate, demo plate, actions) beside a screenshot plate. A pin sits at fractional coordinates on the screen (x and y from 0 to 1), and a 2px ink leader runs from it to a mono callout plate outside the frame that names one true thing about that screen. The active row (the one centred in the viewport, hovered or focused) shows its zip-tie tag.

### Cards / Containers
- **Care label ("the fine print"):** a cotton label on the nylon band with a dashed inner stitch line, a centred display title over a mono subtitle, and key/value rows split by dashed rules. Keys are in mono; values are in display type, right-aligned with tabular figures.
- **Request form:** a white riveted plate with a mono header strip, a hung shadow and a 16px hazard hem along its bottom edge.
- **Service rows:** not cards. They are ruled rows with a title, a description and a quiet "see it live" or "ask about this" link, in three columns from 1100px.

### Inputs / Fields
- **Style:** square corners, 2px ink border, cotton-ground fill, body type, min height 52px (textarea 148px). Labels are mono uppercase, with optional hints in tertiary ink. Selects draw a square chevron behind a 2px ink divider.
- **Focus:** a 3px orange outline at zero offset.
- **Error:** an orange border plus a 2px inset orange ring, with a mono uppercase message led by an orange stroked icon.

### Navigation
- **Desktop (1180px and up):** quoted display-face links. On hover and on the current page, a 6px hazard-stripe underline grows from the left. The header also holds a mono theme switch (DARK MODE ON/OFF) and a small primary request button.
- **Mobile:** a "Menu" plate opens a full-screen nylon drawer that slides down. It holds large quoted display links ruled by thin band lines, ghost and primary actions, and the theme switch. Focus is trapped and Escape closes it.

### FAQ
Full-width ruled rows. The question is set in Archivo 600, next to a 40px plate holding a plus sign. When open, the plate inverts to ink and the plus rotates 45 degrees; the answer expands by animating its grid row.

### Legal Pages
A display page head with a spec plate, then a sticky contents list (an ordered list with mono numerals, ruled rows and a cotton-deep hover). The document body is 68ch wide, with a riveted notice plate and ruled rights lists.

### Signature: the Tag Swing
The one authored motion. When a visitor selects something (a hero rail tab, a projects filter, or a work row becoming active), its zip-tie tag swings on its hole: a damped pendulum lasting 0.95s on the big tag and 0.8s on the small ties, using cubic-bezier(0.25, 0.9, 0.3, 1), then settles at its resting angle. The script skips it under prefers-reduced-motion, and a global reduced-motion rule also cuts every animation and transition to 0.01ms and turns off smooth scrolling. The other movement in the system is state transition only (hover hems, the underline grow, the drawer slide, the FAQ expand, the contact-bar tuck), all on cubic-bezier(0.2, 0.8, 0.2, 1) at 0.2 to 0.38s.

## Do's and Don'ts

### Do:
- **Do** set section and page headings in Big Shoulders Display 900, uppercase, inside CSS-drawn straight quotes.
- **Do** put ink text on every orange surface, and keep orange for the active item and the request.
- **Do** separate content with full-width 2px ink rules and ruled rows, not floating cards.
- **Do** lay hazard stripes at -45deg with a 22px period under the thing that matters most, and only there.
- **Do** carry data on riveted spec plates as mono key/value pairs.
- **Do** show real captures of the live apps in ink frames, each naming one true detail through a pinned callout.
- **Do** keep the tag swing as the only authored motion, and respect prefers-reduced-motion.
- **Do** default to light, follow the OS when no choice is saved, and save a toggled choice under `ob_theme_v2`.

### Don't:
- **Don't** put a kicker or eyebrow line above a heading; the quoted heading is the label.
- **Don't** number sections decoratively. Numerals belong only where order is real: process steps and legal clauses.
- **Don't** use gradient text, glassmorphism, backdrop blur or glow.
- **Don't** use hard, zero-blur offset shadows; shadows are blurred and fall downward from hung objects.
- **Don't** add a coloured border-left accent thicker than 1px to cards, notes or callouts.
- **Don't** set sentences or headings in Martian Mono for atmosphere.
- **Don't** use unicode or emoji characters as icons; icons are stroked inline SVG (2.25px, square caps, miter joins).
- **Don't** set display type larger than 6rem.
- **Don't** use orange as text colour on white or cotton; it fails contrast and blurs the One Tie Rule.
- **Don't** show testimonials, client logos, invented counts or stock imagery; app screens are real captures with embedded provenance.
