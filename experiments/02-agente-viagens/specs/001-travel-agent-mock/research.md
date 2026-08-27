# Research — 001 Travel Agent Mock

**Fase 0 do /speckit.plan — todas as NEEDS CLARIFICATION resolvidas**

## Decisões

### 1. Harness: DeepSeek Harness (dsh) vs LangGraph vs opencode direto
- **Decision:** DeepSeek Harness (dsh) como runtime principal; opencode direto só para comparação de custo.
- **Rationale:** Cordis plugin model permite seam mock→API sem reescrever loop; token-meter nativo mede delta; Trajectory append-only para audit; sandbox Landlock/Seatbelt. LangGraph exigiria rewriting para grafo e não tem token-meter nativo.
- **Alternatives:** LangGraph (bom para HITL multi-node, mas overkill para 3 tools), opencode single-shot (barato, mas sem verifier).
- **Fonte:** `harness_imersao/ESTUDO.md` + `~/.dsh/profiles/papel-magia/cordis.patch.yaml`

### 2. Mock de voos: JSON estático vs MSW vs API fake
- **Decision:** JSON estático em `data/mocks/flights.json` servido por tool `flights.search` (filtro em memória).
- **Rationale:** 0 dependência externa, determinístico, testes verdes offline, troca para http é 1 flag.
- **Alternatives:** MSW (bom para web, mas adiciona Node intercept), json-server (outro processo).
- **Mock dataset:** 12 ofertas cobrindo GRU-LIS, GRU-MIA, GRU-SCL, CGH-SDU — datas 12/2026, preços R$1800-4200.

### 3. Formato de contrato
- **Decision:** JSON Schema draft 07 em `contracts/` — idêntico para mock e API real.
- **Rationale:** Permite validação via `ajv` tanto no tool quanto no verifier; contrato é fonte da verdade para testes.

### 4. Lingua e moeda
- **Decision:** pt-BR, BRL, DD/MM/YYYY, HH:MM America/Sao_Paulo.
- **Rationale:** Público BR, evita confusão IATA vs cidade.

## Riscos Resolvidos
- IATA inválida → tool retorna `error: unknown IATA` + LLM deve pedir correção (validado no verifier).
- Data passada → tool rejeita com `error: date in past`.

## Próximo Passo
Gerar `data-model.md`, `contracts/`, `quickstart.md` na Fase 1.
