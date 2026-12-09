"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getTrilha } from "@/lib/trilhas";

// Quem chegou a uma ferramenta por uma trilha (link com ?de=<trilha>) vê o atalho "Voltar à trilha". Sem o parâmetro, não aparece nada.
export default function VoltarTrilha() {
  const [t, setT] = useState<{ id: string; titulo: string } | null>(null);
  useEffect(() => {
    try {
      const id = new URLSearchParams(window.location.search).get("de") || "";
      const tr = getTrilha(id);
      if (tr) setT({ id: tr.id, titulo: tr.titulo });
    } catch {}
  }, []);
  if (!t) return null;
  return <p className="crumb"><Link href={`/comecar/${t.id}`}>← Voltar à trilha: {t.titulo}</Link></p>;
}
