# ÓTICA 4 — ENGENHARIA | Vitrine Esportiva

> Headless, perf, harness. 921 linhas resumidas.

## Arquitetura
Headless API-first: Next.js15 RSC/PPR/Turbopack + VTEX/Medusa + Sanity + Meilisearch. Rendering ISR (PLP) + PPR (PDP) + Edge gru1.

## Stack
Next.js15, TS strict+Zod, Tailwind+shadcn, Prisma+Postgres+Redis, CommerceAdapter mock→real, Meili→Algolia.

## RNFs
Perf: LCP ≤1.8s alvo/2.5s Google, INP ≤150/200ms, CLS ≤0.05/0.1 (só 39% passam 3 CWV, +1% conv/100ms). Escala 5k sessões/10k SKUs, cache 3 camadas. Segurança OWASP + LGPD pgcrypto CPF.

## Modelo Dados (Prisma)
Category árvore + Product + Sku (price/stock por variação) + StockLedger (fonte verdade) + Cart/Order/Coupon/Review. SKU regra: variantAttrs {pisada, aro}.

## API BFF (8 endpoints)
GET /api/products?vertical=&pisada=&sort=&page, POST /cart, POST /checkout, webhook revalidateTag.

## Integrações BR
Pagar.me/Mercado Pago PIX QR <5s, ClearSale, Frenet/Intelipost <400ms cache 5min, Bling/TOTVS via Outbox+BullMQ+DLQ.

## Deploy
local→preview→staging→prod, GitHub Actions + Lighthouse CI gate >92, Sentry/PostHog/Axiom.

## Harness
dsh@0.1.1-rc.2 profile vitrine-esportiva deepseek-official/deepseek-chat, 3 fases COMMERCE_MOCK=true → híbrido MSW → real, verifier build+axe+Lighthouse, npm run harness:web:open.

## Roadmap 6 semanas
Fase0 mock (lib/commerce/mock.ts) → Fase1 PLP/PDP → Fase2 checkout → Fase3 SEO.

