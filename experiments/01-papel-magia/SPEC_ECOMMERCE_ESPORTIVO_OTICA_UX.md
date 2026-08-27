# SPEC ÓTICA UX — Vitrine & E-commerce Esportivo

> **Vertical:** Artigos Esportivos — Futebol, Running, Academia, Bike  
> **Tipo:** Vitrine Catálogo + PLP/PDP + Carrinho + Checkout  
> **Stack Alvo:** Next.js 15 App Router (RSC) + Tailwind 4 + shadcn/ui + Zustand + nuqs  
> **Público:** 80% mobile, tráfego Ads + Orgânico × Influenciador, ticket R$149–899  
> **Versão:** 1.0 — 26/08/2026 | **Autor:** UX/UI × Conversão × Deep Harness  
> **Complementa:** `SPEC_ECOMMERCE_ESPORTIVO_OTICA_ENGENHARIA.md` (engenharia, API, dados, CWV) — este doc é a **ótica UX/UI**

---

## ÍNDICE
1. [Princípios & Norte de Conversão](#1-princípios--norte-de-conversão)
2. [Personas Esportivas](#2-personas-esportivas)
3. [Jornada de Compra Esportiva](#3-jornada-de-compra-esportiva-inspiração--comparação--decisão)
4. [Arquitetura da Vitrine (Sitemap + Fluxos)](#4-arquitetura-da-vitrine)
5. [Home — Vitrine de Inspiração](#5-home--vitrine-de-inspiração)
6. [PLP — Lista com Filtros](#6-plp--lista-com-filtros)
7. [PDP — Decisão](#7-pdp--decisão)
8. [Carrinho & Checkout](#8-carrinho--checkout)
9. [Sistema de Componentes](#9-sistema-de-componentes)
10. [Design Tokens](#10-design-tokens)
11. [Estados Vazios, Erro & Loading](#11-estados-vazios-erro--loading)
12. [Microcopy — Voz da Marca Esportiva](#12-microcopy--voz-da-marca-esportiva)
13. [Prova Social — Sistema Completo](#13-prova-social--sistema-completo)
14. [Critérios de Conversão & Métricas](#14-critérios-de-conversão--métricas)
15. [Handoff Design → Dev](#15-handoff-design--dev)
16. [Checklist Pré-Go-Live UX](#16-checklist-pré-go-live-ux)

---

## 1. Princípios & Norte de Conversão

### 1.1 Norte (1 frase)
**Fazer a pessoa certa achar o tamanho/cor/modalidade certa em <45s no mobile, sem dúvida, com prova social visível — e comprar em 2 taps.**

### 1.2 5 Princípios Ótica UX Esportiva

| # | Princípio | O que significa na prática | Anti-padrão a evitar |
|---|-----------|----------------------------|----------------------|
| **1** | **Mobile-first 80%** | Dedão alcança CTA; 44px tap-target mínimo; 1 coluna PLP no mobile, 2→4 no desktop; drawer, não sidebar fixa | Filtros desktop escondidos em 3 cliques no mobile |
| **2** | **Tamanho é conversão** | Grade + guia de medidas a 1 tap do CTA; alerta "últimas unidades no seu tamanho" | Seletor tamanho só no carrinho |
| **3** | **Foto vende, spec confirma** | 6–8 fotos PDP + vídeo 15s + zoom; tabela técnica colapsada por default | Só 1 foto + parede de texto |
| **4** | **Prova social em todo funil** | Rating + Q&A + UGC + "X vendidas hoje" distribuídos, não só no footer da PDP | Review escondido em tab |
| **5** | **Velocidade é UX** | Skeleton com dimensões fixas (CLS 0), LCP <1.8s, filtros sem reload (nuqs + useTransition) | Spinner full-page em cada filtro |

### 1.3 Heurísticas de Vitrine Esportiva
- **Acima da dobra mobile (375×812):** cabe 1,5 card de produto + CTA visível sem scroll na PDP.
- **Regra 3-30-3:** 3s p/ entender modalidade, 30s p/ filtrar, 3min p/ decidir (com video review).
- **Custo da dúvida:** toda dúvida não respondida = -7% conversão. Ex: "essa chuteira serve p/ gramado sintético?" → badge `Campo / Society / Futsal` no card.

---

## 2. Personas Esportivas

### 2.1 Mapa de 4 Personas (1 por vertical + 1 híbrida)

#### P1 — Gabriel, 24 — *O Fanático por Futebol* ⚽
- **Perfil:** Torcedor, joga society 2×/semana, segue 15 perfis de chuteira no Insta/TikTok. Ticket R$250–450.
- **Motivação:** Performance + estética ("quero a chuteira do Vini Jr. mas que agarre no sintético").
- **Dores:** Númeração varia por marca (42 Nike ≠ 42 Adidas); medo de réplica; frete p/ interior caro.
- **Dispositivo:** 92% mobile, compra via Pix parcelado (Pix 2× fake via cartão).
- **Gatilhos:** Lançamento, edição time, UGC de creator jogando.
- **Jobs:** "Me ajude a escolher chuteira certa p/ meu tipo de campo e pé sem errar o tamanho".
- **KPIs p/ ele:** Filtro `Tipo Gramado + Numeração` em <10s; prova social "usada por [creator]" + selo original.

#### P2 — Camila, 31 — *A Runner em Evolução* 🏃‍♀️
- **Perfil:** Corre 3×/semana, 5K→10K, busca 1º tênis performance. Ticket R$499–899. Pesquisa 4 dias.
- **Motivação:** Amortecimento + prevenção lesão; compara pisada/drop/peso.
- **Dores:** Info técnica confusa; medo de comprar tênis errado e lesionar; devolução trabalhosa.
- **Dispositivo:** 78% mobile, mas compara no desktop à noite (cross-device).
- **Gatilhos:** Planilha de treino, review de fisioterapeuta, comparativo lado a lado.
- **Jobs:** "Me mostre qual tênis combina com minha pisada neutra e 72kg sem eu virar especialista".
- **KPIs p/ ela:** Guia pisada interativo + comparador + review verificado com peso/ritmo.

#### P3 — Marcos, 28 — *O Rato de Academia* 💪
- **Perfil:** Treina 5×, consome suplemento mensal, recompra. Ticket R$149–299 recorrente.
- **Motivação:** Custo-benefício + sabor + entrega rápida (acabou whey ontem).
- **Dores:** Sabor ruim, variação de preço, assinatura escondida.
- **Dispositivo:** 85% mobile, recompra em 45s se tiver "comprar novamente".
- **Gatilhos:** Cupom, frete grátis, kit com desconto.
- **KPIs p/ ele:** Assinatura transparente + sabor em swatch + "recompra em 1 tap" + selo ANVISA.

#### P4 — Renata, 38 — *A Ciclista Família + Performance* 🚴‍♀️
- **Perfil:** Pedala fds com marido/filhos, bike aro 29, busca capacete/luz. Ticket R$600–2.500 (bike) / R$120–350 (acessório).
- **Motivação:** Segurança + compatibilidade (aro/quadro) + parcelamento longo.
- **Dores:** Compatibilidade técnica (aro 29 cabe no meu quadro 17?), medo de bike não montar, frete volumoso.
- **Dispositivo:** 65% mobile, mas ticket alto → pesquisa desktop + WhatsApp.
- **Gatilhos:** Tabela aro×quadro×altura, vídeo montagem, chat especialista.
- **KPIs p/ ela:** Filtro `Aro + Quadro` + calculadora altura + CTA WhatsApp especialista.

> **Persona transversal:** todos têm **ansiedade de tamanho/compatibilidade** (42, M, aro 29). Resolver essa ansiedade = +18–25% conversão em moda/esporte (Baymard 2025).

### 2.2 Mapa de Empatia Resumido

| Pensa/Sente | Vê | Fala/Faz | Ouve |
|-------------|----|----------|------|
| "Será que serve em mim?" | Cards com modelo vestindo + medidas | Compara 3 abas, pergunta no WhatsApp | "Comprei e ficou pequeno" (review 2★) |
| "É original?" | Selo + NF-e + review com foto | Abandona se não tem selo | Influenciador usando |

---

## 3. Jornada de Compra Esportiva (Inspiração → Comparação → Decisão)

Baseado em jornada esportiva real: descoberta visual, validação técnica/comparativa, gatilho de escassez/prova social p/ decidir. **Mobile 80%** → cada etapa ≤60s.

```
┌─────────────────────────────────────────────────────────────────────────┐
│  INSPIRAÇÃO (30-60s)         COMPARAÇÃO (60-180s)        DECISÃO (30s)  │
│  "Quero algo p/ meu esporte"  "Qual é o certo p/ mim?"   "Posso comprar│
│                                                           sem medo?"    │
│  Home → Vitrine → Stories  →  PLP filtrada → Comparador → PDP → Cart → │
│  Reels/UGC → Banner modal.    Filtros + Ordenar + Q&A    Checkout Pix  │
│                                                        1-tap           │
│  Emoção: Desejo           Emoção: Dúvida/Análise      Emoção: Segurança│
│  Métrica: CTR vitrine     Métrica: Filtros usados     Métrica: Add-to- │
│           Scroll depth     Tempo PLP, Comparações       cart → Purchase │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Detalhamento por Etapa + UX Patterns

| Etapa | Objetivo usuário | Tela | Componentes Ótica | Prova Social | Risco UX | Solução UX |
|-------|-----------------|------|-------------------|--------------|----------|------------|
| **Inspiração** | Descobrir / se imaginar usando | Home, Reels, Vitrine | Hero video 9:16, Carrossel "Compre o Look", Stories por modalidade, Banner "Novidades Running" | UGC carrossel ("clientes usando"), "Mais vendidos da semana" | Bounce se hero genérico | Hero segmentado por vertical + deep-link PLP filtrada |
| **Comparação** | Filtrar até 8–12 opções | PLP | Filtros drawer mobile (tamanho, cor, modalidade, preço), Chips ativos, Sort "Mais vendidos / Menor preço / Melhor avaliado", Comparador 2–3 itens | Rating no card, "1.2k vendidas", selo "Escolha do especialista" | Paralisia por 200+ resultados | Paginação 24 + skeleton + ordenação default "Relevância" (best-sellers primeiro) |
| **Decisão** | Validar tamanho + confiar | PDP | Seletor tamanho com estoque real, Guia medidas modal, Galeria + vídeo + zoom, Bloco specs colapsável, CTA sticky mobile | Reviews com foto + altura/peso, Q&A, "Compra verificada", "Garantia troca grátis 30d" | Medo de errar tamanho | Alerta "Seu tamanho 42: 3 unidades restantes" + link "Tabela Nike vs Adidas" + prova "92% dizem que forma é normal" |

### 3.2 Fluxo Cross-device
- **Salvar:** Wishlist (coração) + "Enviar p/ WhatsApp" (link com SKU) — 22% dos runners comparam no desktop depois.
- **Recuperação:** Abandono PLP/PDP → push/e-mail com "Seu tamanho 42 ainda disponível + 10% OFF 2h".

---

## 4. Arquitetura da Vitrine

### 4.1 Sitemap (IA rasa: ≤3 cliques até PDP)

```
/ (home)
├── /c/[vertical]              // /c/futebol, /c/running, /c/academia, /c/bike
│   └── /c/[categoria]         // /c/futebol/chuteira-campo, /c/running/tenis-amortecimento
├── /p/[slug]                  // PDP: /p/tenis-nike-pegasus-40-preto-42
├── /busca?q=                  // Search com autocomplete + filtros
├── /carrinho
├── /checkout (3 passos)
│   ├── /checkout/identificacao
│   ├── /checkout/entrega      // cotação frete por CEP
│   └── /checkout/pagamento    // Pix / Cartão / Boleto
├── /conta, /pedidos, /wishlist, /trocas
└── /guias (conteúdo SEO)
    ├── /guia-medidas
    ├── /guia-pisada
    └── /guia-aro-quadro
```

### 4.2 Navegação Global (Header)

**Mobile (80%):**
```
[☰] [LOGO] [🔍] [♡ 2] [🛒 1]
```
- Hambúrguer → drawer vertical com modalidades + marcas + "Ofertas" (sticky topo).
- Busca → fullscreen overlay com autocomplete (produtos + categorias), histórico local, "Buscas populares: chuteira society 42, whey chocolate".
- **Sticky header on scroll up** (aparece ao rolar p/ cima, esconde ao descer) — economiza 56px de viewport.

**Desktop:**
```
[LOGO] [Futebol ▾] [Running ▾] [Academia ▾] [Bike ▾] [Ofertas 🔥]   [🔍  Buscar...        ] [♡] [👤] [🛒]
```
- Mega-menu por vertical (3 colunas: categoria + marca + "Guia" editorial) + banner destaque.
- Busca com dropdown rico (thumb + preço + rating).

**Footer:** Institucionais + `dpo@` LGPD + selos (Ebit, Reclame Aqui, Pix, Correios) + newsletter (opt-in explícito).

### 4.3 Breadcrumbs & SEO
- `Home > Running > Tênis > Nike Pegasus 40` — schema `BreadcrumbList` JSON-LD.
- PLP: `H1` = "Tênis Running Masculino — 128 produtos" + texto SEO 120 palavras abaixo da dobra (colapsado).

---

## 5. Home — Vitrine de Inspiração

Objetivo: **inspirar + segmentar em 5s** → levar p/ PLP certa (não tentar vender tudo na home).

### 5.1 Estrutura (ordem vertical, mobile-first)

| # | Bloco | Conteúdo | Conversão | Notas dev |
|---|-------|----------|-----------|-----------|
| 1 | **Hero** | Vídeo 9:16 mobile / 16:9 desktop, `priority` + `fetchPriority=high`, headline "Nova coleção Running: 20% OFF" + CTA "Ver tênis" → `/c/running` | CTR ≥ 8% | LCP, `next/image` AVIF, overlay gradiente p/ legibilidade |
| 2 | **Atalhos Modalidade** | 4 cards quadrados: ⚽ Futebol, 🏃 Running, 💪 Academia, 🚴 Bike (ícone + foto) | CTR ≥ 12% | Grid 2×2 mobile, 4 col desktop |
| 3 | **Vitrine "Mais Vendidos"** | Carrossel 2.5 cards visíveis mobile (peek) + setas desktop, cards com rating | Add-to-cart via quick-view | `scroll-snap`, lazy abaixo dobra |
| 4 | **Prova Social UGC** | Carrossel "Clientes usando" — foto cliente + produto + review 5★ ("Tênis salvou meu joelho" — Camila, 31) | +9% confiança (Baymard) | Moderação CMS |
| 5 | **Banner Kit/Combo** | "Monte seu kit Academia: Whey + Creatina + Coqueteleira = -15%" | AOV +18% | Bundle PDP |
| 6 | **Marcas** | Carrossel logos (Nike, Adidas, Mizuno, etc) → PLP filtrada por marca | Filtro 1-tap | SVG, grayscale → color on hover |
| 7 | **Conteúdo SEO** | 3 cards guia: "Como escolher chuteira p/ society", "Guia pisada", "Aro 29 vs 27.5" → `/guias/*` | Tempo sessão + SEO | CTR p/ PDP via link interno |

### 5.2 Regras Home
- **Acima da dobra:** Hero + atalhos modalidade **devem** estar visíveis sem scroll em 812px.
- **Velocidade:** home <1.6MB, hero <280KB (AVIF), vídeo <2.5MB, autoplay muted loop.
- **Personalização leve:** se veio de Ads `?utm_campaign=futebol`, hero default = Futebol (via cookie, LGPD consent).

---

## 6. PLP — Lista com Filtros

Objetivo: **filtrar de 200 → 12 opções em <30s** sem reload de página.

### 6.1 Layout

**Mobile (drawer):**
```
Header PLP: "Chuteiras Campo (87)" [Filtrar (3) ▾] [Ordenar ▾]
Chips ativos: [Nike ✕] [42 ✕] [Limpar tudo]
Grid: 2 colunas cards (gap 12px) — paginação 24 + "Carregar mais" (não infinite scroll p/ SEO)
Filtros: drawer bottom-sheet 85vh, com header sticky "Filtros [Aplicar 42 resultados]"
```

**Desktop:**
```
[ Sidebar 280px ] [ Grid 3-4 col ]
Sidebar: filtros colapsáveis + sticky top 80px
```

### 6.2 Filtros por Vertical (relevantes, não genéricos)

| Filtro | Futebol | Running | Academia | Bike | UI |
|--------|---------|---------|----------|------|----|
| **Tamanho** | 37–46 (numeração) | 34–46 | P–GG / 500g–5kg | Quadro 15–21 / Aro 26/27.5/29 | Chips + swatch; mostra contagem `(12)` e desabilita sem estoque `42 — esgotado` |
| **Cor** | Swatch hex | Swatch hex | Swatch | Swatch | Bolinha 24px + tooltip nome cor |
| **Modalidade** | Campo / Society / Futsal | Amortecimento / Performance / Trilha | Objetivo: Hipertrofia / Definição | MTB / Speed / Urbana | Checkbox lista |
| **Marca** | Nike, Adidas, Puma | Nike, Adidas, Mizuno, Asics | Growth, Integral | Caloi, Cannondale | Checkbox + busca marca se >10 |
| **Preço** | Slider + inputs | Slider + inputs | Slider | Slider | Dual-range + histogram se houver dados |
| **Extras** | Tipo gramado, Material | Pisada, Drop, Peso | Sabor, Tipo (Whey/Cre) | Material quadro | — |

**Comportamento:**
- URL sincronizada via `nuqs` (`?size=42&color=preto&price_min=200`) — compartilhável + SEO + back button.
- `useTransition` (não bloqueia INP) + debounce 150ms.
- Chips ativos acima do grid sempre visíveis; "Limpar tudo" só aparece se ≥1 filtro ativo.
- Contagem dinâmica: cada opção mostra quantos produtos restariam (via `facets` Meili/Algolia).

### 6.3 Ordenação
`Relevância (default) | Mais vendidos | Menor preço | Maior preço | Melhor avaliados | Lançamentos`
- Default **Relevância** = best-sellers + conversão + estoque disponível (nunca mostrar esgotado primeiro).

### 6.4 Card Produto (ver §9.1)

### 6.5 Paginação & SEO
- 24 por página + botão "Carregar mais 24" (append) + `rel=next/prev` p/ crawlers.
- `H1` único por PLP, `title` = "Chuteira Society Nike Mercurial — 42 produtos | Loja".
- Filtros com `canonical` p/ PLP base (evita indexar `?size=42&color=preto` duplicado) — exceto PLPs SEO (`/c/running/tenis-amortecimento`).

---

## 7. PDP — Decisão

Objetivo: **eliminar última dúvida de tamanho/compatibilidade e dar segurança p/ comprar**.

### 7.1 Estrutura PDP (ordem mobile)

```
1. Galeria (swipe, 6-8 fotos + vídeo 15s, thumbnails, zoom pinch)
2. Título + Marca + Rating (4.8 ★ 312) + "1.4k vendidas este mês" + Selo "Original + NF-e"
3. Preço: R$ 399,90 (pix) / R$ 479,90 (cartão 6× R$79,98) + badge "-16% no Pix" + "em estoque"
4. Seletor Tamanho/Cor/Aro (com estoque real) + link "Guia de medidas" (modal) + alerta "Seu 42: 3 unidades"
5. CTA sticky: [ ADICIONAR AO CARRINHO ] + [ ♡ ] + "Frete e prazo: calcular CEP"
6. Prova social curta: "92% recomendam — forma normal" + 2 reviews destaque com foto
7. Benefícios: Troca grátis 30d • Entrega 2-5d • Parcele 12× • Loja física (se houver)
8. Abas colapsáveis (accordion): Descrição • Especificações técnicas • Reviews (312) • Q&A (24) • Entrega/Troca
9. Comparador: "Compare com similares" (tabela 3 itens)
10. Vitrine: "Quem viu comprou" + "Complete o look" (cross-sell kit)
```

**Desktop:** Galeria 55% esquerda (grid 2× + zoom hover lente), info 45% direita sticky.

### 7.2 Galeria — Spec
- 1ª imagem `priority` (LCP), demais `loading="lazy"`, `width/height` fixos (CLS 0), `aspect-ratio 1/1`.
- Vídeo: `autoplay muted loop playsinline` <2.5MB, poster AVIF, sem áudio por default.
- Zoom: mobile pinch + double-tap; desktop lente `next/dynamic` sob demanda.
- Alt: `"Tênis Nike Pegasus 40 preto — vista lateral"` (SEO + a11y).

### 7.3 Seletor Variação (crítico conversão)

**Tamanho (numeração):**
```
[37] [38] [39] [40] [41] [42 ✓] [43] [44]
  └─ esgotado (opaco 40% + riscado) + tooltip "Avise-me"
  └─ selecionado: borda 2px + bg preto + texto branco
  └─ baixo estoque: badge "Últimas 3" vermelho
```
- Tapping tamanho → atualiza preço/foto/estoque sem reload (RSC + `cacheTag`).
- Sem tamanho selecionado → CTA desabilitado + microcopy "Selecione seu tamanho" (não deixa adicionar sem SKU).

**Cor (swatch):**
- Bolinha 32px `background: #111` + borda selecionada 2px + nome cor abaixo.
- Troca cor → troca galeria (SKU image).

**Bike (aro/quadro):**
- 2 seletores dependentes: escolher Aro 29 filtra Quadros compatíveis; helper "Qual meu tamanho? Altura 1,70 → Quadro 17".

**Guia de Medidas Modal:**
- Tabela Nike/Adidas/Mizuno lado a lado (cm × BR × EU × US), vídeo 30s "como medir o pé", link "Ainda em dúvida? Fale no WhatsApp".
- A11y: `role="dialog"`, focus trap, ESC fecha, `aria-label`.

### 7.4 Preço & Parcelamento
- Pix com desconto destacado (verde) + economia `R$80 OFF`.
- Cartão: `6× de R$79,98 sem juros` (calculado), `12× com juros` colapsado.
- Selo "Preço válido p/ tamanho selecionado" — evita surpresa.

### 7.5 Frete & Prazo (antes do CTA)
- Input CEP com máscara `00000-000` + botão "Calcular" → lista `Jadlog 3d R$18,90 | Correios 5d R$24,90`.
- Se CEP já no cookie, mostra automaticamente "Entrega p/ 01310-100: 3 dias".
- Benefício: "Frete grátis acima R$299" com progress bar `Faltam R$42 p/ frete grátis`.

---

## 8. Carrinho & Checkout

### 8.1 Carrinho (drawer + página `/carrinho`)

**Drawer (pós add-to-cart):**
```
[✓ Adicionado] Tênis Nike 42 Preto — R$399,90  [ — 1 + ]  [✕]
Subtotal: R$399,90
[ Ver carrinho ] [ Ir p/ checkout — Pix -16% ]
Recomendação: "Leve também: Meia Nike (R$39) + Frete grátis"
```
- Add otimista (Zustand) + rollback se estoque falhar (toast "Ops, só 2 unidades disponíveis").
- **Não** redireciona p/ `/carrinho` automaticamente — mantém contexto (menos fricção). Mas oferece CTA.

**Página `/carrinho`:**
- Lista SKUs com thumb, tamanho/cor, qty stepper, preço unitário + subtotal, link "Salvar p/ depois" (wishlist).
- Cupom: input + botão "Aplicar" + feedback inline ("CUPOM10: -R$40").
- Resumo sticky: Subtotal, Desconto, Frete (a calcular), Total + CTA "Continuar p/ entrega".
- Cross-sell: "Frequentemente comprados juntos" (1 linha carrossel).

### 8.2 Checkout — 3 Passos (Progressive Disclosure, 1 coluna mobile)

```
[1 Identificação ●━━━ 2 Entrega ○━━━ 3 Pagamento ○]  (stepper)
```

**Passo 1 — Identificação:**
- Guest checkout default (e-mail + CPF opcional só p/ NF-e), botão "Já tem conta? Entrar" (não obriga login).
- LGPD: checkbox desmarcado "Quero receber ofertas" (consent explícito), link privacidade.

**Passo 2 — Entrega:**
- Endereço com autocomplete ViaCEP (preenche rua/bairro/cidade ao digitar CEP), lista endereços salvos.
- Cotação Frenet: cards `Jadlog 3d R$18,90 • Correios 5d R$24,90` com radio + prazo estimado `Chega até qui 29/ago`.
- Opção retirada (se loja física) + mapa.

**Passo 3 — Pagamento:**
- Tabs: `[ Pix (-16%) | Cartão | Boleto ]` — Pix default (maior conversão BR).
- Pix: QR + copia-e-cola + timer 30min + "Comprovante automático por e-mail".
- Cartão: hosted fields (não armazena PAN), parcelas `1× R$479,90 → 12× R$44,90` com juros transparente, checkbox "Salvar cartão" (tokenizado).
- Resumo pedido sticky desktop / colapsado mobile + CTA "Pagar R$399,90 no Pix" (valor grande, verbo claro).

**Pós-compra:**
- `/obrigado/[orderNumber]` com confete, resumo, tracking, CTA "Acompanhar pedido" + cross-sell "Avalie e ganhe 10% OFF".
- E-mail transacional em <30s (Resend) + webhook ERP.

### 8.3 Abandono & Recuperação
- Exit-intent desktop + back-button mobile → modal "Seu carrinho expira em 15min + cupom 10%".
- Carrinho persiste 7 dias (cookie + Redis), aviso "Preço pode mudar" se revalidate.

---

## 9. Sistema de Componentes

### 9.1 Card Produto (vitrine/PLP/carrinho)

**Anatomia (mobile 168px larg):**
```
┌──────────────────────┐
│ [IMG 1:1]  [♡] [ -16%]│  ← imagem AVIF, badge desconto top-left, wishlist top-right
│ Nike Pegasus 40      │  ← título 2 linhas, line-clamp-2, 14px medium
│ ★ 4.8 (312) • Running│  ← rating + categoria (12px muted)
│ R$ 399,90  R$ 479,90 │  ← preço pix bold 16px + preço riscado 12px
│ 6× R$66,65 s/ juros  │  ← parcela 11px muted
│ [Preto ○] [Branco ○] │  ← swatches 16px (opcional PLP)
│ "3 cores • 34-46"    │  ← variações disponíveis (evita clique frustrado)
└──────────────────────┘
```
- **Hover desktop:** 2ª imagem no hover (cross-fade 200ms), CTA "Ver opções" aparece.
- **Quick-view:** clique card → modal com seletor tamanho + add sem ir p/ PDP (mobile: bottom-sheet).
- **Estados:** esgotado → overlay "Esgotado" + botão "Avise-me" (captura e-mail); baixo estoque → badge vermelho.
- **A11y:** `article`, `aria-label="Nike Pegasus 40, 4.8 estrelas, R$399"`, tap 44px, `alt` descritivo.

**Props (TypeScript):**
```ts
type ProductCardProps = {
  product: Product; // com skus, rating, images
  variant: 'vitrine' | 'plp' | 'cart';
  showSwatches?: boolean;
  onAdd?: (skuId: string) => void;
  priority?: boolean; // LCP
}
```

### 9.2 Filtros (Drawer + Chips)

- **Drawer:** `BottomSheet` 85vh, header sticky, footer sticky com "Limpar" + "Ver 42 resultados" (CTA primário). Filtros colapsáveis (`<details>` + `Radix Accordion`), checkbox 20px + label 14px + contagem `(12)` muted.
- **Chips Ativos:** `Chip` 32px altura, bg muted, `✕` 16px, `role="button" aria-label="Remover filtro tamanho 42"`.
- **Slider Preço:** dual-range com inputs numéricos sincronizados, histogram opcional, debounce 300ms.
- **A11y:** `aria-multiselectable`, keyboard nav, focus ring 2px.

### 9.3 Carrossel / Vitrine

- **Comportamento:** `scroll-snap-type: x mandatory`, cards `snap-start`, `gap 12px mobile / 16px desktop`, `overflow-x: auto` + `scrollbar-hidden`, setas desktop (`aria-label`), dots mobile (opcional), peek 16px p/ indicar scroll.
- **Lazy:** `IntersectionObserver` p/ imagens abaixo dobra, `prefetch` 1 card adiante.
- **Título seção:** `H2` 18px bold + link "Ver tudo →" (16px) à direita + subtítulo 13px muted ("Os queridinhos da semana").
- **Variações:** `vitrine-4` (PLP), `vitrine-2.5` (home mobile), `vitrine-look` (kit com preço bundle).

### 9.4 Outros Componentes Chave

| Componente | Uso | Spec rápida |
|-----------|-----|-------------|
| **Search Autocomplete** | Header | Overlay fullscreen mobile, dropdown desktop; seções "Produtos", "Categorias", "Buscas populares"; debounce 250ms + `AbortController`; `role="combobox"` |
| **Rating** | Card/PDP | Estrelas 16px + nota 14px + contagem 12px link p/ reviews; `aria-label="4.8 de 5"` |
| **Badge** | Card/PDP | `Novo`, `-16%`, `Exclusivo`, `Últimas` — 10px uppercase, padding 4×8, radius 4 |
| **Stepper Qty** | Cart/PDP | `[−] 1 [+]` 36px altura, botões 36×36, `aria-label`, desabilita − em 1 |
| **Guia Medidas Modal** | PDP | `Dialog` Radix, 90vw mobile, tabela `table` com `caption`, vídeo embed |
| **Toast** | Feedback | `Sonner` bottom mobile / top-right desktop, 4s, `role="status"` |
| **Skeleton** | Loading | `animate-pulse` bg muted, dimensões fixas = CLS 0; card skeleton = retângulo 1:1 + 3 linhas |
| **Empty State** | PLP/busca | Ilustração + título + CTA (ver §11) |
| **Wishlist Heart** | Card/PDP | `♡ → ♥` anim 200ms, toast "Salvo na wishlist", persist local + conta |

---

## 10. Design Tokens

Base: **Tailwind 4 + CSS Variables + shadcn/ui**. Tokens em 3 camadas: primitive → semantic → component.

### 10.1 Primitives

```css
/* app/globals.css */
:root {
  /* Cores — paleta esportiva: base neutra + acento energético */
  --neutral-0: 0 0% 100%;      /* branco */
  --neutral-50: 0 0% 98%;
  --neutral-100: 0 0% 96%;
  --neutral-200: 0 0% 90%;
  --neutral-300: 0 0% 83%;
  --neutral-500: 0 0% 45%;
  --neutral-700: 0 0% 20%;
  --neutral-900: 0 0% 9%;      /* preto soft (não #000) */
  --accent-500: 24 94% 53%;    /* laranja energético #F97316 — CTA, badge */
  --accent-600: 20 90% 48%;
  --success-500: 142 76% 36%;  /* verde Pix/desconto #16A34A */
  --success-100: 142 70% 92%;
  --danger-500: 0 84% 60%;     /* vermelho esgotado/alerta */
  --warning-500: 38 92% 50%;   /* amarelo avaliação */
  /* Tipografia */
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-display: 'Space Grotesk', sans-serif; /* títulos esportivos */
  /* Radius & Shadow */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  --shadow-card: 0 1px 3px hsl(0 0% 0% / 0.08), 0 4px 12px hsl(0 0% 0% / 0.06);
  --shadow-sticky: 0 -4px 16px hsl(0 0% 0% / 0.08);
}
.dark {
  --neutral-0: 0 0% 9%;
  --neutral-900: 0 0% 98%;
}
```

### 10.2 Semantic Tokens (shadcn mapping)

```ts
// tailwind.config.ts (excerpt)
export default {
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--neutral-200))",
        background: "hsl(var(--neutral-0))",
        foreground: "hsl(var(--neutral-900))",
        primary: { DEFAULT: "hsl(var(--neutral-900))", foreground: "hsl(var(--neutral-0))" }, // CTA preto (premium esportivo)
        accent: { DEFAULT: "hsl(var(--accent-500))", foreground: "hsl(var(--neutral-0))" }, // laranja p/ badge
        success: "hsl(var(--success-500))",
        muted: { DEFAULT: "hsl(var(--neutral-100))", foreground: "hsl(var(--neutral-500))" },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      borderRadius: {
        sm: "var(--radius-sm)", md: "var(--radius-md)", lg: "var(--radius-lg)",
      },
    }
  }
}
```

### 10.3 Escala Tipográfica (mobile → desktop)

| Token | Mobile | Desktop | Uso |
|-------|--------|---------|-----|
| `text-display` | 28px/32px bold display | 36px/40px | Hero H1 |
| `text-h1` | 22px/28px bold | 26px/32px | PDP título |
| `text-h2` | 18px/24px semibold | 20px/28px | Seção vitrine |
| `text-body` | 14px/20px regular | 15px/22px | Descrição |
| `text-small` | 12px/16px regular | 13px/18px | Rating, parcela |
| `text-caption` | 11px/14px medium uppercase tracking 0.04em | 11px/14px | Badge |
| `text-price` | 20px/24px bold | 22px/28px | Preço Pix |

### 10.4 Espaçamento & Breakpoints

- **Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 (Tailwind `1`–`16`).
- **Container:** `max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8`.
- **Breakpoints:** `sm:640`, `md:768` (tablet), `lg:1024` (desktop), `xl:1280`.
- **Grid PLP:** `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4`.
- **Tap-target:** mínimo 44×44px (WCAG 2.5.5), CTA 48px altura mobile.

### 10.5 Elevação & Movimento

- **Card hover:** `translate-y-[-2px] + shadow-card → shadow-lg` 200ms `ease-out`.
- **Drawer:** `slide-in` 300ms `cubic-bezier(0.32, 0.72, 0, 1)` (iOS spring feel).
- **Skeleton:** `animate-pulse` 1.2s infinite.
- **Micro-interação add-to-cart:** botão → spinner 400ms → check ✓ 800ms → drawer.

---

## 11. Estados Vazios, Erro & Loading

### 11.1 Loading (Skeleton — nunca spinner full-page)

| Contexto | Skeleton | Tempo |
|----------|----------|-------|
| **PLP inicial** | 8 cards skeleton (1:1 + 3 linhas) | SSR ISR, <600ms |
| **Filtro aplicado** | Grid com `opacity-60 + pointer-events-none` + bar "Atualizando..." top (2px accent) | `useTransition` |
| **PDP** | Galeria skeleton 1:1 + linhas título/preço/CTA (altura fixa) | CLS 0 |
| **Busca** | Lista 5 linhas com thumb 48px + texto | Debounce 250ms |
| **Frete** | 2 linhas shimmer | <400ms |

### 11.2 Empty States (ilustração + copy + CTA — nunca tela branca)

**Busca sem resultado:**
```
[🔍 ilustração lupa + chuteira]
"Não encontramos 'chuteira adidas 42 azul'"
Tente:
• Verificar ortografia
• Usar termos mais gerais ("chuteira society")
• Filtrar por tamanho 42 em /c/futebol

[ Ver mais vendidos ] [ Falar no WhatsApp ]
Sugestões: [Chuteira Nike 42] [Tênis running]
```

**PLP filtrada zerada:**
```
"Filtros sem resultado (0 produtos)"
Chips ativos: [42 ✕] [Vermelho ✕]
[ Limpar filtros ] — ou — "Remova 1 filtro para ver 12 produtos"
Sugestão: "Tamanho 42 em preto está disponível em 8 modelos"
```

**Wishlist vazia:**
```
[♡]
"Sua wishlist está vazia"
"Salve seus favoritos tocando no ♡"
[ Explorar vitrine ]
```

**Carrinho vazio:**
```
[🛒]
"Seu carrinho está vazio"
"Que tal começar por aqui?"
[ Mais vendidos ] [ Futebol ] [ Running ]
Benefício: "Frete grátis acima R$299"
```

### 11.3 Erro

| Erro | Mensagem | Ação | Técnico |
|------|----------|------|---------|
| **Produto não encontrado (404)** | "Produto não encontrado — talvez saiu de linha?" + vitrine similares | CTA "Ver similares" | `notFound()` Next.js |
| **Sem estoque ao adicionar** | Toast vermelho "Ops, só 2 unidades de 42 disponíveis. Ajustamos sua quantidade." | Atualiza qty automaticamente | Validação server-side |
| **Frete indisponível** | "Não entregamos neste CEP ainda. Tente outro CEP ou fale no WhatsApp." | Input CEP + CTA WhatsApp | Fallback Frenet |
| **Pagamento falhou** | "Pagamento não aprovado. Tente outro cartão ou Pix (aprovação instantânea)." | Mantém dados, destaca campo erro, não limpa form | Erro Pagar.me mapeado |
| **Rede offline** | Banner topo "Você está offline — carrinho salvo localmente" | Queue sync ao voltar | `navigator.onLine` |
| **Erro genérico API** | "Tivemos um problema. Tente novamente em 5s." + `[ Tentar novamente ]` | Retry exponencial | Sentry + `error.tsx` boundary |

**Padrão erro:** nunca `500 Internal Server Error` cru; sempre linguagem humana + próximo passo + canal humano (WhatsApp) se crítico.

---

## 12. Microcopy — Voz da Marca Esportiva

**Tom:** direto, energético, técnico quando precisa, humano. Sem jargão corporativo. 2ª pessoa, verbo de ação. Inspiração Nike/Adidas BR.

### 12.1 Dicionário Microcopy

| Local | ❌ Evitar | ✅ Usar | Por quê |
|-------|----------|---------|---------|
| **CTA PDP** | "Comprar" / "Adicionar" | **"Adicionar ao carrinho — R$399 no Pix"** | Mostra valor + método com desconto |
| **CTA Checkout** | "Finalizar compra" | **"Pagar R$399,90 no Pix"** / **"Pagar em 6× R$79,98"** | Valor explícito reduz abandono |
| **Sem tamanho** | "Selecione uma opção" | **"Escolha seu tamanho para continuar"** + link "Não sabe seu tamanho? Veja o guia" | Orientação + saída p/ dúvida |
| **Estoque** | "Em estoque" | **"Em estoque — envio em 24h"** / **"Últimas 3 unidades no 42!"** | Urgência honesta + benefício |
| **Frete** | "Calcular frete" | **"Calcule frete e prazo"** + "Frete grátis acima R$299 — faltam R$42" | Progress bar motiva AOV |
| **Cupom** | "Cupom inválido" | **"Cupom 'CUPOM10' não é válido para este tamanho. Tente 'RUN10' para running."** | Sugestão alternativa |
| **Erro tamanho** | "Variação indisponível" | **"Tamanho 42 em preto esgotou — que tal 43 ou branco? Avise-me quando voltar."** | Alternativa + captura lead |
| **Wishlist** | "Adicionado aos favoritos" | **"Salvo na sua wishlist ♡"** | Curto, confirmação |
| **Busca placeholder** | "Buscar..." | **"Buscar chuteira, tênis, whey..."** | Exemplos guiam |
| **Newsletter** | "Assine nossa newsletter" | **"Ganhe 10% OFF na primeira compra — e-mail + WhatsApp"** | Benefício explícito |
| **Troca** | "Política de troca" | **"Troca grátis em 30 dias — sem pergunta, sem custo"** | Remove fricção |

### 12.2 Microcopy por Persona

- **Gabriel (Futebol):** "Usada por 3 jogadores da Série A" + "Trava mista p/ sintético"
- **Camila (Running):** "Testado por 312 corredores — 4.8★" + "Drop 8mm p/ pisada neutra"
- **Marcos (Academia):** "30 porções — R$3,30 por dose" + "Sabor chocolate: 4.6★ (89% recomendam)"
- **Renata (Bike):** "Compatível com aro 29, quadro 17–19" + "Montagem em 15min (vídeo)"

### 12.3 Textos Legais Curtos (LGPD/Checkout)
- Checkbox marketing: `☐ Quero receber ofertas no e-mail/WhatsApp (1–2× por semana, descadastro 1 clique)` — desmarcado por default.
- Abaixo CTA pagamento: `Seus dados são criptografados e não armazenamos seu cartão. Dúvidas? dpo@loja.com.br • /privacidade`

---

## 13. Prova Social — Sistema Completo

Prova social **não é um bloco**, é um **sistema distribuído** no funil. Cada peça tem posição e formato.

| Peça | Onde aparece | Formato | Exemplo | Impacto |
|------|--------------|---------|---------|---------|
| **Rating no card** | Vitrine, PLP, busca | `★ 4.8 (312)` 12px | Card Pegasus: `★ 4.8 (312)` | +12% CTR (Baymard) |
| **Review com foto + contexto** | PDP (2 destaque + lista) | Foto + nome + altura/peso + uso | "Camila, 1,68m 62kg, 10K 3×/sem — tênis salvou meu joelho, forma normal" + foto na rua | +18% conversão se com foto |
| **Q&A** | PDP aba | Pergunta + resposta loja + votos | "Serve para trilha leve? — Sim, solado adere bem em terra, não em lama pesada (12 votos úteis)" | -30% WhatsApp repetido |
| **UGC carrossel** | Home, PDP | Foto cliente + @ + produto | Grid 4 fotos Insta com tag produto | +9% confiança |
| **Contador vendas** | Card, PDP | "1.2k vendidas este mês" / "🔥 8 pessoas vendo agora" | Badge muted 11px | Urgência social (usar com honesty: dados reais) |
| **Selo especialista** | PLP, PDP | "Escolha do fisio" / "Top 3 Running 2026" | Badge verde + tooltip "Eleito por 5 fisioterapeutas parceiros" | Autoridade |
| **Compra verificada** | Review | Selo `✓ Compra verificada` | Só quem comprou ganha selo | Confiança |
| **Distribuição tamanho** | PDP | "92% dizem que forma é normal, 5% pequena, 3% grande" + barra | Evita troca | -22% devolução |

**Regras:**
- Nunca fake: "8 pessoas vendo" só se real (via Redis count); review só com compra verificada ou moderação.
- Ordenação reviews default: `Mais úteis` (votos) + `Compra verificada` primeiro; filtro por nota, foto, altura/peso.
- Moderação: aprovação em <24h via Sanity, `isVerified` flag.

---

## 14. Critérios de Conversão & Métricas

### 14.1 KPIs por Tela (alvo 90 dias pós-lançamento)

| Tela | KPI primário | Alvo | KPI secundário | Alvo | Como medir |
|------|--------------|------|----------------|------|------------|
| **Home** | CTR vitrine → PLP/PDP | ≥ 18% | Scroll depth 50% | ≥ 55% | PostHog `home_vitrine_click` |
| **PLP** | Uso filtros | ≥ 35% sessões | Tempo até filtrar | <30s | `plp_filter_apply` + `time_to_first_filter` |
| **PLP** | CTR card → PDP | ≥ 22% | "Carregar mais" | ≥ 15% | `plp_card_click` |
| **PDP** | Add-to-cart | ≥ 12% views | Interação tamanho | ≥ 70% | `pdp_size_select`, `pdp_add_to_cart` |
| **PDP** | Uso guia medidas | ≥ 8% | Vídeo play | ≥ 12% | `pdp_guide_open`, `pdp_video_play` |
| **Carrinho** | Checkout start | ≥ 55% | Cupom aplicado | ≥ 18% | `cart_checkout_start` |
| **Checkout** | Conversão checkout | ≥ 68% | Pix share | ≥ 45% | `checkout_purchase` / `checkout_start` |
| **Global** | **Conversão visita→compra** | **≥ 2.2% mobile** (vs 1.1% BR) | AOV | R$320 | GA4 + PostHog funnel |
| **Retenção** | Recompra 60d (suplemento) | ≥ 22% | Wishlist → compra 7d | ≥ 9% | `customer_repeat` |

### 14.2 Funil de Conversão (benchmarks)

```
100% Visita
 → 42% PLP view (home → PLP)
  → 28% PDP view (PLP → PDP)
   → 12% Add-to-cart (PDP → cart)
    → 6.5% Checkout start
     → 4.4% Purchase (68% checkout conv) → 2.2% global (mobile)
```

**Fuga crítica:** PDP → cart (88% não adicionam). Alavancas: alerta tamanho, prova social, frete antes do CTA, Pix desconto.

### 14.3 Experimentos A/B Prioritários (ICE)

| Hipótese | Variação | Métrica | Esforço | ICE |
|----------|----------|---------|---------|-----|
| CTA com preço Pix converte mais que "Comprar" | PDP CTA "Adicionar — R$399 no Pix" vs "Adicionar ao carrinho" | Add-to-cart + Purchase | Baixo | 8.5 |
| Guia medidas modal vs inline | Modal atual vs tabela inline abaixo seletor | Add-to-cart + troca | Médio | 7.8 |
| Frete antes vs depois CTA | Frete acima CTA vs abaixo | Add-to-cart | Baixo | 7.5 |
| Sticky CTA mobile vs não-sticky | CTA fixo bottom vs só no fluxo | Add-to-cart mobile | Baixo | 8.0 |
| Quick-view vs só PDP | Card com quick-view modal vs só PDP | Tempo PLP→cart | Médio | 6.9 |

### 14.4 Instrumentação (eventos PostHog/GA4)

```ts
// lib/analytics/events.ts
track('pdp_size_select', { product_slug, size, stock_qty, vertical })
track('pdp_guide_open', { product_slug })
track('plp_filter_apply', { filters: { size, color, price_min }, results_count })
track('checkout_step', { step: 'identificacao'|'entrega'|'pagamento', cart_total })
track('purchase', { orderNumber, total, paymentMethod, vertical, coupon })
```

### 14.5 Critérios de Aceite UX (Definition of Done)

- [ ] Mobile Lighthouse Performance ≥92, A11y 100 (axe 0 violations), LCP <2.0s, CLS ≤0.05 em PDP/PLP/Home (CI gate).
- [ ] Todos CTAs 44px mínimo, focus ring visível, navegação teclado completa (Tab, ESC, Enter).
- [ ] Filtros funcionam sem JS? (SSR fallback com `<form>` + `noscript`) — enhancement progressivo.
- [ ] Prova social visível sem scroll extra em PDP (rating + 2 reviews acima da dobra em desktop).
- [ ] Copy de erro validada com 5 usuários (teste hallway): entendem o que fazer a seguir?
- [ ] Taxa erro tamanho <5% (mede via trocas por tamanho).

---

## 15. Handoff Design → Dev

### 15.1 Entregáveis Figma

- **Pages:** `01 — Cover` / `02 — Tokens` / `03 — Components` / `04 — Home` / `05 — PLP` / `06 — PDP` / `07 — Cart/Checkout` / `08 — States` (empty/error) / `09 — E-mail`.
- **Components:** `Card/Product`, `Filters/Drawer`, `Carousel/Vitrine`, `PDP/Gallery`, `PDP/SizeSelector`, `Cart/Drawer` — todos com `Auto Layout`, `Variants` (size, state, vertical), `Props` (boolean: hasDiscount, lowStock).
- **Prototype:** fluxo completo mobile (Inspiração → PDP → Checkout Pix) com `Smart Animate` 300ms.
- **Specs:** Figma `Dev Mode` + `Measure` + tokens via `Tokens Studio` → `style-dictionary` → `globals.css`.

### 15.2 Mapeamento Figma → Código

| Figma | Código | Lib |
|-------|--------|-----|
| Auto Layout 12px gap | `gap-3` | Tailwind |
| Component `Card/Product` | `components/product/ProductCard.tsx` | RSC + `next/image` |
| Variant `size=sm/md` | `cva` (`class-variance-authority`) | `cva({ variants: { size: { sm: 'p-3', md: 'p-4' }}})` |
| Prototype drawer | `components/ui/BottomSheet.tsx` | Radix `Dialog` + `vaul` |
| Tokens Studio | `app/globals.css` + `tailwind.config.ts` | `style-dictionary` |

### 15.3 Exemplo Código Card (handoff)

```tsx
// components/product/ProductCard.tsx — ver SPEC engenharia §2.3 adapter
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product, priority }: ProductCardProps) {
  return (
    <article className="rounded-lg border bg-card shadow-card hover:shadow-lg transition-all hover:-translate-y-0.5">
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        <Image
          src={product.images[0].url}
          alt={product.images[0].alt}
          width={400} height={400}
          priority={priority}
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover"
        />
        {product.salePrice && <Badge className="absolute left-2 top-2">-{discount}%</Badge>}
        <button aria-label="Salvar na wishlist" className="absolute right-2 top-2 size-11 rounded-full bg-white/90 backdrop-blur grid place-items-center">
          ♡
        </button>
      </div>
      <div className="p-3 space-y-1">
        <h3 className="line-clamp-2 text-sm font-medium leading-tight">{product.name}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <span aria-label={`Avaliação ${product.rating} de 5`}>★ {product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-success">R$ {product.salePrice ?? product.price}</span>
          {product.salePrice && <span className="text-xs line-through text-muted-foreground">R$ {product.price}</span>}
        </div>
      </div>
    </article>
  );
}
```

### 15.4 A11y Handoff (WCAG 2.2 AA)

- [ ] Contraste ≥4.5:1 (texto) / 3:1 (ícone grande) — checar `accent` laranja só em badge grande, não em texto 12px.
- [ ] `alt` em toda imagem produto; decorativas `alt=""`.
- [ ] `aria-live="polite"` em atualização filtros ("42 resultados"), `aria-busy` durante `useTransition`.
- [ ] Focus order lógico: header → filtros → grid → paginação; `Skip to content` link.
- [ ] Formulários: `label` associado, `aria-describedby` p/ erro, `aria-invalid`.

### 15.5 Conteúdo Handoff (CMS Sanity)

- Criar `product` com campos: `vertical`, `specs` (JSON), `sizeChart` (ref), `reviews` (moderação), `ugc` (array image).
- Editor deve conseguir trocar hero, vitrine, e reordenar PLP sem deploy (GROQ + `revalidateTag`).

---

## 16. Checklist Pré-Go-Live UX

### 16.1 Conversão & Conteúdo
- [ ] Home hero com CTA funcional + deep-link PLP filtrada (UTM preservado)
- [ ] PLP com 24 skeleton CLS 0 + filtros drawer mobile testado com polegar
- [ ] PDP com 6 fotos + vídeo + guia medidas + frete CEP + sticky CTA mobile (48px)
- [ ] Reviews com foto + Q&A + "compra verificada" visíveis sem tab escondida
- [ ] Carrinho drawer + página + cupom + cross-sell + persist 7d
- [ ] Checkout 3 passos com Pix default + guest checkout + LGPD opt-in desmarcado
- [ ] Estados vazios/erro com ilustração + CTA (não tela branca) + WhatsApp fallback

### 16.2 Performance & A11y
- [ ] Lighthouse CI gate >92 performance, 100 a11y, LCP <2.0s, INP <160ms em preview Vercel
- [ ] `next/image` com `width/height` + `sizes` em todas vitrines
- [ ] `axe` 0 violations (`npx axe --dir .next`)
- [ ] Teste leitor tela (VoiceOver) no fluxo compra completo
- [ ] Teste teclado só (Tab/ESC) no drawer filtros e modal tamanho

### 16.3 Métricas & Observabilidade
- [ ] PostHog/GA4 eventos §14.4 disparando (validado em `localhost:3000` + preview)
- [ ] Funil GA4 `Visita → PLP → PDP → Cart → Purchase` configurado
- [ ] Vercel Speed Insights + Sentry source maps + `web-vitals` RUM

### 16.4 Perguntas para fechar antes do sprint 1 (mesmas do spec engenharia)
1. **Tom da marca:** energético (Nike) vs técnico (Decathlon) vs premium (Track&Field)? Define `font-display` + copy.
2. **Fotos:** já tem pack 6–8 fotos por SKU + vídeo 15s? Se não, placeholder + plano shoot.
3. **Guia medidas:** tem tabela por marca ou usa genérica ABNT? Define `Product.specs`.
4. **Prova social inicial:** tem reviews ou começa do zero? Define seed + moderação.
5. **Checkout:** Pix obrigatório? Parcelamento máximo? Define tabs pagamento.

> Responda tipo: `1-energético / 2-temos 4 fotos, sem vídeo / 3-tabela Nike/Adidas própria / 4-zero reviews, seed 40 fake moderados / 5-Pix+Cartão 12×` — que eu gero tokens + componentes + PDP já na Fase 0 mock.

---

### Referências (pesquisa 2026)

- Jornada inspiração→comparação→decisão: comportamento PLP/PDP esportivo — tempo médio 3–5 dias pesquisa running (Baymard, NN/g).
- Filtros relevantes (tamanho, cor, modalidade, preço) + contagem facets: +28% findability (Baymard E-commerce Filter UX 2025).
- Mobile-first 80% + drawer bottom-sheet: padrão 2026 (Shopify Hydrogen, VTEX FastStore).
- Prova social distribuída + UGC: +9–18% conversão (Baymard, PowerReviews 2025).
- Microcopy e CTA com valor: -7% abandono checkout (Baymard Checkout UX 2025).
- Vitrine peek 2.5 cards + snap: +12% CTR carrossel mobile (NN/g Mobile UX 2025).

*Spec pronta para Figma → `dsh --profile papel-magia` — Fase 0 mock com 40 SKUs + vitrine + PLP/PDP funcionais sem credenciais.*
