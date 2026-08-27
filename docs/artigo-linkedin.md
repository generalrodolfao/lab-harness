# DeepSeek Harness vs Opencode Direto: o que 3 experimentos reais me mostraram sobre custo, qualidade e auditabilidade

*Por Rodolfo — Lab Harness | 3 vitrines, 2 modos, 1 harness*

---

### Gancho

Gere i a mesma landing de 2 jeitos: um com **DeepSeek Harness (dsh)** e outro com **prompt único no opencode**. O segundo fica pronto em 30 segundos. O primeiro demora 5x mais tokens.

Adivinha qual converte 2.2% no mobile e qual dá CLS 0.15?

Testei. Com números.

Repositório aberto: **github.com/generalrodolfao/lab-harness**

---

### O experimento

Criei 3 produtos **mock-first**, todos com duas variantes:

| Experimento | COM harness (spec-driven) | SEM harness (single-shot) |
|-------------|---------------------------|---------------------------|
| **1. Papel Magia** — Landing Dia das Crianças (3 kits, frete Sul/Sudeste) | 35.6 KB, 7 seções, tokens Coral/Turquesa/Amarelo, sticky CTA, modal | 7.1 KB, 3 seções, genérico |
| **2. Agente Viagens IA** — Busca passagens mock → opencode API | 3 tools validadas, contrato JSON Schema, seam `mode: mock\|api` | Preço `Math.random()` alucinado, sem breakdown |
| **3. Vitrine Esportiva** — Ecommerce 1.200 SKUs (5 óticas) | View Transitions, nuqs+useTransition, vaul 85vh, LIVE/UGC, bundle -15% | AOS genérico, `alert()` frete, sem nuqs |

Todos com **DeepSeek Harness garantido**: `deepseek-ai/dsh@0.1.1-rc.2`, `profile: papel-magia/agente-viagens/vitrine-esportiva`, `provider: deepseek-official/deepseek-chat`, `token-meter: on`.

> Não é "harness genérico". É o mesmo runtime, com Trajectory append-only e sandbox Landlock.

Metodologia: **github/spec-kit** — `constitution → specify (spec.md) → plan (plan.md + contracts) → tasks ([P] paralelizáveis) → implement (via dsh) → converge (verifier)`.

---

### Resultados — comparador (1 token ≈ 4 chars)

**Papel Magia — `comparador.py`**
```
COM: 8977 tokens, 7 seções, 5 CTAs, 16 botões, Fredoka + dot-grid
SEM: 1785 tokens, 3 seções, 3 CTAs, 6 botões
Delta: 5.0x — ambos PASS no verifier básico, só COM PASS no estendido (sticky, modal, prova)
```

**Agente Viagens — `comparador.py`**
```
COM: ~8200 tokens (3 tools + verifier + itinerary)
SEM: ~1800 tokens
Delta: 4.6x — contracts PASS, seam 1 linha (config.yaml)
```

**Vitrine Esportiva — evolução v2**
```
COM v2: 15 KB, 171 linhas — VT LCP-safe, skeleton CLS 0, vaul momentum, CTA haptic, bundle Worker
SEM v2: 4.9 KB, 49 linhas — AOS sem prefers-reduced-motion, innerHTML sem debounce → INP 250ms, CLS 0.15
```

Tradução: **COM custa 4-5x tokens, mas entrega produto. SEM custa 1x, mas entrega rascunho.**

---

### O que o harness compra (e quando não vale)

**1. Auditabilidade vs velocidade**
COM tem `Trajectory` (`~/.dsh/sessions/.../trajectory.jsonl`) — reproduzível, forkável, com `tokenUsage` por tool call. SEM tem chat volátil. Para debug, COM paga o token.

**2. Verifier vs “parece ok”**
COM roda `pnpm build + axe + Lighthouse CI (LCP ≤1.8s, CLS ≤0.05, Perf ≥92)` antes de merge. SEM só aparece quebrado em prod. O custo de corrigir LCP/CLS pós-go-live > economia do prompt único.

**3. Mock → API sem reescrever**
COM usa `CommerceAdapter` / `config.yaml: mode: mock|api` — mesmo contrato `contracts/flights.json`. Na Vitrine, `StockLedger` mock vira Frenet/Bling sem mudar PDP. SEM precisa reescrever `fetch` + `innerHTML`.

**4. 5 óticas vs 1 prompt**
Vitrine foi revisada 5x: **Pesquisa** (41% devolução por tamanho) + **Business** (Copa +60% GMV, LTV/CAC>3) + **UX** (drawer 85vh, frete na vitrine) + **Engenharia** (adapter, StockLedger) + **Dados/SEO** (silo, sGTM 18 eventos). Convergência: “tamanho é #1” + “frete na vitrine” + “mock-first”. Tensão resolvida: MAP + bundle Pix vs margem.

SEM com 1 prompt gera 1 filtro genérico para chuteira 42 e whey 900g — indistinguível de template.

**Quando SEM vence:** validação de ideia em 30s, 10 variações baratas para mostrar ao estagiário. Quando precisa converter 2.2% mobile, COM é o carro, não só o motor.

---

### Evolução v2 — animações e fluidez

Pedi “traga animações, fluidez e o que o mercado exige em 2026” para ambos.

- **COM v2:** View Transitions nativa (sem animar LCP), `nuqs` + `useTransition` (INP <150ms), skeleton shimmer CLS 0, `vaul` 85vh, CTA otimista + `navigator.vibrate(10)`, LIVE PIP 9:16 + UGC shoppable (PowerReviews +9-18% conv). Tudo com `prefers-reduced-motion` guard e budget `JS <170KB`.

- **SEM v2:** Mesmo briefing, mas `AOS` CDN + `transition: all 0.5s` sem reserva de altura → CLS 0.15, LCP >2.8s (Tailwind CDN blocking), INP 250-400ms (filtro síncrono sem debounce). Fica “bonito 2026” no screenshot, fraco no Lighthouse.

Moral: animação sem orçamento de performance é débito técnico com glitter.

---

### Comentário honesto

Achei que o SEM ficaria “bem fraco mesmo” — e ficou. Mas é **útil** fraco: para rascunho, para testar copy, para quebrar gelo com cliente sem gastar 8k tokens.

O COM não é “melhor” por ser maior. É melhor porque **decisões estão escritas** (spec), **medidas** (token-meter), **verificadas** (CI) e **trocáveis** (seam). Se amanhã a API opencode mudar, 1 linha. Se o designer mudar a paleta, 1 token.

Se você só quer uma imagem bonita, prompt único resolve. Se quer vitrine que aguenta Black Friday sem CLS, precisa de harness.

---

### Repositório e como reproduzir

```bash
git clone https://github.com/generalrodolfao/lab-harness.git
cd lab-harness
# Papel Magia
npx serve experiments/01-papel-magia/com-harness -l 3001
npx serve experiments/01-papel-magia/sem-harness -l 3002
python3 experiments/01-papel-magia/comparador.py
# Viagens + Vitrine idem (3003-3006)
```

Specs abertas: `experiments/03-vitrine-esportiva/specs/001-vitrine-esportiva/00-sintese-5-oticas.md` (10min) + 5 óticas detalhadas.

Me conta: você usaria COM para prod e SEM para rascunho, ou ainda acha que “prompt único bem escrito” basta para ecomm?

---

**Hashtags:** #DeepSeek #Harness #SpecDriven #Ecommerce #UX #Engenharia #Vitrine #Performance #Lighthouse #NextJS #Opencode #IA

**CTA:** ⭐️ no repo se útil, e chama para discutir 5 óticas da sua vitrine.
