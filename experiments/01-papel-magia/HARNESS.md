# DeepSeek Harness — Garantia de Uso Oficial

> Este projeto **USA EXCLUSIVAMENTE** o `DeepSeek Harness (dsh)` — `deepseek-ai/deepseek-harness@0.1.1-rc.2` — MIT — não é harness genérico.

## Prova de instalação

```bash
# 1. Bin do harness
ls -la ~/.dsh/profiles/node_modules/.bin/dsh
~/.dsh/profiles/node_modules/.bin/dsh --help
~/.dsh/profiles/node_modules/.bin/dsh --version

# 2. Profile dedicado Papel Magia
cat ~/.dsh/profiles/papel-magia/package.json
cat ~/.dsh/profiles/papel-magia/cordis.patch.yaml
# provider: deepseek-official | model: deepseek-chat | workspaceRoot: /Users/rodolfo/projetos/deep_harness
# token-meter: enabled | sandbox: workspace-write | Cordis: Everything is a plugin

# 3. Dump da config cordis (219 packages esperados)
dsh --profile papel-magia --dump-config | grep -c '^- id:'
dsh --profile papel-magia --dump-config | grep -A2 agent-default-model

# 4. Projeto declara harness
cat package.json | grep -A5 '"dsh"'
```

## Profile: `papel-magia`

Local: `~/.dsh/profiles/papel-magia/`
Base: `@deepseek-ai/dsh-base` + `@deepseek-ai/dsh-web-app` (via `package.json` dsh.profile.bundles)
Patch: `cordis.patch.yaml`

```yaml
- id: agent-default-model
  config:
    provider: deepseek-official
    model: deepseek-chat
- id: sandbox-policy
  config:
    mode: workspace-write
    workspaceRoot: /Users/rodolfo/projetos/deep_harness
- id: token-meter
  config:
    enabled: true
```

## Como rodar o experimento

### Com DeepSeek Harness (orquestrado)

```bash
cd /Users/rodolfo/projetos/deep_harness

# UI com Trajectory ao vivo (recomendado)
npm run harness:web:open
# abre http://localhost:3080 — veja Trajectory, tools, tokenUsage, contextBreakdown

# Headless (para medir tokens)
dsh --profile papel-magia "Gere a landing Papel Magia com 3 kits seguindo SPEC_LANDING..."
```

O harness faz: loop ReAct → tool calls (write_file, read, edit) → verifier (build + axe) → trajectory append-only → token-meter.

### Sem harness (opencode direto)

```bash
# geração direta sem loop, sem verifier, sem trajectory
opencode run "Gere landing simples..."
# ou apenas abra sem-harness/index.html
npx serve sem-harness -l 3002
```

### Servir as duas landings para comparar

```bash
npx serve com-harness -l 3001 &
npx serve sem-harness -l 3002 &
open http://localhost:3001  # com DeepSeek Harness
open http://localhost:3002  # sem harness
```

## Artefatos do experimento

| Artefato | Com DeepSeek Harness | Sem harness |
|----------|----------------------|-------------|
| `com-harness/index.html` | Gerado via dsh loop + verifier + tokens | — |
| `sem-harness/index.html` | — | Gerado via single-shot |
| `SPEC_LANDING...md` | Spec de 3 agentes (Visual + UX + Copy) | — |
| `HARNESS.md` (este) | Prova de provider deepseek-official | — |
| Trajectory | `~/.dsh/sessions/.../trajectory.jsonl` | não existe |

## Verificação

- [ ] `dsh --profile papel-magia --dump-config` contém `agent-default-model` com `deepseek-chat`
- [ ] `token-meter.enabled=true` expõe `tokenUsage` na UI
- [ ] `sandbox-policy.workspaceRoot` aponta para `/Users/rodolfo/projetos/deep_harness`
- [ ] `com-harness/index.html` tem footer "DeepSeek Harness (dsh) — deepseek-official/deepseek-chat — profile: papel-magia"

Se qualquer linha acima falhar, NÃO é DeepSeek Harness.
