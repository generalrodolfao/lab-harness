# SPEC COMPLETA — Landing Page Papelaria | Pacote Promocional Dia das Crianças

> **Projeto:** Papel & Magia — Presentes que viram histórias | Campanha 12 de Outubro
> **Objetivo:** Vender kits promocionais (R$ 79,90 a R$ 259,90) com alta conversão mobile
> **Público:** Pais/mães 25-45a, avós, tios, professores | Tráfego: Instagram Ads + Google Ads (80% mobile)
> **Equipe de Specs:** Agente Visual + Agente UX/UI + Agente Copywriting | `deep_harness` vs `opencode` (experimento A/B)
> **Versão:** 1.0 — 26/08/2026

---

## ÍNDICE
1. [Visão Geral & Posicionamento](#1-visão-geral--posicionamento)
2. [Direção Visual — Cores, Tipografia, Formas](#2-direção-visual)
3. [Arquitetura & UX — Estrutura da Página](#3-arquitetura--ux)
4. [Copy Completa — Pronta para Uso](#4-copy-completa)
5. [Kits & Precificação](#5-kits--precificação)
6. [Formatos, Tokens & Handoff Dev](#6-formatos-tokens--handoff-dev)
7. [Conversão, Métricas & Checklist](#7-conversão-métricas--checklist)
8. [Perguntas Rápidas para Você](#8-perguntas-rápidas)

---

## 1. VISÃO GERAL & POSICIONAMENTO

**Conceito Criativo:** `Criatividade que Abraça` — 60% Lúdico + 30% Confiável + 10% Desejo
**Slogan Campanha:** *Presentes que viram histórias.*
**Proposta de Valor (1 frase):**
> Um presente criativo, educativo e pronto para encantar. Sem tela, sem pilha, sem frustração — é só abrir e começar a criar.

**Por que Papelaria vs Brinquedo:**
> Enquanto o brinquedo distrai por um dia, o kit cria por um ano. Dura o ano letivo, tira da tela, cria conexão pai+filho e vira lembrança (primeiro caderno na geladeira).

**Tom de Voz:** Melhor amiga que entende de papelaria. Acolhedora, especialista sem ser chata, lúdica sem infantilizar quem paga. Verbos: *criar, colorir, imaginar, rabiscar*. Evitar: culpa ("seu filho viciado"), pressão agressiva ("COMPRE AGORA!!!"), jargão frio.

---

## 2. DIREÇÃO VISUAL

### 2.1 Paleta Recomendada — OPÇÃO A: Vibrante Refinada ⭐

> Escolhida para Dia das Crianças (urgência de presente). Opção B Pastel fica reservada para criativos de Instagram.

| Token | Nome | HEX | Uso |
|-------|------|-----|-----|
| `primary-500` | Coral Presente | `#FF5A5F` | Títulos, badges "Oferta" |
| `primary-600` | Coral Hover | `#E14A4F` | Hover |
| `secondary-500` | Turquesa Sonho | `#00C2D1` | Selos, fundo benefícios |
| `accent-500` | **Amarelo Sol (CTA)** | `#FFC93C` | **TODOS os botões primários** |
| `accent-400` | Amarelo Hover | `#FFD96B` | Hover CTA |
| `neutral-50` | Creme Papel | `#FFF9F0` | **Fundo principal (não use branco puro)** |
| `neutral-100` | Areia Suave | `#FFF0DC` | Fundo cards/seções alternadas |
| `neutral-900` | Grafite Quente | `#2D2A26` | Texto principal |
| `neutral-500` | Cinza Lápis | `#8A8886` | Texto secundário |
| `support` | Lilás Uva | `#A78BFA` | Detalhes |

**Regras:**
- 60% Creme Papel, 30% blocos branco/areia, 10% Coral/Turquesa, CTA sempre Amarelo Sol com texto Grafite `#2D2A26` (contraste 12.5:1 ✅)
- Gradiente Hero: `linear-gradient(135deg, #FF5A5F 0%, #FFC93C 100%)` — usar só na hero
- NUNCA texto branco sobre amarelo/turquesa claro
- **Opção B (Pastel Instagramável):** `Rosa Balé #FF8FA3 / Mint #A0E7E5 / Baunilha #FFE8A3 / Pêssego #FFB088` — usar em ads

### 2.2 Tipografia (Google Fonts)

```css
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;700&family=Poppins:wght@700&display=swap');
```

| Papel | Fonte | Peso | Uso |
|-------|-------|------|-----|
| Display/Hero | **Fredoka** | 700 / 600 | H1, H2, preços |
| Label/Badge | **Poppins** | 700 | UPPERCASE, selos |
| Corpo | **Nunito Sans** | 400/600/700 | Parágrafos |
| CTA | Poppins/Fredoka | 700 | Botões 18px |

**Escala:** H1 56/36px | H2 40/28px | Body 18/16px | Price 42/32px | Label 13px UPPERCASE tracking 1.2px | line-height 1.05 (títulos) / 1.6 (corpo)

### 2.3 Iconografia & Formas

- **Ícones benefício:** Flat Rounded Outline, stroke 2.5px, 48px dentro de container 64px `bg: #FFF0DC` `radius: 16px` (Phosphor Rounded)
- **Destaque hero:** 3D Clay pontual (lápis gigante, estrela) — só 3-4 unidades
- **Doodle:** Traço giz 2px `rgba(45,42,38,0.15)` — estrelas 4 pontas, setas tortas, confete (fundo, nunca ícone funcional)
- **Radius:** `12px` badges / `16px` cards pequenos / `24px` cards produto / `32px` seções / `999px` botões — NUNCA 4px/8px quadrado
- **Efeito Sticker:** Borda branca 6px + `0 4px 20px rgba(45,42,38,0.12)` + rotação -1.5deg para mockups
- **Fundo:** Dot Grid 20px `#2D2A26` 6% + Confete orgânico 8-12px
- **Fotografia:** Flat Lay mesa madeira clara / Creme Papel, luz natural difusa, top-down 90º, produto 70% frame, props: confete, lápis espalhados, washi tape. Entregar PNG transparente + WebP 2x

---

## 3. ARQUITETURA & UX (Ordem Exata — Mobile First)

| # | Seção | Objetivo | Conteúdo |
|---|-------|----------|----------|
| **0** | Top Bar + Header Sticky | Urgência | `⚡ Últimas unidades p/ entrega até 12/out • Frete Grátis >R$199` + Logo + CTA âncora |
| **1** | **HERO** | Parar scroll | H1 + Sub + selos 4.9/5 + Foto lifestyle 1:1 + Box preço `12x R$7,41` + **CTA `QUERO GARANTIR O KIT AGORA →`** + microcopy entrega |
| **2** | Barra Benefícios | Reduzir fricção | `🚚 Entrega Express | 💳 12x s/juros | 🎁 Pronto p/ Presente | 🔄 Troca 7 dias` (carrossel swipe mobile) |
| **3** | **Vitrine Kits (Carrossel Swiper/Embla)** | Escolha | 3-4 cards 280px mob / 340px desk, tag `MAIS VENDIDO`, foto 1:1, bullets, `De R$149 por R$89`, barra estoque `🔥 7 unid. restantes`, CTA `ESCOLHER ESTE KIT` |
| **4** | Qual Kit Ideal? | Guia decisão | 3 cards `4-6 / 7-9 / 10-12 anos` ancorando para kit |
| **5** | Dentro do Kit (Unboxing) | Valor percebido | Flatlay aberto + checklist + vídeo 9:16 15s autoplay muted |
| **6** | Prova Social | Validar | Carrossel 5 avaliações + mosaico UGC 3x2 + `+2.314 presentes 2024` |
| **7** | Oferta + Urgência + Bônus | Escassez | Contador `Faltam 2d 14h` + `Embalagem + Cartão GRÁTIS (R$19,90)` |
| **8** | Como Funciona | Ansiedade frete | 3 passos: Escolha > Pagamento Seguro > Receba até 11/out |
| **9** | Garantia | Quebra objeção | Selos 7 dias / Site seguro / Pix/Cartão |
| **10** | FAQ (accordion) | Dúvidas finais | 8 perguntas prontas (ver seção 4) |
| **11** | CTA Final | Última chance | Foto criança feliz + `O presente que vira lembrança` + CTA |
| **12** | Footer | Confiança | CNPJ, Whats, redes, pagamentos |

**Wireframe Hero Mobile:**
```
[Top Bar 32px bg coral]
[Header 56px sticky: Logo | Ver Kits | Garantir Agora]
[Fundo creme + blob areia + dot grid]
H1 32px Fredoka: O Presente que Tira do Tablet
Sub 16px: Kits completos... Pronto para presentear
⭐ 4.9/5 (1.847)  🎁 Embalado
[Foto 1080x1080 lifestyle + 3 mini kits]
[Box: A partir de 12x R$7,41 ou R$89 à vista]
[CTA 56px full-width amarelo]
Entrega garantida até 11/out • [Pix][12x][Seguro]
```

---

## 4. COPY COMPLETA (Pronta para Colar)

### 4.1 Headlines Hero — 3 variações para Teste A/B

**A — Emocional (recomendada p/ conversão geral):**
> **O presente que não acaba no dia 12.**
> Kits completos com caderno, lápis de cor, canetinhas e mochila para tirar as crianças da tela e colocar a imaginação pra voar. Já vem pronto para presentear.
> Badge: `🎁 Promoção Dia das Crianças - Até 40% OFF` | CTA: `Quero ver os kits`

**B — Racional/Anti-tela (avós/comparadores):**
> **Menos tela. Mais cor, história e imaginação.**
> Na Papel & Magia você monta um presente lindo, educativo e que dura o ano todo por menos que um brinquedo que quebra em uma semana.
> Badge: `✨ Kits a partir de R$ 79,90 • Entrega Garantida até 11/10` | CTA: `Montar meu presente agora`

**C — Lúdica (Instagram/TikTok):**
> **E se o presente desse para desenhar o mundo?**
> São 4 kits mágicos com tudo que uma pequena artista precisa: cadernos encantados, lápis, canetinhas, adesivos e mochila. É só abrir e se encantar.
> Badge: `🚀 Últimas unidades com embalagem especial` | CTA: `Escolher o kit perfeito`

*Microcopy pós-CTA (todas):* `✓ Embalagem grátis ✓ Troca fácil ✓ Até 6x sem juros` + selo `Peça até 09/10`

### 4.2 Benefícios (pós-hero)
**Título:** Cansado de presente que dura 2 dias e já fica encostado?
- **🧠 Desenvolve de verdade** — Cada traço trabalha coordenação, foco e criatividade. Brincar aprendendo.
- **📵 Um convite para sair da tela** — Tinta e papel pedem presença. Antídoto para o "tá entediado".
- **💌 Cria memórias, não só bagunça** — Primeiro caderno, desenho na geladeira, carta para vovó.
- **💰 Presente completo que cabe no bolso** — Kit cheio custa menos que brinquedo de marca.

### 4.3 O que vem dentro
**Título:** Não é só material. É um ateliê portátil.
> Selecionamos marcas macias, atóxicas e laváveis — papel 90g que não rasga nem vaza. Para criar com liberdade e você ficar tranquila.
> ✓ Papel 90g ✓ Laváveis/at tóxicas ✓ Mochila reforçada ✓ Adesivos exclusivos

### 4.4 Prova Social
> *"Minha filha largou o tablet por 2h para terminar o caderno. Veio tão lindo que nem precisei embalar!"* — **Juliana M., mãe da Alice, 6a** ⭐⭐⭐⭐⭐
> *"Meu neto me fez um cartão que está na estante até hoje."* — **Seu Carlos, avô do Miguel, 4a** ⭐⭐⭐⭐⭐
> Selo: `Mais de 1.200 kits encantados | 4.9/5 no Instagram` | CTA: `Quero garantir um presente que encanta →`

### 4.5 Garantia
**Título:** Presente sem risco de errar
**🎁 Troca Garantida** 7 dias | **🚚 Entrega até 11/10** pedidos até 09/10 com rastreio | **💌 Encantamento Garantido** defeito troca na hora

### 4.6 CTA Final
> **Neste Dia das Crianças, dê um mundo em branco para ela colorir.**
> Lote promocional acabando e entrega garantida até breve. Garanta o seu enquanto dá tempo de escrever um lindo cartão.
> **CTA:** `Garantir meu Kit com Desconto Agora` | `Compra segura • 6x s/ juros • Embalagem grátis`

### 4.7 Microcopy & Selos
CTAs: `Quero ver os kits` / `Garantir meu kit com desconto` / `Quero este kit`
Badges: `🎁 Edição Limitada` `✨ Embalagem Grátis` `🚚 Entrega até 11/10` `🏆 Mais Queridinho` `💛 1.200 Famílias`
Urgência: `Lote: 80 unid. com este preço` `Peça até 09/10` `Frete c/ desconto próximos 24 pedidos`
Frete bar: `Frete c/ desconto + Embalagem Grátis acima de R$149,90`

### 4.8 FAQ (8 perguntas prontas)
1. **Até quando comprar p/ chegar até 12/10?** Até 09/10 envia em 24h com rastreio. Grande SP garantido até 11/10.
2. **Já vem embalado?** Sim! Caixa com laço + cartão em branco. Podemos escrever por você no checkout.
3. **Qual kit para qual idade?** Rabisco 3-5a, Pequeno Artista/Mundo 5-10a (mais versáteis). Dúvida? Whats 1min.
4. **Qualidade? Mancha?** Marcas confiáveis, laváveis/at tóxicas, papel 90g. Pode criar tranquila.
5. **Troca?** 7 dias após receber, chama no Whats, resolvemos com carinho.
6. **Frete/parcelas?** Até 6x s/ juros, frete por CEP, desconto+embalagem grátis >R$149,90. Retirada grátis 4h.
7. **Retirada na loja?** Sim, opção no checkout. Avísamos no Whats quando pronto. [Endereço + Horário]
8. **Kit personalizado?** Chama no Whats e montamos do seu jeitinho no preço da campanha.

+ Legenda anúncio: `Troque o "mais um brinquedo" por "olha o que EU FIZ, mamãe!" 🎨 Kits prontos p/ presentear, entrega garantida. Lote 40% OFF. Link bio!`
+ Abandono Whats: `Oi! Seu Kit [Nome] tá reservadinho com embalagem grátis e entrega até 11/10. Quer ajuda p/ finalizar? 1 minutinho 💛`

---

## 5. KITS & PRECIFICAÇÃO (Ancoragem)

| Kit | Nome | Idade | Inclui | Frase | Preço | Selo |
|-----|------|-------|--------|-------|-------|------|
| 1 | **Rabisco Mágico** | 3-5a | Caderno A5 capa dura + 12 Lápis Supersoft + 10 Adesivos | *O primeiro kit a gente nunca esquece.* | **R$79,90** | `IDEAL P/ COMEÇAR` |
| 2 | **Pequeno Artista** ⭐ HERÓI | 5-8a | A5 + 12 Lápis + 12 Canetinhas laváveis + Adesivos Premium | *Cor, traço e imaginação sem fim.* | **R$129,90** (De R$189) | `★ MAIS VENDIDO` |
| 3 | **Mundo de Cores** | 6-10a | A4 + 24 Lápis + 12 Canetinhas + Giz + Adesivos + Estojo | *Um ateliê completinho pra levar.* | **R$189,90** | `MAIS COMPLETO` |
| 4 | **Sonho de Mochila** | 4-10a | Mochila + A5 + Kit Pequeno Artista + Adesivos Extras | *Abre a mochila, abre um mundo.* | **R$259,90** (De R$329) | `PRESENTE UAU` |

Ordem vitrine: Mini (isca) | Premium (destaque escala 1.05) | Super Box (âncora). Faixa urgência: `🎨 Lote Especial: Apenas 80 kits com embalagem limitada e frete c/ desconto.`

---

## 6. FORMATOS, TOKENS & HANDOFF DEV

### 6.1 Breakpoints & Grid
```
--bp-sm: 360px (4 cols, gutter 16, margin 16)
--bp-md: 768px (8 cols, gutter 24, margin 24)
--bp-lg: 1024px (12 cols, gutter 24, margin 32, max 1200 centered)
--bp-xl: 1280px (max 1280)
```

### 6.2 Dimensões Assets
| Elemento | Formato | Dimensão | Peso |
|----------|---------|----------|------|
| Hero lifestyle | WebP+JPG | 1080x1080 1:1 | <120KB eager |
| Card kit | WebP | 800x800 1:1 | <80KB |
| Flatlay aberto | WebP | 1200x900 4:3 | <150KB |
| UGC | WebP | 600x600 | <60KB |
| Vídeo unboxing | MP4 H264 | 720x1280 9:16 | <2.5MB 15s autoplay muted |

### 6.3 CSS Tokens (copiar p/ tailwind.config.js)
```css
:root {
  --color-primary: #FF5A5F; --color-primary-hover: #E14A4F;
  --color-secondary: #00C2D1; --color-secondary-dark: #0A8A94;
  --color-accent: #FFC93C; --color-accent-hover: #FFD96B;
  --color-bg: #FFF9F0; --color-bg-alt: #FFF0DC;
  --color-text: #2D2A26; --color-text-muted: #8A8886;
  --font-display: 'Fredoka', sans-serif; --font-body: 'Nunito Sans', sans-serif; --font-label: 'Poppins', sans-serif;
  --radius-xs: 12px; --radius-md: 16px; --radius-lg: 24px; --radius-xl: 32px; --radius-pill: 999px;
  --shadow-sm: 0 2px 8px rgba(45,42,38,0.06); --shadow-md: 0 8px 24px rgba(45,42,38,0.10); --shadow-lg: 0 16px 40px rgba(45,42,38,0.14);
  --shadow-sticker: 0 4px 20px rgba(45,42,38,0.12), 0 0 0 6px #fff;
  --space-section: 120px; --border-card: 1px solid rgba(45,42,38,0.08);
}
```
**Componentes:**
- Botão Primário: `bg #FFC93C, color #2D2A26, Poppins 700 18px, p 18x32, radius 999, shadow-md, hover #FFD96B + translateY(-2px)`
- Card Produto: `bg #fff, radius 24, border, shadow-sm, p24, hover shadow-md + translateY(-4px) 300ms`
- Badge: `bg #FF5A5F, color #fff, Poppins 700 12px uppercase, p 6x12, radius 999, rotate -1.5deg`

### 6.4 Interações
- Header sombra após 80px scroll, top bar some ao descer/volta ao subir
- Carrossel Swiper/Embla snap-center, freeMode mobile, sem autoplay, dots+drag, card meio scale 1.02
- Scroll reveal fade-up 200ms uma vez (IntersectionObserver)
- CTA pulso sutil box-shadow a cada 4s
- Drawer carrinho slide-in direita / bottom sheet mobile com order bump `Embalagem Premium + Cartão +R$9,90`
- Contador regressivo real `Faltam 2d 14h 32m p/ entrega até 12/out`

---

## 7. CONVERSÃO, MÉTRICAS & CHECKLIST

### 7.1 Gatilhos Obrigatórios
Ancoragem `De R$149 por R$89`, Prova social `1.847` + UGC + `Compra Verificada`, Escassez barra estoque + corte `até 06/out`, Bônus `Embalagem+Cartão GRÁTIS R$19,90`, Garantia 7 dias, Popup `Maria de SP comprou há 3min` (máx 3x/sessão)

### 7.2 Eventos Analytics (GTM → GA4 + Pixel)
`page_view/ViewContent`, `view_item_list` (vitrine 50%), `view_item` (card 1s), `select_item`, `lead_cep`, `add_to_cart/AddToCart` (abre drawer), `view_cart`, `add_bump`, `begin_checkout/InitiateCheckout`, `cta_click` (hero/sticky/card/final), `scroll_depth` 25/50/75/90, `faq_expand`, `video_play` 25/50/75/100, `purchase` (checkout) — todos com `kit_name, price, source` + UTM `utm_source=instagram&utm_medium=cpc&utm_campaign=dia_criancas_2026`

### 7.3 Checklist Mobile (80% tráfego)
- [ ] Thumb zone CTAs base/centro, sticky bar 72px bottom com safe-area, só após 50% scroll
- [ ] CTA 48-56px full-width <768px, toque 48x48, espaçamento 12px
- [ ] LCP <2.5s, weight <1.8MB, Lighthouse >92, JS <150KB, WebP lazy exceto hero, font-display swap, 2 pesos
- [ ] CEP inputmode numeric + autofill, contraste AA 4.5:1, parágrafos 65ch
- [ ] Sem popup entrada mobile, exit-intent só desktop 30s, Whats 56x56 canto dir 16px acima sticky
- [ ] Testar Moto G + iPhone SE real, CLS <0.1, INP <200ms
- [ ] Checkout não na LP — link p/ Shopify/Nuvemshop/Yampi nova aba, Pix + 12x destacado

### 7.4 Aplicação por Seção
| Seção | Fundo | Destaque |
|-------|-------|----------|
| Hero | Creme + blob Areia + dot grid | Título Grafite 1 palavra Coral + Botão Amarelo + selo Turquesa |
| Benefícios | Branco | Ícone 64px fundo Areia |
| Kits | Areia `#FFF0DC` | Cards brancos radius lg |
| Prova Social | Branco + confete | Estrelas amarelo |
| FAQ/Garantia | Creme | Acordeão radius md + selo tracejado doodle |
| CTA Final | Grafite `#2D2A26` | Texto creme + Botão Amarelo |

---

## 8. PERGUNTAS RÁPIDAS PARA VOCÊ

Para fechar a spec e já gerar código (com e sem `deep_harness`), preciso de 5 respostas rápidas:

**1. Nome e identidade da papelaria?**
Mantemos `Papel & Magia` ou você já tem nome / logo / cores existentes que devo respeitar?

**2. Quantos kits reais e ticket?**
Sugeri 4 kits (R$79 a R$259). Você quer 3 ou 4? Qual margem real? Tem mochila no mix ou só papelaria?

**3. Entrega e cidade-base?**
Qual cidade/estado para calcular promessa `entrega até 11/10`? Vai oferecer retirada na loja? Correios ou transportadora? Data de corte real?

**4. Checkout/plataforma?**
Onde vende hoje? Nuvemshop / Shopify / Yampi / WhatsApp / link de pagamento? Isso define se o CTA abre drawer ou vai direto p/ checkout.

**5. Tráfego e tom?**
Vai rodar mais Instagram Ads (precisa visual UAU) ou Google (precisa SEO/preço)? Prefere tom **A-emocional**, **B-racional** ou **C-lúdico** para o hero? E paleta **A vibrante** ou **B pastel**?

> Me responda tipo: `1- Papel & Magia ok / 2- 3 kits sem mochila / 3- SP capital, corte 08/10 / 4- Nuvemshop / 5- Insta + tom A + paleta A` — que eu já gero as 2 versões da landing (com harness e sem) para comparar.

---

**Próximos passos sugeridos:**
- Validar moodboard Figma (6 refs) com cliente antes do layout
- Gerar HTML/Tailwind navegável (mobile-first) nas 2 abordagens: `deep_harness` (orquestrado) vs `opencode` direto
- A/B teste: Hero com/sem preço + cor CTA

*Arquivos gerados por squad de 3 agentes especialistas — pronto para handoff Figma + Dev.*

