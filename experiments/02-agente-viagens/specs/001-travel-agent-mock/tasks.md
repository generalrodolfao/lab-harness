# Tasks — 001 Travel Agent Mock

**Spec:** `spec.md` | **Plan:** `plan.md` | **Branch:** `001-travel-agent-mock`
**Total:** 18 tasks — `[P]` = paralelizável | Ordem respeita dependências

## Fase 1 — Setup (profile + estrutura)

- [ ] **T001** Criar profile DeepSeek Harness `agente-viagens` em `~/.dsh/profiles/agente-viagens/` — `cordis.patch.yaml` com `deepseek-official/deepseek-chat`, `workspaceRoot: agente_viagens`, `token-meter: on` [P]
- [ ] **T002** Criar `package.json` em `agente_viagens/` com `@deepseek-ai/dsh@0.1.1-rc.2` + scripts `harness:web`, `harness:dump` [P]
- [ ] **T003** Criar `config.yaml` com `mode: mock` e `apiBase: https://api.opencode.example` (seam) [P]
- [ ] **T004** Criar `data/mocks/flights.json` (12 ofertas GRU-LIS/MIA/SCL) + `hotels.json` + `itinerary.json` [P]

## Fase 2 — Tests first (TDD)

- [ ] **T005** [P] Teste contrato `flights.search` via `ajv` — valida `contracts/flights.json` com oferta válida e com erro IATA
- [ ] **T006** [P] Teste contrato `hotels.search` via `ajv`
- [ ] **T007** [P] Teste contrato `itinerary.build` via `ajv`
- [ ] **T008** Teste quickstart C1 (GRU-LIS ida-volta orçamento) — deve retornar 3 ofertas mock ordenadas (vitest) [depende T005]

## Fase 3 — User Story US1 (buscar passagens)

- [ ] **T009** Implementar `src/tools/flights.ts` — `flights.search` com filtro mock (IATA, datas, maxPrice) + validação [depende T005]
- [ ] **T010** Registrar tool como plugin Cordis `tools/flights` — `ctx.tools.register` + seam mock/api [depende T009]
- [ ] **T011** Implementar `state.json` (lastSearch, favorite) via `core/session` [P]

## Fase 4 — US2 (roteiro) + US3 (favoritar)

- [ ] **T012** [P] Implementar `src/tools/itinerary.ts` — `itinerary.build` (base local, 2-7 dias) [depende T007]
- [ ] **T013** [P] Implementar `src/tools/hotels.ts` — `hotels.search` mock [depende T006]
- [ ] **T014** Implementar favoritar + resumo total (passagem+hotel) em `src/agent/favorite.ts` [depende T009, T013]

## Fase 5 — UI + Verifier + Comparador

- [ ] **T015** [P] Criar `web/index.html` mock (Tailwind, 3 cards de oferta, breakdown, frete) — sem harness, só para demo [depende T009]
- [ ] **T016** Integrar agente via `dsh --profile agente-viagens` headless + web — testar 3 quickstarts manuais [depende T010, T012, T014]
- [ ] **T017** Criar `comparador.py` (tokens COM vs SEM, como `deep_harness/comparador.py`) + `HARNESS.md` com prova de DeepSeek Harness [depende T016]
- [ ] **T018** Verifier final: `npm test` verde + `comparador.py` <12k tokens + `/speckit.converge` sem gaps

## Dependências & Paralelismo

- Grupo P1: T001, T002, T003, T004 podem rodar em paralelo
- Grupo P2: T005, T006, T007 em paralelo após Fase 1
- T008 após T005; T009 após T005; T012/T013 após respectivos contratos
- T016 após todas tools; T017/T018 no final

## Notas

- Cada task inclui `file path` exato — `/speckit.implement` executa em ordem
- Marcação `[P]` = pode rodar em paralelo via Task agents
- Para opencode API futura: só mudar `config.yaml: mode: api` — T010 já isola seam

## Checklist Gate (para /speckit.implement)

- [ ] `spec.md` sem NEEDS CLARIFICATION
- [ ] `plan.md` Constitution Check PASS
- [ ] `contracts/` validados via ajv
- [ ] `quickstart.md` 3 cenários documentados
