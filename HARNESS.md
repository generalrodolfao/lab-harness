# DeepSeek Harness — Prova de Uso Oficial

> Este lab usa **EXCLUSIVAMENTE** `deepseek-ai/dsh@0.1.1-rc.2` — não harness genérico.

## Profiles

```bash
~/.dsh/profiles/papel-magia/cordis.patch.yaml
~/.dsh/profiles/agente-viagens/cordis.patch.yaml
~/.dsh/profiles/vitrine-esportiva/cordis.patch.yaml
```

Cada um:
```yaml
- id: agent-default-model
  config:
    provider: deepseek-official
    model: deepseek-chat
- id: sandbox-policy
  config:
    mode: workspace-write
    workspaceRoot: /Users/rodolfo/projetos/lab-harness/experiments/0X-*
- id: token-meter
  config:
    enabled: true
```

## Verificação

```bash
dsh --profile papel-magia --dump-config | grep -A2 agent-default-model
dsh --profile agente-viagens --dump-config | grep -A2 agent-default-model
dsh --profile vitrine-esportiva --dump-config | grep -A2 agent-default-model
cat experiments/01-papel-magia/HARNESS.md
cat experiments/02-agente-viagens/HARNESS.md
```

Se qualquer `grep` não mostrar `deepseek-chat`, NÃO é DeepSeek Harness.

## UI Trajectory

```bash
dsh --profile vitrine-esportiva  # abre http://localhost:3080 — veja Trajectory, tokenUsage, contextBreakdown
```
