// Gera a arte da plaquinha A5 (14,8 × 21 cm) com o QR code dentro da lente do
// microscópio. Saída: placa/placa-a5.html (abre no navegador e imprime em A5).
//   node scripts/placa.mjs
import QRCode from 'qrcode'
import { writeFileSync, mkdirSync } from 'node:fs'

const URL_SITE = 'https://bernardo-vignatti.github.io/arroio-curuzu/'
const C = {
  deep: '#05110f', deep2: '#0c1a14', bone: '#e9efe8', boneDim: '#a6b8b0',
  paper: '#ecebe2', ring: '#0a0f0e', river: '#8fc7b0',
  fibers: ['#2b3f9e', '#2b3f9e', '#2b3f9e', '#1c2240', '#a8823a'],
}

// aleatório com semente: a arte sai sempre igual
let seed = 105
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)

// medidas em mm
const W = 148, H = 210
const cx = 74, cy = 101 // centro da lente
const R = 46 // papel dentro da lente
const QS = 48 // lado do QR (com margem branca)

// ---------- QR ----------
const qr = QRCode.create(URL_SITE, { errorCorrectionLevel: 'H' })
const n = qr.modules.size
const quiet = 3
const cell = QS / (n + quiet * 2)
const qx = cx - QS / 2, qy = cy - QS / 2
// cada sequência de módulos escuros na linha vira um retângulo só (sem emendas finas)
let qrPath = ''
for (let y = 0; y < n; y++)
  for (let x = 0; x < n; x++) {
    if (!qr.modules.get(x, y) || (x > 0 && qr.modules.get(x - 1, y))) continue
    let run = 1
    while (x + run < n && qr.modules.get(x + run, y)) run++
    const px = qx + (x + quiet) * cell, py = qy + (y + quiet) * cell
    const w = run * cell, h = cell + 0.02 // leve sobreposição vertical
    qrPath += `M${px.toFixed(3)} ${py.toFixed(3)}h${w.toFixed(3)}v${h.toFixed(3)}h${(-w).toFixed(3)}z`
  }

// ---------- fibras no papel (fora da área do QR) ----------
const keepOut = (x, y) => Math.abs(x - cx) < QS / 2 + 2.2 && Math.abs(y - cy) < QS / 2 + 2.2
const inside = (x, y) => Math.hypot(x - cx, y - cy) < R - 1.5
let fibers = ''
let made = 0, tries = 0
while (made < 34 && tries++ < 4000) {
  let x = cx + (rnd() * 2 - 1) * R, y = cy + (rnd() * 2 - 1) * R
  if (!inside(x, y) || keepOut(x, y)) continue
  const frag = rnd() < 0.22
  const color = C.fibers[Math.floor(rnd() * C.fibers.length)]
  if (frag) {
    // fragmento: polígono pequeno
    const k = 5 + Math.floor(rnd() * 3), s = 0.7 + rnd() * 0.9
    const pts = Array.from({ length: k }, (_, i) => {
      const t = (i / k) * Math.PI * 2, r = s * (0.5 + rnd() * 0.5)
      return [x + Math.cos(t) * r, y + Math.sin(t) * r]
    })
    if (pts.some(([a, b]) => !inside(a, b) || keepOut(a, b))) continue
    fibers += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L')}Z" fill="${color}"/>`
  } else {
    // fibra: linha curva
    let a = rnd() * Math.PI * 2
    const pts = [[x, y]]
    const seg = 1.6 + rnd() * 1.6
    for (let i = 0; i < 4; i++) {
      a += (rnd() - 0.5) * 1.4
      x += Math.cos(a) * seg
      y += Math.sin(a) * seg
      pts.push([x, y])
    }
    if (pts.some(([a2, b]) => !inside(a2, b) || keepOut(a2, b))) continue
    const w = (0.35 + rnd() * 0.45).toFixed(2)
    fibers += `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  }
  made++
}

// textura do papel: fibras de celulose bem claras
let paper = ''
for (let i = 0; i < 70; i++) {
  let x = cx + (rnd() * 2 - 1) * R, y = cy + (rnd() * 2 - 1) * R, a = rnd() * 6.28
  const pts = [[x, y]]
  for (let k = 0; k < 4; k++) {
    a += (rnd() - 0.5) * 0.9
    x += Math.cos(a) * 4
    y += Math.sin(a) * 4
    pts.push([x, y])
  }
  paper += `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ')}" fill="none" stroke="rgb(150,150,140)" stroke-opacity="${(0.08 + rnd() * 0.1).toFixed(2)}" stroke-width="0.3"/>`
}

// partículas quase invisíveis na água (fundo)
let specks = ''
for (let i = 0; i < 90; i++) {
  const x = rnd() * W, y = rnd() * H
  if (Math.hypot(x - cx, y - cy) < R + 8) continue
  const a = rnd() * 6.28, l = 0.8 + rnd() * 1.6
  specks += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + Math.cos(a) * l).toFixed(1)}" y2="${(y + Math.sin(a) * l).toFixed(1)}" stroke="#7d9bff" stroke-opacity="${(0.12 + rnd() * 0.18).toFixed(2)}" stroke-width="0.35" stroke-linecap="round"/>`
}

// rio: faixa com os três pontos
const riverD = 'M14 182 C 30 176, 40 188, 52 182 S 70 176, 78 183 S 96 189, 104 182 S 122 177, 134 182'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm">
  <defs>
    <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.deep2}"/><stop offset="1" stop-color="${C.deep}"/>
    </linearGradient>
    <radialGradient id="luz" cx="0.35" cy="-0.05" r="0.9">
      <stop offset="0" stop-color="#aad7be" stop-opacity="0.16"/><stop offset="1" stop-color="#aad7be" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vinheta" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.62" stop-color="#1e283c" stop-opacity="0"/><stop offset="1" stop-color="#1e283c" stop-opacity="0.32"/>
    </radialGradient>
    <clipPath id="lente"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#agua)"/>
  <rect width="${W}" height="${H}" fill="url(#luz)"/>
  ${specks}

  <text x="12" y="27" font-family="Bricolage Grotesque" font-weight="760" font-size="15.4" letter-spacing="-0.6" fill="${C.bone}">Essa água</text>
  <text x="12" y="42" font-family="Bricolage Grotesque" font-weight="760" font-size="15.4" letter-spacing="-0.6" fill="${C.bone}">parece limpa.</text>

  <!-- lente do microscópio com o QR no papel do filtro -->
  <circle cx="${cx}" cy="${cy + 1.6}" r="${R + 4}" fill="#000" opacity="0.45"/>
  <g clip-path="url(#lente)">
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="${C.paper}"/>
    ${paper}
    ${fibers}
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#vinheta)"/>
  </g>
  <rect x="${qx}" y="${qy}" width="${QS}" height="${QS}" rx="1.6" fill="#ffffff"/>
  <path d="${qrPath}" fill="${C.deep}" shape-rendering="crispEdges"/>
  <circle cx="${cx}" cy="${cy}" r="${R + 2}" fill="none" stroke="${C.ring}" stroke-width="4"/>
  <circle cx="${cx}" cy="${cy}" r="${R + 4.6}" fill="none" stroke="${C.bone}" stroke-opacity="0.35" stroke-width="0.3"/>

  <text x="${cx}" y="161" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="700" font-size="6.2" letter-spacing="-0.15" fill="${C.bone}">Aponte a câmera e olhe de perto.</text>
  <text x="${cx}" y="168.5" text-anchor="middle" font-family="Atkinson Hyperlegible Next" font-size="3.6" fill="${C.boneDim}">Uma viagem pelo arroio, do trecho rural ao urbano.</text>

  <path d="${riverD}" fill="none" stroke="${C.river}" stroke-opacity="0.18" stroke-width="3.2" stroke-linecap="round"/>
  <path d="${riverD}" fill="none" stroke="${C.river}" stroke-width="0.55" stroke-linecap="round"/>
  ${[[52, 182, 'Rural'], [78, 183, 'Transição'], [104, 182, 'Urbano']]
    .map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${C.deep}" stroke="${C.river}" stroke-width="0.45"/><text x="${x}" y="${y + 6.4}" text-anchor="middle" font-family="Atkinson Hyperlegible Next" font-weight="700" font-size="2.7" fill="${C.boneDim}">${t}</text>`)
    .join('')}

  <text x="12" y="199.5" font-family="Bricolage Grotesque" font-weight="700" font-size="3.9" fill="${C.bone}">Poluição Invisível no Arroio do Curuzu</text>
  <text x="12" y="204.6" font-family="Atkinson Hyperlegible Next" font-size="2.7" fill="${C.boneDim}">Turma 105 · Colégio São José · Mostra científica 2026</text>
  <text x="136" y="204.6" text-anchor="end" font-family="Atkinson Hyperlegible Next" font-size="2.5" fill="${C.boneDim}">bernardo-vignatti.github.io/arroio-curuzu</text>
</svg>`

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Plaquinha A5 · Arroio do Curuzu</title>
<style>
@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;src:url('../public/fonts/bricolage-grotesque-latin.woff2') format('woff2')}
@font-face{font-family:'Atkinson Hyperlegible Next';font-weight:200 800;src:url('../public/fonts/atkinson-hyperlegible-next-latin.woff2') format('woff2')}
@page{size:148mm 210mm;margin:0}
html,body{margin:0;padding:0;background:#555}
svg{display:block;width:148mm;height:210mm;margin:0 auto}
@media print{html,body{background:none}}
</style></head><body>
${svg}
</body></html>`

mkdirSync('placa', { recursive: true })
writeFileSync('placa/placa-a5.html', html)
writeFileSync('placa/placa-a5.svg', svg)
console.log(`placa gerada: QR ${n}x${n} módulos, ${made} fibras`)
