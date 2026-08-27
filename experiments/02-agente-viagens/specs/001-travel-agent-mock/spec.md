# Feature 001 — Agente de Viagens IA (Mock → opencode API)

**Branch:** `001-travel-agent-mock` | **Status:** draft | **Autor:** Rodolfo + Spec Agent | **Data:** 2026-08-26
**Constituição:** `.specify/memory/constitution.md v1.0.0`

## Visão Geral
Agente de viagens com IA que ajuda o usuário a planejar viagens e encontrar bons preços de passagem. **v1 é mock** (sem API externa paga) para validar fluxo e UX; **v2 troca mock por API opencode** via seam sem reescrever agente. Idioma: pt-BR, moeda: BRL.

---

## User Stories

### US1 — Buscar passagens baratas (P0 — must)
**Como** viajante com origem/destino/datas em mente  
**Quero** pedir "quero ir de GRU para LIS em 15/12 voltando 22/12, até R$3500" e receber 3 ofertas ordenadas por preço/benefício  
**Para** escolher a melhor sem abrir 5 abas

**Acceptance Criteria:**
- [ ] Dado `origem, destino, ida, volta, orçamento opcional`, quando busco, então recebo 1-3 ofertas mock com: companhia, voo, horários, duração, escalas, preço total (com taxas), bagagem, link/ação mock
- [ ] Dado orçamento informado, ofertas acima do orçamento vêm marcadas `acima do orçamento` mas ainda exibidas
- [ ] Dado nenhum voo no mock, retorna mensagem clara + sugestão de datas alternativas (não erro técnico)

### US2 — Planejar roteiro simples (P1 — should)
**Como** viajante com destino e número de dias  
**Quero** receber roteiro dia-a-dia com atrações, tempo estimado e dica de deslocamento  
**Para** ter noção do que cabe no tempo

**Acceptance Criteria:**
- [ ] Dado `destino + dias (2-7)`, gera roteiro com `dia, manhã/tarde/noite, atração, duração, custo estimado, dica`
- [ ] Roteiro respeita mock de atrações (não alucina cidade inexistente)

### US3 — Comparar e salvar (P1 — should)
**Como** viajante comparando opções  
**Quero** salvar 1 oferta favorita e ver resumo com total (passagem + hotel opcional)  
**Para** decidir depois

**Acceptance Criteria:**
- [ ] Posso marcar 1 oferta como favorita e recuperar em `state.json`
- [ ] Resumo mostra breakdown: passagem + taxas + hotel (se buscado) + total

### US4 — Evoluir mock → API opencode (P1 — should, v2)
**Como** mantenedor  
**Quero** trocar `tools/flights.search` de mock para http sem mudar prompt do agente  
**Para** ir para produção

**Acceptance Criteria:**
- [ ] Contrato `contracts/flights.json` é idêntico para mock e API real
- [ ] Troca é 1 flag em `config.yaml` (`mode: mock|api`)

---

## Requisitos Funcionais

- **FR1:** Entrada mínima: `origem (IATA 3 letras), destino (IATA), dataIda (DD/MM/YYYY), dataVolta (DD/MM/YYYY opcional)`. Validação: IATA existe no mock, datas futuras, volta > ida.
- **FR2:** Busca de voos sempre via tool `flights.search` (nunca LLM alucinando preço). Tool retorna array `FlightOffer`.
- **FR3:** Ordenação padrão: menor preço total primeiro; alternativa `melhor custo-benefício` (preço + duração).
- **FR4:** Busca de hotéis opcional via `hotels.search` (mock) — 1-3 opções com diária, total, rating.
- **FR5:** Roteiro via `itinerary.build` — não requer API, usa base local.
- **FR6:** Toda oferta exibe breakdown de preço (tarifa + taxas + bagagem). Nunca valor único opaco.
- **FR7:** Estado de sessão em `state.json` (favorito, última busca) + Trajectory dsh para audit.
- **FR8:** Sem PII além dos campos acima. Sem pagamento/reserva real na v1 (só mock de ação).

## Requisitos Não-Funcionais

- **NFR1:** Budget tokens <12k por busca completa (voo+hotel+roteiro) — medido via `token-meter`.
- **NFR2:** Latência mock <2s (sem LLM externo) ou <6s com LLM.
- **NFR3:** Mobile-first web mock + CLI via `dsh` headless.
- **NFR4:** pt-BR, BRL (R$), datas DD/MM/YYYY, horários HH:MM BRT.

## Contratos & Entidades (resumo, detalhe em `plan.md`)
- `FlightOffer`: id, airline, flightNo, origin, destination, departAt, arriveAt, durationMin, stops, price {base, taxes, total}, baggage, cabin, refundable
- `HotelOffer`: id, name, city, nights, nightly, total, rating, breakfast
- `ItineraryDay`: day, period, attraction, durationMin, costEstimate, tip

## Success Criteria (mensurável)

- **SC1:** 3 cenários do `quickstart.md` passam (GRU-LIS, GRU-MIA ida-volta, destino só com roteiro).
- **SC2:** Troca mock→API exige só mudar `mode` e mantém 100% dos testes verdes.
- **SC3:** Token total por busca <12k (comprovado no comparador).
- **SC4:** Usuário leigo entende oferta sem explicação externa (teste com 1 pessoa).

## Fora de Escopo (v1)
- Reserva/pagamento real, login, multi-usuário, milhas, calendário de preços, integração com GDS/Amadeus/Skyscanner real.

## Dependências & Riscos
- **R1:** API opencode ainda não definida — mitigado por contrato mock-first.
- **R2:** LLM pode alucinar IATA — mitigado por validação no tool (allow-list).

## Clarifications
- Nenhum `NEEDS CLARIFICATION` pendente — spec pronta para `/speckit.plan`.

---

## History
- 2026-08-26: spec inicial criada via `/speckit.specify` (mock-first, 4 US)
