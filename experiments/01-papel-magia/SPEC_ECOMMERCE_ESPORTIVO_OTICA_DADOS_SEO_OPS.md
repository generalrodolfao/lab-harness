# SPEC ÓTICA DADOS / SEO / OPS — Ecommerce Esportivo

> **Complemento a:** `SPEC_ECOMMERCE_ESPORTIVO_OTICA_ENGENHARIA.md` (Vitrine & Arquitetura Headless)  
> **Ótica:** Dados, Descoberta Orgânica e Operação  
> **Vertical:** Artigos Esportivos — Futebol, Running, Academia, Bike  
> **Stack:** Next.js 15 + GA4 + GTM Server-Side + Meilisearch/Algolia + VTEX/Medusa/Shopify + Bling/TOTVS  
> **Público:** 75% mobile, tráfego Ads + Orgânico, ticket R$ 149–899, alta sazonalidade (Copa, Black Friday, Volta às aulas fitness)  
> **Versão:** 1.0 — 26/08/2026 | **Autor:** Dados × SEO × Ops — DeepSeek Harness `dsh@0.1.1-rc.2`

---

## ÍNDICE
1. [Visão & KPIs Norte](#1-visão--kpis-norte)
2. [Estratégia SEO — Intenção, Keywords, Categorias e Conteúdo](#2-estratégia-seo--intenção-keywords-categorias-e-conteúdo)
3. [Taxonomia, Filtros e Navegação Facetada](#3-taxonomia-filtros-e-navegação-facetada)
4. [Analytics — Eventos, Funil, LTV e Atribuição](#4-analytics--eventos-funil-ltv-e-atribuição)
5. [Recomendação & Personalização](#5-recomendação--personalização)
6. [Operação — Estoque, Troca, Logística e Reversa](#6-operação--estoque-troca-logística-e-reversa)
7. [Compliance — LGPD, CDC, Acessibilidade WCAG 2.2 AA](#7-compliance--lgpd-cdc-acessibilidade-wcag-22-aa)
8. [Checklist de Lançamento (Go-Live)](#8-checklist-de-lançamento-go-live)
9. [Apêndices — Schemas, DataLayer e Rituais](#9-apêndices--schemas-datalayer-e-rituais)

---

## 1. Visão & KPIs Norte

### 1.1 Problema que esta ótica resolve
Engenharia garante LCP <1.8s e checkout sem fricção; **esta spec garante que o usuário chegue (SEO), que a decisão seja medida (Dados) e que o pedido chegue e volte sem trauma (Ops)**. Sem isso, a loja vende caro no Ads, não retém e quebra no pós-venda.

### 1.2 North Star & Guardrails

| Pilar | North Star | Guardrail | Fonte verdade |
|-------|-----------|-----------|---------------|
| **SEO** | **35–45% receita orgânica em 12m** (benchmark BR ecomm 43% tráfego orgânico, 23.6% pedidos orgânicos) | CAC orgânico < 40% CAC pago | GA4 + GSC + BigQuery |
| **Dados** | **Funil view_item → purchase ≥ 1.8%** | GA4 revenue gap 20–30% vs ERP (iOS/adblock) documentado | ERP = financeiro; GA4 = relativo |
| **Ops** | **Devolução < 8% (moda BR 30–40%) + NPS pós-troca > 45** | Custo reversa < 9% ticket médio | ERP + WMS + Troque&Devolva |
| **Retenção** | **LTV 12m / CAC ≥ 3.0 ; 90d repeat ≥ 22%** | Churn pago não mascarar retenção orgânica | RFM + Coorte |

**Metas 90 dias pós go-live:**

- SEO: 120 keywords long-tail Top 10, CTR categoria > 4.5%, sitemap 100% indexado.
- Dados: 100% eventos GA4 com `items[]`, BigQuery export ativo, 3 funis exploratórios publicados.
- Ops: SLA troca 48h (vale) / 5d (estorno), 92% entregas no prazo, ruptura < 2%.

---

## 2. Estratégia SEO — Intenção, Keywords, Categorias e Conteúdo

> Research: 43% tráfego ecomm BR vem de orgânico; 1º resultado Google 27.6% CTR; head-tail vs long-tail diferença conversão; busca por voz e Copa 2026 como sazonalidade esportiva (IdealMarketing 2025).

### 2.1 Intenção de Busca — Matriz por Tipo de Página

| Intenção | Exemplo query | Página alvo | Objetivo | CTA |
|----------|--------------|-------------|----------|-----|
| **Informacional** | `como escolher tênis para pisada pronada`, `qual drop para maratona` | Blog / Guia / Pilar | Captar topo funil, virar lead | Newsletter + vitrine relacionada |
| **Comercial (investigação)** | `melhor tênis running até 500 reais`, `chuteira society vs campo review` | Comparativo / LP Categoria + UGC reviews | Comparar, reduzir devolução | Tabela comparativa + filtro |
| **Transacional** | `comprar tênis nike pegasus 40 42 preto`, `chuteira adidas x speedflow 39` | PDP / PLP com estoque | Converter | Add-to-cart |
| **Navegacional** | `centauro chuteira nike`, `loja oficial adidas running` | Home / Brand page | Defender marca | Branded SEO + Google Merchant |

**Regra de ouro:** **Nunca ranquear PDP para intenção informacional** e vice-versa. Canibalização = queda CTR. Separe `blog/` (informacional) de `c/` e `p/` (transacional) por `sitemap` e `internal linking` distintos.

### 2.2 Keyword Research — Head, Middle, Long-tail por Vertical

**Critério priorização:** `Prioridade = (Volume × Intenção Transacional × Margem) / (KD × Concorrência SERP com gigante)`. Para domínio novo, ataque **KD < 35 + long-tail 3–5 palavras** primeiro.

#### Futebol

| Tier | Exemplo | Vol est. BR | Intenção | Dificuldade | Página |
|------|---------|-------------|----------|-------------|--------|
| Head | `chuteira` | 135k | Transacional ampla | 78 | `/c/futebol/chuteiras` |
| Middle | `chuteira nike society` | 18k | Transacional | 52 | `/c/futebol/chuteiras/society` |
| **Long-tail ouro** | `chuteira nike mercurial society 42 preta` | 480 | **Transacional alta** | 18 | PDP |
| **Long-tail conteúdo** | `melhor chuteira para society grama sintética 2026` | 1.2k | Comercial | 28 | Blog + PLP |

#### Running

| Tier | Exemplo | Vol | Intenção | Página |
|------|---------|-----|----------|--------|
| Head | `tênis corrida` | 90k | Transac. | `/c/running/tenis` |
| Middle | `tênis corrida pisada pronada` | 9k | Comercial | `/c/running/tenis?pisada=pronada` **canônico para `/c/running/tenis-pisada-pronada`** |
| Long-tail ouro | `tênis asics gel nimbus 25 feminino 37 branco pisada neutra` | 320 | Transacional altíssima | PDP |
| Conteúdo | `como saber minha pisada em casa teste molhado` | 8k | Informacional | `/blog/running/como-descobrir-pisada` |

#### Academia & Bike (mesma lógica)

- Academia long-tail: `whey protein concentrado 900g sabor chocolate sem lactose`, `luva academia feminina M antiderrapante`
- Bike long-tail: `capacete bike mtb aro 29 tamanho M com luz traseira`, `bike aro 29 quadro 19 freio hidráulico`

> **Insight 2026:** long-tail 3+ palavras converte 2–3× mais que head e domina busca por voz (`assistente: “qual melhor tênis para correr 10km pisada neutra?”`). 73% consultas ChatGPT/Google AI Overviews são long-tail.

**Ferramental:** Google Keyword Planner + SEMrush/Ahrefs (KD, SERP features) + Google Trends (sazonalidade Copa/BF) + AnswerThePublic (perguntas) + GSC (queries reais pós live). Revisão mensal (tendências Copa 2026 mudam volume em semanas).

### 2.3 Arquitetura de Categorias & URLs (Silo + Facetas SEO)

**Princípios:**

- **Silo vertical:** `/c/{vertical}/{categoria}/{subcategoria}` → link juice não vaza entre verticais.
- **URL curta, sem parâmetro para SEO; parâmetro só para filtro não-indexável.**
- **Facetas indexáveis só se houver volume + curadoria.** Ex: `tênis-pisada-pronada` indexa; `tênis-preto-tamanho-42-preço-150-300` NÃO indexa (`noindex`).

```
/
/c/futebol                          (H1: Artigos de Futebol | SEO title 58c)
/c/futebol/chuteiras                (PLP core)
/c/futebol/chuteiras/campo          (subcat)
/c/futebol/chuteiras/society        (subcat - canônico p/ filtro tipo_gramado)
/c/futebol/camisas-times            (com sub: /c/futebol/camisas-times/flamengo)

/c/running                          (cluster running)
/c/running/tenis                    (PLP)
/c/running/tenis-pisada-pronada     (landing facetada indexável — gerada via CMS, não ?pisada=)
/c/running/tenis-amortecimento-max  (idem)

/p/tenis-nike-pegasus-40-preto-42    (PDP — slug único, contém marca+modelo+cor+tam p/ long-tail)
   └─ canonical: /p/tenis-nike-pegasus-40-preto-42 (sem query)

/blog/running/como-escolher-tenis-pisada  (pilar informacional → link p/ /c/running/tenis-pisada-pronada)

/marca/nike                          (brand hub — link p/ verticais)
```

**Regras técnicas:**

| Elemento | Spec | Exemplo |
|----------|------|---------|
| **Slug PDP** | `{produto}-{marca}-{modelo}-{cor}-{tam}` slugify, ≤ 70c, sem acento | `chuteira-nike-mercurial-society-42-preto` |
| **Title PDP** | 55–60c, marca + modelo + atributo + vertical | `Tênis Nike Pegasus 40 Preto 42 | Pisada Neutra | Loja X` |
| **Meta desc** | 145–155c, benefício + specs + frete | `Tênis para corrida pisada neutra, drop 10mm, 280g. Parcele 6x. Troca 30d grátis.` |
| **H1** | Um por página, keyword primária | `Chuteira Nike Mercurial Society 42` |
| **Breadcrumbs** | JSON-LD `BreadcrumbList` + nav visível | `Home > Futebol > Chuteiras > Society` |
| **Canonical** | Auto-referente; facetas não-indexáveis canônicas p/ PLP pai | PLP `?sort=price` → canonical `/c/running/tenis` |
| **Pagination** | `rel next/prev` obsoleto Google; usar `View All` ou paginação com `noindex` página 2+ OU `rel=canonical` + `Link: <...>; rel=next` opcional. Recomendado: **paginação com `page=2` canônica p/ si + `noindex` se thin, mas manter crawl via sitemap e internal link**. |
| **Faceted SEO** | Gera página facetada estática só se `volume > 300/mês` + 5+ SKUs. Else filtro via `nuqs` com `noindex,follow`. | `/c/running/tenis-pisada-pronada` = index; `?price=150-300` = noindex |

**Sitemap:**

- `sitemap.xml` index → `sitemap-products.xml` (10k URLs, `lastmod` = `updatedAt`, `priority 0.8 PDP`), `sitemap-categories.xml` (priority 0.9), `sitemap-blog.xml` (0.6), `sitemap-images.xml` (com `<image:image>` + `alt`).
- `lastmod` real + `revalidate 60s` via webhook ERP/CMS → `revalidateTag`.
- Gera `feed GMC` (Merchant Center) diário com `gtin`, `availability`, `price` — idêntico ao sitemap para consistência.

### 2.4 Conteúdo — Pilares, Clusters e E-E-A-T Esportivo

**Arquitetura Topic Cluster (evita canibalização):**

```
PILAR: /blog/running/guia-completo-tenis-corrida-2026 (4k palavras, E-E-A-T)
  ├─ CLUSTER: /blog/running/o-que-e-pisada-pronada
  ├─ CLUSTER: /blog/running/drop-tenis-diferenca-8mm-10mm
  ├─ CLUSTER: /blog/running/melhores-tenis-ate-500-reais-2026
  └─ CLUSTER: /blog/comparativo/nike-pegasus-40-vs-asics-nimbus-25
        → todos linkam p/ /c/running/tenis + PDP com anchor variada
```

**Tipos de conteúdo por funil + formato:**

| Funil | Formato | Exemplo esportivo | SEO bonus |
|-------|---------|-------------------|-----------|
| Topo | Guia evergreen 2–4k palavras + vídeo | `Guia Pisada: teste molhado + tabela pronada/supinada` | FAQ schema + vídeo `VideoObject` |
| Meio | Comparativo / “Melhores X” + tabela | `Top 7 chuteiras society custo-benefício 2026` | `ItemList` + `AggregateRating` |
| Fundo | Review UGC + Q&A | Reviews verificados PDP + `Q&A: “forma pequena?”` | `Review` + `Question` schema |
| Sazonal | Hub Copa/BF | `/copa-2026/chuteiras-selecao` | News + `Event` schema |

**E-E-A-T (Experience, Expertise, Authority, Trust):**

- Autor com bio + credencial (ex: “Fisioterapeuta CREF 123, corredor amador 10 anos”).
- Citar fontes (ex: teste LAB pisada, tabela oficial marcas) + `author` schema `Person`.
- UGC moderado (reviews 1–5, fotos cliente) — 5× mais conversão e conteúdo fresco indexável.

**Calendário editorial 90 dias (exemplo):**

- Semana 1–2: pilares `pisada` + `como escolher chuteira society vs campo` (volume 8k/mês).
- Semana 3–4: cluster `melhores tênis até R$500` + `guia aro bike 29`.
- Semana 5–8: comparativos + reviews vídeo (YouTube embed com `clip` markup).
- Semana 9–12: hub sazonal Copa/BF + atualização preços.

**Conteúdo PDP mínimo viável (anti-thin):**

- 300+ palavras únicas (não fabricante copy-paste), specs tabela (`pisada`, `drop`, `peso`, `material`), guia tamanho (`cm` não só P/M/G), fotos 6+ ângulos + vídeo 30s, reviews + Q&A, `FAQ` (“troca grátis?”), `HowTo` se aplicável.

### 2.5 SEO Técnico — Checklist 2026

| Item | Spec | Ferramenta validação |
|------|------|----------------------|
| **CWV** | LCP ≤1.8s, INP ≤150ms, CLS ≤0.05 (p75 mobile, 28d CrUX) — ver `SPEC_ENGENHARIA §4.1` | Lighthouse CI (>92) + Vercel Speed Insights + CrUX |
| **Render** | RSC + ISR + PPR; HTML com conteúdo sem JS | `view-source:` contém H1 + preço |
| **Schema JSON-LD** | `Product` (offer, aggregateRating), `BreadcrumbList`, `Organization`, `FAQPage`, `ItemList` PLP, `Review` | Rich Results Test + Search Console |
| **Imagens** | AVIF/WebP, `width/height`, `alt` descritivo (`tênis nike pegasus 40 preto lateral`), lazy abaixo dobra | Lighthouse + GSC Images |
| **Hreflang** | `pt-BR` only MVP; se `es/en` futuro, `hreflang` + `x-default` | — |
| **Robots** | `Allow: /`, `Disallow: /api/`, `/carrinho`, `/checkout`, `/busca?*` sem `q` | `robots.txt` + GSC |
| **Canonical** | Auto-referente + faceta não-index canonical pai | Screaming Frog |
| **Sitemap** | Index + 4 subsitemaps, <50k URLs cada, gzip | GSC Sitemaps |
| **Paginação facetas** | `noindex,follow` p/ combos sem volume; `canonical` + `prev/next` se index | — |
| **Intern linking** | PDP ↔ PLP ↔ Blog ↔ Marca (3 cliques até qualquer PDP) | Sitebulb crawl depth |
| **Mobile** | Viewport, tap 48px, font 16px, sem interstitial | Mobile Friendly Test |
| **Segurança SEO** | HSTS, HTTPS, `noindex` staging, 301 legado (`/produto?id=123` → `/p/slug`) | — |

**Schema PDP exemplo:**

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Tênis Nike Pegasus 40 Preto 42",
  "image": ["https://cdn.loja.com/p/pegasus-40-1.avif"],
  "description": "Tênis corrida pisada neutra, drop 10mm, 280g, mesh respirável",
  "brand": {"@type":"Brand","name":"Nike"},
  "sku": "TEN-NIKE-PEG40-42-BLK",
  "gtin13": "7891234567890",
  "offers": {
    "@type":"Offer",
    "priceCurrency":"BRL",
    "price":"449.90",
    "availability":"https://schema.org/InStock",
    "url":"https://loja.com/p/tenis-nike-pegasus-40-preto-42",
    "priceValidUntil":"2026-09-30"
  },
  "aggregateRating": {"@type":"AggregateRating","ratingValue":"4.7","reviewCount":"89"}
}
```

**Faceted Navigation SEO (crítico p/ não quebrar crawl budget):**

- Filtros via `nuqs` client-side + `useTransition` → não geram URL indexável até `Aplicar`.
- Botão `Ver resultados (24)` push `?pisada=pronada&size=42` → server checa whitelist `FACETS_INDEXAVEIS = ['pisada','tipo_gramado','aro']`. Se na lista + volume, retorna 200 indexável; else `noindex,follow` + canonical pai.
- `robots.txt` não bloqueia faceta (Google precisa ver `noindex`), só bloqueia `?sort=` e `?page=` se thin.

---

## 3. Taxonomia, Filtros e Navegação Facetada

> Expande `SPEC_ENGENHARIA §5.3` com ótica SEO + conversão. 10k SKUs precisam taxonomia que vende, não só organiza.

### 3.1 Taxonomia 3 níveis + Atributos

```
Vertical (4) → Categoria L2 (12) → Subcategoria L3 (30) → Atributos SKU

Futebol
 ├─ Chuteiras [filtros: tipo_gramado, marca, numeração 33-46, cor, preço, material]
 ├─ Camisas Times [time, marca, tamanho P-GG, temporada, jogador]
 ├─ Bolas [tamanho 3/4/5, material, categoria]
 └─ Caneleiras

Running
 ├─ Tênis Running [pisada, drop, peso, amortecimento, marca, numeração, cor, preço]
 ├─ Vestuário [tamanho, gênero, material, estação]
 └─ Acessórios [relógio, hidratação]

Academia
 ├─ Suplementos [objetivo, sabor, peso, marca, tipo proteína]
 └─ Acessórios [tamanho, material]

Bike
 ├─ Bicicletas [modal MTB/Speed, aro 26/27.5/29, quadro 15-21, marcha, freio]
 ├─ Capacetes [tamanho P-GG, cor, com/sem luz]
 └─ Vestuário Ciclismo
```

**Regra SKU ↔ Atributo:** `size/color` colunas + `variantAttrs JSON` p/ bike (aro/quadro) + `specs JSON` p/ produto (pisada/drop). Índice Meili `filterableAttributes = [vertical, category, brand, size, color, pisada, aro, price]` + `sortable = [price, rating, createdAt]`.

### 3.2 Filtros — UX + SEO + Performance

| Filtro | Tipo UI | SEO | Indexável? | Nota |
|--------|---------|-----|------------|------|
| **Marca** | Checkbox + busca | `/marca/nike` hub + `?brand=nike` PLP | Hub sim, param não | Hub marca link juice |
| **Tamanho/Numeração** | Swatch 34-46 + `cm` | Faceta indexável se volume (ex: `tenis-42`) | Só LPs curadas | Evita `P/M/G` sem `cm` (reduz devolução 8%) |
| **Cor** | Swatch hex | Não indexável | Não | `noindex` |
| **Preço** | Slider + inputs | Não indexável | Não | Range dinâmico, `noindex` |
| **Pisada/Drop/Aro** | Select | **Indexável** | **Sim se volume** | Gera LP `/c/running/tenis-pisada-pronada` |
| **Ordenação** | `relevância | preço | avaliação` | Não indexável | `canonical` pai |

**UX filtros mobile (75% tráfego):**

- Bottom sheet com `Aplicar (24)` + contador, não auto-reload (preserva INP).
- Filtros colapsados, sticky `Filtrar` + chips ativos removíveis.
- `nuqs` sincroniza URL → shareable; `useTransition` evita bloqueio.

**Performance:** Meili/Algolia <50ms p95; fallback Postgres FTS se índice falhar; `facetDistribution` cache 60s Redis.

### 3.3 Busca — Autocomplete & Correção

- **Autocomplete** 150ms: sugestões `produtos (3)`, `categorias (2)`, `termos (3)` com thumb 40px.
- **Typo tolerance:** `tenes nike` → `tênis nike` (Meili `typoTolerance: 2`).
- **Sinônimos:** `tênis, tenis, sneaker`; `chuteira, chuteiras`; `bike, bicicleta`.
- **Zero resultados:** não 404; mostra `Você quis dizer?` + `Mais populares em Running` + captura `search_no_results` evento.

---

## 4. Analytics — Eventos, Funil, LTV e Atribuição

> Base: GA4 event-based (items[] obrigatório), BigQuery export, Data-Driven Attribution (DDA), 73% times ecomm sem dashboard acionável (Digital Applied 2026). Esta spec fecha o gap.

### 4.1 Stack Dados Alvo

```
Browser → GTM (Web) → GA4 (gtag) + Meta Pixel (Conversions API)
        → GTM Server-Side (sGTM em Cloud Run / Stape) → GA4 MP + Meta CAPI + BigQuery
        → dataLayer push (ecommerce) → DebugView → BigQuery raw → dbt → Looker Studio / PostHog
ERP/Shopify/VTEX → BigQuery (orders) → reconciliação GA4 gap 20-30%
```

**Por que sGTM obrigatório em 2026:**

- iOS 17+ e adblock bloqueiam 20–30% GA4 client-side; sGTM + `first-party` (`collect.loja.com.br`) recupera 12–18% eventos.
- Enrich `user_id` (login) + `client_id` para join cross-device (Google Signals).
- Consent Mode v2 (`ad_storage`, `analytics_storage`) — sem, Google Ads perde modelagem.

### 4.2 DataLayer — Contrato Único (fonte de GA4 e Pixel)

**Nomenclatura:** `snake_case` GA4 + `camelCase` Meta via mapeamento GTM. **Todo evento ecommerce DEVE ter `items[]` com `item_id (SKU), item_name, price, quantity, item_brand, item_category, item_variant (size/cor)` — sem, relatórios produto ficam vazios.**

```ts
// lib/analytics/datalayer.ts — push helper tipado (Zod)
type DLItem = {
  item_id: string;        // skuCode ex: TEN-NIKE-PEG40-42-BLK
  item_name: string;      // "Tênis Nike Pegasus 40 Preto 42"
  item_brand: string;     // "Nike"
  item_category: string;  // "Running"
  item_category2?: string;// "Tênis Running"
  item_variant?: string;  // "42 / Preto"
  price: number;          // 449.90 (salePrice se houver)
  quantity: number;
  coupon?: string;
};

// Exemplo view_item (PDP)
window.dataLayer.push({
  event: 'view_item',
  ecommerce: {
    currency: 'BRL',
    value: 449.90,
    items: [{ item_id:'TEN-NIKE-PEG40-42-BLK', item_name:'Tênis Nike Pegasus 40', price:449.90, quantity:1, item_brand:'Nike', item_category:'Running', item_category2:'Tênis Running', item_variant:'42 / Preto' }]
  }
});
```

### 4.3 Mapa Eventos — GA4 (obrigatórios) + Meta + Custom

| Evento GA4 | Quando dispara | Parâmetros críticos | Meta equivalente | Pub GA4 |
|------------|----------------|---------------------|------------------|---------|
| `view_item_list` | PLP/Categoria render | `item_list_id` (c/running/tenis), `items[]` 8 primeiros | `ViewCategory` (custom) | Sim |
| `select_item` | Clique card PLP | `items[0]`, `item_list_id` | `ViewContent` (parcial) | Sim |
| `view_item` | PDP load (RSC) | `currency`, `value`, `items[]` | `ViewContent` | **Sim — obrigatório** |
| `select_item_variant` | Troca tamanho/cor | `items[]` novo sku, `variant` | — | Custom |
| `view_size_guide` | Abre guia cm | `size_guide_viewed: true` | — | Custom |
| `add_to_cart` | Clique Comprar (valida estoque server) | `value`, `items[]` | `AddToCart` | **Sim** |
| `view_cart` | `/carrinho` view | `value`, `items[]` | `ViewCart` (custom) | Sim |
| `remove_from_cart` | Remove item | `items[]` | — | Sim |
| `begin_checkout` | Entra checkout | `value`, `coupon`, `items[]` | `InitiateCheckout` | **Sim** |
| `add_shipping_info` | Seleciona frete | `shipping_tier` (JADLOG), `value` | `AddShippingInfo` | Sim |
| `add_payment_info` | Seleciona PIX/Card | `payment_type` (pix/card) | `AddPaymentInfo` | Sim |
| `purchase` | Obrigado (webhook confirma) | `transaction_id` (#10001), `value`, `tax`, `shipping`, `coupon`, `items[]` | `Purchase` | **Sim — items[] obrigatório** |
| `refund` | Estorno total/parcial | `transaction_id`, `value`, `items[]` | — | Sim |
| `search` | Busca com `q` | `search_term` (normalizado) | `Search` | Sim |
| `search_no_results` | Busca 0 resultados | `search_term` | — | Custom |
| `apply_filter` | Aplica filtro | `filter_name`, `filter_value` | — | Custom |
| `share` | Compartilha PDP | `method` (whatsapp) | — | Sim |
| `sign_up` / `login` | Auth | `method` (google/email) | `CompleteRegistration` | Sim |

**Regras de disparo:**

- `purchase` **só** após webhook `PAID` confirmar `Order.total` (não no front `thank-you` sem validação) — evita duplicata e valor errado.
- `view_item_list` com `items[]` truncado 8 itens (evita payload > 16KB GA4).
- Todos valores em `BRL`, `value` = `salePrice` se promoção.
- `client_id` + `user_id` (se logado) em todo evento via `gtag('config', ..., { user_id })`.

### 4.4 Funil — Purchase Journey + Explorations

**Funil padrão GA4 (Monetization → Purchase Journey):**

```
view_item_list (PLP) → view_item (PDP) → add_to_cart → begin_checkout → add_shipping_info → add_payment_info → purchase
```

**Benchmarks BR ecomm 2026:** `view_item → add_to_cart 8–12%`, `add_to_cart → begin_checkout 45–55%`, `begin_checkout → purchase 55–65%`, `cart abandon 68%` avg.

**Funnel Exploration (GA4 → Explore):**

- Filtro `device = mobile` (75% base) → identifica INP impacto.
- Segment `traffic_source = organic` vs `paid` → ROAS real.
- Quebra por `item_category` (Futebol vs Running) — Running converte 1.4×? Então verba migran.

**Exemplo Funnel no Looker Studio (BigQuery):**

```sql
-- funil diário por vertical (BigQuery GA4 export)
WITH funnel AS (
  SELECT
    user_pseudo_id,
    MAX(IF(event_name='view_item',1,0)) AS viewed,
    MAX(IF(event_name='add_to_cart',1,0)) AS atc,
    MAX(IF(event_name='begin_checkout',1,0)) AS checkout,
    MAX(IF(event_name='purchase',1,0)) AS purchased
  FROM `proj.analytics_XXXXXXX.events_*`
  WHERE _TABLE_SUFFIX BETWEEN '20260801' AND '20260826'
  GROUP BY user_pseudo_id
)
SELECT
  COUNT(*) AS users,
  SUM(viewed) AS v, SUM(atc) AS atc, SUM(checkout) AS ch, SUM(purchased) AS pur,
  ROUND(SUM(atc)/NULLIF(SUM(viewed),0),3) AS v_to_atc,
  ROUND(SUM(purchased)/NULLIF(SUM(checkout),0),3) AS ch_to_pur
FROM funnel;
```

### 4.5 LTV, Coorte e RFM — Retenção que paga Ads

**Definições:**

- **LTV 12m simples:** `SUM(order.total)` por `customerId` em 12m após 1ª compra. **LTV preditivo (GA4 + BigQuery ML):** `predicted LTV = f(R,F,M, canal aquisição, vertical primeira compra)`.
- **Coorte:** agrupa por `mês da 1ª compra` → curva retenção 0–90d. Ex: coorte `2026-02` (Copa) retém 18% em 90d? Se caindo, bucket vazando.
- **RFM:** Recency (dias última compra), Frequency (pedidos), Monetary (gasto). Score 111–555.

| Segmento RFM | Perfil | Ação |
|--------------|--------|------|
| **Champions 555** | Recente, frequente, alto gasto | Early access, referral, sem desconto |
| **Loyal 4xx** | Frequente, gasto médio | Bundle, cross-sell Bike ↔ Running |
| **At Risk 3xx com R alto** | Já foi bom, sumiu | Win-back 15% com frete grátis (ROI maior que adquirir) |
| **Lost 111** | 1 compra antiga, baixo valor | 1 oferta final, depois suprime de Ads pago |

**Implementação:**

- BigQuery scheduled query diária calcula RFM + LTV por `customerId` (join GA4 `user_id` ↔ `Customer.id`).
- Exporta audiência p/ Google Ads (via GA4 Audiences) + Meta Custom Audiences + Klaviyo/RD Station.
- Dashboard mensal: `LTV por canal aquisição` — orgânico frequentemente LTV 1.3× pago social (intenção vs impulso).

**Atribuição:**

- **DDA (Data-Driven Attribution) GA4** se ≥400 conversões/mês no lookback 30d; else `Last Click` não ruidar.
- **Não usar GA4 como financeiro:** gap 20–30% vs ERP é esperado; GA4 para **tendência relativa e mix canal**, ERP para receita.
- **Modelo extra:** `paid search over-credited 30–50% em last-click` — auditar trimestralmente com `Model Comparison` GA4.

### 4.6 Pixels & Consent

| Tag | Via | Eventos | Deduplicação |
|-----|-----|---------|--------------|
| **GA4** | sGTM `collect.loja.com.br` | Todos acima | `event_id` + `transaction_id` |
| **Meta Pixel + CAPI** | sGTM + Conversions API Gateway | `ViewContent, AddToCart, InitiateCheckout, Purchase` (com `eventID` = `transaction_id`) | `event_id` match Pixel+CAPI (prior CAPI) |
| **TikTok / Pinterest** | sGTM se usar Ads | `Purchase` | — |
| **Consent Mode v2** | Banner `c15t`/`Didomi` | `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization` | Bloqueia antes de consentir; modelagem Google se `denied` |

**Data retention GA4:** 14 meses (Admin → Data Retention) para coorte 90d+; BigQuery export `daily + streaming` sem amostragem.

---

## 5. Recomendação & Personalização

> 66% devoluções caem com prova virtual/AR; vitrine personalizada ↑ conversão 15–35% e ticket 10–20% (Linx Impulse, cases BR).

### 5.1 Estratégia — Onde recomendar

| Slot | Algoritmo principal | Fallback | KPI |
|------|---------------------|----------|-----|
| **Home hero** | `trending` (7d vendas) + `new` | `high_margin` | CTR > 4% |
| **PLP topo** | `similar` (mesma categoria, filtro) | `bestseller categoria` | Add-to-cart |
| **PDP `Quem viu comprou`** | `collaborative` (quem comprou este → comprou) | `viewed_together` | Conversão PDP +8% |
| **PDP `Complete o look`** | `complementary` (chuteira + meião + caneleira) | `bundle` manual CMS | Ticket +12% |
| **Carrinho** | `abandoned` + `frequently_bought` | `cross_sell` | Ticket, reduz frete percepção |
| **Checkout pós-compra** | `replenishment` (whey 30d) | `loyalty` | Repeat 90d |
| **Busca sem resultado** | `popular_searches` | `trending` | Search exit rate < 25% |
| **E-mail/SMS** | `personalized` (histórico + RFM) | `at_risk winback` | CTR e-mail > 2.5% |

**15 estratégias Linx/Algolia-like:** `novidades, tendências, abandonados, visualizados, similares, complementares, mais vendidos, menor preço, maior margem, visitados, comprados juntos, reposição, geolocalizado, clima, tamanho` — ativar 6 no MVP, resto trimestral.

### 5.2 Personalização — Dados & Regras

**Entradas:** `view_item`, `add_to_cart`, `purchase`, `search_term`, `filter`, `vertical afim`, `RFM`, `estoque` (não recomendar sem estoque), `margem`.

**Segmentos personalização (CDP simples = BigQuery + PostHog):**

- `new_visitor` → mostra `bestseller + frete grátis gatilho`.
- `running_lover` (3 views Running) → home prioriza Running, e-mail `guia pisada`.
- `size_42` (comprou 42) → filtra vitrine por 42, esconde 37–39.
- `at_risk` → banner `Volte: 15% no seu tamanho`.

**Motor:**

- MVP: **Meili `related` + regras manuais CMS** (ex: `PDP chuteira society → recomenda meião 39-44`). Custo zero, 70% valor.
- Scale: **Algolia Recommend / Linx Impulse / AWS Personalize** — treina com 60d histórico; A/B teste `recommend vs trending` com `PostHog feature flag`.

**Privacidade personalização:**

- Só personaliza com `analytics_storage = granted` + `user_id` logado ou `client_id` consentido; anon `sessionId` só para `viewed` session.
- Oferta preço não muda por usuário (evita discriminação CDC art. 39).

### 5.3 Busca + Recomendação — Contrato

```ts
// lib/search/recommend.ts
export async function getRecommendations(slot: Slot, ctx: { userId?: string; sku?: string; vertical?: Vertical }) {
  // 1. tenta IA (Algolia/Linx) se ctx.userId
  // 2. fallback Meili filteredSearch + trending
  // 3. filtra stockQty>0 + isActive
  // 4. diversifica marca (não 6 Nikes seguidas)
  return ranked.slice(0, 8);
}
```

**Medição:** `recommend_click` + `recommend_purchase` eventos (com `slot` param) → atribuição incrementa `revenue_per_recommend`.

---

## 6. Operação — Estoque, Troca, Logística e Reversa

> CD lê e-commerce: troca/devolução não é custo, é retenção. 92% voltam a comprar se devolução fácil (2026). Custo reversa mal gerida > valor produto em baixo ticket.

### 6.1 Estoque — Fonte Verdade & Multi-CD

**Modelo já em `SPEC_ENGENHARIA §5.1`:** `Sku.stockQty` (materialized `SUM(StockLedger)`) + `StockLedger { skuId, warehouse, qty, reason, orderId }` + `warehouse = SP (default), RJ, RS`.

| Regra | Spec |
|-------|------|
| **Escrita** | Só via `StockLedger INSERT`; nunca `UPDATE stockQty` direto; trigger/replica recalcula `stockQty`. |
| **Reserva** | `add_to_cart` não reserva; `begin_checkout` reserva 15min (Redis `reserve:{sku}:{session}`); `purchase PAID` debita ledger `SALE`; expira → libera. |
| **Ruptura** | Se `stockQty=0` → PDP `Avise-me` (captura `back_in_stock` evento) + `noindex` se 0 por >30d mas mantém 200 (evita 404, preserva link). |
| **Sync ERP** | Webhook ERP → `POST /api/webhooks/erp/stock` (HMAC) → `StockLedger RESTOCK/ADJUST` → `revalidateTag('stock')` + Meili reindex. Polling 5min fallback. Outbox + DLQ. |
| **Kit/Bundle v2** | Estoque kit = `MIN(sku estoque / qty_no_kit)`; frete soma dimensões. |
| **Inventário** | Contagem cega mensal; `ADJUST` com motivo; alerta ruptura `<5` unidades p/ `trending` SKUs. |

**Exibição PDP:**

- `Em estoque: 7 unidades (SP)` + `Entrega em 3 dias p/ 01310-100`.
- Se `stockQty < 3` → urgência `Últimas unidades!` (não fake; só se real <3).
- Se `warehouse=RJ` e CEP SP → mostra `Envio de RJ: +1 dia`.

### 6.2 Logística — Cotação, Prazo e Custo

**Providers (matriz `SPEC_ENGENHARIA §7.1`):** **Frenet** (multi) + **Intelipost** cotação; **Correios SIGEP + Jadlog + Total Express** execução; **Melhor Envio** SMB.

```ts
// Cotação com cache 5min + fallback
// lib/shipping/quote.ts — já em SPEC_ENGENHARIA §7.3
// Validação: weight/dimensions/cubagem; NUNCA confia peso do front
```

**Regras:**

- Cotação p/ **CEP + carrinho** (não por SKU isolado) — frete kit soma cubagem.
- Exibe 2–3 opções: `Econômico (PAC 7d R$18) | Rápido (Jadlog 3d R$29) | Express (12h SP capital)`.
- Frete grátis gatilho `>R$299 Sudeste` — calcula `faltam R$X p/ frete grátis` (↑ ticket 18%).
- Prazo = `handling 1d + transit`. `handling` = 0 se estoque `SP` e pedido até 14h.
- Tracking: `Order.trackingCode` → webhook transportadora → `SHIPPED` → e-mail/SMS + `WISMO` page `/pedido/{id}`.

**SLA:**

- Cotação <400ms p95 (Redis cache 5min).
- `Order PAID → PACKING` < 4h úteis; `PACKING → SHIPPED` < 24h.
- 92% `DELIVERED` no prazo (meta).

### 6.3 Troca & Devolução — Política, Fluxo e Reversa

**Base legal BR (não negociável):**

| Cenário | Prazo legal | Quem paga frete reverso | Solução |
|---------|-------------|------------------------|---------|
| **Arrependimento (fora estabelecimento, art.49 CDC + Dec. 7.962/13)** | **7 dias corridos** após recebimento, sem motivo | **Lojista** (STJ consolidado) | Estorno 100% ou vale |
| **Defeito (art.18 e 26 CDC)** | **30d não durável / 90d durável** | Lojista | Troca, reparo ou estorno |
| **Troca por gosto/tamanho (liberalidade)** | Política da loja (recomendado 30d) | Definir (recomenda lojista 1ª troca grátis) | Vale/troca |

**Política recomendada (conversão + compliance):**

- **30 dias** troca por tamanho/gosto, 1ª troca **frete grátis**, 2ª+ por conta cliente.
- **7 dias** arrependimento estorno 100% (mesmo meio pagamento) em até 5 dias úteis; Pix em 24h.
- Produto sem uso, etiqueta, sem avaria.
- Portal autoatendimento 24h (não e-mail).

**Fluxo Operacional (Troque & Devolva / Manual):**

```
Cliente → Portal /pedido/{id}/troca (auth) → seleciona SKUs + motivo (dropdown: tamanho, defeito, arrependimento)
  → Sistema classifica: ARREPENDIMENTO | DEFEITO | LIBERALIDADE
  → Gera etiqueta reversa (Correios/Braspress/Melhor Envio) ou agenda coleta domicílio
  → Cliente posta (código autorização) → tracking reverso
  → Recebe no CD → triagem (2h) → classifica: REVENDA | DEFEITO FABRICA | DESCARTE
  → Se REVENDA → StockLedger RETURN + reestoque → emite vale/cupom (Shopify gift card / VTEX coupon) ou estorno
  → Notificações: WhatsApp + e-mail em cada status (IA contextual)
```

**Detalhes críticos:**

- **Nota fiscal devolução:** entrada com `CFOP 1.201/2.201`, referência NFe origem; ERP emite.
- **Reembolso:** mesmo meio pagamento (CDC); cartão estorno fatura 1–2 faturas; Pix estorno imediato; boleto DOC.
- **Vale vs estorno:** incentiva vale (+10% bônus ex: `R$100 → R$110 vale`) — 62% aceitam, retém receita.
- **Defeito:** não exigir `7 dias`; aceitar 30/90d; se coleta, não cobrar.
- **Logística reversa custo:** soma `frete reverso (R$18–35) + triagem + reembalagem + perda margem`. Bundle `frete reverso` no preço ou `Troque&Devolva` `R$97/mês + R$9 por etiqueta` — ainda < custo cliente perdido.

**KPIs reversa:**

- Taxa devolução por `SKU + motivo` (ex: `chuteira 42 forma pequena` → corrige grade).
- `tempo médio troca` < 5d; `vale acceptance` > 50%; `reincidência defeito` < 1.5%.

**Redução devolução (ação produto):**

- Tabela `cm` (ex: `42 = 27cm`) + guia `como medir pé` (foto) — corta 30% troca tamanho.
- Fotos 6 ângulos + vídeo + `Q&A forma` — reduz expectativa errada.
- Review com `tamanho comprado + altura/peso` — crowdsource grade.

---

## 7. Compliance — LGPD, CDC, Acessibilidade WCAG 2.2 AA

### 7.1 LGPD (Lei 13.709 — ANPD) — Mapa Prático

| Requisito | Implementação nesta loja | Onde |
|-----------|---------------------------|------|
| **Bases legais** | `consent` (marketing, analytics, personalização), `contract` (pedido, entrega), `legitimate_interest` (antifraude, segurança) | Banner `c15t`/Didomi + `privacy policy` |
| **Banner consent** | Bloqueia `analytics_storage`, `ad_storage` antes de `grant`; `Consent Mode v2` envia `pings` anon mesmo se `denied` p/ modelagem | GTM + sGTM |
| **Direitos titular** | `GET /api/me/export` (JSON pedidos+endereços), `POST /api/me/delete` (anonimiza `Customer` → `DELETED_{hash}`, mantém `Order` 5 anos fiscal), `opt-out` marketing 1 clique | Footer `Privacidade` + `/conta/privacidade` |
| **Minimização** | CPF só se NF-e/frete exigir; não coleta `RG`; cartão tokenizado (não armazena PAN/CVV); telefone só p/ entrega | `Customer.cpf` criptografado, opcional |
| **Retenção** | Pedidos 5 anos (fiscal), logs 6 meses, carrinho anon 7d, backup criptografado 90d | `prisma` + `R2` |
| **Segurança** | `pgcrypto` p/ `cpf` em repouso, TLS 1.3 trânsito, RLS `customerId`, `server-only` secrets, `CSP nonce` | DB + Vercel Env |
| **DPO** | `dpo@loja.com.br` + nome/CPF encarregado em `/privacidade` versionada | Footer |
| **Incidente** | Plano 72h ANPD, detecção Sentry/Axiom, log `security_incident` | Runbook |
| **Transferência intl.** | Se Shopify/Algolia fora BR, cláusula `SCC` + aviso política | — |

**Criptografia CPF:**

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
-- app encrypt on write, decrypt on read com key em Vercel Env
-- nunca logar cpf completo: ***.456.***-**
```

### 7.2 CDC — E-commerce (Dec. 7.962/13 + CDC 8.078/90)

| Obrigação | Spec |
|-----------|------|
| **Informação clara** | CNPJ, endereço, preço total (produto+frete), prazo entrega, estoque, política troca 30d visível pré-compra |
| **Arrependimento** | Link `Arrependimento 7 dias` no footer + no `thank-you`; fluxo sem burocracia (2 cliques) |
| **Atendimento facilitado** | `Fale conosco` com protocolo, SLA 5 dias, WhatsApp + e-mail; `Reclame Aqui` monitorado |
| **Oferta e publicidade** | Preço `de/por` só se `de` foi praticado 30d; sem `preço fake` (CDC art.37 enganosa) |
| **Vício/defeito** | 30/90d conforme durável; `art.18 §1` solução em 30d ou estorno |

### 7.3 Acessibilidade — WCAG 2.2 AA (LBI 13.146/15)

> 94% ecomms falham WCAG; 45M PcD no BR + 30M idosos 2030; WCAG = SEO (semântica = ranking). LBI art.63: sites devem ser acessíveis; MP move ação + multa.

**Princípios POUR:**

| Princípio | Critério chave AA | Implementação loja |
|-----------|-------------------|---------------------|
| **Perceptível** | 1.1.1 `alt` toda imagem, 1.4.3 contraste 4.5:1 texto, 1.4.10 reflow 320px | `alt="tênis nike pegasus 40 preto lateral"` (não `IMG_123`), `contrast checker` nos tokens Tailwind, layout 320px sem scroll horizontal |
| **Operável** | 2.1.1 teclado total, 2.4.7 foco visível, 2.5.5 alvo 44×44px | `Tab` navega filtros/carrinho, `focus:ring` visível, botão 48px, `skip link` |
| **Compreensível** | 3.3.1 labels, 3.3.8 auth acessível, 1.3.5 autocomplete | `label` em todo `input` (`CEP`, `cartão`), `autocomplete="shipping postal-code"` |
| **Robusto** | 4.1.2 nome/função/valor, 4.1.3 status messages | `aria-label` em ícone carrinho (`Carrinho, 3 itens`), `aria-live` p/ `Adicionado ao carrinho` |

**Checklist técnico (bloqueia PR se falhar):**

- [ ] `axe DevTools` 0 violações críticas + `Lighthouse Accessibility > 95` no CI.
- [ ] Navegação teclado completa: `Tab → filtros → PDP → add-to-cart → carrinho` sem mouse.
- [ ] Leitor tela (VoiceOver/NVDA): `alt`, `aria-label`, `role`, `heading h1→h2` sem salto.
- [ ] Contraste 4.5:1 (texto) / 3:1 (grande) auditado nos `design tokens` Tailwind.
- [ ] Formulários: `label` vinculado `for/id`, erro `aria-describedby`, não só cor vermelha.
- [ ] Vídeo com `captions` + `transcript`.
- [ ] `Declaração de Acessibilidade` em `/acessibilidade` (nível AA, barreiras conhecidas, canal `acessibilidade@loja.com.br`).
- [ ] Tema VTEX/Shopify validado: `Dawn` ok; cada app terceiro re-audita (apps quebram WCAG).

**Ferramentas:** `WAVE`, `Axe`, `Lighthouse` (30–40% auto) + teste usuário real PcD (60% manual) — agendar antes do go-live.

---

## 8. Checklist de Lançamento (Go-Live)

> Use como `Definition of Done`. Marque `[x]` e anexe evidência (link GSC/Lighthouse/axe). **Não lança se item 🔴 falhar.**

### 8.1 SEO (25 itens)

- [ ] 🔴 `sitemap.xml` index + 4 subsitemaps <50k URLs, `lastmod` real, gzip, enviado GSC + Bing
- [ ] 🔴 `robots.txt` libera `/c/` `/p/` `/blog/`; bloqueia `/api/` `/carrinho` `/checkout` `/busca?` sem `q`
- [ ] 🔴 `canonical` auto-referente em 100% PDP/PLP/Blog; faceta `noindex` canônica pai
- [ ] 🔴 `title` 55–60c + `meta desc` 145–155c únicas (Screaming Frog 0 duplicadas)
- [ ] 🔴 JSON-LD `Product` (offer, availability, sku, gtin, aggregateRating) validado Rich Results Test 0 erro
- [ ] 🔴 JSON-LD `BreadcrumbList` + `Organization` + `FAQPage` onde há FAQ
- [ ] 🔴 `alt` 100% imagens (Screaming Frog 0 `alt` vazio), `width/height` + `aspect-ratio`
- [ ] 🔴 URLs sem parâmetro p/ SEO; facetas indexáveis só whitelist (`pisada, aro, tipo_gramado`)
- [ ] 🔴 `301` de URLs legadas (`/produto?id=` → `/p/slug`) mapeadas
- [ ] 🔴 Blog 6 pilares + 12 clusters publicados, `author` schema, `FAQ` + `VideoObject` onde vídeo
- [ ] 🔴 Internal linking 3 cliques até qualquer PDP (crawl depth <=3), breadcrumbs visíveis
- [ ] `hreflang` se multilíngua; `noindex` em `staging` + `preview` (X-Robots-Tag)
- [ ] `sitemap-images` com `<image:title>` + CDN `cdn.loja.com.br` permitida GSC
- [ ] `feed GMC` Merchant Center validado (gtin, availability, price = PDP)
- [ ] `OG` + `Twitter` cards em PDP/Blog (imagem 1200×630)
- [ ] GSC: `Core Web Vitals` Good + `Coverage` 0 erro 5xx + `Enhancements` Product 0 erro
- [ ] `LLM/AI` — `llms.txt` + FAQ estruturado p/ AI Overviews/ChatGPT (long-tail)

### 8.2 Taxonomia & Filtros (6)

- [ ] 🔴 Taxonomia 3 níveis + atributos `size/color/pisada/aro` cadastrados 10k SKUs, `filterableAttributes` Meili ok
- [ ] 🔴 Filtros `nuqs` + `useTransition`, bottom sheet mobile, chips removíveis, `Aplicar (N)` sem reload
- [ ] Autocomplete <150ms com typo tolerance + sinônimos + zero-result `Você quis dizer?`
- [ ] Facetas `noindex,follow` se sem volume; LPs curadas `/c/running/tenis-pisada-pronada` com 300+ palavras únicas
- [ ] Guia tamanho `cm` em PDP + filtro `cm` (não só P/M/G)
- [ ] Busca log `search_no_results` → backlog conteúdo

### 8.3 Analytics & Dados (18)

- [ ] 🔴 GTM Web + **sGTM** (`collect.loja.com.br`) em prod, Consent Mode v2 (`ad_storage`, `analytics_storage`)
- [ ] 🔴 `dataLayer` contrato único com `items[]` completo (item_id, item_name, price, brand, category, variant)
- [ ] 🔴 Eventos GA4: `view_item_list, view_item, add_to_cart, view_cart, begin_checkout, add_shipping_info, add_payment_info, purchase, refund, search, select_item` — DebugView 0 erro `items[]`
- [ ] 🔴 `purchase` só após webhook `PAID` com `transaction_id` = `orderNumber` + `value` = `Order.total`
- [ ] 🔴 BigQuery export `daily + streaming` ativo, retenção GA4 14 meses, `Google Signals` on
- [ ] 🔴 Meta Pixel + CAPI com `eventID` deduplicação (`purchase` prioritza CAPI)
- [ ] 🟡 `select_item_variant`, `view_size_guide`, `apply_filter`, `search_no_results` custom events criados
- [ ] Funnel Exploration GA4 publicado: `view_item → purchase` + quebra `mobile vs desktop` + `organic vs paid`
- [ ] Dashboard Looker Studio 3 camadas: Executivo (diário), Canal (semanal), Cohort/LTV (mensal) — `Fivetran/Supermetrics` p/ Ads
- [ ] Reconciliação GA4 vs ERP documentada (gap 20–30% esperado, iOS/adblock)
- [ ] Audiências GA4 → Google Ads (`purchasers 540d`, `cart_abandoners 7d`, `high_LTV Champions`)
- [ ] RFM + LTV 12m query BigQuery diária + export Klaviyo/RD para winback
- [ ] DDA habilitado se >400 conv/mês, else Last Click; `Model Comparison` trimestral
- [ ] `web-vitals` lib → PostHog (`onLCP, onINP, onCLS` segmentado por vertical/device)
- [ ] `Sentry` + `Axiom` logs sem PII (cpf truncado)
- [ ] Teste E2E `purchase` em staging com `DebugView` + `Meta Event Tester` verde

### 8.4 Recomendação / Personalização (5)

- [ ] 6 vitrines ativas: `trending, mais vistos, quem viu comprou, complete o look, abandonados, reposição` — nunca sem estoque
- [ ] Motor MVP Meili + CMS fallback; flag `PostHog` para A/B `recommend vs trending`
- [ ] Eventos `recommend_click` + `recommend_purchase` com `slot` param
- [ ] Personalização só com consent `granted`; preço idêntico por usuário (CDC)
- [ ] Diversificação marca na vitrine (não 8 Nikes)

### 8.5 Operação — Estoque, Logística, Troca (14)

- [ ] 🔴 `StockLedger` como fonte verdade; `stockQty` materialized; reserva 15min `begin_checkout`; `Avise-me` se 0
- [ ] 🔴 Webhook ERP `HMAC` → `revalidateTag('stock')` + Meili reindex; polling 5min fallback; Outbox + DLQ
- [ ] 🔴 Cotação `Frenet/Intelipost` <400ms p95, cache 5min, 2–3 opções (`PAC, Jadlog, Express`) + `faltam R$X p/ frete grátis`
- [ ] 🔴 Rastreio `trackingCode` + `WISMO` `/pedido/{id}` + webhook transportadora → `SHIPPED`
- [ ] 🔴 Política troca publicada: 30d gosto/tamanho (1ª grátis), 7d arrependimento estorno 5d (Pix 24h), 30/90d defeito
- [ ] 🔴 Portal autoatendimento 24h (`/pedido/{id}/troca`) + etiqueta reversa Correios/Melhor Envio + coleta domicílio p/ defeito
- [ ] 🔴 NFe devolução `CFOP 1.201` + estorno mesmo meio pagamento; vale bônus +10% opcional
- [ ] SLA: `PAID→PACKING <4h`, `PACKING→SHIPPED <24h`, `troca vale 48h / estorno 5d`, `92% no prazo`
- [ ] Notificações WhatsApp + e-mail em cada status reversa (Troque&Devolva ou Resend+Zenvia)
- [ ] Dashboard `taxa devolução por SKU+motivo` + `ruptura <2%` + `tempo médio troca`
- [ ] Fotos 6 ângulos + vídeo + tabela `cm` + reviews com `tamanho comprado` (reduz devolução)
- [ ] Multi-CD `SP/RJ/RS` com `handling 1d` e `transit` por CEP
- [ ] Teste devolução completa em staging (solicita → etiqueta → recebimento → vale)

### 8.6 Compliance (10)

- [ ] 🔴 Banner `c15t`/Didomi bloqueia pre-consent + Consent Mode v2 `pings`; `GA4/Axios` 0 tag antes `grant`
- [ ] 🔴 `/privacidade` versionada com DPO `dpo@loja.com.br` + bases legais + retenção 5 anos
- [ ] 🔴 `GET /api/me/export` + `POST /api/me/delete` (anonimiza, mantém Order fiscal) testados
- [ ] 🔴 `pgcrypto` CPF, `server-only` secrets, `CSP nonce`, `SameSite=Lax`, `RLS` por `customerId`
- [ ] 🔴 CDC: CNPJ/endereço/preço total/prazo/estoque visíveis, `Arrependimento 7d` link, atendimento com protocolo
- [ ] 🔴 WCAG 2.2 AA: `axe` 0 críticas + `Lighthouse Accessibility >95` no CI + `skip link` + `focus` visível + `alt` 100%
- [ ] Teclado total + VoiceOver/NVDA sem salto `h1→h2` + `aria-live` `Adicionado ao carrinho`
- [ ] Contraste 4.5:1 auditado nos tokens Tailwind + `autocomplete` em `CEP/cartão` + erro `aria-describedby`
- [ ] `/acessibilidade` declaração AA + canal `acessibilidade@loja.com.br` + `WAVE` 0 erro crítico
- [ ] Plano incidente 72h ANPD documentado + `security_incident` log

### 8.7 Performance & Go-Live Técnico (6)

- [ ] 🔴 Lighthouse CI `>92 perf`, `LCP ≤2.0s`, `CLS ≤0.05`, `JS <170KB` gate em PR
- [ ] 🔴 Vercel Speed Insights RUM p75 28d `LCP ≤1.8s, INP ≤150ms`; `Sentry` + `BetterStack` `/api/health` (DB+Redis+Commerce)
- [ ] 🔴 `staging.loja.com.br` `noindex` + `preview *.vercel.app` `noindex` + `prod` `index`
- [ ] 🔴 Backup `pg` + `R2` testado restore <1h; secrets em `Vercel Env` (não git)
- [ ] 🔴 `dsh harness` verifier `lint+typecheck+build+test+Lighthouse+axe` verde; `x-commerce-mock: false` em prod
- [ ] Runbook + `on-call` + `Reclame Aqui` + `Procon` protocolo

---

## 9. Apêndices — Schemas, DataLayer e Rituais

### 9.1 Exemplo `dataLayer` Completo (PDP → Purchase)

```html
<!-- GTM head (com Consent Mode v2) -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
</script>
<!-- após grant: gtag('consent','update',{analytics_storage:'granted',ad_storage:'granted'}) -->
```

```js
// lib/analytics/events.ts — helpers
export function dlViewItem(product, sku) {
  window.dataLayer.push({
    event: 'view_item',
    ecommerce: {
      currency: 'BRL',
      value: Number(sku.salePrice ?? sku.price),
      items: [{
        item_id: sku.skuCode,
        item_name: product.name,
        price: Number(sku.salePrice ?? sku.price),
        quantity: 1,
        item_brand: product.brand.name,
        item_category: product.category.vertical, // FUTEBOL/RUNNING
        item_category2: product.category.name,
        item_variant: `${sku.size ?? ''} / ${sku.color ?? ''}`.trim()
      }]
    }
  });
}
export function dlPurchase(order) {
  window.dataLayer.push({
    event: 'purchase',
    ecommerce: {
      transaction_id: order.orderNumber, // #10001
      currency: 'BRL',
      value: Number(order.total),
      tax: 0,
      shipping: Number(order.shippingCost),
      coupon: order.couponCode || undefined,
      items: order.items.map(i => ({
        item_id: i.sku.skuCode,
        item_name: i.sku.product.name,
        price: Number(i.unitPrice),
        quantity: i.qty,
        item_brand: i.sku.product.brand.name,
        item_category: i.sku.product.category.vertical,
        item_variant: `${i.sku.size ?? ''} / ${i.sku.color ?? ''}`.trim()
      }))
    }
  });
}
```

### 9.2 BigQuery — Coorte 90d (template Looker Studio)

```sql
-- cohort retenção 90d por mês aquisição (join GA4 user_id ↔ Customer.id)
WITH first_purchase AS (
  SELECT customerId, MIN(DATE(createdAt)) AS cohort_month
  FROM `proj.db.Order` WHERE status IN ('PAID','SHIPPED','DELIVERED') GROUP BY 1
),
orders AS (
  SELECT o.customerId, DATE(o.createdAt) AS order_date, fp.cohort_month
  FROM `proj.db.Order` o JOIN first_purchase fp USING(customerId)
  WHERE o.status IN ('PAID','SHIPPED','DELIVERED')
)
SELECT cohort_month,
  COUNT(DISTINCT customerId) AS cohort_size,
  COUNT(DISTINCT IF(DATE_DIFF(order_date, cohort_month, DAY) BETWEEN 0 AND 30, customerId, NULL))/COUNT(DISTINCT customerId) AS r30,
  COUNT(DISTINCT IF(DATE_DIFF(order_date, cohort_month, DAY) BETWEEN 31 AND 60, customerId, NULL))/COUNT(DISTINCT customerId) AS r60,
  COUNT(DISTINCT IF(DATE_DIFF(order_date, cohort_month, DAY) BETWEEN 61 AND 90, customerId, NULL))/COUNT(DISTINCT customerId) AS r90
FROM orders GROUP BY 1 ORDER BY 1;
```

### 9.3 Rituais Dados/SEO/Ops (pós go-live)

| Ritual | Frequência | Dono | Artefato |
|--------|------------|------|----------|
| **SEO: GSC + CWV** | Semanal | SEO | Top 20 queries sem CTR, CWV p75, index 0 erro |
| **Analytics Review** | Semanal | Growth | `view_item→purchase` delta, canal, ruptura; decide experimento (ex: frete grátis R$299→R$249) |
| **Cohort & LTV** | Mensal | Dados | Curva retenção por canal/vertical, `LTV/CAC`, RFM ação |
| **Reversa Retro** | Quinzenal | Ops | Top 10 SKUs devolução por motivo → corrige `cm`/foto/lote |
| **Atribuição** | Trimestral | Marketing | `Model Comparison` DDA vs Last Click, reorçamento |
| **A11y Audit** | Trimestral | Front | `axe` + teste usuário PcD |

### 9.4 Dependências com `SPEC_ENGENHARIA`

- **CWV, ISR, PPR, Image, Font, Adapter, Webhooks, ERP, Frenet, sGTM** — ver `SPEC_ENGENHARIA §2–§7`.
- Esta spec **não duplica** infra; **complementa** com eventos, conteúdo, taxonomia SEO, reversa e LGPD operacional.
- **Fonte única verdade:** `Product/Sku/StockLedger/Order/Customer` Prisma (§5.1 engenharia) — este doc consome, não redefine.

---

### Referências (pesquisa 2026)

- SEO ecomm BR: 43% tráfego orgânico, 23.6% pedidos orgânicos, CTR 1º 27.6% (LAUNCHTIP/Shopify 2026).
- Long-tail: head vs long-tail conversão, IA busca conversacional (BravoSEO, Incremys, Autorank 2026).
- Copa 2026 SEO sazonal: mobile, vídeo, voz, SEO local (IdealMarketing 2025–2026).
- GA4: `items[]` obrigatório, 5 reports receita, DDA 400 conv, gap 20–30% iOS/adblock (JetFuel 2026).
- Analytics gap 73% sem dashboard, LTV RFM, attribution 30–50% over-credit last-click, coorte 90d (Digital Applied 2026).
- CDC arrependimento art.49 7 dias, defeito 30/90d, frete reverso lojista (STJ, Dec 7.962/13) (Melhor Envio 2026; Geferson Alencar 2026).
- Logística reversa: 30% devoluções ecomm, 40% moda BR, custo > ticket baixo (RuaCEP, Troque&Devolva 2026).
- LGPD: base legal, retenção, DPO, 72h ANPD (ANPD guias).
- Acessibilidade: WCAG 2.2 AA POUR, LBI 13.146/15, 45M PcD + 30M idosos, 94% ecomms falham WCAG (W3C, Accsible, Maximizy, Wehsoft 2026).
- Recomendação: 15 estratégias Linx Impulse, 66% menos devolução com AR (Linx 2026; WSI 2025).

*Spec pronta para `dsh --profile papel-magia` — Fase 0 mock (dataLayer MSW + Troque&Devolva mock) → Fase 2 prod (sGTM + ERP + Meili) sem reescrita storefront.*
