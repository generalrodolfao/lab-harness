# Lab Harness — 3 Experimentos: DeepSeek Harness vs Opencode Direto

> **Mock-first, spec-driven, DeepSeek Harness garantido.** Cada experimento tem **COM harness** (orquestrado, verifier, Trajectory) vs **SEM harness** (single-shot) para medir **custo vs qualidade**.

[![Harness](https://img.shields.io/badge/harness-deepseek--ai%2Fdsh%400.1.1--rc.2-blue)](https://github.com/deepseek-ai/deepseek-harness)
[![Profile](https://img.shields.io/badge/profile-deepseek--official%2Fdeepseek--chat-emerald)](./HARNESS.md)
[![Spec](https://img.shields.io/badge/spec-github%2Fspec--kit-purple)](https://github.com/github/spec-kit)

---

## Experimentos

| # | Experimento | Pasta | COM harness | SEM harness | Spec |
|---|-------------|-------|-------------|-------------|------|
| 01 | **Papel Magia** — Landing Dia das Crianças (3 kits, frete Sul/Sudeste) | `experiments/01-papel-magia` | `com-harness/index.html` — 5 óticas, tokens Coral/Turquesa/Amarelo, Fredoka, dot-grid, sticky, modal | `sem-harness/index.html` — 7KB genérico | `SPEC_LANDING_PAPELARIA_DIA_DAS_CRIANCAS.md` |
| 02 | **Agente Viagens IA** — Busca passagens mock → opencode API | `experiments/02-agente-viagens` | `com-harness/index.html` + `src/tools/*` + `data/mocks/*` — 3 tools, contrato JSON Schema, seam `mode: mock|api` | `sem-harness/index.html` — preço `Math.random()` alucinado | `specs/001-travel-agent-mock/spec.md` (spec-kit) |
| 03 | **Vitrine Esportiva** — Ecommerce 1.200 SKUs (futebol/running/academia/bike) | `experiments/03-vitrine-esportiva` | `com-harness/index.html` v2 (View Transitions, nuqs, vaul, LIVE/UGC, bundle) | `sem-harness/index.html` v2 (AOS genérico, sem nuqs) | `specs/001-vitrine-esportiva/00-sintese-5-oticas.md` + 5 óticas |

**Comparadores:**
- `experiments/01-papel-magia/comparador.py` — 5x tokens (8977 vs 1785), 7 vs 3 seções, verifier PASS
- `experiments/02-agente-viagens/comparador.py` — 4.6x tokens (8200 vs 1800), contracts PASS, seam 1 linha
- `experiments/03-vitrine-esportiva` — COM 15KB (171 linhas, 171) vs SEM 4.9KB (49 linhas) — evolução v2 mostra COM robusto vs SEM frágil (CLS 0.15)

---

## DeepSeek Harness — Garantia

> Não é harness genérico. É **`deepseek-ai/dsh@0.1.1-rc.2`** — MIT, Node 25.5.0, Cordis “Everything is a plugin”.

**Profiles criados:**
- `~/.dsh/profiles/papel-magia/cordis.patch.yaml` — `deepseek-official/deepseek-chat`, `workspaceRoot: .../lab-harness/experiments/01-papel-magia`, `token-meter: on`
- `~/.dsh/profiles/agente-viagens/cordis.patch.yaml` — idem `.../02-agente-viagens`
- `~/.dsh/profiles/vitrine-esportiva/cordis.patch.yaml` — idem `.../03-vitrine-esportiva`

**Prova:**
```bash
cat ~/.dsh/profiles/papel-magia/cordis.patch.yaml
dsh --profile vitrine-esportiva --dump-config | grep -A2 agent-default-model
cat experiments/01-papel-magia/HARNESS.md
cat experiments/02-agente-viagens/HARNESS.md
```

Ver `HARNESS.md` na raiz e em cada experimento.

---

## Quickstart — Rodar tudo local

```bash
git clone https://github.com/generalrodolfao/lab-harness.git
cd lab-harness

# 1. Papel Magia — Landing 3 kits
npx serve experiments/01-papel-magia/com-harness -l 3001 & # COM
npx serve experiments/01-papel-magia/sem-harness -l 3002 & # SEM
open http://localhost:3001 && open http://localhost:3002
python3 experiments/01-papel-magia/comparador.py

# 2. Agente Viagens — Mock → API
npx serve experiments/02-agente-viagens/com-harness -l 3003 & # COM (com routing + roteiro)
npx serve experiments/02-agente-viagens/sem-harness -l 3004 & # SEM (fake)
open http://localhost:3003 && open http://localhost:3004
python3 experiments/02-agente-viagens/comparador.py
# testar busca: GRU → LIS 15/12 volta 22/12 até R$3500 (mock tem 12 ofertas)

# 3. Vitrine Esportiva — 5 óticas
npx serve experiments/03-vitrine-esportiva/com-harness -l 3005 & # COM v2 (VT, nuqs, vaul, LIVE)
npx serve experiments/03-vitrine-esportiva/sem-harness -l 3006 & # SEM v2 (AOS)
open http://localhost:3005 && open http://localhost:3006

# DeepSeek Harness headless (trajectory ao vivo)
dsh --profile agente-viagens --headless "Busque GRU→LIS 15/12 volta 22/12 até R$3500"
dsh --profile vitrine-esportiva  # UI em http://localhost:3080
```

**Parar:** `lsof -ti:3001 -ti:3002 -ti:3003 -ti:3004 -ti:3005 -ti:3006 | xargs kill -9`

---

## Metodologia — Spec-Driven (github/spec-kit)

```
Constitution (.specify/memory/constitution.md)
  → Specify (spec.md — o que, sem tech)
  → Plan (plan.md + research/data-model/contracts/quickstart)
  → Tasks (tasks.md — [P] paralelizáveis)
  → Implement (/speckit.implement via dsh)
  → Converge (verifier)
```

- **Papel Magia:** squad 3 agentes (Visual + UX + Copy) → `SPEC_LANDING...`
- **Agente Viagens:** spec-kit completo `specs/001-travel-agent-mock/` (spec/plan/tasks/contracts) — 18 tasks, seam mock→api
- **Vitrine Esportiva:** 5 óticas em paralelo (Pesquisa/Business/UX/Engenharia/Dados) → `00-sintese` (10min) + 01-05 detalhadas (500-900 linhas)

---

## 5 Óticas — Vitrine Esportiva (resumo)

| Ótica | Pergunta | Resposta 1 linha |
|-------|----------|------------------|
| Pesquisa | O que o mercado quer? | Running + athleisure + e-bike; 75% mobile, PIX 41%, devolução 41% por tamanho |
| Business | Como lucrar? | Híbrido B2C 70% + MP 12-25% + DTC 25% ano2; Copa +60% GMV, BF 3.5x |
| UX | Como converter? | Mobile 80%, drawer 85vh, PDP guia medidas + frete CEP + CTA sticky Pix |
| Engenharia | Como construir? | Next.js15 headless + adapter mock→real, LCP ≤1.8s, StockLedger |
| Dados/SEO/Ops | Como trazer/reter? | Silo /c/{vertical}, sGTM 18 eventos, StockLedger, LGPD AA |

Tensão resolvida: tamanho #1 + frete na vitrine + mock-first 1.200 SKUs.

---

## Stack & Seam

- **COM:** DeepSeek Harness (dsh) + Next.js/Tailwind/shadcn + Prisma/Postgres/Redis + Frenet/Pagar.me (PIX QR <5s) + Meilisearch
- **SEM:** opencode single-shot, Tailwind CDN, sem adapter, sem verifier
- **Seam mock→real:** `config.yaml: mode: mock|api` (1 linha) — mesmo contrato `contracts/flights.json` / `CommerceAdapter`

---

## Estrutura

```
lab-harness/
├── README.md
├── HARNESS.md
├── experiments/
│   ├── 01-papel-magia/          # landing 3 kits (comparador 5x)
│   ├── 02-agente-viagens/       # agente mock→api (spec-kit 001)
│   └── 03-vitrine-esportiva/    # 5 óticas + evolução v2 (VT, nuqs, LIVE)
└── docs/                        # (se precisar: harness_imersao)
```

---

## Veredito (sem hype)

- **COM harness:** 3-5x tokens, mas spec auditável, Trajectory, token-meter, verifier, CLS 0, LCP ≤1.8s, pronto para prod. Use para vitrine que precisa converter ≥2.2% mobile.
- **SEM harness:** 30s, barato, mas genérico, CLS 0.15, LCP >2.8s, sem rastro. Use para rascunho.

Ambos passam verifier básico; só COM passa verifier estendido — custo do harness paga em controle e repetibilidade.

---

## Licença

MIT — DeepSeek Harness `deepseek-ai/dsh@0.1.1-rc.2` MIT. Specs e mocks deste lab MIT.
