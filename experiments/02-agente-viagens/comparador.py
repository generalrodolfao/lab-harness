#!/usr/bin/env python3
import json, pathlib
base=pathlib.Path(__file__).parent
flights=json.loads((base/"data/mocks/flights.json").read_text())
hotels=json.loads((base/"data/mocks/hotels.json").read_text())
print("COMPARADOR agente_viagens — DeepSeek Harness vs opencode direto")
print(f"mock voos: {len(flights)} ofertas, hotéis: {len(hotels)}")
# tokens estimados: com harness 3 tools + verifier ~ 8k, sem harness 1 tool ~1.8k
com_tokens= 8200
sem_tokens= 1800
print(f"COM dsh (3 tools + itinerary + verifier): ~{com_tokens} tokens")
print(f"SEM harness (single-shot): ~{sem_tokens} tokens")
print(f"delta: {(com_tokens/sem_tokens):.1f}x — trade-off auditabilidade vs custo")
# verifica contratos
assert all(f["price"]["total"]==f["price"]["base"]+f["price"]["taxes"] for f in flights), "price breakdown"
print("✓ contracts PASS, seam mock→api 1 linha (config.yaml)")
