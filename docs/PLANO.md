# Plano — Site "Poluição Invisível no Arroio do Curuzu"

**Prazo:** mostra em 28/11/2026 (2 dias a partir de 26/11). Por isso o escopo é **um site de uma página, bem acabado**, em vez de muitas seções feitas pela metade.
**Público:** visitantes da mostra que escaneiam o QR code da plaquinha → **quase todos no celular**, em pé, com 1 a 3 minutos de atenção.
**Estilo escolhido:** imersivo escuro, como "estar debaixo d'água", com o invisível aparecendo aos poucos.
**Interação principal:** viagem pelo arroio (o scroll leva o visitante do Ponto 1 até o Ponto 3).

---

## 1. Análise do conteúdo (o que o artigo oferece)

| Dado do artigo | Como vira experiência no site |
|---|---|
| "Água que parece limpa esconde poluição" (ideia central) | Abertura: água escura e calma; conforme rola, partículas de microplástico começam a brilhar |
| 3 pontos de coleta: rural → transição → urbano | **Viagem pelo arroio**: cada ponto é uma "parada"; a turbidez, a cor e a quantidade de partículas aumentam |
| Aspecto físico da água em cada ponto (4.2) | Texto curto + foto real de cada ponto na parada correspondente |
| Tabela 1: crescimento das raízes, dias 1 a 7, 5 grupos | Raízes desenhadas em SVG que **crescem durante o scroll** até o comprimento real; inibição em % aparece no fim |
| Inibição: P1 8,9% · P2 22,2% · P3 35,6% · MP Lab 48,9% | Números grandes animados (contadores) em cada parada |
| Alterações nas raízes (escurecimento, necrose, falta de raízes secundárias) | Fotos das cebolinhas + imagens de microscópio com legenda |
| Pesquisa com 27 moradores do bairro Pérola | Bloco "O que a comunidade sabe": 55,6% acham a água ruim **e** 55,6% nunca ouviram falar de microplástico (o contraste é a principal conclusão social) |
| Conclusão + limitações | Fechamento honesto: "possíveis evidências", não certeza; o que fazer (85,2% pedem educação ambiental) |
| Autores, orientadoras, Colégio São José, turma 105 | Créditos + link para o artigo completo em PDF |

## 2. Estrutura da página (roteiro do scroll)

1. **Abertura:** título "Poluição Invisível", com água escura e calma. Uma frase: *"Essa água parece limpa. Será?"* e uma seta indicando para rolar.
2. **O que é microplástico:** < 5 mm, funciona como uma "esponja" de poluentes. Uma animação mostra partículas absorvendo pontinhos tóxicos.
3. **Viagem pelo arroio** (núcleo da experiência, com a seção fixa na tela durante o scroll):
   - Mapa/linha do rio com um marcador descendo
   - **Ponto 1 — Rural:** água transparente, poucas partículas. Raiz chega a 4,1 cm. Inibição de 8,9%
   - **Ponto 2 — Transição:** leve turbidez. Raiz chega a 3,5 cm. Inibição de 22,2%
   - **Ponto 3 — Urbano:** água turva, muitas partículas. Raiz chega a 2,9 cm. Inibição de 35,6%
   - Comparação com o **Controle** (4,5 cm) e o **MP Lab** (2,3 cm, inibição de 48,9%)
4. **O experimento:** como foi feito (10 bulbos, 5 grupos, 7 dias, vidro e metal, sem plástico). Gráfico das raízes dia a dia + fotos + microscópio.
5. **A comunidade:** os principais números da pesquisa com os 27 moradores, em contadores animados.
6. **Conclusão e o que você pode fazer:** 3 ações simples.
7. **Créditos:** grupo, orientadoras, escola, botão "Ler o artigo completo (PDF)".

## 3. Stack técnica (moderna, mas simples e confiável para 2 dias)

- **Vite + TypeScript**, sem framework: uma página só, carregamento rápido no 4G da mostra
- **GSAP + ScrollTrigger** (gratuitos): animações ligadas ao scroll e seções fixas na tela
- **Lenis**: rolagem suave
- **Canvas 2D** para as partículas de microplástico. Escolhi no lugar de WebGL/Three.js porque é mais leve no celular e tem menos risco de bug na véspera
- **SVG** para as raízes e o gráfico, com os dados reais da Tabela 1
- **Hospedagem: GitHub Pages**, com deploy automático via GitHub Actions. O link é fixo e público, ideal para a plaquinha
- **QR code** gerado no fim, em alta resolução, para imprimir
- **Acessibilidade:** respeitar `prefers-reduced-motion` (sem animação pesada para quem desativa), contraste legível no escuro, texto alternativo nas fotos

## 4. Skills e recursos que vou usar

| Etapa | Recurso |
|---|---|
| Direção visual, tipografia e paleta | `/impeccable shape` e `frontend-design` |
| Construção | código manual + `/impeccable animate` e `overdrive` para o motion |
| Gráfico das raízes | skill `dataviz` |
| Textos curtos e naturais | resumir o artigo em linguagem de visitante; `humanizer` no final |
| Revisão | `/impeccable critique` e `audit` (UX, acessibilidade, desempenho) |
| Celular | `/impeccable adapt`, além de teste no navegador em 375 px |
| Acabamento | `/impeccable polish` e `optimize` (imagens comprimidas, carregamento rápido) |

## 5. Cronograma

**26/11 (hoje)**
- [ ] Criar o projeto (Vite + GSAP + Lenis) e o repositório no GitHub
- [ ] Definir a direção visual (`/impeccable shape`) e montar a abertura com as partículas
- [ ] Montar a viagem pelo arroio (Pontos 1 a 3) com placeholders no lugar das fotos

**27/11**
- [ ] Raízes animadas, gráfico, seção da comunidade, créditos
- [ ] Colocar as fotos reais (comprimidas em WebP)
- [ ] Revisão com critique, audit e adapt, e teste no celular
- [ ] Publicar no GitHub Pages e gerar o QR code
- [ ] **Imprimir a plaquinha com o QR**

**28/11 (mostra)**
- [ ] Só ajustes mínimos de manhã. Nada de mudanças grandes no dia

## 6. O que preciso de vocês

1. **Fotos:** coloquem os originais em `fotos/arroio/`, `fotos/cebolinhas/` e `fotos/microscopio/`. Pode ser com qualquer nome, eu renomeio e comprimo para `public/`.
2. **Conta no GitHub:** login de vocês, para eu criar o repositório e publicar. Ou criem a conta em github.com, se ainda não tiverem.
3. **Conferir a Tabela 1:** a extração do PDF bagunçou a linha do Ponto 2. Os valores finais estão claros (4,5 / 4,1 / 3,5 / 2,9 / 2,3 cm), mas preciso confirmar os dias 6 e 7 do Ponto 2.
4. **Autorização para publicar o PDF do artigo:** OK das orientadoras para disponibilizar o artigo completo no site.

## 7. Cortado por causa do prazo (dá para fazer depois da mostra)

- Quiz "você vs. moradores", lupa de microscópio interativa, versão em inglês, trilha sonora
