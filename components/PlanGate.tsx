"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/usePlan";
import { loginHref } from "./PlanCtas";
import { PRIMEIROS_CRIADORES } from "@/lib/primeirosCriadores";
import { medir } from "@/lib/medicao";

// Mostra a ferramenta só para quem tem o plano Criador. Quem não tem vê um aviso com o caminho para assinar.
// A trava é feita na tela (as ferramentas rodam no navegador), como nas vozes do Texto em áudio.
export default function PlanGate({ children, priceLabel }: { children: ReactNode; priceLabel?: string }) {
  const a = useAuth();
  const path = usePathname();
  const ferramenta = path?.split("/").filter(Boolean).pop() ?? "";
  const medido = useRef(false);
  const bloqueado = a.plan !== "pro" && a.state !== "loading";
  useEffect(() => {
    if (bloqueado && !medido.current) {
      medido.current = true;
      medir("paywall_exibido", { ferramenta, logado: a.logged });
    }
  }, [bloqueado, ferramenta, a.logged]);

  if (a.plan === "pro") return <>{children}</>;
  if (a.state === "loading") return <p className="note">Carregando…</p>;
  // Sem login: o primeiro botão leva para entrar ou criar a conta; o segundo mostra o plano.
  if (!a.logged) {
    return (
      <div className="tool" style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 24 }}>Entre ou crie a sua conta para usar esta ferramenta.</h2>
        <p className="note" style={{ marginTop: 8 }}>Esta ferramenta faz parte do plano Criador{priceLabel ? ` (${priceLabel})` : ""}, que libera todas as ferramentas e todas as vozes do Texto em áudio. Primeiro entre (ou crie uma conta grátis); depois você assina em um minuto.</p>
        <p style={{ marginTop: 20, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <a className="btn go" href={loginHref(path)}>Entrar ou criar conta</a>
          <a className="btn ghost" href="/planos" onClick={() => medir("clique_ver_planos", { origem: "paywall", ferramenta })}>Ver os planos</a>
        </p>
        <p className="note" style={{ marginTop: 16 }}>
          Estamos procurando os <a href="/primeiros-criadores">primeiros criadores</a> do Sauim: quem for escolhido usa o plano Criador grátis por {PRIMEIROS_CRIADORES.diasGratis} dias.
        </p>
      </div>
    );
  }
  return (
    <div className="tool" style={{ textAlign: "center" }}>
      <h2 style={{ fontSize: 24 }}>Esta ferramenta faz parte do plano Criador.</h2>
      <p className="note" style={{ marginTop: 8 }}>O plano Criador{priceLabel ? ` (${priceLabel})` : ""} libera todas as ferramentas e todas as vozes do Texto em áudio.</p>
      <p style={{ marginTop: 20, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <a className="btn go" href="/conta" onClick={() => medir("clique_assinar", { origem: "paywall", ferramenta })}>Assinar o plano Criador</a>
        <a className="btn ghost" href="/planos" onClick={() => medir("clique_ver_planos", { origem: "paywall", ferramenta })}>Ver os planos</a>
      </p>
      <p className="note" style={{ marginTop: 16 }}>
        Ou candidate-se a uma das {PRIMEIROS_CRIADORES.vagas} vagas de <a href="/primeiros-criadores">primeiros criadores</a>: quem for escolhido usa o Criador grátis por {PRIMEIROS_CRIADORES.diasGratis} dias.
      </p>
    </div>
  );
}
