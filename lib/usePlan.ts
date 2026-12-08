"use client";
import { useEffect, useState } from "react";

type Info = { plan: "free" | "pro"; logged: boolean };

// Pergunta o plano uma vez por visita e reaproveita a resposta em todos os botões da página.
let pending: Promise<Info> | null = null;
function fetchInfo() {
  pending ??= fetch("/api/plano", { cache: "no-store" })
    .then((r) => r.json())
    .then((j): Info => ({ plan: j.plan === "pro" ? "pro" : "free", logged: j.logged === true || j.plan === "pro" }))
    .catch((): Info => ({ plan: "free", logged: false }));
  return pending;
}

// "loading" e "free" mostram o texto padrão; "pro" mostra o aviso de plano ativo.
export function usePlan(): "loading" | "free" | "pro" {
  const a = useAuth();
  return a.state === "loading" ? "loading" : a.plan;
}

// Plano e login juntos: "logged" é verdadeiro só para quem entrou na conta (grátis ou Criador).
export function useAuth(): { state: "loading" | "ready"; plan: "free" | "pro"; logged: boolean } {
  const [info, setInfo] = useState<Info | null>(null);
  useEffect(() => { fetchInfo().then(setInfo); }, []);
  return info ? { state: "ready", ...info } : { state: "loading", plan: "free", logged: false };
}
