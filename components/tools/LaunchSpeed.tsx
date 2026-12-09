"use client";
import { useState } from "react";
import { lerNumero } from "@/lib/roteiro";
import { useStored } from "./ui";

type Reg = { nome: string; views: number; inscritos: number };
const pct = (r: Reg) => ((r.views / r.inscritos) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%";

export default function LaunchSpeed() {
  const [hist, setHist] = useStored<Reg[]>("velocidade-lancamento", []);
  const [nome, setNome] = useState("");
  const [views, setViews] = useState("");
  const [inscritos, setInscritos] = useState("");
  const r: Reg = { nome: nome.trim(), views: lerNumero(views), inscritos: lerNumero(inscritos) };
  const ok = views.trim() !== "" && r.inscritos > 0;
  const campo = (id: string, rotulo: string, valor: string, set: (v: string) => void, numero = true) => (
    <div className="field"><label htmlFor={id}>{rotulo}</label><input id={id} type="text" inputMode={numero ? "numeric" : "text"} maxLength={80} value={valor} onChange={(e) => set(e.target.value)} /></div>
  );

  return (
    <div className="tool">
      {campo("vl-n", "Nome do vídeo (opcional)", nome, setNome, false)}
      {campo("vl-v", "Views nas primeiras 24 horas", views, setViews)}
      {campo("vl-i", "Inscritos do canal quando publicou", inscritos, setInscritos)}
      {ok && (
        <>
          <p role="status"><b>{pct(r)}</b>: views em 24 h divididas pelos inscritos. Não quer dizer que essa parte dos inscritos assistiu.</p>
          <div className="rrow"><button className="btn go" type="button" onClick={() => { setHist([...hist, r].slice(-20)); setNome(""); setViews(""); }}>Adicionar ao histórico</button></div>
        </>
      )}
      {hist.length > 0 && (
        <div className="field">
          <span>Sua evolução, do mais novo para o mais antigo</span>
          <ul>{hist.slice().reverse().map((x, i) => <li key={i}>{x.nome || "Vídeo"}: {pct(x)} ({x.views.toLocaleString("pt-BR")} views)</li>)}</ul>
          <button className="btn ghost" type="button" onClick={() => setHist([])}>Limpar o histórico</button>
        </div>
      )}
    </div>
  );
}
