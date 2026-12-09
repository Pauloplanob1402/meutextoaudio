"use client";
// "Continue de onde parou": só aparece para quem já marcou um passo ou guardou um experimento. Lê apenas o que está no aparelho.
import Link from "next/link";
import { useEffect, useState } from "react";
import { resolvePasso, TRILHAS } from "@/lib/trilhas";

type Item = { titulo: string; texto: string; href: string; botao: string };
const ler = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };

export default function Continuar() {
  const [itens, setItens] = useState<Item[]>([]);
  useEffect(() => {
    const lista: Item[] = [];
    const ultima = ler("trilha-ultima");
    for (const t of [...TRILHAS].sort((a, b) => Number(b.id === ultima) - Number(a.id === ultima))) {
      const j = ler(`trilha-${t.id}`);
      if (!Array.isArray(j)) continue;
      if (t.id === "canal-nao-cresce" && j.length === 4) j.unshift(false);
      const i = t.passos.findIndex((_, n) => j[n] !== true);
      const r = i >= 0 && j.includes(true) ? resolvePasso(t.passos[i].slug) : null;
      if (!r) continue;
      lista.push({ titulo: t.passos[i].titulo, texto: `Passo ${i + 1} de ${t.passos.length}: ${t.porta}`, href: r.href.startsWith("/ferramentas/") ? `${r.href}?de=${t.id}` : r.href, botao: `Abrir ${r.title}` });
      break;
    }
    const exp = ler("diagnostico-canal");
    if (Array.isArray(exp) && exp[0]?.teste) lista.push({ titulo: "Seu experimento", texto: `${exp[0].teste} Medir: ${exp[0].medir}.`, href: "/ferramentas/diagnostico-do-canal", botao: "Ver o experimento" });
    setItens(lista);
  }, []);

  if (!itens.length) return null;
  return (
    <section className="tr" aria-label="Continue de onde parou">
      <h2>Continue de onde parou</h2>
      {itens.map((x) => (
        <div key={x.href} style={{ margin: "14px 0" }}>
          <b>{x.titulo}</b>
          <p className="note">{x.texto}</p>
          <Link className="btn go" href={x.href}>{x.botao}</Link>
        </div>
      ))}
    </section>
  );
}
