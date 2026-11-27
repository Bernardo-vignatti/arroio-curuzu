import './style.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Water } from './water'
import { makePlant } from './plant'
import { GROUPS, lengthAt, fmt } from './data'

gsap.registerPlugin(ScrollTrigger)

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector(s) as T
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll(s)] as T[]
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

/* ---------- rolagem suave ---------- */
let lenis: Lenis | null = null
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis!.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
for (const a of $$<HTMLAnchorElement>('a[href^="#"]')) {
  a.addEventListener('click', (e) => {
    const target = $(a.getAttribute('href')!)
    if (!target) return
    e.preventDefault()
    lenis ? lenis.scrollTo(target, { duration: 1.6 }) : target.scrollIntoView()
  })
}

/* ---------- água + lente ---------- */
const water = new Water($<HTMLCanvasElement>('#water'), reduced)
water.start()
if (import.meta.env.DEV) Object.assign(window, { water })

const hero = $('.hero')
const lensSlot = $('.hero__lens')
const placeLens = () => {
  if (innerWidth >= 700) return void (water.home = null)
  const r = lensSlot.getBoundingClientRect()
  const y = r.top + scrollY + r.height / 2
  water.setHome(innerWidth / 2, y, Math.max(56, Math.min(innerWidth * 0.3, r.height / 2 - 6)))
}
placeLens()
addEventListener('resize', placeLens)
document.fonts?.ready.then(placeLens)
document.documentElement.classList.toggle('touch', matchMedia('(pointer: coarse)').matches)
hero.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') water.pointer(e.clientX, e.clientY)
})
// no toque: deslize vertical sempre rola a página; só um gesto que começa
// na lente e vai para o lado arrasta a lente
let touch: { x: number; y: number; decided: boolean } | null = null
hero.addEventListener('touchstart', (e) => {
  const t = e.touches[0]
  touch = water.hit(t.clientX, t.clientY) ? { x: t.clientX, y: t.clientY, decided: false } : null
}, { passive: true })
hero.addEventListener(
  'touchmove',
  (e) => {
    if (!touch) return
    const t = e.touches[0]
    if (!touch.decided) {
      const dx = Math.abs(t.clientX - touch.x), dy = Math.abs(t.clientY - touch.y)
      if (dx + dy < 6) return
      touch.decided = true
      if (dy > dx) return void (touch = null) // é rolagem
      water.lens.drag = true
    }
    if (e.cancelable) e.preventDefault()
    water.pointer(t.clientX, t.clientY)
  },
  { passive: false },
)
for (const ev of ['touchend', 'touchcancel'])
  hero.addEventListener(ev, () => {
    touch = null
    water.lens.drag = false
  })

// a lente some conforme a abertura sai da tela; o topo se esconde ao descer
const masthead = $('.masthead')
let lastY = scrollY
gsap.ticker.add(() => {
  const r = hero.getBoundingClientRect()
  water.lens.onTarget = clamp(1 + r.top / (r.height * 0.55))
  if (r.bottom < 0) water.lens.on = 0
  const y = scrollY
  if (Math.abs(y - lastY) > 4) {
    masthead.classList.toggle('is-hidden', y > lastY && y > innerHeight * 0.5)
    lastY = y
  }
})

if (!reduced) {
  gsap.from('.hero__title .line', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.15 })
  gsap.from('.hero__sub, .hero__hint, .dive', { opacity: 0, y: 16, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.6 })
}

/* turbidez por seção (a viagem controla a sua própria) */
const murkBy: [string, number][] = [
  ['.hero', 0],
  ['.explain', 0.08],
  ['.method', 0.5],
  ['.growth', 0.55],
  ['.people', 0.6],
  ['.act', 0.35],
  ['.credits', 0.3],
]
for (const [sel, m] of murkBy) {
  ScrollTrigger.create({
    trigger: sel,
    start: 'top 60%',
    end: 'bottom 40%',
    onToggle: (s) => s.isActive && (water.murkTarget = m),
  })
}

/* ---------- régua de 5 mm e garrafa quebrando ---------- */
{
  const ticks = $('.mm__ticks')
  const NS = 'http://www.w3.org/2000/svg'
  for (let i = 0; i <= 10; i++) {
    const x = 40 + i * 25
    const l = document.createElementNS(NS, 'line')
    l.setAttribute('x1', String(x))
    l.setAttribute('x2', String(x))
    l.setAttribute('y1', '86')
    l.setAttribute('y2', String(i % 2 ? 98 : 106))
    ticks.append(l)
  }
  const shards = $$<SVGElement>('.mm__shards > *')
  if (!reduced) {
    gsap.fromTo(
      shards,
      { x: (i) => -i * 24, y: (i) => -i * 3, rotate: 0, opacity: 1 },
      {
        x: 0,
        y: 0,
        rotate: (i) => (i % 2 ? 1 : -1) * (8 + i * 6),
        ease: 'none',
        scrollTrigger: { trigger: '.explain', start: 'top 85%', end: 'center 45%', scrub: true },
      },
    )
  }
}

/* ---------- viagem pelo arroio ---------- */
{
  const STOP_CM = [4.1, 3.5, 2.9, 2.3]
  const STOP_INH = [8.9, 22.2, 35.6, 48.9]
  const STOP_DMG = [0.05, 0.25, 0.75, 0.95]
  const STOP_MURK = [0.12, 0.5, 1, 0.85]
  const panels = $$('.stop')
  const photos = $$('.journey__photos img')
  const inhib = $('[data-inhib]')
  const gaugeLinks = $$('.gauge a')

  const plant = makePlant({ ruler: true, ghost: true, label: 'Raízes da cebolinha comparadas às do controle' })
  plant.svg.setAttribute('preserveAspectRatio', 'xMinYMid meet') // o rótulo da régua sobra para a direita
  $('[data-journey-plant]').append(plant.svg)

  // marcador no rio: comprimentos do caminho onde ficam os pontos 1, 2 e 3
  const river = $<SVGPathElement>('#river-path')
  const marker = $<SVGCircleElement>('.river__marker')
  const total = river.getTotalLength()
  const lenAtY = (y: number) => {
    let best = 0, bd = 1e9
    for (let l = 0; l <= total; l += 2) {
      const d = Math.abs(river.getPointAtLength(l).y - y)
      if (d < bd) (bd = d), (best = l)
    }
    return best
  }
  const STOP_LEN = [lenAtY(250), lenAtY(450), lenAtY(640), total]

  let active = -1
  const setJourney = (p: number) => {
    // x vai de -0.4 (raiz nascendo) até 3 (último ponto); cada inteiro é um ponto
    const x = p * 3.6 - 0.4
    let cm: number, inh: number, dmg: number, murk: number, len: number, idx: number
    if (x < 0) {
      const g = smooth(clamp((x + 0.4) / 0.4))
      cm = STOP_CM[0] * g
      inh = STOP_INH[0]
      dmg = STOP_DMG[0]
      murk = STOP_MURK[0] * g
      len = STOP_LEN[0] * g
      idx = 0
    } else {
      const i = Math.min(2, Math.floor(x))
      const f = x >= 3 ? 1 : x - i
      const e = smooth(clamp((f - 0.45) / 0.55)) // segura no ponto, depois desce
      cm = lerp(STOP_CM[i], STOP_CM[i + 1], e)
      inh = lerp(STOP_INH[i], STOP_INH[i + 1], e)
      dmg = lerp(STOP_DMG[i], STOP_DMG[i + 1], e)
      murk = lerp(STOP_MURK[i], STOP_MURK[i + 1], e)
      len = lerp(STOP_LEN[i], STOP_LEN[i + 1], e)
      idx = e > 0.5 ? i + 1 : i
    }
    plant.set(cm, dmg)
    inhib.textContent = `${fmt(inh)}%`
    water.murkTarget = murk
    const pt = river.getPointAtLength(len)
    marker.setAttribute('cx', String(pt.x))
    marker.setAttribute('cy', String(pt.y))
    if (idx !== active) {
      active = idx
      panels.forEach((el, k) => el.classList.toggle('is-active', k === idx))
      photos.forEach((el, k) => el.classList.toggle('is-active', k === idx))
      gaugeLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.gauge === String(idx + 1)))
    }
  }
  setJourney(0)
  ScrollTrigger.create({
    trigger: '.journey',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => setJourney(s.progress),
    onToggle: (s) => s.isActive && setJourney(s.progress),
  })
}

/* ---------- raízes dia a dia ---------- */
{
  const box = $('[data-growth]')
  const dayEl = $('[data-day]')
  const slider = $<HTMLInputElement>('[data-day-slider]')
  const DMG = [0, 0.05, 0.25, 0.75, 0.95]
  const items = GROUPS.map((g, i) => {
    const fig = document.createElement('figure')
    fig.className = 'growth__item' + (g.id === 'mp' ? ' growth__item--lab' : '')
    const plant = makePlant({ ruler: i === 0, compact: true, label: `Raízes do grupo ${g.name}` })
    const cap = document.createElement('figcaption')
    cap.innerHTML = `<span class="growth__name">${g.short}</span><span class="growth__cm"></span>`
    fig.append(plant.svg, cap)
    box.append(fig)
    return { g, plant, cm: cap.querySelector('.growth__cm') as HTMLElement, dmg: DMG[i] }
  })
  const setDay = (day: number) => {
    const late = clamp((day - 4) / 3) // o dano aparece com o tempo
    for (const it of items) {
      const cm = lengthAt(it.g, day)
      it.plant.set(cm, it.dmg * late)
      it.cm.textContent = `${fmt(cm)} cm`
    }
    dayEl.textContent = String(Math.min(7, Math.floor(day + 0.001)))
    slider.value = String(day)
  }
  setDay(1)
  const st = ScrollTrigger.create({
    trigger: '.growth__track',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => setDay(1 + 6 * clamp(s.progress / 0.88)), // segura no dia 7 no fim
  })
  slider.addEventListener('input', () => {
    const d = Number(slider.value)
    setDay(d)
    // leva a rolagem junto, para o slider e a página não brigarem
    const y = st.start + ((d - 1) / 6) * 0.88 * (st.end - st.start)
    lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y)
  })

  // tabela completa
  const tbody = $('[data-table]')
  tbody.innerHTML = GROUPS.map(
    (g) =>
      `<tr><th scope="row">${g.name}</th>${g.days.map((d) => `<td>${fmt(d)}</td>`).join('')}<td>${fmt(g.inhibition)}%</td></tr>`,
  ).join('')
}

/* ---------- comunidade: 27 pessoas ---------- */
{
  const grid = $('[data-people]')
  const NS = 'http://www.w3.org/2000/svg'
  const people: SVGSVGElement[] = []
  for (let i = 0; i < 27; i++) {
    const s = document.createElementNS(NS, 'svg')
    s.setAttribute('viewBox', '0 0 24 40')
    s.innerHTML = '<circle cx="12" cy="7" r="5.5"/><path d="M2 39v-13c0-6 4.5-11 10-11s10 5 10 11v13z"/>'
    grid.append(s)
    people.push(s)
  }
  // conjuntos fixos (embaralhamento determinístico) para cada pergunta
  const pick = (n: number, seed: number) => {
    const idx = [...Array(27).keys()]
    let x = seed
    for (let i = idx.length - 1; i > 0; i--) {
      x = (x * 9301 + 49297) % 233280
      const j = Math.floor((x / 233280) * (i + 1))
      ;[idx[i], idx[j]] = [idx[j], idx[i]]
    }
    return new Set(idx.slice(0, n))
  }
  const SETS = [new Set([...Array(27).keys()]), pick(15, 7), pick(15, 31), pick(23, 5)]
  const steps = $$('.people__steps li')
  let cur = -1
  const setStep = (k: number) => {
    if (k === cur) return
    cur = k
    steps.forEach((li, i) => li.classList.toggle('is-active', i === k))
    people.forEach((p, i) => p.classList.toggle('is-on', SETS[k].has(i)))
  }
  setStep(0)
  ScrollTrigger.create({
    trigger: '.people',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => setStep(Math.min(3, Math.floor(s.progress * 4))),
  })
}

/* ---------- profundímetro: seções fora da viagem ---------- */
for (const [sel, g] of [
  ['.hero', 0],
  ['.method', 4],
  ['.growth', 4],
  ['.lens', 5],
  ['.people', 6],
  ['.act', 7],
  ['.credits', 7],
] as const) {
  ScrollTrigger.create({
    trigger: sel,
    start: 'top 50%',
    end: 'bottom 50%',
    onToggle: (s) => s.isActive && $$('.gauge a').forEach((a) => a.classList.toggle('is-active', a.dataset.gauge === String(g))),
  })
}

// sobre o papel claro do filtro, o profundímetro some para não cobrir as fotos
ScrollTrigger.create({ trigger: '.lens', start: 'top 60%', end: 'bottom 40%', toggleClass: { targets: '.gauge', className: 'is-muted' } })
ScrollTrigger.create({ trigger: '.lens', start: 'top 48px', end: 'bottom 48px', toggleClass: { targets: '.masthead', className: 'on-paper' } })

addEventListener('load', () => {
  ScrollTrigger.refresh()
  // só em desenvolvimento: ?sec=.journey&f=0.5 abre a página no meio de uma cena (para capturas)
  const q = new URLSearchParams(location.search)
  const sec = import.meta.env.DEV && q.get('sec')
  if (sec) {
    const el = $(sec)
    scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * Number(q.get('f') || 0))
    ScrollTrigger.update()
  }
})
