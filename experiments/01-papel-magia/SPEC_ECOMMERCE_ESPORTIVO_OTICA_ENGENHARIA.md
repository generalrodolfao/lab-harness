# SPEC ÓTICA ENGENHARIA — Vitrine & E-commerce Esportivo

> **Vertical:** Artigos Esportivos — Futebol, Running, Academia, Bike  
> **Tipo:** Vitrine Catálogo + E-commerce Headless Full  
> **Stack Alvo:** Next.js 15 App Router (RSC) + Headless Commerce + DeepSeek Harness (`dsh@0.1.1-rc.2`)  
> **Público:** 75% mobile, tráfego Ads + Orgânico, ticket R$ 149–899, alta sazonalidade  
> **Versão:** 1.0 — 26/08/2026 | **Autor:** Engenharia E-commerce × DeepSeek Harness

---

## ÍNDICE
1. [Visão & Escopo](#1-visão--escopo)
2. [Arquitetura Proposta](#2-arquitetura-proposta)
3. [Stack Técnica Detalhada](#3-stack-técnica-detalhada)
4. [Requisitos Não-Funcionais](#4-requisitos-não-funcionais)
5. [Modelo de Dados](#5-modelo-de-dados)
6. [API Design & Contratos](#6-api-design--contratos)
7. [Integrações](#7-integrações)
8. [Performance — Core Web Vitals Ótica](#8-performance--core-web-vitals-ótica)
9. [Segurança & LGPD](#9-segurança--lgpd)
10. [Estratégia de Deploy](#10-estratégia-de-deploy)
11. [Harness DeepSeek — Mock → API Real](#11-harness-deepseek--mock--api-real)
12. [Roadmap & Handoff Dev](#12-roadmap--handoff-dev)

---

## 1. Visão & Escopo

**Problema:** Vitrine esportiva precisa vender experiência (performance, tamanho, grade, modalidade) + converter no mobile em <2.5s. Catálogo complexo: 4 verticais × variações (numeração 34-46, P-GG, aro, peso, cor) × estoque multi-depósito × kit/look.

**Objetivos de Negócio:**
- Conversão mobile ≥ 2.2% (baseline BR 1.1%)
- LCP < 2.0s p75, INP <150ms, CLS 0
- Time-to-market: MVP vitrine 3 semanas, checkout full 6 semanas
- Suportar 10k SKU ativos, 5k sessões simultâneas, pico Black Friday 10×

**Verticais & Atributos Chave:**
| Vertical | Categorias | Atributos críticos | Filtro destaque |
|----------|------------|-------------------|-----------------|
| **Futebol** | Chuteira, camisa time, bola, caneleira | Numeração, tipo gramado (campo/society), time | Time + Tamanho |
| **Running** | Tênis, vestuário, relógio, hidratação | Pisada, drop, peso, amortecimento | Pisada + Numeração |
| **Academia** | Suplemento, luva, cinturão, roupa fitness | Sabor, peso/volume, tamanho | Objetivo + Marca |
| **Bike** | Bike, capacete, luz, roupa ciclismo | Aro 26/27.5/29, quadro, modal (MTB/speed) | Aro + Quadro |

**Fora de escopo MVP:** marketplace multi-seller, B2B lista preço, assinatura recorrente, app nativo.

---

## 2. Arquitetura Proposta

### 2.1 Diagrama Headless (API-First)

```
┌─────────────────────────────────────────────────────────────────┐
│  CLIENT LAYER (Edge)                                            │
│  Next.js 15 App Router · RSC · PPR · next/image · next/font     │
│  ISR (revalidate 60s) + Streaming SSR + Client Islands (cart)    │
│  Vercel Edge Network / Cloudflare CDN + Image CDN               │
├─────────────────────────────────────────────────────────────────┤
│  BFF / API GATEWAY                                              │
│  /api/* (Route Handlers) → validação Zod → rate-limit (Upstash) │
│  Orquestra: Commerce Engine + CMS + Search + ERP + Pagamento   │
├─────────────────────────────────────────────────────────────────┤
│  CORE SERVICES (Headless)                                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐│
│  │ Commerce │ │  CMS     │ │  Search  │ │   DAM    │ │  Auth  ││
│  │ Engine   │ │ Sanity/  │ │Meili/    │ │Cloudinary│ │NextAuth││
│  │(VTEX IO/ │ │ Strapi/  │ │ Algolia  │ │ / S3     │ │ Clerk  ││
│  │Shopify/  │ │Contentful│ │          │ │          │ │        ││
│  │medusa)   │ │          │ │          │ │          │ │        ││
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────┘│
├─────────────────────────────────────────────────────────────────┤
│  INTEGRAÇÕES (Async via Webhook + Queue)                        │
│  Pagamento (Pagar.me/MercadoPago/Stripe) · Frete (Frenet/      │
│  Intelipost/Correios) · ERP (TOTVS/SAP/Bling) · Antifraude     │
│  (ClearSale) · CRM (RD/HubSpot) · Analytics (GA4+Pixel)        │
├─────────────────────────────────────────────────────────────────┤
│  DATA LAYER                                                     │
│  Postgres (Neon/Supabase) + Redis (Upstash) + Queue (BullMQ)   │
│  + Object Storage (R2/S3) + Search Index                        │
└─────────────────────────────────────────────────────────────────┘
```

**Por que headless em 2026:**
- Monolito WP/Magento: Lighthouse 35-65, payload >2MB, latência 800-2500ms (Induji 2026)
- Next.js 15 RSC: Lighthouse 95-100, zero-bundle streaming, LCP 0.9s, +62% tráfego orgânico em case FinTech
- Desacoplamento permite trocar Commerce Engine sem reescrever storefront (VTEX → Shopify → commercetools)

### 2.2 Rendering Strategy por Rota

| Rota | Estratégia | Revalidate | Motivo |
|------|-----------|------------|--------|
| `/` (home) | ISR + PPR | 60s | Conteúdo editorial + vitrine dinâmica |
| `/c/[categoria]` | ISR (generateStaticParams) | 120s | 10k categorias, build parcial |
| `/p/[slug]` (PDP) | ISR + `fetch` cache tags | 30s | Preço/estoque crítico, on-demand revalidate via webhook ERP |
| `/busca?q=` | SSR (dynamic) | - | Personalizado, não cacheável |
| `/carrinho` `/checkout` | CSR Island + Server Actions | - | Interativo, sem SEO |
| `/api/*` | Edge Runtime | - | <50ms p95 |

**PPR (Partial Prerendering):** shell estático (header, footer, SEO) + holes dinâmicos (preço real-time, estoque, recomendação) via `Suspense`.

### 2.3 Escolha Commerce Engine (Decisão Matriz)

| Cenário BR | Recomendado | Motivo |
|------------|-------------|--------|
| **Startup / DTC < R$5M GMV** | **Medusa.js 2.0** (self-host) ou **Shopify Headless** (Storefront API) | Custo baixo, Storefront API + Hydrogen, checkout pronto |
| **Scale BR / Omnichannel** | **VTEX IO + FastStore (Next.js)** | Nativo fiscal BR, OMS, Intelligent Search, PIX/Boleto, 200+ projetos CCX |
| **Enterprise composable >R$100M** | **commercetools + Sanity** | API-first total, preço complexo por org, multi-país |

> **Recomendação default deste spec:** **Next.js 15 + VTEX IO (ou Medusa) + Sanity CMS + Meilisearch** — equilíbrio custo / fiscal BR / performance. Troca BFF mantém storefront intacto.

---

## 3. Stack Técnica Detalhada

```ts
// stack - package.json alvo
{
  "framework": "Next.js 15.2+ (App Router, RSC, PPR, Turbopack)",
  "language": "TypeScript 5.6 strict + Zod 3.23",
  "styling": "Tailwind CSS 4 + shadcn/ui + Radix + CVA",
  "state": "Zustand (cart) + TanStack Query (server state) + nuqs (URL filters)",
  "commerce": "VTEX IO Storefront / Shopify Storefront API / Medusa JS SDK",
  "cms": "Sanity 3.x (GROQ) ou Strapi 5 (REST+GraphQL)",
  "search": "Meilisearch Cloud ou Algolia (instantsearch) — fallback Postgres FTS",
  "db": "Postgres 16 (Neon) + Prisma 6 / Drizzle ORM",
  "cache": "Upstash Redis (rate-limit, cart, session) + Vercel KV",
  "queue": "BullMQ + Redis (webhooks ERP, e-mail, NF-e)",
  "auth": "Auth.js (NextAuth) 5 + Clerk (opcional B2C social login)",
  "payments": "Pagar.me / Mercado Pago / Stripe SDK (server-only)",
  "shipping": "Frenet API + Intelipost (cotação) + Correios SIGEP",
  "observability": "Sentry + Vercel Speed Insights + PostHog + Axiom logs",
  "testing": "Vitest + Playwright + MSW 2.x + Lighthouse CI",
  "infra": "Vercel (frontend) + Fly.io/Render (workers) + R2/S3 (assets)",
  "harness": "DeepSeek Harness dsh@0.1.1-rc.2 profile papel-magia"
}
```

**Estrutura de pastas (Next.js App Router):**
```
app/
  (storefront)/
    page.tsx                 // RSC home
    c/[slug]/page.tsx        // categoria ISR
    p/[slug]/page.tsx        // PDP ISR + client island tamanho
    busca/page.tsx           // SSR search
    carrinho/page.tsx
    checkout/ (route group)
  api/
    products/route.ts        // BFF proxy commerce
    cart/route.ts            // Server Actions alternative
    webhooks/
      vtex/stock/route.ts    // on-demand revalidateTag
      pagarme/route.ts
      erp/route.ts
components/
  ui/ (shadcn)  product/  cart/  filters/
lib/
  commerce/ (adapter pattern)  // vtex.ts | shopify.ts | mock.ts
  cms/  search/  shipping/  payments/
  harness/ // mock → real toggle
prisma/schema.prisma
```

**Adapter Pattern (crucial p/ harness mock→real):**
```ts
// lib/commerce/types.ts
export interface CommerceAdapter {
  getProducts(params: ProductFilter): Promise<Paginated<Product>>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getStock(sku: string): Promise<Stock>;
  createCart(input: CartInput): Promise<Cart>;
}
// lib/commerce/index.ts
export const commerce = process.env.COMMERCE_MOCK === 'true'
  ? (await import('./mock')).mockAdapter
  : (await import('./vtex')).vtexAdapter;
```

---

## 4. Requisitos Não-Funcionais

### 4.1 Performance (Ótica Crítica — Vale Conversão)

| Métrica | Alvo p75 (mobile) | Orçamento CI (fail) | Técnica |
|---------|-------------------|---------------------|---------|
| **LCP** | **≤ 1.8s** (buffer <2.5s Google) | >2.0s fail | `next/image` AVIF/WebP, preload hero, `fetchPriority=high`, critical CSS inline, edge SSR |
| **INP** | **≤ 150ms** (buffer <200ms) | >160ms fail | RSC zero-JS, debounce filtros, `useTransition`, Web Worker p/ cálculo frete, <5 third-party scripts |
| **CLS** | **≤ 0.05** (buffer <0.1) | >0.08 fail | `width/height` ou `aspect-ratio` em TODAS imgs, `font-display: swap + size-adjust`, skeleton loaders |
| **TTFB** | ≤ 600ms p75 | >800ms fail | Edge runtime, Redis cache, ISR, `cache: 'force-cache'` |
| **Bundle** | JS <170KB gz (total) | >200KB fail | RSC, dynamic import PDP 3D viewer, `next/bundle-analyzer` |
| **Weight** | <1.8MB (PDP) | >2.2MB fail | Lazy abaixo dobra, vídeo <2.5MB |

**Benchmarks 2026 (CrUX):** só 39% e-commerces passam 3 CWV simultaneamente; mediana Shopify LCP 2.26s (perto do limite). Cada 100ms LCP = +1% conversão (Amazon/Walmart). Cada 8+ scripts terceiros → LCP >3.0s.

**Performance Budget — `lighthouserc.json`:**
```json
{
  "ci": {
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.92}],
        "largest-contentful-paint": ["error", {"maxNumericValue": 2000}],
        "cumulative-layout-shift": ["error", {"maxNumericValue": 0.05}],
        "interactive": ["error", {"maxNumericValue": 3500}],
        "resource-summary:script:size": ["error", {"maxNumericValue": 170000}]
      }
    }
  }
}
```

**Checklist CWV por rota:**
- [ ] Hero `priority` + `preload` + `sizes="(max-width:768px) 100vw, 50vw"`
- [ ] `next/font` com `display: swap` + `adjustFontFallback`
- [ ] Filtros via `nuqs` + `useTransition` (não bloqueia INP)
- [ ] `loading="lazy"` exceto 1ª dobra + `decoding="async"`
- [ ] Lighthouse CI gate em PR + Vercel Speed Insights RUM (p75, 28d rolling)

### 4.2 Escalabilidade & Disponibilidade

| Requisito | Alvo | Implementação |
|-----------|------|---------------|
| Concorrência | 5k sessões simultâneas, pico 50k BF | Vercel auto-scale edge + Redis cache 95% hit |
| Catálogo | 10k produtos ativos, 50k SKUs | ISR incremental, `generateStaticParams` paginado, Meili index <100ms |
| Uptime | 99.9% (8.7h downtime/ano) | Vercel 99.99% + fallback static, healthcheck `/api/health`, Sentry alerts |
| Latência | p95 <800ms SSR, <50ms cached | Edge Functions (iad1/gru1), Upstash Redis global |
| Build | <5min p/ 10k produtos | Turbopack + ISR (não SSG total), `experimental.ppr=true` |

**Cache Layers:**
```
Browser (stale-while-revalidate) → CDN Edge (Vercel) → Redis (BFF) → Commerce API → DB
  60s                               120s                 30s               origin
```

### 4.3 Segurança (OWASP Top 10 + BR)

- **Auth:** NextAuth.js com `httpOnly`, `Secure`, `SameSite=Lax` cookies; JWT curta duração (15min) + refresh rotation; OAuth Google/Apple.
- **Pagamentos:** Nunca armazena PAN; tokenização Pagar.me/Stripe; PCI-DSS SAQ-A via hosted fields. `server-only` SDK.
- **Headers:** `Content-Security-Policy` (nonce RSC), `Strict-Transport-Security`, `X-Frame-Options DENY` checkout, `Permissions-Policy`.
- **Rate-limit:** Upstash Redis 100 req/min IP, 20 req/min `/api/cart`, WAF Vercel.
- **Validação:** Zod em TODA borda (client → server → ERP), `DOMPurify` em CMS rich-text, prevenção SQLi via ORM parametrizado.
- **Secrets:** `.env` em Vercel Env (não git), rotação via `dsh` profile, `vercel env pull` local.
- **Dependências:** `npm audit` + Dependabot + Snyk em CI, `next@16.2` security patches mensais (Vercel 2026).

---

## 5. Modelo de Dados

### 5.1 ER — Core Commerce (Prisma)

```prisma
// prisma/schema.prisma — Postgres 16
model Category {
  id          String     @id @default(cuid())
  slug        String     @unique
  name        String
  parentId    String?    @map("parent_id")
  parent      Category?  @relation("CatTree", fields: [parentId], references: [id])
  children    Category[] @relation("CatTree")
  level       Int        // 1: Futebol, 2: Chuteira, 3: Campo
  vertical    Vertical   // FUTEBOL | RUNNING | ACADEMIA | BIKE
  imageUrl    String?
  seoTitle    String?
  seoDesc     String?
  products    Product[]
  createdAt   DateTime   @default(now())
  @@index([vertical, slug])
}

model Brand {
  id       String    @id @default(cuid())
  slug     String    @unique
  name     String
  logoUrl  String?
  products Product[]
}

model Product {
  id          String      @id @default(cuid())
  slug        String      @unique
  name        String
  description String      @db.Text
  brandId     String
  brand       Brand       @relation(fields: [brandId], references: [id])
  categoryId  String
  category    Category    @relation(fields: [categoryId], references: [id])
  vertical    Vertical
  isActive    Boolean     @default(true)
  isFeatured  Boolean     @default(false)
  // SEO & CMS
  seoTitle    String?
  seoDesc     String?
  specs       Json?       // { "pisada": "neutra", "drop": "8mm", "material": "mesh" }
  // Relações
  skus        Sku[]
  images      ProductImage[]
  reviews     Review[]
  // Auditoria
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  @@index([vertical, isActive, isFeatured])
  @@index([categoryId])
}

model Sku {
  id           String   @id @default(cuid())
  productId    String
  product      Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  skuCode      String   @unique // ex: CHU-NIKE-MERC-42-BLK
  barcode      String?  @unique // EAN13
  // Variações
  size         String?  // 42, M, 29, Único
  color        String?  // Preto, Vermelho
  colorHex     String?  // #111111 p/ swatch
  variantAttrs Json?    // { "aro": "29", "quadro": "19" } — bike
  // Comercial
  price        Decimal  @db.Decimal(10,2) // preço cheio
  salePrice    Decimal? @db.Decimal(10,2) // promocional (se < price)
  costPrice    Decimal? @db.Decimal(10,2) // custo (não exposto)
  weightGrams  Int?     // p/ frete
  dimensions   Json?    // { "h":20,"w":30,"d":15 } cm
  // Estoque (desnormalizado p/ leitura rápida; fonte verdade = StockLedger)
  stockQty     Int      @default(0)
  isActive     Boolean  @default(true)
  images       SkuImage[]
  @@index([productId, isActive])
  @@index([size, color])
}

model StockLedger {
  id         String   @id @default(cuid())
  skuId      String
  sku        Sku      @relation(fields: [skuId], references: [id])
  warehouse  String   @default("default") // multi-CD: SP, RJ, RS
  qty        Int      // +entrada -saída
  reason     String   // SALE | RESTOCK | ADJUST | RETURN
  orderId    String?
  createdAt  DateTime @default(now())
  @@index([skuId, warehouse])
}

model ProductImage {
  id        String  @id @default(cuid())
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  url       String  // R2/S3 + CDN
  alt       String
  position  Int     @default(0)
  width     Int
  height    Int
}

model SkuImage {
  id    String @id @default(cuid())
  skuId String
  sku   Sku    @relation(fields: [skuId], references: [id], onDelete: Cascade)
  url   String
  alt   String
}

model Customer {
  id        String   @id @default(cuid())
  email     String   @unique
  cpf       String?  @unique // LGPD: criptografar em repouso (pgcrypto)
  name      String
  phone     String?
  birthDate DateTime?
  addresses Address[]
  orders    Order[]
  createdAt DateTime @default(now())
}

model Address {
  id         String   @id @default(cuid())
  customerId String
  customer   Customer @relation(fields: [customerId], references: [id])
  zipCode    String   // 01310-100
  street     String
  number     String
  complement String?
  district   String
  city       String
  state      String   // SP
  isDefault  Boolean  @default(false)
}

model Cart {
  id         String     @id @default(cuid())
  customerId String?
  sessionId  String?    // anon cart via cookie
  items      CartItem[]
  couponCode String?
  createdAt  DateTime   @default(now())
  updatedAt  DateTime   @updatedAt
  expiresAt  DateTime   // 7 dias
}

model CartItem {
  id       String @id @default(cuid())
  cartId   String
  cart     Cart   @relation(fields: [cartId], references: [id], onDelete: Cascade)
  skuId    String
  sku      Sku    @relation(fields: [skuId], references: [id])
  qty      Int
  priceSnapshot Decimal @db.Decimal(10,2) // trava preço ao adicionar
}

model Order {
  id              String      @id @default(cuid())
  orderNumber     String      @unique // #10001
  customerId      String
  customer        Customer    @relation(fields: [customerId], references: [id])
  status          OrderStatus @default(PENDING) // PENDING|PAID|SHIPPED|DELIVERED|CANCELLED
  items           OrderItem[]
  // Valores (snapshot imutável)
  subtotal        Decimal @db.Decimal(10,2)
  discount        Decimal @db.Decimal(10,2) @default(0)
  shippingCost    Decimal @db.Decimal(10,2) @default(0)
  total           Decimal @db.Decimal(10,2)
  // Frete & Pagamento
  shippingAddress Json // snapshot Address
  shippingMethod  String // JADLOG_PACKAGE | CORREIOS_PAC
  trackingCode    String?
  paymentMethod   String // PIX | CARD | BOLETO | 3x
  paymentId       String? // id externo Pagar.me
  couponCode      String?
  createdAt       DateTime @default(now())
  @@index([customerId, status])
}

model OrderItem {
  id       String  @id @default(cuid())
  orderId  String
  order    Order   @relation(fields: [orderId], references: [id])
  skuId    String
  sku      Sku     @relation(fields: [skuId], references: [id])
  qty      Int
  unitPrice Decimal @db.Decimal(10,2)
}

model Coupon {
  code      String   @id // CUPOM10
  type      String   // PERCENT | FIXED | FREESHIP
  value     Decimal  @db.Decimal(10,2)
  minOrder  Decimal? @db.Decimal(10,2)
  maxUses   Int?
  usedCount Int      @default(0)
  validFrom DateTime
  validTo   DateTime
  isActive  Boolean  @default(true)
}

model Review {
  id        String   @id @default(cuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  customerId String
  rating    Int      // 1-5
  comment   String?  @db.Text
  isVerified Boolean @default(false) // compra verificada
  createdAt DateTime @default(now())
  @@index([productId, rating])
}

enum Vertical { FUTEBOL RUNNING ACADEMIA BIKE }
enum OrderStatus { PENDING PAID PACKING SHIPPED DELIVERED CANCELLED REFUNDED }
```

### 5.2 Regras de Negócio SKU

- **SKU = unidade vendável.** Produto “Tênis Nike Pegasus 40” → 18 SKUs (6 tamanhos × 3 cores). `skuCode` determinístico `CAT-BRANDE-MODELO-TAM-COR`.
- **Preço no SKU, não no Produto.** Permite cor/tamanho com preço distinto (ex: camisa time G +R$10).
- **Estoque via Ledger, não `stockQty` editável.** `stockQty` é materialized view `SUM(ledger.qty)` p/ leitura rápida; escritas só via `StockLedger` + `revalidateTag('stock')`.
- **Variação esparsa:** `size/color` colunas + `variantAttrs` JSON p/ bike (aro/quadro) — evita EAV complexo.
- **Kit/Look:** `ProductBundle` (opcional v2) — `bundleId` + `BundleItem { bundleId, skuId, qty }` — frete soma dimensões.

### 5.3 Taxonomia Categoria (exemplo)

```
Futebol (vertical=FUTEBOL, level=1)
 └─ Chuteiras (level=2)
     ├─ Campo          → filtro: tipo_gramado=campo
     └─ Society        → filtro: tipo_gramado=society
Running (level=1)
 └─ Tênis Running
     ├─ Amortecimento  → specs.pisada
     └─ Performance
```

---

## 6. API Design & Contratos

### 6.1 Endpoints BFF (Next.js Route Handlers — `app/api`)

| Método | Rota | Descrição | Cache |
|--------|------|-----------|-------|
| `GET` | `/api/products?vertical=running&size=42&sort=price_asc&page=1` | Lista paginada + filtros | `force-cache` 60s + `tags:['products']` |
| `GET` | `/api/products/[slug]` | PDP + SKUs + estoque | `force-cache` 30s + `tags:['product:slug']` |
| `GET` | `/api/search?q=nike&filters=...` | Proxy Meili/Algolia | `no-store` |
| `POST` | `/api/cart` | Cria/atualiza carrinho (Zod) | `no-store`, `Set-Cookie: cartId` |
| `POST` | `/api/cart/[id]/items` | Add item (valida estoque server-side) | - |
| `POST` | `/api/checkout/calc-shipping` | Cotação Frenet/Intelipost | 5min Redis |
| `POST` | `/api/checkout/create` | Cria Order PENDING + Payment Intent | - |
| `POST` | `/api/webhooks/vtex/stock` | Invalida ISR `revalidateTag` | HMAC verify |
| `POST` | `/api/webhooks/pagarme` | Atualiza Order PAID/FAILED | HMAC verify |

**Contrato `GET /api/products` (Zod):**
```ts
export const ProductFilterSchema = z.object({
  vertical: z.enum(['futebol','running','academia','bike']).optional(),
  category: z.string().optional(), // slug
  brand: z.string().optional(),
  size: z.string().optional(),     // 42 | M | 29
  color: z.string().optional(),
  price_min: z.coerce.number().min(0).optional(),
  price_max: z.coerce.number().min(0).optional(),
  sort: z.enum(['relevance','price_asc','price_desc','newest','rating_desc']).default('relevance'),
  page: z.coerce.number().min(1).default(1),
  perPage: z.coerce.number().min(1).max(48).default(24),
});
export type ProductFilter = z.infer<typeof ProductFilterSchema>;
```

**Nunca confiar no client:** preço/qtde validados server-side no `POST /api/cart` consultando `Sku.price` + `StockLedger` antes de `createCart`.

### 6.2 Webhooks & Revalidate

```ts
// app/api/webhooks/vtex/stock/route.ts
export async function POST(req: Request) {
  const sig = req.headers.get('x-vtex-signature');
  if (!verifyHmac(await req.text(), sig)) return new Response('unauthorized', {status:401});
  const { skuCode } = await req.json();
  revalidateTag(`stock:${skuCode}`);
  revalidateTag('products');
  // + enqueue BullMQ p/ reindex Meili
  await queue.add('reindex-product', { skuCode });
  return Response.json({ revalidated: true });
}
```

---

## 7. Integrações

### 7.1 Matriz

| Domínio | Provider BR Recomendado | Alternativa | Protocolo | SLA |
|---------|------------------------|-------------|-----------|-----|
| **Pagamento cartão** | **Pagar.me** (Stone) | Stripe, Adyen | REST + Webhook | <2s auth |
| **PIX** | **Mercado Pago / Pagar.me PIX** | Gerencianet (Efí) | QR dinâmico + webhook `PIX_PAID` | <5s confirmação |
| **Boleto** | Pagar.me / Iugu | — | PDF + linha digitável | D+1 |
| **Parcelamento** | Pagar.me `installments: 12x s/juros` | — | Antifraude decide | — |
| **Antifraude** | **ClearSale** | Konduto, Sift | REST async (score) | <800ms |
| **Frete cotação** | **Frenet** (multi-transportadora) | Intelipost | REST | <400ms |
| **Frete execução** | Correios SIGEP + Jadlog + Total Express | — | REST/SOAP | — |
| **ERP** | **Bling / Tiny** (PMEs) • **TOTVS Protheus / SAP B1** (enterprise) | Sankhya | REST + Webhook + Outbox | eventual consistent |
| **CMS editorial** | **Sanity** | Strapi, Contentful | GROQ/GraphQL + webhook `revalidate` | — |
| **Busca** | **Meilisearch Cloud** | Algolia | REST instant | <50ms |
| **E-mail/SMS** | Resend + Twilio / Zenvia | — | Queue | — |
| **Analytics** | GA4 + Meta Pixel + Plausible | — | GTM server-side | — |

### 7.2 Fluxo Pagamento (PIX + Cartão)

```
[Checkout] → POST /api/checkout/create {cartId, address, paymentMethod}
  → Server cria Order PENDING (snapshot preços)
  → chama Pagar.me: createTransaction {amount, installments, pix:{expiresIn: 3600}}
  → retorna {pixQrCode, pixCopyPaste} OU {cardToken, status}
  → client exibe QR / 3DS
  → webhook Pagar.me → POST /api/webhooks/pagarme (HMAC)
       → Order PAID → StockLedger -qty → BullMQ: sendEmail, ERP sync, NF-e
       → revalidateTag('stock')
```

**Idempotência & Outbox (ERP):**
- Toda mutação externa (ERP, NF-e) via `Outbox` table + BullMQ retry exponencial (1s, 5s, 30s, 5min) + DLQ.
- `orderId` idempotency-key em `POST /api/checkout/create` (header `Idempotency-Key`).

### 7.3 Frete — Cálculo

```ts
// lib/shipping/frenet.ts
export async function quoteShipping({ zipCode, skuIds }: QuoteInput) {
  const cached = await redis.get(`ship:${zipCode}:${skuIds.join(',')}`);
  if (cached) return cached;
  const res = await fetch('https://api.frenet.com.br/shipping/quote', {
    method: 'POST',
    body: JSON.stringify({
      SellerCEP: '01310-100',
      RecipientCEP: zipCode,
      ShipmentInvoiceValue: subtotal,
      ShippingItemArray: skus.map(s => ({
        Weight: s.weightGrams/1000, Length: s.dimensions.h, Width: s.dimensions.w, Height: s.dimensions.d, Quantity: 1
      }))
    })
  });
  // normaliza: { service: 'JADLOG_PACKAGE', price: 18.90, deadline: 3 }
  await redis.set(`ship:${zipCode}:...`, normalized, { ex: 300 });
  return normalized;
}
```

### 7.4 ERP Sync (Estoque & Pedido)

```
ERP (Bling/TOTVS) ──webhook estoque──> /api/webhooks/erp/stock
                                    → StockLedger INSERT + revalidateTag

Order PAID ──BullMQ──> ERP createOrder (POST /pedidos)
                   → NF-e (Bling NF-e API ou Focus NFe)
                   → Tracking update ← ERP polling 5min
```

---

## 8. Performance — Core Web Vitals Ótica

### 8.1 Thresholds Oficiais 2026 (Google CrUX p75, 28d)

| Métrica | Good | Needs Improvement | Poor | Alvo deste spec |
|---------|------|-------------------|------|-----------------|
| **LCP** | ≤2.5s | 2.5–4.0s | >4.0s | **≤1.8s** |
| **INP** | ≤200ms | 200–500ms | >500ms | **≤150ms** |
| **CLS** | ≤0.1 | 0.1–0.25 | >0.25 | **≤0.05** |

### 8.2 Táticas por Métrica (Next.js 15)

**LCP (hero image/PDP):**
```tsx
// app/p/[slug]/page.tsx — RSC
import Image from 'next/image';
export default async function PDP({params}: {params:{slug:string}}) {
  const product = await commerce.getProductBySlug(params.slug); // cached
  return (
    <Image
      src={product.images[0].url}
      width={1080} height={1080}
      priority // preload LCP
      fetchPriority="high"
      sizes="(max-width:768px) 100vw, 50vw"
      alt={product.name}
    />
  );
}
```
- `next/image` → AVIF/WebP, `sharp`, CDN `/_next/image`.
- Preload LCP: `<link rel="preload" as="image" href="...">` automático com `priority`.
- TTFB <600ms via edge + Redis.

**INP (filtros, add-to-cart, busca):**
- Filtros com `nuqs` + `useTransition` (não bloqueia main thread).
- `next/dynamic` p/ 3D viewer / zoom lente (carrega sob demanda).
- Debounce busca 250ms + `AbortController`.
- Quebra long tasks: `scheduler.yield()` em cálculo frete client.

**CLS (zero layout shift):**
- Toda imagem com `width/height` + `aspect-ratio` CSS; skeleton `animate-pulse` com dimensões fixas.
- `next/font` com `size-adjust` evita FOIT.
- Banner frete reservado `min-h-[48px]` mesmo vazio.

### 8.3 Performance Budget & CI

```yaml
# .github/workflows/lighthouse.yml
- uses: treosh/lighthouse-ci-action@v11
  with:
    urls: |
      https://preview.vercel.app/
      https://preview.vercel.app/p/tenis-nike-pegasus-40
    budgetPath: ./budget.json
    uploadArtifacts: true
```
Fail PR se LCP >2.0s ou JS >170KB. Vercel Speed Insights RUM em prod (segmentado por `vertical`, device).

---

## 9. Segurança & LGPD

### 9.1 OWASP Checklist

- [ ] `zod` em todo input + `escape` em `q` busca (XSS)
- [ ] `server-only` em libs pagamento/ERP (não vaza secret p/ client)
- [ ] CSP nonce por request (RSC) + `script-src 'self' 'nonce-...'`
- [ ] CSRF: `SameSite=Lax` + `origin` check em Server Actions
- [ ] Rate-limit Upstash em `/api/*` + Turnstile (Cloudflare) no checkout
- [ ] Logs sem PII (cpf truncado `***.456.***-**`)

### 9.2 LGPD (Lei 13.709 — ANPD)

| Requisito | Implementação |
|-----------|---------------|
| **Base legal** | `consent` (marketing) + `contract` (pedido) + `legitimate_interest` (antifraude) — banner OneTrust/Didomi |
| **Direitos titular** | `/api/me/export` (JSON) + `/api/me/delete` (anonimiza `Customer` → `DELETED_<hash>`, mantém `Order` p/ fiscal 5 anos) |
| **Minimização** | CPF opcional, só coleta p/ NF-e/frete; não armazena CVV; cartão tokenizado |
| **Retenção** | Logs 6 meses, pedidos 5 anos (fiscal), carrinho anon 7 dias, backup criptografado |
| **Encarregado (DPO)** | `dpo@loja.com.br` em footer + política privacidade versionada (`/privacidade`) |
| **Segurança** | `pgcrypto` p/ `cpf` em repouso, TLS 1.3 em trânsito, RLS Postgres por `customerId` |
| **Incidentes** | Plano resposta 72h ANPD, Sentry + Axiom p/ detecção vazamento |
| **Cookies** | Classificação (necessário/analytics/marketing), bloqueio pré-consentimento via `c15t` |

**Exemplo criptografia CPF:**
```sql
-- migration
CREATE EXTENSION IF NOT EXISTS pgcrypto;
ALTER TABLE "Customer" ALTER COLUMN cpf TYPE TEXT; -- armazena pgp_sym_encrypt
-- app: encrypt on write, decrypt on read com key em Vercel Env
```

---

## 10. Estratégia de Deploy

### 10.1 Ambientes

| Ambiente | Branch | URL | Deploy | DB |
|----------|--------|-----|--------|----|
| **local** | — | `localhost:3000` | `pnpm dev` + `docker-compose (pg, redis, meili)` | local pg |
| **preview** | `feat/*` PR | `*.vercel.app` | Auto Vercel Preview + `COMMERCE_MOCK=true` | Neon branch |
| **staging** | `main` | `staging.loja.com.br` | Vercel prod (staging env) | Neon staging |
| **prod** | `main` (tag) | `loja.com.br` | Vercel prod + `vercel --prod` | Neon prod + R2 |

### 10.2 CI/CD (GitHub Actions)

```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint && pnpm typecheck
      - run: pnpm test -- --run # Vitest + MSW
      - run: pnpm build # next build + prisma generate
      - uses: treosh/lighthouse-ci-action@v11
        with:
          budgetPath: ./lighthouserc.json
      - run: pnpm playwright test # e2e em preview
```

**Deploy Vercel:**
- Framework preset Next.js, `Build Command: pnpm build`, `Output: .next`.
- Env por ambiente: `COMMERCE_MOCK`, `DATABASE_URL`, `PAGARME_API_KEY`, `FRENET_TOKEN`, `MEILI_KEY` (via `vercel env add`).
- `vercel.json`:
```json
{
  "crons": [{ "path": "/api/crons/reindex", "schedule": "0 */6 * * *" }],
  "regions": ["gru1","iad1"],
  "headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Content-Type-Options", "value": "nosniff" }]}]
}
```

### 10.3 Observabilidade

- **RUM:** Vercel Speed Insights + `web-vitals` lib (`onLCP`, `onINP`, `onCLS` → PostHog).
- **Logs:** Axiom/Vercel Logs drain + pino no BFF.
- **Erros:** Sentry `@sentry/nextjs` (source maps, `tunnelRoute`).
- **Uptime:** BetterStack/Cronitor em `/api/health` (check DB + Redis + Commerce).

---

## 11. Harness DeepSeek — Mock → API Real

### 11.1 Por que harness neste projeto

Este repositório **USA EXCLUSIVAMENTE** `DeepSeek Harness (dsh)` — `deepseek-ai/deepseek-harness@0.1.1-rc.2` — profile `papel-magia` (`deepseek-official/deepseek-chat`, `workspaceRoot: /Users/rodolfo/projetos/deep_harness`, `token-meter: enabled`, `sandbox: workspace-write`). Prova em `HARNESS.md:1` e `package.json:18`.

O harness garante: loop ReAct → tool calls (`write_file`, `read`, `edit`) → verifier (`pnpm build` + `axe` + Lighthouse CI) → trajectory append-only → token-meter — **não é `opencode` direto**.

### 11.2 Estratégia Mock → Real (Adapter + MSW + Feature Flag)

**Fase 0 — Mock puro (semana 1, sem credenciais):**
```bash
COMMERCE_MOCK=true  # lib/commerce/mock.ts serve JSON local
CMS_MOCK=true
MEILI_MOCK=true
```
`lib/commerce/mock.ts` — 40 produtos sintéticos (10 por vertical) + SKUs + estoque, gerado via `pnpm db:seed:mock`. MSW intercepta `fetch` p/ `/api/*` em testes.

**Fase 1 — Híbrido (semana 2–3, credenciais staging):**
```bash
COMMERCE_MOCK=false
COMMERCE_PROVIDER=vtex # ou shopify/medusa
USE_MSW_FALLBACK=true  # se API falhar, cai p/ mock (não quebra preview)
```
BFF com `try/catch` + `fallbackToMock` + `Sentry.captureException`.

**Fase 2 — Real (semana 4+, prod):**
```bash
COMMERCE_MOCK=false
USE_MSW_FALLBACK=false
DATABASE_URL=postgres://prod...
```
Mock mantido só em `pnpm test` (Vitest + MSW).

**Toggle via Vercel Env + `dsh` profile:**
```ts
// lib/harness/flags.ts
export const flags = {
  commerceMock: process.env.COMMERCE_MOCK === 'true',
  cmsMock: process.env.CMS_MOCK === 'true',
} as const;
// middleware.ts — injeta header p/ debug
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set('x-commerce-mock', String(flags.commerceMock));
  return res;
}
```

### 11.3 Contrato Harness (Verifier)

O harness executa a cada `dsh --profile papel-magia "prompt"`:

```yaml
# cordis.patch.yaml — já em ~/.dsh/profiles/papel-magia/cordis.patch.yaml
- id: agent-default-model
  config: { provider: deepseek-official, model: deepseek-chat }
- id: sandbox-policy
  config: { mode: workspace-write, workspaceRoot: /Users/rodolfo/projetos/deep_harness }
- id: token-meter
  config: { enabled: true }
- id: verifier
  config:
    steps:
      - run: pnpm lint && pnpm typecheck
      - run: pnpm build # fail se RSC error ou Prisma drift
      - run: pnpm test -- --run # MSW mock contracts
      - run: npx lighthouse-ci --budget=lighthouserc.json # perf gate
      - run: npx axe --dir .next/static # a11y gate
```

**Trajectory:** `~/.dsh/sessions/<id>/trajectory.jsonl` — auditável, `tokenUsage` por tool call.

### 11.4 Como rodar

```bash
# Com harness (orquestrado, recomendado)
npm run harness:web:open
# abre http://localhost:3080 — veja Trajectory, tokenUsage, contextBreakdown
# prompt: "Gere vitrine esportiva com 40 SKUs mock seguindo SPEC_ECOMMERCE_ESPORTIVO..."

# Headless p/ CI
dsh --profile papel-magia --dump-config | grep -A2 agent-default-model
dsh --profile papel-magia "Implemente lib/commerce/mock.ts com 40 SKUs"

# Sem harness (comparativo)
npx serve sem-harness -l 3002
```

### 11.5 Checklist Harness por Entrega

- [ ] `dsh --dump-config` contém `deepseek-chat` + `token-meter.enabled=true`
- [ ] `COMMERCE_MOCK=true` em preview, `false` em prod — header `x-commerce-mock` visível
- [ ] `mock.ts` cobre 100% do `CommerceAdapter` (contrato testado via `vitest` + `expectTypeOf`)
- [ ] Fallback MSW não vaza p/ prod (`USE_MSW_FALLBACK=false` em prod)
- [ ] Verifier passa: `build + tests + Lighthouse CI >92 + axe 0 violations`
- [ ] Trajectory contém `write_file` → `verifier` → `tokenUsage` (prova harness)

---

## 12. Roadmap & Handoff Dev

### 12.1 Roadmap 6 semanas

| Semana | Entrega | Critério Aceite | Owner |
|--------|---------|-----------------|-------|
| **1** | Setup + Mock + Home ISR + Design Tokens | `pnpm dev` com 40 SKUs mock, LCP <2s local, tokens Tailwind | Front |
| **2** | PDP + Categoria + Busca Meili + Filtros | PDP ISR + filtros `nuqs` + INP <200ms, busca <100ms | Fullstack |
| **3** | Carrinho + Checkout cotação frete (Frenet mock) | Add-to-cart otimista + frete por CEP, testes Playwright | Fullstack |
| **4** | Pagamento PIX/Card (Pagar.me sandbox) + Webhook | Order PENDING→PAID via webhook, ledger -qty, e-mail | Backend |
| **5** | ERP sync (Bling) + CMS Sanity + SEO (sitemap, JSON-LD) | Estoque webhook revalidate, sitemap 10k URLs, rich results | Backend/CMS |
| **6** | Hardening: RUM, Sentry, LGPD banner, Lighthouse CI gate, go-live | Lighthouse >92, 0 axe violations, DPO page, runbook | DevOps |

### 12.2 Comandos Prontos

```bash
# setup
pnpm create next-app@latest loja-esportiva --ts --tailwind --app --eslint
pnpm add -D prisma @prisma/client zod vitest msw @playwright/test lighthouse-ci
pnpm add zustand @tanstack/react-query nuqs meilisearch
npx prisma init --datasource-provider postgresql
npx prisma migrate dev --name init
pnpm db:seed:mock # 40 produtos × SKUs

# dev com harness
npm run harness:web:open
dsh --profile papel-magia "Siga SPEC_ECOMMERCE_ESPORTIVO secao 3 e gere app/c/[slug]/page.tsx"

# verificacao
pnpm typecheck && pnpm build && pnpm test
npx lighthouse http://localhost:3000 --budget-path=lighthouserc.json --view
```

### 12.3 Perguntas p/ Fechar Spec (responda antes do sprint 1)

1. **Commerce engine?** VTEX IO (fiscal BR pronto) / Shopify Headless (time pequeno) / Medusa (open-source) — define `lib/commerce/<provider>.ts`
2. **ERP já em uso?** Bling/Tiny/TOTVS/SAP — define webhook + Outbox
3. **Pagamentos?** Pagar.me vs Mercado Pago vs Stripe — define PIX/boleto/parcelamento
4. **CMS?** Sanity (recomendado) vs Strapi vs Contentful — define `lib/cms/*`
5. **CDs/estoque multi?** Quantos depósitos p/ frete e `StockLedger.warehouse`

> Responda tipo: `1-VTEX IO / 2-Bling / 3-Pagar.me PIX+Card 12x / 4-Sanity / 5-SP+RJ` — que eu gero `lib/commerce/vtex.ts` + `prisma/schema.prisma` + `app/api/*` via harness já na Fase 0 mock.

---

### Referências (pesquisa 2026)

- Core Web Vitals thresholds: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 (Google, CrUX p75 28d) — só 39% e-comm passam 3 simultaneamente; 57% INP pass rate (Digital Applied 2026; Noibu Benchmark 2026)
- Next.js 15 RSC + PPR + ISR: zero-bundle streaming, LCP 0.9s, Lighthouse 95-100 vs 35-65 monolito (Induji 2026; Temcraft 2026)
- Headless custo: MVP $100K–350K, 5-8 meses, TCO 3a $1.0M–1.8M; VTEX headless FastStore <1.5s load (Naturaily 2026; CCX VTEX)
- Conversão: +1% por 100ms LCP (Amazon/Walmart), +1% por 100ms Next.js headless (Digital Applied 2026)

*Spec pronta para `dsh --profile papel-magia` — Fase 0 mock → Fase 2 prod sem reescrita storefront.*
