"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, usePlan } from "@/lib/usePlan";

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
      <a className="sa-cta sa-cta-free" href={href}>Começar grátis</a>
      <Link className="sa-cta sa-cta-sub" href="/conta">Assinar</Link>
    </div>
  );
}

// Botão do cartão Grátis, na seção de planos. Na página /planos o destino é "/#texto-audio".
export function FreeCardCta({ href = "#texto-audio" }: { href?: string }) {
  const plan = usePlan();
  if (plan === "pro") return <a className="btn ghost" href={href}>Usar o Texto em áudio</a>;
  return <a className="btn ghost" href={href}>Começar grátis</a>;
}

// Botão do cartão Criador: quem já assina vê que o plano está ativo.
export function ProCardCta() {
  const plan = usePlan();
  if (plan === "pro") return <Link className="btn" href="/conta">Você está no plano Criador ✓</Link>;
  return <Link className="btn" href="/conta">Assinar o plano Criador</Link>;
}

// Botão do plano anual: abre a conta já com o anual escolhido.
export function ProAnnualCta({ label }: { label: string }) {
  const plan = usePlan();
  if (plan === "pro") return <Link className="btn" href="/conta">Você está no plano Criador ✓</Link>;
  return <Link className="btn" href="/conta?plano=anual">{label}</Link>;
}
