# SÍNTESE — 5 ÓTICAS | Vitrine Ecommerce Esportivo

**Data:** 2026-08-26 | **Time:** 5 agentes paralelos | **Método:** spec-driven + pesquisa
**Fonte da verdade:** `01-pesquisa.md` → `02-business.md` → `03-ux.md` → `04-engenharia.md` → `05-dados-seo-ops.md`

> Leia em 10min. Detalhe em cada ótica (500-900 linhas).

---

## 1. Tese em 1 frase

Vitrine esportiva **curadoria técnica + marketplace fechado + marca própria futura**, com **entrega como conversão** e **tamanho certo na 1ª compra**, para **praticante amador 25-45a** (corrida/futebol/academia/beach tennis). Mock-first, depois headless real.

## 2. Mapa das 5 óticas

| Ótica | Pergunta | Resposta em 1 linha | Artefato principal |
|-------|----------|---------------------|-------------------|
| **1 Pesquisa** | O que o mercado quer? | Running + athleisure + e-bike + wellness; 75% mobile, PIX 41%, devolução 41% por tamanho | 4 personas + 6 JTBD + matriz concorrentes |
| **2 Business** | Como ganhar dinheiro? | Híbrido B2C 70% + MP take 12-25% + DTC 25% ano2 (margem 55-68%); Copa 2026 +60% GMV, BF 3.5x dia | Mix 5 categorias, KPIs LTV/CAC>3, roadmap 0-36m |
| **3 UX** | Como converter? | Mobile 80%, 1.5 card peek, PLP drawer 85vh, PDP guia medidas + frete CEP + CTA sticky Pix | Home 7 blocos, PLP/PDP specs, tokens |
| **4 Engenharia** | Como construir para durar? | Next.js15 headless + adapter mock→real, LCP ≤1.8s, StockLedger, PIX <5s | Prisma schema, 8 endpoints, harness dsh |
| **5 Dados/SEO/Ops** | Como trazer e reter? | Silo `/c/{vertical}` + long-tail, sGTM + 18 eventos, recomendação 8 slots, troca 30d | SEO matriz, GA4, operação, LGPD AA |

## 3. Convergências (onde as 5 concordam)

1. **Tamanho é #1:** Pesquisa (41% devolução), UX (provador), Business (devolução <8% meta), Engenharia (variantAttrs), Dados (filtro indexável) — todos pedem a mesma solução.
2. **Frete na vitrine, não no checkout:** Business (63% abandono), UX (CEP na PDP), Engenharia (Frenet <400ms), Dados (SLA 92%).
3. **Mock-first:** Pesquisa (validar demanda), Business (1.200 SKUs), Engenharia (adapter), Dados (facets mock) — evita estoque Copa errado.
4. **Copa 2026 é janela, não dia:** 11/06-19/07/2026, +60-80% GMV, compra 90-120 dias antes, 50% base branca personalizável.

## 4. Tensões (trade-offs explícitos)

| Tensão | Ótica A | Ótica B | Decisão síntese |
|--------|---------|---------|----------------|
| Sortimento largo vs curadoria | Business quer 1.200 SKUs | Pesquisa quer foco corrida/futebol | **1.200 SKUs, 60% futebol/corrida, resto MP fechado** |
| Preço competitivo vs margem | Business: não brigar preço Nike | UX: Pix -16% CTA | **Preço MAP + bundle + Pix 5% (custo 1.5%)** |
| SEO facets vs crawl budget | Dados: indexar só vol>300 | Engenharia: nuqs dinâmico | **Indexar 12 facets, resto noindex** |
| Performance vs riqueza PDP | UX: 6-8 fotos + vídeo | Engenharia: LCP ≤1.8s | **AVIF + lazy 2ª imagem, vídeo poster, PPR** |

## 5. O que construir primeiro (30 dias)

**Semana 1:** 240 SKUs curva A (tênis R$399-599 + camisa) — valida personas Ana/Camila
**Semana 2:** Fulfillment SP + PIX + adapter mock — passa verifier contratos
**Semana 3:** Vitrine CEP PDP + provador + comparador COM vs SEM — mede tokens
**Semana 4:** 10 micro assessorias corrida + frete R$399 — CAC R$35 vs R$95 pago

**Métrica north star 30d:** Conversão mobile ≥2.2%, devolução <9%, LCP <1.8s

## 6. Próximo passo

Escolha 1 vertical para mock: **corrida** (maior JTBD "5km sem dor" + ticket R$380-650) ou **futebol Copa** (sazonal explosivo). Responda e gero `vitrine-esportiva/com-harness` vs `sem-harness` como em `deep_harness/`.

---

*Detalhe completo: `01-pesquisa.md` (519 linhas), `02-business.md` (900), `03-ux.md` (828), `04-engenharia.md` (921), `05-dados-seo-ops.md` (874) — todos na mesma pasta.*
