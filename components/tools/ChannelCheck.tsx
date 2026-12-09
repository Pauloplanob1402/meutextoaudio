"use client";
import Link from "next/link";
import { useState } from "react";
import { MUDANCAS, ordenar, SINTOMAS, type Mudou } from "@/lib/diagnosticoCanal";
import { getTool } from "@/lib/tools";
import { useStored } from "./ui";

type Reg = { data: string; sintoma: string; teste: string; medir: string };

export default function ChannelCheck() {
  const [sintoma, setSintoma] = useState("");
  const [desde, setDesde] = useState("");
  const [mudou, setMudou] = useState<Mudou | "">("");
  const [escolha, setEscolha] = useState(0);
  const [hist, setHist] = useStored<Reg[]>("diagnostico-canal", []);
  const s = SINTOMAS.find((x) => x.id === sintoma);
  const lista = s && desde && mudou ? ordenar(s.hipoteses, mudou) : [];
  const e = lista[escolha];
  const salvo = !!e && hist.some((r) => r.teste === e.teste && r.sintoma === s?.nome);

  const pergunta = (titulo: string, opcoes: [string, string][], valor: string, set: (v: string) => void) => (
    <div className="field">
      <span>{titulo}</span>
      <div className="speeds" role="group" aria-label={titulo}>
        {opcoes.map(([id, nome]) => <button key={id} type="button" className={valor === id ? "on" : ""} aria-pressed={valor === id} onClick={() => { set(id); setEscolha(0); }}>{nome}</button>)}
      </div>
    </div>
  );

  return (
    <div className="tool">
      {pergunta("O que mais incomoda hoje?", SINTOMAS.map((x) => [x.id, x.nome]), sintoma, setSintoma)}
      {s && pergunta("Desde quando?", [["sempre", "Desde o começo"], ["pouco", "Começou há pouco"]], desde, setDesde)}
      {s && desde && pergunta("O que mudou nos últimos vídeos?", MUDANCAS, mudou, (v) => setMudou(v as Mudou))}

      {e && (
        <div className="result" aria-live="polite">
          <h2>3 hipóteses para investigar</h2>
          <p className="note">São palpites a partir das suas respostas, não um diagnóstico. Toque na que mais parece com o seu caso.</p>
          {desde === "pouco" && mudou !== "nada" && <p className="note">Como começou há pouco, compare os vídeos de antes e de depois da mudança.</p>}
          {lista.map((x, i) => (
            <label key={x.texto} className="field">
              <span><input type="radio" name="hip" checked={escolha === i} onChange={() => setEscolha(i)} /> {x.texto}</span>
              <small className="sub">Como conferir: {x.conferir}</small>
            </label>
          ))}
          <h2>1 experimento</h2>
          <p>{e.teste} Mude só isso nos próximos 3 vídeos e anote: <b>{e.medir}</b>.</p>
          <p className="note">Três vídeos é um ponto de partida prático. É pouco para ter certeza.</p>
          <div className="rrow">
            <button className="btn go" type="button" disabled={salvo} onClick={() => setHist([{ data: new Date().toLocaleDateString("pt-BR"), sintoma: s!.nome, teste: e.teste, medir: e.medir }, ...hist].slice(0, 10))}>{salvo ? "Experimento guardado" : "Guardar experimento"}</button>
            <Link className="btn ghost" href={`/ferramentas/${e.slug}`}>Abrir {getTool(e.slug)?.title}</Link>
          </div>
        </div>
      )}

      {hist.length > 0 && (
        <div className="field">
          <span>Experimentos guardados neste aparelho</span>
          <ul>{hist.map((r, i) => <li key={i}>{r.data}, {r.sintoma}: {r.teste} Medir: {r.medir}.</li>)}</ul>
          <button className="btn ghost" type="button" onClick={() => setHist([])}>Apagar todos</button>
        </div>
      )}
    </div>
  );
}
