"use client";
import Link from "next/link";
import { useState } from "react";
import { GROUPS, EXTRA_TOOLS as TOOLS, type GroupId } from "@/lib/tools";
import { GROUP_LABEL } from "@/lib/brand";

// Grade das ferramentas extras com filtro por categoria. Cada cartão abre a ferramenta de verdade.
export default function Arsenal() {
  const [cat, setCat] = useState<GroupId | "todas">("todas");
  const [open, setOpen] = useState(false);
  const list = TOOLS.map((t, i) => ({ ...t, n: i + 1 })).filter((t) => cat === "todas" || t.group === cat);
  return (
    <>
      <div className="sa-tabs" role="group" aria-label="Filtrar ferramentas">
        <button type="button" className={cat === "todas" ? "on" : ""} aria-pressed={cat === "todas"} onClick={() => setCat("todas")}>Todas as extras ({TOOLS.length})</button>
        {GROUPS.filter((g) => TOOLS.some((t) => t.group === g.id)).map((g) => (
          <button key={g.id} type="button" className={cat === g.id ? "on" : ""} aria-pressed={cat === g.id} onClick={() => setCat(g.id)}>
            {GROUP_LABEL[g.id]} ({TOOLS.filter((t) => t.group === g.id).length})
          </button>
        ))}
      </div>
      {/* os 6 primeiros ficam à vista; os outros ficam na página (para busca e leitores de tela), só escondidos até o toque em "Ver todas" */}
      <div className={"sa-grid" + (cat === "todas" && !open ? " sa-collapsed" : "")}>
        {list.map((t) => (
          <Link key={t.slug} className="sa-tool" href={`/ferramentas/${t.slug}`}>
            <div>
              <div className="sa-tool-top"><span className="sa-tool-tags"><span className="sa-chip">{GROUP_LABEL[t.group]}</span><span className={`sa-chip sa-plan-chip ${t.free ? "free" : "pro"}`}>{t.free ? "Grátis" : "Criador"}</span>{t.beta && <span className="sa-chip">beta</span>}</span><span className="sa-num">#{String(t.n).padStart(2, "0")}</span></div>
              <h3>{t.title}</h3>
              <p>{t.short}</p>
            </div>
            <div className="sa-tool-foot"><span>{t.free ? "Grátis para usar" : "Plano Criador"}</span><b>Abrir →</b></div>
          </Link>
        ))}
      </div>
      {cat === "todas" && !open && <div className="sa-more"><button type="button" className="btn ghost" onClick={() => setOpen(true)}>Ver todas as {TOOLS.length} ferramentas extras</button></div>}
    </>
  );
}
