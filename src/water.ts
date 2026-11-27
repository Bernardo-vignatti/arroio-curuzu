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
  // camadas desenhadas uma vez (no resize) e só reposicionadas a cada quadro
  private paperPattern!: CanvasPattern
  private lightLayer!: HTMLCanvasElement
  private vignette = Water.makeVignette()

  /** vinheta da ocular: escurece a borda, transparente fora do círculo */
  private static makeVignette() {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const vg = g.createRadialGradient(128, 128, 128 * 0.55, 128, 128, 128)
    vg.addColorStop(0, 'rgba(30,40,60,0)')
    vg.addColorStop(1, 'rgba(30,40,60,0.45)')
    g.fillStyle = vg
    g.beginPath()
    g.arc(128, 128, 128, 0, Math.PI * 2)
    g.fill()
    return c
  }

  /** luz da superfície: 3 manchas suaves, em 1/4 da resolução (é tudo degradê) */
  private makeLight() {
    const q = 4
    const c = document.createElement('canvas')
    c.width = Math.ceil((this.w * 1.3) / q)
    c.height = Math.ceil(this.h / q)
    const g = c.getContext('2d')!
    for (let i = 0; i < 3; i++) {
      const cx = c.width * (0.27 + i * 0.25)
      const gr = g.createRadialGradient(cx, -c.height * 0.1, 0, cx, -c.height * 0.1, c.height * 0.9)
      gr.addColorStop(0, 'rgba(170,215,190,0.11)')
      gr.addColorStop(1, 'rgba(170,215,190,0)')
      g.fillStyle = gr
      g.fillRect(0, 0, c.width, c.height)
    }
    return c
  }

  /** papel-filtro já ampliado (1,6x) na resolução real da tela, para virar padrão */
  private makePaperPattern() {
    const s = 512 * 1.6 * this.dpr
    const c = document.createElement('canvas')
    c.width = c.height = Math.round(s)
    c.getContext('2d')!.drawImage(this.paper, 0, 0, c.width, c.height)
    return this.ctx.createPattern(c, 'repeat')!
  }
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
    // No celular a barra de endereço some e volta ao rolar, mudando só a altura.
    // Recriar o canvas nessa hora apaga tudo e trava a animação. Por isso o canvas
    // já nasce com a altura da tela SEM a barra (100lvh) e ignora essas mudanças.
    const tall = Math.max(innerHeight, this.largeViewportHeight())
    if (innerWidth === this.w && tall <= this.h) return
    // celular: 1,5x de resolução basta para o fundo (o texto é HTML, sempre nítido)
    const coarse = matchMedia('(pointer: coarse)').matches
    this.dpr = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2)
    this.w = innerWidth
    this.h = tall
    this.canvas.width = this.w * this.dpr
    this.canvas.height = this.h * this.dpr
    this.canvas.style.width = this.w + 'px'
    this.canvas.style.height = this.h + 'px'
    this.lightLayer = this.makeLight()
    this.paperPattern = this.makePaperPattern()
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

  /** altura da tela com a barra do navegador recolhida (100lvh) */
  private largeViewportHeight() {
    const probe = document.createElement('div')
    probe.style.cssText = 'position:fixed;top:0;height:100lvh;width:0;visibility:hidden;pointer-events:none'
    document.body.append(probe)
    const hgt = probe.getBoundingClientRect().height || innerHeight
    probe.remove()
    return hgt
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

  /** acrescenta a forma da partícula a um caminho em lote */
  private trace(path: Path2D, p: Particle, x: number, y: number, s: number) {
    const c = Math.cos(p.a), sn = Math.sin(p.a)
    for (let i = 0; i < p.pts.length; i += 2) {
      const px = p.pts[i] * s, py = p.pts[i + 1] * s
      const rx = x + px * c - py * sn, ry = y + px * sn + py * c
      i === 0 ? path.moveTo(rx, ry) : path.lineTo(rx, ry)
    }
    if (p.kind === 'fragment') path.closePath()
  }


  private draw() {
    const { ctx, w, h, dpr } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const m = clamp(this.murk)
    const L0 = this.lens
    // lente aberta cobrindo a tela inteira: a água por trás nem aparece
    const covered = L0.on > 0.99 && L0.r * (0.85 + 0.15 * L0.on) > Math.hypot(Math.max(L0.x, w - L0.x), Math.max(L0.y, h - L0.y)) + 2
    if (!covered) this.drawWater(m)
    this.drawLens()
  }

  private drawWater(m: number) {
    const { ctx, w, h } = this

    // água
    const seg = m < 0.5 ? 0 : 1
    const t = m < 0.5 ? m * 2 : (m - 0.5) * 2
    const A = STOPS[seg], B = STOPS[seg + 1]
    const r = lerp(A[0], B[0], t), g = lerp(A[1], B[1], t), b = lerp(A[2], B[2], t)
    ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
    ctx.fillRect(0, 0, w, h)

    // luz filtrada vinda da superfície (cáusticas suaves); some com a turbidez.
    // A luz é desenhada uma vez numa camada de baixa resolução e só deslizada aqui.
    ctx.globalAlpha = 1 - m * 0.7
    ctx.drawImage(this.lightLayer, -w * 0.15 + Math.sin(this.time * 0.15) * w * 0.08, 0, w * 1.3, h)
    ctx.globalAlpha = 1
    // sedimento em suspensão: véu marrom que cresce com a turbidez
    if (m > 0.05) {
      ctx.fillStyle = `rgba(90,70,30,${m * 0.16})`
      ctx.fillRect(0, 0, w, h)
    }

    // partículas a olho nu: quase invisíveis na nascente, mais visíveis no trecho urbano
    // em lotes: um traço por cor e por faixa de profundidade
    const visible = Math.round(this.parts.length * (0.35 + 0.65 * m))
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 0.8
    for (let c = 0; c < IN_WATER.length; c++) {
      for (const deep of [false, true]) {
        const fibers = new Path2D(), frags = new Path2D()
        for (let i = 0; i < visible; i++) {
          const p = this.parts[i]
          if (p.color !== c || (p.depth > 0.5) !== deep) continue
          this.trace(p.kind === 'fiber' ? fibers : frags, p, p.x, p.y, p.size * 0.5)
        }
        ctx.globalAlpha = (0.07 + m * 0.3) * (deep ? 0.88 : 0.62)
        ctx.strokeStyle = ctx.fillStyle = IN_WATER[c]
        ctx.stroke(fibers)
        ctx.fill(frags)
      }
    }
    ctx.globalAlpha = 1
  }

  private drawLens() {
    const { ctx, w, h } = this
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

      // Sem clip(): um recorte circular grande e meio fora da tela custava ~20 ms
      // por quadro. O papel e a vinheta são preenchidos direto no círculo, e só
      // entram as partículas que cabem inteiras dentro dele.
      const circle = () => {
        ctx.beginPath()
        ctx.arc(L.x, L.y, R, 0, Math.PI * 2)
      }
      // papel-filtro ampliado (paralaxe leve com a posição da lente)
      // ladrilho já ampliado na resolução da tela + deslocamento inteiro em pixels:
      // o navegador copia sem reamostrar (era o passo mais caro do quadro)
      const d = this.dpr
      this.paperPattern.setTransform(new DOMMatrix([1 / d, 0, 0, 1 / d, Math.round(-L.x * 0.4 * d) / d, Math.round(-L.y * 0.4 * d) / d]))
      ctx.fillStyle = this.paperPattern
      circle()
      ctx.fill()

      // o que estava escondido: as partículas da água, ampliadas. A água é
      // "dobrada" em ladrilhos de lado T para a lente sempre achar lensCount delas.
      // Desenhadas em lotes (um traço por cor e espessura) em vez de uma a uma.
      const area = Math.PI * (R / zoom) ** 2
      const T = Math.sqrt((this.parts.length * area) / this.lensCount)
      const wrap = (v: number) => ((((v + T / 2) % T) + T) % T) - T / 2
      ctx.globalAlpha = L.on * 0.9
      for (let c = 0; c < ON_PAPER.length; c++) {
        for (const thick of [false, true]) {
          ctx.strokeStyle = ctx.fillStyle = ON_PAPER[c]
          ctx.lineWidth = thick ? 3 : 1.9
          const fibers = new Path2D(), frags = new Path2D()
          let any = false
          for (const p of this.parts) {
            if (p.color !== c || (p.depth > 0.5) !== thick) continue
            const dx = wrap(p.x - L.x), dy = wrap(p.y - L.y)
            const sx = L.x + dx * zoom, sy = L.y + dy * zoom
            const s = p.size * zoom * 0.9
            if (Math.hypot(sx - L.x, sy - L.y) > R - s * 1.6 - 4) continue // fora ou cruzando a borda
            if (sx < -s * 2 || sx > w + s * 2 || sy < -s * 2 || sy > h + s * 2) continue // fora da tela
            this.trace(p.kind === 'fiber' ? fibers : frags, p, sx, sy, s)
            any = true
          }
          if (!any) continue
          ctx.stroke(fibers)
          ctx.fill(frags)
        }
      }
      // vinheta da ocular (só enquanto a borda está na tela)
      // (imagem pronta, só esticada até o tamanho da lente)
      if (R < Math.hypot(w, h) / 2 + 40) {
        ctx.globalAlpha = L.on
        ctx.drawImage(this.vignette, L.x - R, L.y - R, R * 2, R * 2)
      }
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
