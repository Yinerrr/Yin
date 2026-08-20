# DESIGN.md
## My Website Design Brief

Complete this before asking Codex to build your site.

---

## 1. Site purpose

- [ ] Personal site
- [ ] Design portfolio
- [x] Research portfolio
- [x] Professional profile
- [x] Hybrid
- [ ] Other:

My purpose:

A research profile for a PhD student in architecture at NUS, centred on AI-driven generative design for
circular cities (layout generation, urban regeneration, spatial intelligence + deep learning). It should read
as a credible research site first, with built/exhibition work as secondary evidence of design practice.

---

## 2. Content from my CV

My CV file:

`private-inputs/Yin Zhang_CV.pdf`

From my CV, I especially want the site to highlight:

1. Research interests + PhD position (NUS, Dept. of Architecture, Creative Data Critical Design Lab / CDCD,
   supervised by Prof. Rudi Stouffs & Prof. Frederick Chando Kim) — this is the identity anchor.
2. Publications — journal + conference papers on generative/computational design (WFC, GAN/DDPM, GNN, RL,
   shape grammar), especially the first-author ones (#2, #4, #6, #9, #10, #11).
3. Research experience threads that show range: CAADRIA 2026 (ETH Zurich collaboration), AI4CITIES 2025,
   DigitalFUTURES 2024, plus built/exhibition work (Made in Singapore, Roots & Roofs, Tonghua Hope Town).

Things in my CV I do **not** need on the site:

1. Full award/scholarship list (First-Class Scholarship x5, Merit Student x3, etc.) — compress to 2–3 headline
   honours max, rest omitted or footnoted.
2. Full leadership/student-union history (Head/Organizer roles 2018–2024) — not central to a research profile.
3. Undergraduate-era competitions (Bamboo/BIM-CIM/rural planning, 2019–2020) — keep at most one as texture,
   drop the rest from the main flow.

---

## 3. Site personality

Choose three words.

Examples: precise / quiet / bold / warm / technical / playful / editorial / raw / experimental / rigorous

1. monochrome
2. linear
3. generative

Supporting descriptors from your own phrasing (黑白灰 / 建筑设计 / 线条 / 简约): architectural, minimal.
These aren't dropped — they're absorbed into the other sections below (§9 colour = pure black/white,
§10 layout = strict grid, §11 move = rule-based metadata rail).

---

## 4. Primary design language

- [x] Editorial
- [x] Architecture / Minimal
- [x] Technical / Research  ← **selected**
- [ ] Experimental

Why I chose it:

The CV is metadata-dense (years, venues, roles, co-authors, supervisors) and the research itself is
systems/data-driven (graph neural networks, rule-based algorithms, multi-agent systems). A skeleton that
makes structure and metadata part of the design — rather than hiding it — fits both the content and the
research identity ("structured and intelligent, not tech-themed").

Optional secondary influence: Architecture / Minimal — for the built/exhibition work, where large imagery
and generous margins would let the physical projects breathe differently from the publication list.

---

# 5. MY DESIGN REFERENCES

Add websites, screenshots, portfolios, magazines, studio websites, research sites, or other visual references you like.

You are not expected to copy them. Explain **what specifically you want to follow**.

## Reference 1

**Website / URL / source:** ICD Stuttgart — Institute for Computational Design and Construction — https://icd.uni-stuttgart.de/

**Why I like it:** It's a real computational-design research institute (structurally close to my own field), and
its listings are built entirely from metadata rather than decoration: every project/news item shows
`Date | Category | Location` inline, chronologically ordered, with plain text links — not styled cards.

**What I specifically want my site to follow:**

- [ ] Typography
- [x] Layout / grid
- [ ] Navigation
- [ ] Image treatment
- [ ] Whitespace
- [x] Colour
- [x] Density
- [x] Other: the `Date | Category | Location` metadata-line pattern

My notes: Translate this into my own persistent metadata rail (§11) rather than an inline metadata line —
I want the metadata visible continuously while scrolling, not repeated per row.

**What I do NOT want to copy:** their hero image slider, the card-based thumbnail grid, and the dense
multi-level dropdown navigation (Research/Doctoral Research/Master Theses/...) — too much for a one-page site.

---

## Reference 2

**Website / URL / source:** Niko Sirmpilatze, personal academic site — https://nikosirmpilatze.com

**Why I like it:** A working PhD-researcher personal site (the kind of site this brief is actually building) —
centered single column, plain sans-serif, black text on white, no chromatic accent, a small headshot as the
only image, sections split cleanly into Projects / Publications / Talks accessed from one nav bar.

**What I specifically want my site to follow:**

- [ ] Typography
- [ ] Layout / grid
- [x] Navigation
- [ ] Image treatment
- [x] Whitespace
- [x] Colour
- [ ] Density
- [ ] Other

My notes: The restraint — no accent colour, no card ornamentation, content-first. Confirms §9's monochrome
choice isn't arbitrary; a real researcher site in this space already works this way.

**What I do NOT want to copy:** it's fairly generic/templated (a common Jekyll academic-site pattern) — I don't
want my homepage to read as interchangeable with any other PhD student's. This is exactly what §11's
metadata-rail move is meant to prevent.

---

## Reference 3 - something I found myself

**Website / URL / source:** Gramazio Kohler Research, ETH Zurich — https://gramaziokohler.arch.ethz.ch/

**Why I chose it:** Another architectural-computation research group, adjacent to my own field (robotic
fabrication / computational design rather than generative layout, but the same research-group register as
ICD Stuttgart). Its listings use the same event-card metadata pattern — type label (Vortrag/Workshop/
Ausstellung/Symposium), date, location, speaker — black text on white, minimal accent colour, thumbnail
images left-aligned and uniformly sized.

**What I specifically want my site to follow:**

- [ ] Typography
- [ ] Layout / grid
- [ ] Navigation
- [x] Image treatment
- [ ] Whitespace
- [x] Colour
- [x] Density
- [ ] Other

My notes: The uniform, restrained image treatment (consistent thumbnail size, no cropping tricks) and the
same black-on-white, near-zero-accent palette as Reference 1 — this is now three independent research-group
sites converging on the same monochrome register, which reinforces §9's colour choice rather than
introducing a new direction.

**What I do NOT want to copy:** the event/news-heavy structure (Vortrag/Workshop/Ausstellung listings) —
that's an institutional events calendar, not a personal research profile; my page has no equivalent content
and shouldn't fake one.

---

## Optional Reference 4

**Website / URL / source:**

**Why I like it:**

**What I specifically want my site to follow:**

---

## 6. Reference synthesis

Do not simply tell Codex: "Make it look like these websites."

**Reference 1 contributes mainly to:**
Typography / Layout / Imagery / Navigation / Interaction / Other

My note:

**Reference 2 contributes mainly to:**
Typography / Layout / Imagery / Navigation / Interaction / Other

My note:

**Reference 3 contributes mainly to:**
Typography / Layout / Imagery / Navigation / Interaction / Other

My note:

---

## 7. Visual hierarchy

What should dominate the first screen?

- [x] My name / typography
- [ ] A project image
- [x] A short statement
- [ ] Data / diagram / visual
- [ ] Other

Proposed: name + role/affiliation set in large type, immediately followed by the one-line research statement
("AI-driven generative design for circular cities...") — no decorative hero image.

What should a visitor notice second?

Publications and current research threads (with year/venue metadata visible), then research experience.

What should remain visually quiet?

Full award list, leadership history, older competitions — present but de-emphasised (e.g. a compact list at
the bottom, not a headline section).

---

## 8. Typography

- [ ] Sans-serif
- [ ] Serif
- [ ] Monospace
- [ ] Serif + Sans
- [x] Sans + Mono
- [ ] Other

Maximum: **2 typefaces**

What should the typography feel like?

Restrained sans-serif for headings/body (precision, legibility), monospace reserved for metadata — years,
venue names, roles, labels like "PhD" / "2025" / "CAADRIA" — so structure is visually distinct from content,
per the Technical/Research skeleton's "metadata as design material" principle.

---

## 9. Colour

Preferred background:

Near-white (#FAFAFA or similar off-white, not pure #FFFFFF — softer on a text-heavy page)

Preferred text colour:

Ink black (#111111 or similar near-black, not pure #000000)

Optional accent colour:

None. Pure monochrome, per your choice — hierarchy comes from type scale, weight, and the metadata rail
(§11), not from colour. If a single functional accent turns out to be needed later (e.g. for link hover
state), keep it to a single grey step, not a hue.

Try to use no more than **one accent colour** unless your references strongly justify otherwise.

---

## 10. Layout

- [x] Strict grid
- [ ] Asymmetric grid
- [ ] Editorial
- [ ] Image-led
- [x] Text-led
- [x] Index / catalogue
- [ ] Other

Preferred density:

- [ ] Sparse
- [x] Moderate
- [ ] Dense

Proposed: modular grid with a persistent metadata rail/column (year, venue, role) running alongside the main
content column — publications and research threads presented as a numbered, indexed list rather than cards.

---

## 11. One distinctive design move

Choose at least one deliberate move that makes the site specific to you.

Options drawn from the Technical/Research skeleton — pick one and refine it:
- persistent metadata rail (year/venue/role stays visible as you scroll through publications);
- numbered coordinate/grid system for publications (echoes your generative-design/grid research);
- project data labels styled like your own research's rule-based/parametric outputs;
- research-paper-like citation formatting carried into the page itself.

My distinctive move:

A persistent metadata rail: a fixed narrow column (monospace type) running alongside the main content that
always shows YEAR / VENUE / ROLE for whatever publication or project is currently in view as the page
scrolls — instead of repeating that metadata inline per entry (as Reference 1, ICD Stuttgart, does). The rail
itself is meant to read as a small rule-based system — a nod to the shape-grammar / rule-based algorithms
that are the actual subject of my research — rather than a decorative sidebar.

---

## 12. Additional content

### Name
Yin Zhang

### One-line description
PhD Student, Department of Architecture, National University of Singapore — AI-driven generative design for circular cities

### Short bio
Hi, I'm Yin Zhang — a PhD student in the Department of Architecture at the National University of Singapore,
working with Prof. Rudi Stouffs and Prof. Frederick Chando Kim. My research sits between parametric design,
form generation, and performance-driven design optimization, currently focused on climate-adaptive
renovation of ageing residential stock across building and urban scales — developing intelligent, sustainable
design methods. Before NUS, I completed a Master's by research at Tianjin University and a Bachelor's at
Xiamen University, with research experience spanning building-stock analysis, behavioural computing, and
human-computer interaction.

_(Source: combined from `private-inputs/Zhang Yin Bio 2026.docx` and the CV's Research Interests section —
adjust tone/length freely, it's your voice to keep.)_

> Note: AI_SLOP_CHECKLIST.md flags "Hi, I'm..." openers as a generic pattern to avoid *unless there's a
> deliberate reason*. You asked for a greeting tone specifically, so I kept it — but the checklist's actual
> test is whether the sentence after it is specific to you (supervisors, exact research focus, real
> institutions) rather than generic filler. This version passes that test; a plain "Hi, I'm a PhD student
> researching design" would not.

### Project / Work 1
Title: Rural Residential Layout Generation and Evaluation (Wave Function Collapse Algorithm)
Year: 2025 (journal) / 2024 (conference)
Type: Journal paper — International Journal of Architectural Computing
One-line description: Generative layout method for rural residences using the Wave Function Collapse algorithm.
Image filename: _(add to assets/ if you have a diagram/render)_

### Project / Work 2
Title: Climate-Aware Adaptive Regeneration of Ageing Housing Stock
Year: 2026
Type: Conference paper — CAADRIA 2026
One-line description: Agent-based framework for residential layout design and optimization under climate constraints.
Image filename: _(add to assets/ if you have a diagram/render)_

### Project / Work 3
Title: Urban Block Generation and Optimization (Deep Reinforcement Learning)
Year: 2025 (Master's thesis, Tianjin University)
Type: Thesis / methodology
One-line description: Urban block generation and optimization method based on deep reinforcement learning.
Image filename: _(add to assets/ if you have a diagram/render)_

> Consider a 4th entry for built/exhibition work (e.g. Tonghua Hope Town or Made in Singapore) if you want
> the site to show physical design practice alongside computational research.

### Links
Email: zhangyin@u.nus.edu
GitHub:
LinkedIn: https://www.linkedin.com/in/yin-zhang-b10527326/
ResearchGate: https://www.researchgate.net/profile/Yin-Zhang-113?ev=hdr_xprf
Google Scholar: https://scholar.google.com/citations?user=qu-u2WUAAAAJ&hl=zh-CN
CDCD Lab: https://cdcd.ch/

---

## 13. Global constraints

The site should:
- be responsive;
- use semantic, understandable HTML;
- keep CSS readable;
- use minimal JavaScript;
- use no framework unless there is a clear reason;
- use no more than 2 typefaces;
- use no more than 1 accent colour;
- have clear visual hierarchy;
- use whitespace deliberately;
- treat imagery deliberately;
- remain understandable enough for me to edit.

---

## 14. Avoid by default

Unless my references clearly justify them, avoid:
- generic gradient hero backgrounds;
- glassmorphism;
- rows of floating rounded cards;
- excessive rounded corners;
- generic "Hi, I'm X" hero copy;
- random animated particles;
- meaningless progress bars;
- fake testimonials;
- decorative icons beside every heading;
- excessive pill-shaped UI;
- generic SaaS/startup visual language;
- animation without a design purpose.

---

## 15. Final identity test

> Someone should know this site belongs to me because __________________________________________.

the metadata rail that structures the whole page is built like the rule-based systems (shape grammar,
cellular automata, coordinate grids) my own research generates — the site's own layout logic is a small
argument for how I think about generative design, not just a container for my CV.
