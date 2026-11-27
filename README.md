# Poluição Invisível no Arroio do Curuzu: site da mostra

Site da mostra científica da Turma 105 do Colégio São José, sobre o artigo do grupo.

## Pastas

| Pasta | O que vai nela |
|---|---|
| `docs/` | Plano do projeto ([PLANO.md](docs/PLANO.md)) |
| `docs/referencias/` | Artigo completo e banner originais (PDF) |
| `fotos/arroio/` | Fotos originais dos Pontos 1, 2 e 3 |
| `fotos/cebolinhas/` | Fotos originais dos bulbos e raízes |
| `fotos/microscopio/` | Imagens originais do microscópio |
| `src/` | Código do site (TypeScript, CSS) |
| `public/` | Arquivos servidos como estão (fotos já otimizadas, fontes) |
| `placa/` | Arte A5 da plaquinha de acrílico (`placa-a5.pdf` para imprimir) |
| `docs/qr/` | QR code avulso (SVG e PNG) |
| `scripts/` | Geradores do QR (`qr.mjs`) e da plaquinha (`placa.mjs`) |

As fotos em `fotos/` são os originais e não vão para o site. Antes, elas são comprimidas e copiadas para `public/`.

## Rodar no computador

```
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em dist/
```

## Publicar

A cada `git push` na branch `main`, o GitHub Actions (`.github/workflows/deploy.yml`) gera o site e publica no GitHub Pages. No repositório, em **Settings → Pages**, a fonte precisa estar em **GitHub Actions**.

## Documentos de design

- `PRODUCT.md`: público, objetivo e dados do artigo (fonte da verdade dos números)
- `DESIGN.md`: cores, fontes, movimento e componentes do site

## Licenças

- Código: MIT ([LICENSE](LICENSE))
- Textos, dados, fotos e ilustrações: CC BY-NC 4.0 ([LICENCA-CONTEUDO.md](LICENCA-CONTEUDO.md))
- Bibliotecas e fontes de terceiros: [CREDITOS-TERCEIROS.md](CREDITOS-TERCEIROS.md)

## Privacidade

O site não usa cookies, não tem formulários e não faz nenhuma requisição a outros domínios. Ele vem com uma política de segurança (CSP). As fotos publicadas foram reconvertidas sem metadados de GPS ou EXIF.

As fotos originais (`fotos/`) e os PDFs (`docs/referencias/`) ficam só no computador e não vão para o GitHub. A exceção é uma cópia do artigo em `public/artigo-completo.pdf`, publicada com autorização do grupo para quem quiser ler no site.
