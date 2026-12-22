<div align="center">

<img src="public/favicon.svg" width="72" alt="">

# Poluição Invisível no Arroio do Curuzu

**Site interativo de uma pesquisa escolar sobre a água de um arroio em Flores da Cunha (RS).**<br>
O visitante desce o arroio e vê a raiz da cebola crescer cada vez menos, da zona rural à urbana.

[![Publicação](https://github.com/Bernardo-vignatti/arroio-curuzu/actions/workflows/deploy.yml/badge.svg)](https://github.com/Bernardo-vignatti/arroio-curuzu/actions/workflows/deploy.yml)
[![Código MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-7fc8a9)](LICENSE)
[![Conteúdo CC BY-NC 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC%204.0-7fc8a9)](LICENCA-CONTEUDO.md)
![TypeScript](https://img.shields.io/badge/TypeScript-Vite-3178c6?logo=typescript&logoColor=white)

[**Abrir o site**](https://bernardo-vignatti.github.io/arroio-curuzu/) · [Ler o artigo (PDF)](public/artigo-completo.pdf)

<img src="docs/images/abertura.png" alt="Abertura do site: Essa água parece limpa, com uma lente de microscópio revelando partículas" width="100%">

</div>

## Por que existe

O site foi feito para a mostra científica do Colégio São José (Turma 105), em novembro de 2026. As pessoas chegavam por um QR code ao lado do banner e tinham um ou dois minutos. Em vez de um texto longo, elas percorrem o arroio e veem os dados do próprio grupo.

## Recursos

| | |
|---|---|
| 🔬 **Lente de microscópio** | A água parece limpa até a lente passar por cima. |
| 🏞️ **Descida do arroio** | Três pontos de coleta, do rural ao urbano, ligados à rolagem. |
| 🌱 **Raízes dia a dia** | Os sete dias do experimento, desenhados com as medidas do artigo. |
| 👥 **Comunidade** | Respostas de 27 moradores do bairro. |
| 📱 **Celular primeiro** | Feito para abrir pelo QR code, com versão deitada. |
| ♿ **Movimento reduzido** | O conteúdo continua completo sem as animações. |

<table>
<tr>
<td width="33%"><img src="docs/images/ponto-2.png" alt="Ponto 2, zona de transição"></td>
<td width="33%"><img src="docs/images/microscopio.png" alt="Fotos de microscópio das partículas"></td>
<td width="33%"><img src="docs/images/comunidade.png" alt="Pesquisa com os moradores"></td>
</tr>
</table>

## Resultados da pesquisa

Comprimento médio das raízes depois de 7 dias:

| Amostra | Raiz | Inibição |
|---|---|---|
| Controle (água mineral) | 4,5 cm | 0% |
| Ponto 1, rural | 4,1 cm | 8,9% |
| Ponto 2, transição | 3,5 cm | 22,2% |
| Ponto 3, urbano | 2,9 cm | 35,6% |
| Água mineral + microplásticos | 2,3 cm | 48,9% |

> As partículas encontradas no arroio são **possíveis microplásticos**. Não houve análise espectroscópica para confirmar, e o efeito nas raízes pode vir de vários poluentes urbanos juntos.

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # checa os tipos e gera dist/
```

Cada push na `main` publica o site no GitHub Pages. As animações usam GSAP e Lenis, as partículas são desenhadas em Canvas 2D e os gráficos em SVG.

<details>
<summary><b>Estrutura do projeto</b></summary>

```
src/          código do site: dados, água, plantas e estilos
public/       fotos otimizadas, fontes e artigo
scripts/      geradores do QR code e da plaquinha
placa/        arte A5 da plaquinha
docs/         plano, QR code e imagens
PRODUCT.md    público, objetivo e dados do artigo
DESIGN.md     cores, fontes e movimento
```
</details>

## Privacidade

Sem cookies, formulários ou requisições a outros domínios. As fotos foram publicadas sem GPS nem EXIF, e os originais não vão para o repositório.

## Créditos

- **Grupo:** Bernardo Vignatti, Elaisa Corso, Gabriel Britz, Henrique de Bastiani, Nicolas Franção e Valentin Rocca.
- **Orientação:** Prof.ª Me. Mariluza Rizzon.
- **Licenças:** código em [MIT](LICENSE); textos, dados, fotos e ilustrações em [CC BY-NC 4.0](LICENCA-CONTEUDO.md); [bibliotecas e fontes de terceiros](CREDITOS-TERCEIROS.md).
