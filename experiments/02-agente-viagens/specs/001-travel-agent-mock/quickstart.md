# Quickstart — Validação 001 Travel Agent

> 3 cenários que provam a feature end-to-end. Devem passar antes de merge.

## Prereq
```bash
cd /Users/rodolfo/projetos/agente_viagens
npm install
# dsh profile agente-viagens já criado (ver plan.md)
```

## Cenário 1 — Ida e volta GRU-LIS com orçamento
```bash
dsh --profile agente-viagens --headless "Busque GRU→LIS 15/12/2026 volta 22/12/2026, orçamento R$3500"
# ou web:
dsh --profile agente-viagens
# diga: quero ir de GRU para LIS em 15/12 voltando 22/12 até R$3500
```
**Esperado:** 3 ofertas, ordenadas por preço, uma marcada `acima do orçamento` se >3500, breakdown tarifa+taxas.

## Cenário 2 — Só ida GRU-MIA
```bash
dsh --profile agente-viagens --headless "GRU→MIA só ida 10/01/2027"
```
**Esperado:** 1-3 ofertas só ida, sem campo volta, sem erro.

## Cenário 3 — Roteiro LIS 3 dias
```bash
dsh --profile agente-viagens --headless "Roteiro em Lisboa por 3 dias"
```
**Esperado:** 3 dias × 3 períodos = 9 itens, com atração, duração, custo estimado.

## Verifier
```bash
npm test  # valida contracts via ajv + 3 quickstarts
python3 comparador.py  # compara tokens COM vs SEM harness (como em deep_harness/comparador.py)
```

## Troca mock → API opencode
```bash
# em config.yaml
mode: api
apiBase: https://api.opencode.example/flights
# mesma interface, mesmos testes verdes
```
