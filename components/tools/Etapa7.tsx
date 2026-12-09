"use client";
import { useState } from "react";
import { temSinalSerio } from "@/lib/destravar";
import { aparece, chaves, temPromessa } from "@/lib/roteiro";
import Cuidado from "./Cuidado";
import { CopyButton } from "./ui";

export function Gancho15({ text }: { text: string }) {
  const [kw, setKw] = useState("");
  const inicio = text.trim().split(/\s+/).slice(0, 37).join(" "); // 15 s a 150 palavras por minuto
  return (
    <div className="field">
      <label htmlFor="g15">Primeiros 15 segundos: qual é a palavra principal?</label>
      <input id="g15" type="text" value={kw} onChange={(e) => setKw(e.target.value)} />
      {inicio && <ul>{kw.trim() && <li>{aparece(kw.trim(), inicio) ? "A palavra aparece cedo." : "Não achei a palavra no começo."}</li>}<li>{temPromessa(inicio) ? "Há sinal do que a pessoa vai ganhar." : "Não achei o que a pessoa ganha ao assistir."}</li></ul>}
    </div>
  );
}

export function Promessa({ text }: { text: string }) {
  const [titulo, setTitulo] = useState("");
  const p = text.trim().split(/\s+/);
  const meio = p.slice(Math.floor(p.length * 0.2), Math.ceil(p.length * 0.8)).join(" ");
  const k = chaves(titulo);
  const faltam = k.filter((w) => !aparece(w, meio));
  return (
    <div className="field">
      <label htmlFor="prom">O meio cumpre o título? Escreva o título</label>
      <input id="prom" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      {text.trim() && k.length > 0 && <p className="note">{faltam.length ? `Não achei no meio do roteiro: ${faltam.join(", ")}. Confira se a promessa é entregue.` : "As palavras do título aparecem no meio. Confira se a resposta está lá mesmo."}</p>}
    </div>
  );
}

const PONTES = ["Eu também já passei por isso quando", "O que me ajudou foi", "Se você está nesse ponto, saiba que"];
export function Ponte() {
  const [r, setR] = useState(["", "", ""]);
  const [cuidado, setCuidado] = useState(false);
  if (cuidado) return <Cuidado onVoltar={() => setCuidado(false)} />;
  return (
    <details className="field">
      <summary>Ponte de confiança (com a sua própria história)</summary>
      {PONTES.map((f, i) => <div className="field" key={f}><label htmlFor={`pt${i}`}>{f}…</label><input id={`pt${i}`} type="text" value={r[i]} onChange={(e) => { const n = r.map((x, j) => (j === i ? e.target.value : x)); if (temSinalSerio(n.join(" "))) { setR(["", "", ""]); setCuidado(true); } else setR(n); }} /></div>)}
      <CopyButton text={PONTES.map((f, i) => (r[i].trim() ? `${f} ${r[i].trim()}` : "")).filter(Boolean).join("\n")} />
      <p className="note">Use só o que aconteceu de verdade. Nada é salvo.</p>
    </details>
  );
}

export function TesteIdeia() {
  return (
    <details className="field">
      <summary>Teste de ideia em 3 perguntas</summary>
      <ol><li>Alguém contaria isso a um amigo?</li><li>Resolve um problema ou desperta curiosidade?</li><li>Qual é a única coisa que vão lembrar?</li></ol>
    </details>
  );
}
