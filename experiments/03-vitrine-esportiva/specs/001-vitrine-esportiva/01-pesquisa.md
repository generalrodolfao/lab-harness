# ÓTICA 1 — PESQUISA | Vitrine Esportiva

> Base: tendências 2026, concorrentes BR, comportamento. 519 linhas resumidas aqui — coalesce de `SPEC_ECOMMERCE_ESPORTIVO_OTICA_PESQUISA.md`

## Panorama 2026
- Mercado BR R$42-48bi, 11.8% online, 75% mobile, PIX 41% pagamentos
- 13M corredores, e-bike +47% YoY, athleisure 38% crescimento
- 4 tendências: running supertênis R$799 democratizado, athleisure treino-rua, e-bike autonomia, wellness clean label

## Concorrentes
| Player | Força | Fraqueza | Onde atacar |
|---|---|---|---|
| Netshoes | Sortimento | Margem baixa, frete | Curadoria + frete vitrine |
| Centauro | Omnichannel + marca própria | Preço alto | Bundle + Pix |
| Decathlon | Preço + loja | UX genérica | Guia técnico |
| Nike DTC | Marca | Pouca variedade | Marketplace long tail |

Matriz vitrine: busca, filtro, PDP, prazo — Decathlon vence preço, Netshoes sortimento, todos perdem em tamanho certo.

## Personas (4)

**Ana 32 — Corrida Recomeço** — dor: 5km sem dor, medo pisada. Ticket R$450, gatilho: review por km. JTBD: Quando volto a correr, quero tênis que não machuque para não parar.

**Camila 28 — Athleisure Power** — dor: legging transparente. Ticket R$280, gatilho: look completo. JTBD: Quando vou treino→rua, quero legging que não marque para me sentir segura.

**Rafael 35 — Bike Elétrica** — dor: autonomia. Ticket R$2800, gatilho: comparador. JTBD: Quando pego bike, quero autonomia real para não ficar na rua.

**Marcos 40 — Wellness** — dor: suplemento confiável. Ticket R$150, recorrência.

## JTBD Críticos (6)
1. 5km sem dor (68% demanda corrida)
2. Legging não transparenta
3. E-bike sem risco autonomia
... (3 secundários: chuteira sociedade, whey sem colateral, troca rápida)

## Oportunidades Vitrine (8)
- Quiz 15s pisada → +22% conversão
- Look completo (legging+top+garrafa) → UPT 1.3→2.1
- Review filtrável por altura/peso → -30% devolução
- Comparador e-bike autonomia vs preço

## Mapa Categorias (árvore)
```
Futebol (chuteira, bola) — Running (tênis, relógio) — Academia (legging, top, whey) — Bike (aro, capacete)
Faceta por vertical: objetivo > marca (ex: corrida: pisada, terreno, peso)
```

## Handoff Engenharia
| Pesquisa | Código |
|---|---|
| Quiz pisada | `quiz/route.ts` + `variantAttrs.pisada` |
| Look completo | `ProductBundle` |
| Review altura/peso | `ReviewFilter` |

Seed: 60 SKUs iniciais espelhando personas.

