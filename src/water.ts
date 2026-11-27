// Camada de água: fundo que muda de cor com a turbidez, partículas que
// quase não se veem a olho nu e uma lente de microscópio que as amplia.

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  a: number // ângulo
  va: number
  kind: 'fiber' | 'fragment'
  color: number // índice em PALETTE
  size: number
  pts: number[] // forma local (pares x,y), em unidades de "size"
  depth: number // 0..1, para paralaxe e brilho
}

// Cores medidas nas fotos do filtro: fibra azul-marinho, fibra escura, fragmento ocre.
const ON_PAPER = ['#2b3f9e', '#1c2240', '#a8823a']
const IN_WATER = ['#7d9bff', '#8a93b8', '#c9a45c']
const PALETTE_WEIGHTS = [0.62, 0.22, 0.16]

// Água: nascente limpa → transição → trecho urbano turvo.
const STOPS: [number, number, number][] = [
  [5, 17, 16],
  [12, 26, 20],
  [30, 26, 12],
]

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smoothstep = (t: number) => t * t * (3 - 2 * t)

function pickColor() {
  const r = Math.random()
  return r < PALETTE_WEIGHTS[0] ? 0 : r < PALETTE_WEIGHTS[0] + PALETTE_WEIGHTS[1] ? 1 : 2
}

function makeParticle(w: number, h: number): Particle {
  const fiber = Math.random() < 0.7
  const pts: number[] = []
  if (fiber) {
    // fibra: polilinha curva com 4 pontos
    let x = 0, y = 0, ang = Math.random() * Math.PI * 2
    for (let i = 0; i < 4; i++) {
      pts.push(x, y)
      ang += (Math.random() - 0.5) * 1.6
      x += Math.cos(ang)
      y += Math.sin(ang)
    }
  } else {
    // fragmento: polígono irregular
    const n = 5 + Math.floor(Math.random() * 3)
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2
      const r = 0.45 + Math.random() * 0.55
      pts.push(Math.cos(t) * r, Math.sin(t) * r)
    }
  }
  const depth = Math.random()
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.3) * 0.12,
    vy: (Math.random() - 0.5) * 0.06,
    a: Math.random() * Math.PI * 2,
    va: (Math.random() - 0.5) * 0.004,
    kind: fiber ? 'fiber' : 'fragment',
    color: fiber ? pickColor() : Math.random() < 0.5 ? 2 : 0,
    size: fiber ? 3 + Math.random() * 4 : 1.2 + Math.random() * 1.6,
    pts,
    depth,
  }
}

export class Water {
  private ctx: CanvasRenderingContext2D
  private w = 0
  private h = 0
  private dpr = 1
  private parts: Particle[] = []
  private paper: HTMLCanvasElement
  private paperPattern: CanvasPattern | null = null
  private time = 0
  /** turbidez atual (0 = nascente, 1 = urbano). */
  murk = 0
  murkTarget = 0
  /** lente */
  lens = { x: 0, y: 0, tx: 0, ty: 0, r: 120, on: 1, onTarget: 1, lastInput: -1e9 }
  private running = true

  constructor(private canvas: HTMLCanvasElement, private reduced: boolean) {
    this.ctx = canvas.getContext('2d')!
    this.paper = this.makePaper()
    this.resize()
    addEventListener('resize', () => this.resize())
    document.addEventListener('visibilitychange', () => {
      this.running = !document.hidden
      if (this.running) this.loop()
    })
  }

  private resize() {
    this.dpr = Math.min(devicePixelRatio || 1, 2)
    this.w = innerWidth
    this.h = innerHeight
    this.canvas.width = this.w * this.dpr
    this.canvas.height = this.h * this.dpr
    this.canvas.style.width = this.w + 'px'
    this.canvas.style.height = this.h + 'px'
    const count = Math.round(Math.min(420, (this.w * this.h) / 2600))
    while (this.parts.length < count) this.parts.push(makeParticle(this.w, this.h))
    this.parts.length = count
    if (!this.home) {
      this.lens.r = Math.min(this.h * 0.2, 170)
      if (!this.lens.x) {
        this.lens.x = this.lens.tx = this.w * 0.7
        this.lens.y = this.lens.ty = this.h * 0.52
      }
    }
    if (this.reduced) this.draw()
  }

  /** textura de papel-filtro: fibras de celulose claras, desenhada uma vez. */
  private makePaper() {
    const c = document.createElement('canvas')
    c.width = c.height = 512
    const g = c.getContext('2d')!
    g.fillStyle = '#ecebe2'
    g.fillRect(0, 0, 512, 512)
    g.lineCap = 'round'
    for (let i = 0; i < 320; i++) {
      g.strokeStyle = `rgba(${140 + Math.random() * 40},${145 + Math.random() * 40},${135 + Math.random() * 30},${0.05 + Math.random() * 0.09})`
      g.lineWidth = 0.6 + Math.random() * 1.2
      const pts: number[] = []
      let x = Math.random() * 512, y = Math.random() * 512, a = Math.random() * 6.28
      for (let k = 0; k < 6; k++) {
        pts.push(x, y)
        a += (Math.random() - 0.5) * 0.9
        x += Math.cos(a) * 16
        y += Math.sin(a) * 16
      }
      // desenha com "wrap" para a textura repetir sem emenda
      for (const ox of [-512, 0, 512])
        for (const oy of [-512, 0, 512]) {
          g.beginPath()
          for (let k = 0; k < pts.length; k += 2) g.lineTo(pts[k] + ox, pts[k + 1] + oy)
          g.stroke()
        }
    }
    return c
  }

  /** no celular, a lente mora no espaço livre entre o texto e o botão */
  home: { x: number; y: number; r: number; span: number } | null = null
  setHome(x: number, y: number, r: number, span: number) {
    this.home = { x, y, r, span }
    this.lens.r = r
    if (this.lens.lastInput < 0) {
      this.lens.x = this.lens.tx = x
      this.lens.y = this.lens.ty = y
    }
  }

  pointer(x: number, y: number) {
    this.lens.tx = x
    this.lens.ty = y
    this.lens.lastInput = this.time
  }

  start() {
    this.loop()
  }

  private loop = () => {
    if (!this.running) return
    if (!this.reduced) this.time += 1 / 60
    this.step()
    this.draw()
    requestAnimationFrame(this.loop)
  }

  /** celular: quanto a lente já abriu com a rolagem (0 = fechada, 1 = tela cheia) */
  open = 0
  private zoom = 3.2
  private lensCount = 22

  private step() {
    const L = this.lens
    const H = this.home
    if (H) {
      // celular: a rolagem abre a lente do lugar dela até cobrir a tela
      const e = smoothstep(clamp((this.open - 0.1) / 0.45))
      const drift = this.reduced ? 0 : Math.sin(this.time * 0.35) * (1 - e) * Math.max(0, H.span - H.r - 12)
      L.tx = lerp(H.x + drift, this.w / 2, e) // aberta, centraliza na tela
      L.ty = lerp(H.y, this.h / 2, e)
      L.r = lerp(H.r, Math.hypot(this.w, this.h) / 2 + 24, e)
      this.zoom = lerp(3.2, 5.4, e)
      this.lensCount = lerp(22, 90, e)
    }
    if (this.reduced) {
      // movimento reduzido: nada flutua; a cor da água e a lente mudam sem animação
      L.on = L.onTarget
      this.murk = this.murkTarget
      L.x = L.tx
      L.y = L.ty
      return
    }
    // PC sem mouse por 3 s: a lente passeia sozinha
    if (!H && this.time - L.lastInput > 3) {
      L.tx = this.w * 0.7 + Math.sin(this.time * 0.23) * this.w * 0.12
      L.ty = this.h * 0.52 + Math.sin(this.time * 0.31 + 1) * this.h * 0.08
    }
    const k = H ? 0.25 : 0.08
    L.x += (L.tx - L.x) * k
    L.y += (L.ty - L.y) * k
    L.on += (L.onTarget - L.on) * 0.08
    this.murk += (this.murkTarget - this.murk) * 0.05

    const speed = 1 + this.murk * 0.6
    for (const p of this.parts) {
      p.x += p.vx * speed * (0.5 + p.depth)
      p.y += p.vy * speed + Math.sin(this.time * 0.6 + p.depth * 9) * 0.05
      p.a += p.va
      if (p.x > this.w + 20) p.x = -20
      if (p.x < -20) p.x = this.w + 20
      if (p.y > this.h + 20) p.y = -20
      if (p.y < -20) p.y = this.h + 20
    }
  }

  private shape(ctx: CanvasRenderingContext2D, p: Particle, x: number, y: number, s: number) {
    const c = Math.cos(p.a), sn = Math.sin(p.a)
    ctx.beginPath()
    for (let i = 0; i < p.pts.length; i += 2) {
      const px = p.pts[i] * s, py = p.pts[i + 1] * s
      const rx = x + px * c - py * sn, ry = y + px * sn + py * c
      i === 0 ? ctx.moveTo(rx, ry) : ctx.lineTo(rx, ry)
    }
    if (p.kind === 'fragment') {
      ctx.closePath()
      ctx.fill()
    } else ctx.stroke()
  }

  private draw() {
    const { ctx, w, h, dpr } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const m = clamp(this.murk)

    // água
    const seg = m < 0.5 ? 0 : 1
    const t = m < 0.5 ? m * 2 : (m - 0.5) * 2
    const A = STOPS[seg], B = STOPS[seg + 1]
    const r = lerp(A[0], B[0], t), g = lerp(A[1], B[1], t), b = lerp(A[2], B[2], t)
    ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
    ctx.fillRect(0, 0, w, h)

    // luz filtrada vinda da superfície (cáusticas suaves); some com a turbidez
    const light = 0.11 * (1 - m * 0.7)
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.2 + i * 0.32) + Math.sin(this.time * 0.15 + i * 2) * w * 0.08
      const gr = ctx.createRadialGradient(cx, -h * 0.1, 0, cx, -h * 0.1, h * 0.9)
      gr.addColorStop(0, `rgba(170,215,190,${light})`)
      gr.addColorStop(1, 'rgba(170,215,190,0)')
      ctx.fillStyle = gr
      ctx.fillRect(0, 0, w, h)
    }
    // sedimento em suspensão: véu marrom que cresce com a turbidez
    if (m > 0.05) {
      ctx.fillStyle = `rgba(90,70,30,${m * 0.16})`
      ctx.fillRect(0, 0, w, h)
    }

    // partículas a olho nu: quase invisíveis na nascente, mais visíveis no trecho urbano
    const visible = Math.round(this.parts.length * (0.35 + 0.65 * m))
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (let i = 0; i < visible; i++) {
      const p = this.parts[i]
      const alpha = (0.07 + m * 0.3) * (0.5 + p.depth * 0.5)
      ctx.globalAlpha = alpha
      ctx.strokeStyle = ctx.fillStyle = IN_WATER[p.color]
      ctx.lineWidth = 0.8
      this.shape(ctx, p, p.x, p.y, p.size * 0.5)
    }
    ctx.globalAlpha = 1

    // lente do microscópio
    const L = this.lens
    if (L.on > 0.01) {
      const R = L.r * (0.85 + 0.15 * L.on)
      const zoom = this.zoom
      ctx.save()
      ctx.globalAlpha = L.on
      // sombra da lente na água (gradiente: mais leve que blur e igual no Safari);
      // aberta além da tela, não precisa de sombra
      if (R < Math.min(w, h) / 2) {
        const sh = ctx.createRadialGradient(L.x, L.y + 10, R * 0.9, L.x, L.y + 10, R + 26)
        sh.addColorStop(0, 'rgba(0,0,0,0.38)')
        sh.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = sh
        ctx.fillRect(L.x - R - 30, L.y - R - 20, (R + 30) * 2, (R + 40) * 2)
      }

      ctx.beginPath()
      ctx.arc(L.x, L.y, R, 0, Math.PI * 2)
      ctx.clip()
      // papel-filtro ampliado (paralaxe leve com a posição da lente)
      // padrão repetido: sem emendas entre ladrilhos
      this.paperPattern ??= ctx.createPattern(this.paper, 'repeat')!
      this.paperPattern.setTransform(new DOMMatrix([1.6, 0, 0, 1.6, -L.x * 0.4, -L.y * 0.4]))
      ctx.fillStyle = this.paperPattern
      ctx.fillRect(L.x - R, L.y - R, R * 2, R * 2)

      // o que estava escondido: as partículas da água, ampliadas. A água é
      // "dobrada" em ladrilhos de lado T para a lente sempre achar ~22 delas.
      const area = Math.PI * (R / zoom) ** 2
      const T = Math.sqrt((this.parts.length * area) / this.lensCount)
      const wrap = (v: number) => ((((v + T / 2) % T) + T) % T) - T / 2
      for (const p of this.parts) {
        const dx = wrap(p.x - L.x), dy = wrap(p.y - L.y)
        const sx = L.x + dx * zoom, sy = L.y + dy * zoom
        if (Math.abs(sx - L.x) > R + 60 || Math.abs(sy - L.y) > R + 60) continue
        ctx.strokeStyle = ctx.fillStyle = ON_PAPER[p.color]
        ctx.globalAlpha = L.on * (0.75 + p.depth * 0.25)
        ctx.lineWidth = p.kind === 'fiber' ? 1.6 + p.depth * 1.8 : 1
        this.shape(ctx, p, sx, sy, p.size * zoom * 0.9)
      }
      // vinheta da ocular
      ctx.globalAlpha = L.on
      const vg = ctx.createRadialGradient(L.x, L.y, R * 0.55, L.x, L.y, R)
      vg.addColorStop(0, 'rgba(30,40,60,0)')
      vg.addColorStop(1, 'rgba(30,40,60,0.45)')
      ctx.fillStyle = vg
      ctx.fillRect(L.x - R, L.y - R, R * 2, R * 2)
      ctx.restore()

      // aro da ocular
      ctx.save()
      ctx.globalAlpha = L.on
      ctx.beginPath()
      ctx.arc(L.x, L.y, R + 5, 0, Math.PI * 2)
      ctx.lineWidth = 10
      ctx.strokeStyle = '#0a0f0e'
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(L.x, L.y, R + 10.5, 0, Math.PI * 2)
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(232,239,233,0.35)'
      ctx.stroke()
      ctx.restore()
    }
  }
}
