# DeepSeek Harness — agente_viagens

> Este projeto usa EXCLUSIVAMENTE DeepSeek Harness (dsh) — não harness genérico.

```bash
cat ~/.dsh/profiles/agente-viagens/cordis.patch.yaml
# provider: deepseek-official / deepseek-chat | token-meter: on | workspaceRoot: agente_viagens
dsh --profile agente-viagens --dump-config | grep -A2 agent-default-model
```

Profile: `agente-viagens` (base + web-app), seam mock→api via `config.yaml: mode: mock|api`
