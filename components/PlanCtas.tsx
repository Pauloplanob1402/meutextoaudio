"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, usePlan } from "@/lib/usePlan";
import { medir } from "@/lib/medicao";

// Endereço do login que volta para a página onde a pessoa estava.
export function loginHref(path: string | null) {
  const p = !path || path.startsWith("/login") || path.startsWith("/auth") ? "/conta" : path;
  return `/login?next=${encodeURIComponent(p)}`;
}

// Botões do topo. Quem não entrou vê "Entrar" e (no celular) "Assinar"; no computador, "Entrar" e "Começar grátis".
// Quem entrou sem plano vê "Assinar"; quem assina vê "Plano Criador ativo". Enquanto o site confere o login, os botões ficam
// invisíveis (ocupam o lugar, sem pular a tela e sem mostrar "Entrar" por um instante para quem já entrou).
export function HeaderCta({ href }: { href: string }) {
  const a = useAuth();
  const path = usePathname();
  if (a.plan === "pro") return <Link className="sa-cta" href="/conta">Plano Criador ativo ✓</Link>;
  return (
    <div className="sa-auth" style={a.state === "loading" ? { visibility: "hidden" } : undefined} aria-hidden={a.state === "loading" ? true : undefined}>
      {!a.logged && <Link className="sa-cta sa-cta-ghost" href={loginHref(path)}>Entrar</Link>}
      <a className="sa-cta sa-cta-free" href={href} onClick={() => medir("comecar_gratis", { origem: "topo" })}>Começar grátis</a>
      <Link className="sa-cta sa-cta-sub" href="/conta" onClick={() => medir("clique_assinar", { origem: "topo" })}>Assinar</Link>
    </div>
  );
}

// Botão do cartão Grátis, na seção de planos. Na página /planos o destino é "/#texto-audio".
export function FreeCardCta({ href = "#texto-audio", origem = "home" }: { href?: string; origem?: string }) {
  const plan = usePlan();
  if (plan === "pro") return <a className="btn ghost" href={href}>Usar o Texto em áudio</a>;
  return <a className="btn ghost" href={href} onClick={() => medir("comecar_gratis", { origem })}>Começar grátis</a>;
}

// CTA principal da home ("Gerar narração grátis"), com medição do clique.
export function HeroCta({ origem }: { origem: string }) {
  return (
    <a className="btn go" href="#texto-audio" onClick={() => medir("cta_principal_home", { origem })}>
      Gerar narração grátis
    </a>
  );
}

// Botão do cartão Criador: quem já assina vê que o plano está ativo.
export function ProCardCta({ origem = "home" }: { origem?: string }) {
  const plan = usePlan();
  if (plan === "pro") return <Link className="btn" href="/conta">Você está no plano Criador ✓</Link>;
  return <Link className="btn" href="/conta" onClick={() => medir("clique_assinar", { origem, periodo: "mensal" })}>Assinar o plano Criador</Link>;
}

// Botão do plano anual: abre a conta já com o anual escolhido.
export function ProAnnualCta({ label, origem = "home" }: { label: string; origem?: string }) {
  const plan = usePlan();
  if (plan === "pro") return <Link className="btn" href="/conta">Você está no plano Criador ✓</Link>;
  return <Link className="btn" href="/conta?plano=anual" onClick={() => medir("clique_assinar", { origem, periodo: "anual" })}>{label}</Link>;
}
