# Vitrine Ecommerce Esportivo — Spec 5 Óticas

> Time de 5 agentes disparado em paralelo, specs baseadas em pesquisa. Síntese + 5 óticas separadas.

## Estrutura

```
specs/001-vitrine-esportiva/
  00-sintese-5-oticas.md        ← leitura em 10min (comece aqui)
  01-pesquisa.md                ← mercado, tendências, concorrentes, personas JTBD
  02-business.md                ← modelo híbrido, mix, preço, sazonalidade, KPIs
  03-ux.md                      ← jornada, home/PLP/PDP, componentes, tokens
  04-engenharia.md              ← stack, RNFs, dados, API, integrações, deploy, harness
  05-dados-seo-ops.md           ← SEO, analytics, recomendação, operação, compliance
  checklists/go-live.md
```

## Time (deep_harness pattern)

- 🔬 Pesquisa — panorama + JTBD
- 💼 Business — unit economics
- 🎨 UX — conversão mobile-first
- 🏗️ Engenharia — DeepSeek Harness + headless
- 📊 Dados/SEO/Ops — tráfego + operação

Todos com **pesquisa** (não opinião): ABComm, IMARC, CrUX, Copa 2026.

## Como usar

1. Leia `00-sintese` (trade-offs entre óticas)
2. Valide 1 vitrine mock com `deep_harness/comparador.py` pattern (COM vs SEM)
3. `/speckit.plan` + `/speckit.tasks` já mapeáveis para `001-vitrine-esportiva`

## Harness

Se implementar, use **DeepSeek Harness** `profile: vitrine-esportiva` (mesmo de `agente_viagens`):

```bash
mkdir -p ~/.dsh/profiles/vitrine-esportiva && cat ~/.dsh/profiles/agente-viagens/cordis.patch.yaml
dsh --profile vitrine-esportiva --dump-config
```
