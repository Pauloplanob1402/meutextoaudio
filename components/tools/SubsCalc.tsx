"use client";
import { useState } from "react";
import { lerNumero } from "@/lib/roteiro";
import { useStored } from "./ui";

const pct = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + "%";
const int = (n: number) => n.toLocaleString("pt-BR");

export default function SubsCalc() {
  const [hist, setHist] = useStored<{ views: number; subs: number; data: string }[]>("taxa-inscritos", []);
  const [views, setViews] = useState("");
  const [subs, setSubs] = useState("");
  const [meta, setMeta] = useState("");
  const v = lerNumero(views), s = lerNumero(subs), m = lerNumero(meta);
  const ok = v > 0 && subs.trim() !== "" && s <= v;
  const campo = (id: string, rotulo: string, valor: string, set: (x: string) => void) => (
    <div className="field"><label htmlFor={id}>{rotulo}</label><input id={id} type="text" inputMode="numeric" value={valor} onChange={(e) => set(e.target.value)} /></div>
  );

  return (
    <div className="tool">
      {campo("sc-v", "Views do vídeo ou do período", views, setViews)}
      {campo("sc-s", "Inscritos que ele trouxe", subs, setSubs)}
      {v > 0 && s > v && <p className="note">Os inscritos passaram das views. Confira os números no Studio.</p>}
      {ok && (
        <>
          <p role="status"><b>{pct((s / v) * 100)} das views viraram inscritos.</b> Compare com o seu próprio histórico.</p>
          <div className="rrow"><button className="btn go" type="button" onClick={() => setHist([...hist, { views: v, subs: s, data: new Date().toLocaleDateString("pt-BR") }].slice(-20))}>Adicionar ao histórico</button></div>
          {s > 0 && campo("sc-m", "Meta: quantos inscritos quer ganhar?", meta, setMeta)}
          {s > 0 && m > 0 && <p>Nessa taxa, seriam cerca de <b>{int(Math.ceil((m * v) / s))} views</b>. É uma estimativa.</p>}
        </>
      )}
      {hist.length > 0 && (
        <div className="field">
          <span>Seu histórico (só neste aparelho)</span>
          <ul>{hist.slice().reverse().map((r, i) => <li key={i}>{r.data}: {pct((r.subs / r.views) * 100)} ({int(r.subs)} em {int(r.views)} views)</li>)}</ul>
          <button className="btn ghost" type="button" onClick={() => setHist([])}>Limpar o histórico</button>
        </div>
      )}
    </div>
  );
}
