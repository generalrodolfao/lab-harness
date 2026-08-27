# Plan — 001 Travel Agent Mock → opencode API

**Branch:** `001-travel-agent-mock` | **Spec:** `spec.md` | **Constitution:** `.specify/memory/constitution.md`

## Technical Context

| Dimensão | Decisão | Justificativa |
|----------|---------|---------------|
| **Harness** | DeepSeek Harness (dsh) profile `agente-viagens` | Cordis plugin, token-meter, Trajectory, sandbox — padrão do projeto |
| **Linguagem** | TypeScript (tools + agent) | Tipagem para contracts, mesmo ecossistema dsh (Node) |
| **Mock** | `data/mocks/*.json` + tool em memória | Determinístico, 0 dependência, troca por API é seam |
| **API futura** | `opencode` HTTP `GET /flights?origin=&destination=&depart=` | Contrato idêntico `contracts/flights.json` |
| **Persistência** | `state.json` + dsh session log | Replay e favoritos |
| **UI v1** | CLI dsh + web mock `web/index.html` (Tailwind) | Valida fluxo sem app nativo |
| **Testes** | `vitest` + `ajv` (contratos) + 3 quickstarts | Verifier do harness |

**NEEDS CLARIFICATION:** nenhum — research.md resolveu todos.

## Constitution Check

| Princípio | Status | Justificativa |
|-----------|--------|---------------|
| Spec é fonte da verdade | ✅ | plan deriva 100% de spec.md sem inventar FR |
| Mock-first | ✅ | tools mock com contratos idênticos ao futuro API |
| DeepSeek Harness | ✅ | profile `agente-viagens` com deepseek-chat, token-meter on |
| Custo <12k tokens | ✅ | mock <2k tokens, com LLM <8k (medido em comparador) |
| Segurança/approval | ✅ | só leitura na v1, sem pagamento real |
| Simplicidade pt-BR/BRL | ✅ | datas DD/MM, BRL, breakdown sempre visível |

**Gate:** PASS — pode prosseguir para tasks.

## Architecture

```
User (pt-BR) → dsh (agent-default-model: deepseek-chat) → tools (Cordis plugin)
                ├─ flights.search (mock → api) ─┐
                ├─ hotels.search (mock)          ├→ state.json + Trajectory
                └─ itinerary.build (local)      ─┘
                           ↓
                  verifier (ajv + quickstart)
```

**Plugin Cordis:** `tools/flights` expõe `ctx.tools.register('flights.search', fn)`; seam `mode` decide mock vs http (1 linha em `config.yaml`).

**Sandbox:** `workspace-write` restrito a `agente_viagens/` — Landlock/Seatbelt ativo.

## Data & Contracts

- `data-model.md` — FlightOffer, HotelOffer, ItineraryDay, SessionState
- `contracts/flights.json`, `hotels.json`, `itinerary.json` — JSON Schema (fonte para `tasks.md`)
- `quickstart.md` — 3 cenários de validação

## Risks & Mitigations

| Risco | Mitigação |
|-------|-----------|
| LLM alucina preço | Tool é única fonte de preço; prompt proíbe inventar oferta |
| IATA inválida | Tool valida allow-list e retorna erro com sugestão |
| Troca mock→API quebra | Contrato idêntico + testes `ajv` garantem compat |

## Steps to Implement

1. Criar profile `agente-viagens` (cordis.patch.yaml)
2. Implementar mocks + tools (flights, hotels, itinerary)
3. Integrar via plugin dsh + testar headless
4. Web mock para demonstração
5. Verifier + comparador tokens COM vs SEM

## Out of Scope v1
Pagamento, login, milhas — ver `spec.md`.

## References
- `research.md` — decisões
- `data-model.md` — entidades
- `contracts/` — schemas
- `quickstart.md` — validação
- `harness_imersao/ESTUDO.md` — base harness
