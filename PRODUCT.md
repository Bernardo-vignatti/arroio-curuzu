# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TypeScript, no framework. Motion uses GSAP + ScrollTrigger and Lenis, particles are drawn on Canvas 2D, illustrations and charts are SVG. The site is a static build deployed to GitHub Pages. The user delegated the choice; I recommended it and the user approved the plan. Reasons: fast load on phones and a low risk of breaking under a 2-day deadline.

## Users

People visiting a school science fair (mostra científica) at Colégio São José, Caxias do Sul, RS, on 2026-11-28: students, parents, teachers and judges. They reach the site by scanning a QR code on a small placard next to the group's banner, on their own phone, standing, with roughly 1 to 3 minutes of attention. Secondary readers are the teachers/evaluators and the community of the Pérola neighborhood.

## Product Purpose

The site turns the article "Poluição Invisível no Arroio do Curuzu: O Impacto na Vida das Plantas" (Turma 105) into a hands-on experience instead of a wall of text. Success: in a minute or two, a visitor understands that water that looks clean can carry invisible pollution, sees the measured effect on onion roots growing worse from rural to urban, and leaves knowing what they can do. The full article stays reachable for anyone who wants depth.

## Positioning

This is the group's own data about a real stream in Flores da Cunha, RS. It covers three sampling points, 10 bulbs over 7 days, their own microscope photos of particles retained on lab filter paper, and a survey of 27 residents. A generic microplastics explainer cannot claim any of that.

## Operating Context

- Mobile-first, reached by QR code at a crowded fair. Venue Wi-Fi or 4G may be weak.
- The group may also show it on a laptop next to the banner.
- Portuguese (pt-BR) only.

## Capabilities and Constraints

- One-page scroll experience. The core interaction is a journey down the stream: Ponto 1 (rural) → Ponto 2 (transição) → Ponto 3 (urbano).
- Scientific honesty is binding: microplastics in the field water are **possible evidence, not confirmed**. Spectroscopic confirmation was not done, and the effects may come from combined urban pollutants. Copy must never overstate this.
- Deadline: live and printed on the QR placard before 2026-11-28.
- Deferred until after the fair: a quiz comparing visitors with residents, an interactive microscope magnifier, an English version and sound.

## Brand Commitments

- Group: Bernardo Vignatti, Elaisa Corso, Gabriel Britz, Henrique de Bastiani, Nicolas Franção, Valentin Rocca (public site uses first name + one surname, by the user's choice).
- School: Colégio São José, Turma 105. Discipline: Método Investigativo.
- Advisor: Prof.ª Me. Mariluza Rizzon. Coordination: Prof.ª Me. Andréia Borba, Prof.ª Elizete Baggio, Prof. Marcos Agnolin.
- User-chosen feel: dark and immersive, "under the water", with the invisible becoming visible.
- The site must not depend only on photos. Illustration, data and motion carry the story, and photos support it.

## Evidence on Hand

- Article (PDF): `docs/referencias/artigo-completo.pdf`. Banner: `docs/referencias/banner.pdf`.
- Table 1, mean root length in cm, days 1–7 (the user confirmed every row):
  - Controle (água mineral): 0.4, 0.9, 1.5, 2.3, 3.1, 3.8, 4.5. Inhibition 0%.
  - Ponto 1 (rural): 0.4, 0.8, 1.4, 2.1, 2.8, 3.5, 4.1. Inhibition 8.9%.
  - Ponto 2 (transição): 0.3, 0.6, 1.2, 1.7, 2.4, 2.8, 3.5. Inhibition 22.2%.
  - Ponto 3 (urbano): 0.4, 0.8, 1.1, 1.5, 2.0, 2.4, 2.9. Inhibition 35.6%.
  - MP Lab (mineral water + microplastics): 0.3, 0.5, 0.8, 1.0, 1.4, 1.9, 2.3. Inhibition 48.9%.
- Water appearance by point:
  - P1: clear, no odor, no visible particles.
  - P2: slight turbidity, small sediments, plastic at the margins.
  - P3: high turbidity, strong odor, altered color, suspended particles, packaging waste.
- Root changes at P3 and MP Lab: darkened tissue, no secondary roots, necrosis at the tips.
- Survey of 27 residents of the Pérola neighborhood:
  - Age: 37.0% are 31–45.
  - 63.0% have known the area for more than 10 years.
  - Water quality: 55.6% say bad or very bad, 37.0% regular, 7.4% good.
  - 74.1% say it got worse over the years.
  - Main sources of waste: 66.7% improper disposal, 25.9% runoff from floods.
  - 59.3% use single-use plastic frequently, and 81.5% separate recyclables.
  - 70.4% have seen improper disposal near the stream.
  - Microplastics: 55.6% never heard of them, 29.6% heard without understanding, 14.8% know the term.
  - Where they heard about them: social media 37.0%, TV/newspapers 29.6%, school 18.5%.
  - Organisms they think are affected: fish 77.8%, humans 70.4%, plants 33.3%.
  - Measures they want: environmental education 85.2%, school projects 74.1%, more bins 66.7%, enforcement 59.3%.
- Photos (HEIC originals in `fotos/`):
  - `fotos/arroio/`: 10 stream photos. IMG_5037–5039 show plastic waste and belong to the urban point. The rest mix the rural and transition points, which look alike and must not be labeled with a specific point.
  - `fotos/cebolinhas/`: 8 photos of the bioassay setup (bulbs in cups by a window).
  - `fotos/microscopio/`: 16 microscope photos of water filtered through lab filter paper (the white background is the filter), showing fibers and fragments retained, i.e. possible microplastics.
- Missing: no photos of the roots themselves, no group photo, no logo, no map file.

## Product Principles

- Show the gradient. The story is a continuous worsening from rural to urban, so every device should make that gradient felt.
- Honest science. Possible evidence is presented as possible. Numbers are exactly the article's.
- One idea per screen for a phone held in one hand at a fair.
- The invisible becomes visible: clean-looking water hides what only a closer look reveals.
- Leave the visitor with an action, not just alarm.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion`: the content must stay complete and readable with no scroll-driven animation.
- Readable contrast on a dark ground, outdoors or under bright fair lighting.
- Data must also be available as text, not only as an animation.
