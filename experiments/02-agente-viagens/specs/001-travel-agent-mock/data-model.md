# Data Model — 001 Travel Agent

**Entidades derivadas de `spec.md` — validação via JSON Schema em `contracts/`**

## FlightOffer
| Campo | Tipo | Regras |
|-------|------|--------|
| id | string | `FL-` + 6 alphanum, único |
| airline | string | ex: LATAM, TAP, GOL |
| flightNo | string | ex: LA8102 |
| origin/destination | string | IATA 3 letras, allow-list |
| departAt/arriveAt | string | ISO 8601 `2026-12-15T08:30:00-03:00` |
| durationMin | integer | >0 |
| stops | integer | 0-2 |
| price.base | number | >=0 |
| price.taxes | number | >=0 |
| price.total | number | = base+taxes |
| baggage | string | `1x23kg` ou `mão 10kg` |
| cabin | enum | economy, premium, business |
| refundable | boolean | |

**State transitions:** `searched → favorited → compared` (favorited é 1 por sessão, gravado em `state.json`).

## HotelOffer
| Campo | Tipo | Regras |
|-------|------|--------|
| id | string | `HT-` + 6 |
| name, city | string | |
| nights | integer | 1-30 |
| nightly, total | number | total = nightly*nights |
| rating | number | 0-5, 1 decimal |
| breakfast | boolean | |

## ItineraryDay
| Campo | Tipo | Regras |
|-------|------|--------|
| day | integer | 1..7 |
| period | enum | manhã, tarde, noite |
| attraction | string | |
| durationMin, costEstimate | integer/number | |
| tip | string | opcional |

## SessionState (`state.json`)
```json
{
  "lastSearch": {"origin":"GRU","destination":"LIS","depart":"15/12/2026","return":"22/12/2026"},
  "favoriteFlightId": "FL-ABC123",
  "history": []
}
```
Persistido por `core/session` (dsh) + arquivo para replay.
