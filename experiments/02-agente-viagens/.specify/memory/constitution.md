# Constituição — Agente de Viagens IA

> Princípios imutáveis para todo spec/plan/task deste projeto. Qualquer violação deve ser justificada em `plan.md > Constitution Check`.

**Versão:** 1.0.0 | **Ratificada:** 2026-08-26 | **Projeto:** agente_viagens

## 1. Propósito
Construir um agente de viagens com IA que planeja viagens e encontra bons preços de passagem — começando em mock, evoluindo para API real (opencode). O agente deve ser útil, confiável e barato de operar.

## 2. Princípios

### I. Spec é a fonte da verdade (Spec-Driven)
Código serve a `spec.md` e `plan.md`, não o contrário. Debugging = corrigir spec/plan que gerou o bug. Nunca codar sem spec aprovada.

### II. Mock-first, API-second
Toda integração externa (passagens, hotéis) nasce mockada com contrato fixo. A troca mock → API real é feita por seam (1 linha), sem reescrever agente. Contratos em `contracts/` são imutáveis na v1.

### III. DeepSeek Harness como runtime (não opcional)
Implementação com harness usa **DeepSeek Harness (dsh) @deepseek-ai/dsh@0.1.1-rc.2** — `profile: agente-viagens`, `provider: deepseek-official/deepseek-chat`, `token-meter: on`, `sandbox: workspace-write`. Todo agente é plugin Cordis (Everything is a plugin), com Trajectory append-only. Implementação sem harness é só para experimento de custo (single-shot).

### IV. Custo e tokens são métrica de aceite
Todo feature mede `tokens ~ chars/4`, `contextPressure`, `contextBreakdown` via `token-meter`. Mesma tarefa com harnesses diferentes deve reportar delta. Budget: <12k tokens por busca completa (voo+hotel+roteiro) no mock.

### V. Segurança e aprovação
Operações destrutivas (reservar, pagar) exigem approval gate explícito. Leitura/busca é livre. Sandbox `workspace-write` — sem escrita fora de `agente_viagens/`.

### VI. Simplicidade e acessibilidade
Mobile-first, português BR, preços em BRL, datas DD/MM/YYYY. Oferta sempre mostra: companhia, horários, duração, escalas, preço total, taxas, bagagem. Nunca esconder taxa.

## 3. Stack Autorizada (v1)
- **Harness:** DeepSeek Harness (dsh) — profile `agente-viagens` (base + web-app)
- **Linguagem:** TypeScript/Node (agente) + Python (comparador/eval se necessário)
- **Mock:** JSON estático em `data/mocks/` (voos, hotéis)
- **Futuro API:** opencode API (seam `tools/flights.search` — mock vs http)
- **Persistência:** `state.json` (sessão) + Trajectory dsh
- **UI v1:** CLI via `dsh` + página web mock (`web/`)

## 4. Gates
- Spec sem `NEEDS CLARIFICATION` aberto
- Plan passa Constitution Check
- Tasks com `[P]` marcadas corretamente antes de `/speckit.implement`
- Verifier: 3 cenários do `quickstart.md` verdes antes de merge

## 5. O que NÃO fazer
- Não acoplar provedor LLM no código (troca via `cordis.patch.yaml` 1 linha)
- Não chamar API real na v1 (mock obrigatório)
- Não inventar preço sem mostrar breakdown
- Não pedir PII além de origem/destino/datas/orçamento
