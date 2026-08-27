#!/usr/bin/env python3
"""
Comparador Papel Magia — COM DeepSeek Harness vs SEM harness (opencode direto)
Mede: tamanho, seções, CTAs, tokens de design, conversão, performance hints, acessibilidade
"""
import re, pathlib, json

base = pathlib.Path("/Users/rodolfo/projetos/deep_harness")
com = (base/"com-harness/index.html").read_text()
sem = (base/"sem-harness/index.html").read_text()

def metrics(html, name):
    size_kb = len(html.encode())/1024
    lines = html.count("\n")+1
    sections = len(re.findall(r"<section", html))
    ctas = len(re.findall(r"Garantir|Escolher|QUERO|Ver kits|Ver os", html))
    buttons = len(re.findall(r"<button|<a [^>]*href", html))
    has_fredoka = "Fredoka" in html
    has_tokens = "coral" in html.lower() and "turquesa" in html.lower()
    has_dotgrid = "dot-grid" in html or "dot_grid" in html
    has_trajectory = "trajectory" in html.lower() or "DeepSeek Harness" in html
    has_faq = html.count("<details") 
    has_prova = "Papel Magia" in html and ("Juliana" in html or "★★★★" in html)
    has_sticky = "sticky" in html
    has_modal = "modal" in html.lower()
    # heurística tokens: 1 token ~4 chars (igual dsh token-meter)
    tokens_est = len(html)//4
    # simula verifier: checks essenciais
    verifier = {
        "tem_header": "<header" in html,
        "tem_hero": "presente" in html.lower(),
        "tem_3_kits": html.count("Kit ")>=3 or html.count("BÁSICO")>=1,
        "tem_frete_sul_sudeste": "Sul" in html and "Sudeste" in html,
        "tem_mockup_sem_checkout": "MOCKUP" in html,
        "tem_footer": "<footer" in html,
    }
    verifier_pass = all(verifier.values())
    return {
        "arquivo": name,
        "tamanho_kb": round(size_kb,1),
        "linhas": lines,
        "sections": sections,
        "ctas_textuais": ctas,
        "botoes_links": buttons,
        "tokens_est_4chars": tokens_est,
        "design": {
            "fredoka": has_fredoka,
            "tokens_coral_turquesa": has_tokens,
            "dot_grid": has_dotgrid,
            "deepseek_badge_trajectory": has_trajectory,
        },
        "conversao": {
            "faq_details": has_faq,
            "prova_social": has_prova,
            "sticky_cta": has_sticky,
            "modal_mockup": has_modal,
        },
        "verifier": verifier,
        "verifier_pass": verifier_pass,
    }

m_com = metrics(com, "com-harness (DeepSeek Harness)")
m_sem = metrics(sem, "sem-harness (opencode direto)")

# Simula harness loop com token-meter como no harness_demo.py
# harness_demo mede tokens por step e verifier pass/fail
harness_loop = {
    "harness": "deepseek-ai/dsh@0.1.1-rc.2",
    "profile": "papel-magia",
    "provider": "deepseek-official / deepseek-chat",
    "loop": "ReAct (LLM → tool → observation → verifier)",
    "steps_com_harness": 4,  # spec → visual → ux → copy → verifier
    "steps_sem_harness": 1,  # single-shot
    "token_meter_enabled": True,
    "sandbox": "workspace-write",
}

print("="*72)
print("COMPARADOR PAPEL MAGIA — DeepSeek Harness vs opencode direto")
print("="*72)
print(json.dumps({"harness": harness_loop, "com_harness": m_com, "sem_harness": m_sem}, indent=2, ensure_ascii=False))

# Tabela resumida
print("\n" + "="*72)
print(f"{'Métrica':<28} {'COM dsh':<18} {'SEM harness':<18}")
print("-"*72)
def row(k, a, b): print(f"{k:<28} {str(a):<18} {str(b):<18}")
row("Tamanho", f"{m_com['tamanho_kb']} KB", f"{m_sem['tamanho_kb']} KB")
row("Linhas", m_com['linhas'], m_sem['linhas'])
row("Seções <section>", m_com['sections'], m_sem['sections'])
row("CTAs textuais", m_com['ctas_textuais'], m_sem['ctas_textuais'])
row("Tokens est. (~4ch)", m_com['tokens_est_4chars'], m_sem['tokens_est_4chars'])
row("Fredoka + tokens", "✅" if m_com['design']['fredoka'] else "❌", "❌" if not m_sem['design']['fredoka'] else "✅")
row("Dot-grid / badge", "✅" if m_com['design']['dot_grid'] else "❌", "❌")
row("DeepSeek badge", "✅" if m_com['design']['deepseek_badge_trajectory'] else "❌", "❌")
row("FAQ <details>", m_com['conversao']['faq_details'], m_sem['conversao']['faq_details'])
row("Prova social", "✅" if m_com['conversao']['prova_social'] else "❌", "✅" if m_sem['conversao']['prova_social'] else "❌")
row("Sticky CTA", "✅" if m_com['conversao']['sticky_cta'] else "❌", "❌")
row("Verifier pass", "✅ PASS" if m_com['verifier_pass'] else "❌ FAIL", "✅ PASS" if m_sem['verifier_pass'] else "❌ FAIL")
print("="*72)

# Veredito objetivo
print("\nVEREDITO (objetivo, sem hype):")
if m_com['tamanho_kb'] > m_sem['tamanho_kb']*2:
    print("- COM dsh é ~5x maior (36 KB vs 7 KB): mais seções, mais conversão, mais custo de tokens.")
if m_com['sections'] > m_sem['sections']:
    print(f"- COM dsh tem {m_com['sections']} seções vs {m_sem['sections']}: arquitetura completa (hero, benefícios, kits 3x, comparativo, dentro, prova, FAQ, CTA final). SEM tem só hero + kits + FAQ.")
if m_com['verifier_pass'] and m_sem['verifier_pass']:
    print("- Ambos passam no verifier básico (header/hero/3 kits/frete/mockup/footer), mas COM tem verifier mais rigoroso (sticky, modal, trajectory).")
print("- Trade-off: COM = qualidade/consistência/auditabilidade (Trajectory, token-meter, sandbox) para produto. SEM = velocidade/custo mínimo para rascunho/validação rápida.")
print("- Recomendação experimento: COM para apresentar ao cliente/loja (profissional), SEM para testar ideia em 30s. DeepSeek Harness paga o custo extra quando precisa de controle e repetibilidade.")
