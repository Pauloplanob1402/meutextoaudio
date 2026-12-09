"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/usePlan";

export type PassoView = { titulo: string; texto: string; href: string; ferramenta: string; free: boolean; extra?: { href: string; title: string } };

// Lista de passos da trilha. Os passos feitos ficam salvos só neste aparelho. O primeiro passo ainda não feito vira o "caminho recomendado".
// Link da ferramenta com a marca da trilha de origem (?de=...), para o atalho "Voltar à trilha" na página da ferramenta.
const comTrilha = (href: string, id: string) => (href.startsWith("/ferramentas/") ? `${href}?de=${id}` : href);

export default function TrilhaPassos({ id, passos }: { id: string; passos: PassoView[] }) {
  const [done, setDone] = useState<boolean[]>(() => passos.map(() => false));
  const auth = useAuth();

  useEffect(() => {
    try {
      const j = JSON.parse(localStorage.getItem(`trilha-${id}`) || "[]");
      if (id === "canal-nao-cresce" && j.length === 4) j.unshift(false); // entrou o passo do diagnóstico no começo
      if (Array.isArray(j)) setDone(passos.map((_, i) => j[i] === true));
    } catch {}
  }, [id, passos]);

  function toggle(i: number) {
    const next = done.map((d, k) => (k === i ? !d : d));
    setDone(next);
    try { localStorage.setItem(`trilha-${id}`, JSON.stringify(next)); localStorage.setItem("trilha-ultima", JSON.stringify(id)); } catch {}
  }

  const total = passos.length;
  const feitos = done.filter(Boolean).length;
  const proximo = done.findIndex((d) => !d);
  const precisaPlano = auth.state === "ready" && auth.plan !== "pro";

  return (
    <>
      <div className="tr-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={feitos} aria-label="Passos feitos">
        <div className="tr-bar-fill" style={{ width: `${(feitos / total) * 100}%` }} />
      </div>
      <p className="tr-count">{feitos === total ? "Trilha completa. Parabéns pelo caminho!" : `${feitos} de ${total} passos feitos`}</p>

      <ol className="tr-list">
        {passos.map((p, i) => (
          <li key={p.titulo} className={`tr-item${done[i] ? " done" : ""}${i === proximo ? " next" : ""}`}>
            <span className="tr-n" aria-hidden="true">{done[i] ? "✓" : i + 1}</span>
            <div>
              {i === proximo && <span className="sa-chip dark">Comece por aqui</span>}
              <h2>{p.titulo}</h2>
              <p>{p.texto}</p>
              <div className="tr-acts">
                <Link className={`btn ${i === proximo ? "go" : "ghost"}`} href={comTrilha(p.href, id)}>Abrir {p.ferramenta}</Link>
                <span className="tr-tag">{p.free ? "Grátis" : precisaPlano ? "Plano Criador" : ""}</span>
              </div>
              {p.extra && <p className="count" style={{ marginTop: 10 }}>Também ajuda: <Link className="link" href={comTrilha(p.extra.href, id)}>{p.extra.title}</Link></p>}
              <label className="tr-check"><input type="checkbox" checked={done[i]} onChange={() => toggle(i)} /> <span>Já fiz este passo</span></label>
            </div>
          </li>
        ))}
      </ol>

      {precisaPlano && (
        <div className="tr-plano">
          <p><b>Como funciona:</b> os passos marcados como grátis você usa agora. Os outros fazem parte do plano Criador, que libera todas as ferramentas.</p>
          <p style={{ marginTop: 12 }}><Link className="btn ghost" href="/conta">Ver o plano Criador</Link></p>
        </div>
      )}
    </>
  );
}
