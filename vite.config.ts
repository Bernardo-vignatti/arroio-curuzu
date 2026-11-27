import { defineConfig } from 'vite'

// Política de segurança só no build: o site carrega tudo do próprio domínio,
// não envia dados a ninguém e não pode ser usado para rodar scripts de terceiros.
// (No modo dev o Vite precisa de scripts inline, por isso fica de fora.)
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // GSAP anima via atributo style
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

export default defineConfig({
  base: './', // relativo: funciona no GitHub Pages em qualquer nome de repositório
  plugins: [
    {
      name: 'security-meta',
      apply: 'build',
      transformIndexHtml: () => [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
      ],
    },
  ],
})
