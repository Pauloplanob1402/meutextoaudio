"use client";
import { useState } from "react";
import { temSinalSerio } from "@/lib/destravar";
import { padroes, type Entrada } from "@/lib/diario";
import { CopyButton, useStored } from "./ui";
import Cuidado from "./Cuidado";

type Dados = { entradas: Entrada[]; treino: string };
const TA: React.CSSProperties = { minHeight: 84 };
const fmt = (iso: string) => { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}`; };

export default function VideoDiary() {
  const [dados, setDados] = useStored<Dados>("diario-do-video", { entradas: [], treino: "" });
  const [titulo, setTitulo] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [flash, setFlash] = useState("");
  const [cuidado, setCuidado] = useState(false);
  const [treino, setTreino] = useState("");

  const n = dados.entradas.length;
  const pronto = a.trim() || b.trim() || c.trim();

  function limpar() { setTitulo(""); setA(""); setB(""); setC(""); setTreino(""); }
  function adicionar() {
    if (temSinalSerio([titulo, a, b, c].join(" "))) { limpar(); setCuidado(true); return; }
    const e: Entrada = { id: `${Date.now()}`, date: new Date().toISOString().slice(0, 10), title: titulo.trim(), funcionou: a.trim(), diferente: b.trim(), testar: c.trim() };
    setDados({ ...dados, entradas: [...dados.entradas, e].slice(-300) });
    limpar();
    setFlash("Adicionado ao diário. Obrigado por olhar para trás: é assim que o próximo sai melhor.");
  }
  function salvarTreino() {
    if (temSinalSerio(treino)) { limpar(); setCuidado(true); return; }
    setDados({ ...dados, treino: treino.trim() });
    setTreino("");
  }
  const remover = (id: string) => { setDados({ ...dados, entradas: dados.entradas.filter((e) => e.id !== id) }); setFlash(""); };

  if (cuidado) return <Cuidado onVoltar={() => setCuidado(false)} />;

  const pDif = padroes(dados.entradas, "diferente");
  const pFun = padroes(dados.entradas, "funcionou");
  const texto = dados.entradas.slice().reverse().map((e) => `${fmt(e.date)}${e.title ? ` · ${e.title}` : ""}\nO que funcionou: ${e.funcionou}\nO que eu faria diferente: ${e.diferente}\nO que vou testar: ${e.testar}`).join("\n\n");

  return (
    <div className="tool">
      <p className="note" style={{ marginBottom: 14 }}>Leva 1 minuto. Responda o que vier primeiro: não precisa preencher tudo.</p>
      <div className="field">
        <label htmlFor="dd-t" style={{ font: "700 16px var(--body)" }}>Qual vídeo? (opcional)</label>
        <input id="dd-t" type="text" maxLength={120} value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Como gravar sem aparecer" />
      </div>
      <div className="field"><label htmlFor="dd-a">O que funcionou?</label><textarea id="dd-a" style={TA} maxLength={300} value={a} onChange={(e) => setA(e.target.value)} /></div>
      <div className="field"><label htmlFor="dd-b">O que eu faria diferente?</label><textarea id="dd-b" style={TA} maxLength={300} value={b} onChange={(e) => setB(e.target.value)} /></div>
      <div className="field"><label htmlFor="dd-c">O que eu vou testar no próximo?</label><textarea id="dd-c" style={TA} maxLength={300} value={c} onChange={(e) => setC(e.target.value)} /></div>
      <p className="row">
        <button className="btn go" type="button" disabled={!pronto} onClick={adicionar}>Adicionar ao diário</button>
        <span className="status" role="status" aria-live="polite">{flash}</span>
      </p>

      <div className="result">
        <h2>{n === 0 ? "Seu diário começa com o primeiro registro" : `${n} ${n === 1 ? "registro" : "registros"} no diário`}</h2>

        {n > 0 && n % 10 === 0 && (
          <div className="field" style={{ marginTop: 10 }}>
            <label htmlFor="dd-tr" style={{ font: "700 17px var(--body)" }}>{n} registros: um bloco completo.</label>
            <p className="note">Olhe um vídeo mais antigo e escolha UMA habilidade para treinar nos próximos 10.</p>
            {dados.treino && <p><b>Habilidade atual:</b> {dados.treino}</p>}
            <input id="dd-tr" type="text" maxLength={120} value={treino} onChange={(e) => setTreino(e.target.value)} placeholder="Ex.: acertar o começo do vídeo" />
            <p><button className="btn ghost" type="button" disabled={!treino.trim()} onClick={salvarTreino}>Usar esta habilidade</button></p>
          </div>
        )}

        {n < 10 ? (
          <p className="note" style={{ marginTop: 8 }}>{n === 0 ? "Com 10 registros, o Sauim mostra o que se repete no que você escreve." : `Faltam ${10 - n} para o Sauim mostrar o que se repete no que você escreve.`}</p>
        ) : (
          <div style={{ marginTop: 8 }}>
            <p><b>O que mais se repete</b></p>
            <ul style={{ margin: "6px 0 6px", paddingLeft: 20 }}>
              <li>Em “o que eu faria diferente”: {pDif.length ? pDif.map((p) => `${p.palavra} (${p.vezes} registros)`).join(", ") : "nenhuma palavra aparece em 3 registros ainda."}</li>
              <li>Em “o que funcionou”: {pFun.length ? pFun.map((p) => `${p.palavra} (${p.vezes} registros)`).join(", ") : "nenhuma palavra aparece em 3 registros ainda."}</li>
            </ul>
            <p className="count">Isso vem só do que você escreveu e pode ser acaso. Use como pista, não como regra.</p>
          </div>
        )}

        {n > 0 && (
          <>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
              {dados.entradas.slice().reverse().slice(0, 10).map((e) => (
                <li key={e.id} style={{ padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                  <b>{fmt(e.date)}{e.title ? ` · ${e.title}` : ""}</b>
                  {e.funcionou && <p style={{ margin: "4px 0 0" }}>Funcionou: {e.funcionou}</p>}
                  {e.diferente && <p style={{ margin: "4px 0 0" }}>Faria diferente: {e.diferente}</p>}
                  {e.testar && <p style={{ margin: "4px 0 0" }}>Vou testar: {e.testar}</p>}
                  <button className="btn ghost" type="button" style={{ minHeight: 40, marginTop: 8 }} onClick={() => remover(e.id)}>Remover</button>
                </li>
              ))}
            </ul>
            {n > 10 && <p className="count">Mostrando os 10 mais recentes. A cópia leva todos.</p>}
            <p style={{ marginTop: 12 }}><CopyButton text={texto} label="Copiar o diário" /></p>
          </>
        )}
        <p className="count" style={{ marginTop: 14 }}>O diário fica só neste aparelho. Limpar os dados do navegador apaga os registros.</p>
      </div>
    </div>
  );
}
