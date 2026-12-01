"use client";
import Link from "next/link";
import { BETA_TOOLS } from "@/lib/talentos";

// Cartões leves das ferramentas em teste: "Testar" abre a ferramenta; "Quero ajudar" escolhe a ferramenta no formulário.
export default function BetaCards() {
  function help(slug: string) {
    window.dispatchEvent(new CustomEvent("sauim-ajuda", { detail: slug }));
    document.getElementById("ajudar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <div className="cx-cards">
      {BETA_TOOLS.map((t) => (
        <article key={t.slug} className="cx-card">
          <span className="cx-tag">Em teste</span>
          <h3>{t.title}</h3>
          <p>{t.short}</p>
          <div className="cx-actions">
            <Link className="btn ghost" href={`/ferramentas/${t.slug}`}>Testar</Link>
            <button className="btn go" type="button" onClick={() => help(t.slug)}>Quero ajudar</button>
          </div>
        </article>
      ))}
    </div>
  );
}
