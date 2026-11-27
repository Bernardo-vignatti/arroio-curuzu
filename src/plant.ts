// Cebolinha desenhada em SVG: bulbo, raízes que crescem até o comprimento
// medido e régua milimetrada ao lado.
import { MAX_CM, fmt } from './data'

const NS = 'http://www.w3.org/2000/svg'
const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) => {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, String(attrs[k]))
  return e
}

const CM = 52 // unidades de SVG por centímetro
const TOP = 96 // onde as raízes começam
const STRANDS = [
  { dx: 0, f: 1, sway: 6 },
  { dx: -8, f: 0.9, sway: -10 },
  { dx: 8, f: 0.94, sway: 12 },
  { dx: -14, f: 0.78, sway: -18 },
  { dx: 15, f: 0.82, sway: 20 },
  { dx: -4, f: 0.86, sway: -4 },
  { dx: 5, f: 0.7, sway: 9 },
]

type Strand = { path: SVGPathElement; len: number; f: number; tip: SVGCircleElement; hairs: SVGPathElement[]; hairAt: number[] }

export type Plant = {
  svg: SVGSVGElement
  set(cm: number, damage: number): void
}

export function makePlant(opts: { ruler?: boolean; ghost?: boolean; label?: string; compact?: boolean } = {}): Plant {
  const rulerW = opts.ruler ? 46 : 0
  const half = opts.compact ? 40 : 75
  const W = half * 2 + rulerW
  const H = TOP + MAX_CM * CM + 34
  const cx = rulerW + half
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plant', role: 'img' })
  if (opts.label) svg.setAttribute('aria-label', opts.label)

  // régua
  let mark: SVGGElement | null = null
  let markText: SVGTextElement | null = null
  if (opts.ruler) {
    const g = el('g', { class: 'plant__ruler' })
    g.append(el('line', { x1: 30, y1: TOP, x2: 30, y2: TOP + 5 * CM, class: 'ruler-axis' }))
    for (let mm = 0; mm <= 50; mm++) {
      const y = TOP + (mm / 10) * CM
      const long = mm % 10 === 0
      const mid = mm % 5 === 0
      g.append(el('line', { x1: 30, y1: y, x2: 30 - (long ? 12 : mid ? 8 : 4), y2: y, class: long ? 'tick tick--cm' : 'tick' }))
      if (long) {
        const t = el('text', { x: 14, y: y + 4, class: 'ruler-num', 'text-anchor': 'end' })
        t.textContent = String(mm / 10)
        g.append(t)
      }
    }
    const unit = el('text', { x: 14, y: TOP - 12, class: 'ruler-num', 'text-anchor': 'end' })
    unit.textContent = 'cm'
    g.append(unit)
    mark = el('g', { class: 'ruler-mark' })
    mark.append(el('line', { x1: 32, y1: 0, x2: cx + (opts.compact ? 30 : 40), y2: 0 }))
    if (!opts.compact) {
      markText = el('text', { x: cx + 44, y: 4, class: 'ruler-value' })
      mark.append(markText)
    }
    g.append(mark)
    svg.append(g)
  }

  // fantasma: raízes do controle (4,5 cm), o que deveria ter crescido
  if (opts.ghost) {
    const gg = el('g', { class: 'plant__ghost' })
    for (const s of STRANDS) gg.append(el('path', { d: strandD(cx, s, MAX_CM * CM * s.f) }))
    svg.append(gg)
  }

  // raízes
  const roots = el('g', { class: 'plant__roots' })
  const strands: Strand[] = STRANDS.map((s) => {
    const full = MAX_CM * CM * s.f
    const path = el('path', { d: strandD(cx, s, full) })
    roots.append(path)
    const len = 0 // medido no primeiro set(), já no DOM
    const tip = el('circle', { r: 2.6, class: 'root-tip' })
    roots.append(tip)
    // raízes secundárias: pequenos pelos ao longo da raiz
    const hairs: SVGPathElement[] = []
    const hairAt: number[] = []
    for (let k = 0.25; k < 0.95; k += 0.16) {
      const h = el('path', { class: 'root-hair' })
      hairs.push(h)
      hairAt.push(k)
      roots.append(h)
    }
    return { path, len, f: s.f, tip, hairs, hairAt }
  })
  svg.append(roots)

  // bulbo e folhas
  const bulb = el('g', { class: 'plant__bulb' })
  bulb.append(
    el('path', { class: 'leaf', d: `M${cx - 6} 52 C${cx - 10} 30 ${cx - 16} 14 ${cx - 22} 0` }),
    el('path', { class: 'leaf', d: `M${cx} 50 C${cx} 30 ${cx + 2} 12 ${cx + 2} 0` }),
    el('path', { class: 'leaf', d: `M${cx + 6} 52 C${cx + 12} 32 ${cx + 20} 16 ${cx + 28} 2` }),
    el('path', {
      class: 'bulb',
      d: `M${cx - 9} 50 C${cx - 26} 62 ${cx - 28} 86 ${cx - 12} 96 L${cx + 12} 96 C${cx + 28} 86 ${cx + 26} 62 ${cx + 9} 50 Z`,
    }),
    el('path', { class: 'bulb-line', d: `M${cx - 4} 54 C${cx - 14} 66 ${cx - 14} 84 ${cx - 6} 94` }),
    el('path', { class: 'bulb-line', d: `M${cx + 5} 54 C${cx + 13} 66 ${cx + 13} 84 ${cx + 6} 94` }),
  )
  svg.append(bulb)

  let measured = false
  const measure = () => {
    if (measured) return
    for (const s of strands) {
      s.len = s.path.getTotalLength()
      s.path.style.strokeDasharray = `${s.len} ${s.len}`
    }
    measured = true
  }

  return {
    svg,
    set(cm: number, damage: number) {
      measure()
      const frac = Math.max(0, cm / MAX_CM)
      for (const s of strands) {
        const shown = s.len * Math.min(1, frac)
        s.path.style.strokeDashoffset = String(s.len - shown)
        const p = s.path.getPointAtLength(Math.max(0.01, shown))
        s.tip.setAttribute('cx', String(p.x))
        s.tip.setAttribute('cy', String(p.y))
        // ápice escurecido conforme o dano (necrose observada no Ponto 3 e no laboratório)
        s.tip.style.fill = mix('#efe6d2', '#4a2e18', damage)
        s.tip.setAttribute('r', String(2.4 + damage * 2))
        // raízes secundárias só onde a raiz já chegou, e somem com o dano
        s.hairs.forEach((h, i) => {
          const at = s.hairAt[i] * s.len
          if (at > shown || damage > 0.55) {
            h.style.opacity = '0'
            return
          }
          const a = s.path.getPointAtLength(at)
          const b = s.path.getPointAtLength(Math.min(s.len, at + 2))
          const ang = Math.atan2(b.y - a.y, b.x - a.x) + (i % 2 ? 1 : -1) * 1.0
          const L = 9 * (1 - damage)
          h.setAttribute('d', `M${a.x} ${a.y} l${Math.cos(ang) * L} ${Math.sin(ang) * L}`)
          h.style.opacity = String(0.7 * (1 - damage))
        })
      }
      if (mark) mark.setAttribute('transform', `translate(0 ${TOP + cm * CM})`)
      if (markText) markText.textContent = `${fmt(cm)} cm`
    },
  }
}

function strandD(cx: number, s: (typeof STRANDS)[number], len: number) {
  const x0 = cx + s.dx
  const y0 = TOP - 2
  const x1 = x0 + s.sway
  const y1 = y0 + len
  return `M${x0} ${y0} C${x0 + s.sway * 0.2} ${y0 + len * 0.35} ${x1 - s.sway * 0.6} ${y0 + len * 0.7} ${x1} ${y1}`
}

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16))
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16))
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.min(1, Math.max(0, t)))).join(',')})`
}
