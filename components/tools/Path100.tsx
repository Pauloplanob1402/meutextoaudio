"use client";
import { useEffect, useState } from "react";
import { temSinalSerio } from "@/lib/destravar";
import { blocoDe, mensagemDoSelo, noBloco, SUGESTOES_DE_META } from "@/lib/diario";
import { isoDay, type Posted } from "@/lib/saiuUm";
import { useStored } from "./ui";
import Cuidado from "./Cuidado";

type Dados = { videos: Posted[]; metas: Record<string, string> };

export default function Path100() {
  const [d, setD] = useStored<Dados>("trilha-100", { videos: [], metas: {} });
  const [titulo, setTitulo] = useState("");
  const [meta, setMeta] = useState("");
  const [cuidado, setCuidado] = useState(false);
  const [doSaiuUm, setDoSaiuUm] = useState<Posted[]>([]);

  // Se a pessoa já usa o "Saiu um!", oferece trazer os vídeos de lá (só leitura: o Saiu um! não é alterado).
  useEffect(() => {
    try { const j = JSON.parse(localStorage.getItem("saiu-um") || "[]"); if (Array.isArray(j)) setDoSaiuUm(j.filter((x) => x && typeof x.date === "string")); } catch {}
  }, []);

  const n = d.videos.length;
  const bloco = blocoDe(n);
  const dentro = noBloco(n);
  const marco = Math.floor(n / 5) * 5;
  const metaAtual = d.metas[String(bloco)] || "";

  function registrar() {
    if (temSinalSerio(titulo)) { setTitulo(""); setCuidado(true); return; }
    setD({ ...d, videos: [...d.videos, { id: `${Date.now()}`, date: isoDay(new Date()), title: titulo.trim() }] });
    setTitulo("");
  }
  function guardarMeta(v: string) {
    if (temSinalSerio(v)) { setMeta(""); setCuidado(true); return; }
    setD({ ...d, metas: { ...d.metas, [String(bloco)]: v.trim() } });
    setMeta("");
  }
  const desfazer = () => setD({ ...d, videos: d.videos.slice(0, -1) });
  const trazer = () => setD({ ...d, videos: [...doSaiuUm].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)).map((p) => ({ id: p.id, date: p.date, title: p.title || "" })) });

  if (cuidado) return <Cuidado onVoltar={() => setCuidado(false)} />;

  return (
    <div className="tool">
      <div className="result" style={{ marginTop: 0, paddingTop: 0, borderTop: "none" }}>
        <h2>{n === 0 ? "A sua trilha começa com o primeiro vídeo" : `${Math.min(n, 100)} de 100 vídeos${n > 100 ? ` (e mais ${n - 100} além da meta)` : ""}`}</h2>
        {marco > 0 && <p style={{ fontWeight: 700 }} role="status">{mensagemDoSelo(marco)}</p>}
        <div role="img" aria-label={`Trilha com ${Math.min(n, 100)} de 100 vídeos publicados`} style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4, margin: "14px 0" }}>
          {Array.from({ length: 100 }, (_, i) => {
            const v = d.videos[i];
            const proximo = i === n;
            return (
              <div key={i} title={v ? `Vídeo ${i + 1}${v.title ? `: ${v.title}` : ""}` : `Vídeo ${i + 1}`}
                style={{ aspectRatio: "1", borderRadius: 6, display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800, border: proximo ? "2px solid var(--blue)" : "1px solid var(--line)", background: v ? "#2f7d4f" : "#fff", color: v ? "#fff" : "var(--mute)" }}>
                {v ? "✓" : (i + 1) % 10 === 0 ? i + 1 : ""}
              </div>
            );
          })}
        </div>
        <p className="count">Cada quadrado é um vídeo no ar. O que conta aqui é o que você controla: publicar e aprender, não visualizações.</p>
      </div>

      <div className="field" style={{ marginTop: 18 }}>
        <label htmlFor="t100-t" style={{ font: "700 16px var(--body)" }}>Nome do vídeo que saiu (opcional)</label>
        <input id="t100-t" type="text" maxLength={120} value={titulo} onChange={(e) => setTitulo(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") registrar(); }} />
      </div>
      <p className="row">
        <button className="btn go" type="button" onClick={registrar}>Saiu mais um!</button>
        {n > 0 && <button className="btn ghost" type="button" onClick={desfazer}>Desfazer o último</button>}
      </p>
      {n === 0 && doSaiuUm.length > 0 && (
        <p className="note" style={{ marginTop: 12 }}>Você já registrou {doSaiuUm.length} {doSaiuUm.length === 1 ? "vídeo" : "vídeos"} no Saiu um!. <button className="link" type="button" onClick={trazer}>Trazer para a trilha</button></p>
      )}

      <div className="result">
        <h2>Bloco {bloco} de 10</h2>
        <p className="note">{dentro} de 10 vídeos neste bloco{n >= 100 ? " (trilha completa)" : ""}.</p>
        <div className="field" style={{ marginTop: 10 }}>
          <label htmlFor="t100-m" style={{ font: "700 17px var(--body)" }}>Neste bloco, eu quero aprender a…</label>
          {metaAtual && <p><b>Meta atual:</b> {metaAtual}</p>}
          <div className="speeds" role="group" aria-label="Sugestões de meta">
            {SUGESTOES_DE_META.map((s) => <button key={s} type="button" className={metaAtual === s ? "on" : ""} onClick={() => guardarMeta(s)}>{s}</button>)}
          </div>
          <input id="t100-m" type="text" maxLength={120} value={meta} onChange={(e) => setMeta(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && meta.trim()) guardarMeta(meta); }} placeholder="Ou escreva a sua" />
        </div>
        {n > 0 && dentro === 0 && n < 100 && <p className="note" role="status">Bloco {bloco - 1} completo. Escolha uma meta para o bloco {bloco}.</p>}
        {Object.keys(d.metas).filter((k) => Number(k) < bloco).length > 0 && (
          <details style={{ marginTop: 8 }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>Metas dos blocos anteriores</summary>
            <ul style={{ margin: "8px 0 0", paddingLeft: 20 }}>
              {Object.keys(d.metas).map(Number).filter((k) => k < bloco).sort((x, y) => x - y).map((k) => <li key={k}>Bloco {k}: {d.metas[String(k)]}</li>)}
            </ul>
          </details>
        )}
        <p className="count" style={{ marginTop: 12 }}>Publicar mais vídeos faz cada um ficar melhor: é um bloco de cada vez. Os dados ficam só neste aparelho.</p>
      </div>
    </div>
  );
}
