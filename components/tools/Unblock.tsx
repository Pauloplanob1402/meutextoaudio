"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CATS, getCat, sugerirCategoria, temSinalSerio, MODELOS_GANCHO, VISUALIZACAO, type CatId } from "@/lib/destravar";
import { CopyButton, useStored } from "./ui";

type Prova = { id: string; date: string; text: string };
const ETAPAS = ["Nomear", "Desmontar", "Provas", "Âncora", "Primeiro passo"];
const TA: React.CSSProperties = { minHeight: 96 };

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// Cronômetro regressivo simples. Acaba sozinho e pode ser parado.
function useTimer(total: number) {
  const [left, setLeft] = useState(total);
  const [on, setOn] = useState(false);
  const id = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!on) return;
    id.current = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000);
    return () => { if (id.current) clearInterval(id.current); };
  }, [on]);
  useEffect(() => { if (on && left === 0) setOn(false); }, [on, left]);
  return { left, on, start: () => { setLeft(total); setOn(true); }, stop: () => setOn(false), done: left === 0 };
}

export default function Unblock() {
  const [provas, setProvas] = useStored<Prova[]>("destravar-provas", []);
  const [ancora, setAncora] = useStored<string>("destravar-ancora", "");
  const [etapa, setEtapa] = useState(0);
  const [alerta, setAlerta] = useState(false);

  // etapa 1
  const [frase, setFrase] = useState("");
  const [cat, setCat] = useState<CatId | "">("");
  const [nomeado, setNomeado] = useState(false);
  const [pausa, setPausa] = useState(false);
  // etapa 2
  const [q, setQ] = useState(0);
  const [fato, setFato] = useState("");
  const [certeza, setCerteza] = useState("");
  const [efeito, setEfeito] = useState("");
  const [sem, setSem] = useState("");
  const [nova, setNova] = useState("");
  // etapa 3
  const [ev, setEv] = useState(["", "", ""]);
  const [evSalvas, setEvSalvas] = useState(false);
  // etapa 4
  const [comentario, setComentario] = useState("");
  const vis = useTimer(180);
  // etapa 5
  const [gancho, setGancho] = useState("");
  const [marcas, setMarcas] = useState([false, false, false]);
  const [fim, setFim] = useState(false);
  const micro = useTimer(60);

  // Antes de seguir, todo texto livre passa pela checagem. Com sinal sério, o fluxo para e nada é salvo.
  function seguro(...textos: string[]) {
    if (textos.some((t) => temSinalSerio(t))) {
      setFrase(""); setFato(""); setEfeito(""); setSem(""); setNova(""); setEv(["", "", ""]); setComentario(""); setGancho("");
      setAlerta(true);
      return false;
    }
    return true;
  }
  function recomecar() {
    setAlerta(false); setEtapa(0); setFrase(""); setCat(""); setNomeado(false); setPausa(false); setQ(0);
    setFato(""); setCerteza(""); setEfeito(""); setSem(""); setNova(""); setEv(["", "", ""]); setEvSalvas(false);
    setComentario(""); setGancho(""); setMarcas([false, false, false]); setFim(false);
    vis.stop(); micro.stop();
  }

  if (alerta) {
    return (
      <div className="tool" role="alert">
        <h2 style={{ fontSize: 26 }}>O que você escreveu importa mais do que qualquer vídeo.</h2>
        <p style={{ marginTop: 12 }}>Obrigado por ter dito isso. Se você está pensando em se machucar ou sente que não quer mais viver, fale agora com uma pessoa de confiança ou com quem está preparado para ouvir.</p>
        <p style={{ marginTop: 12 }}><b>No Brasil, o CVV atende 24 horas pelo telefone 188</b> (a ligação é gratuita) e também por chat, em <a className="link" href="https://www.cvv.org.br" target="_blank" rel="noopener noreferrer">cvv.org.br</a>. Se houver risco imediato, ligue para o SAMU, no 192.</p>
        <p className="note" style={{ marginTop: 12 }}>O Sauim apagou o que você escreveu nesta tela e não guardou nada. O vídeo pode esperar.</p>
        <p style={{ marginTop: 20 }}><button className="btn ghost" type="button" onClick={recomecar}>Voltar ao início</button></p>
      </div>
    );
  }

  const c = getCat(cat);
  const stepper = (
    <ol aria-label="Etapas" style={{ display: "flex", gap: 6, listStyle: "none", padding: 0, margin: "0 0 18px", flexWrap: "wrap" }}>
      {ETAPAS.map((n, i) => (
        <li key={n} aria-current={i === etapa ? "step" : undefined} style={{ fontSize: 14, padding: "4px 12px", borderRadius: 99, border: "1.5px solid " + (i === etapa ? "var(--blue)" : "var(--line)"), background: i === etapa ? "var(--lilac)" : "#fff", color: i === etapa ? "var(--blue)" : "var(--mute)", fontWeight: i === etapa ? 800 : 600 }}>
          {i < etapa ? "✓ " : `${i + 1}. `}{n}
        </li>
      ))}
    </ol>
  );

  // ---------- Etapa 1: nomear ----------
  if (etapa === 0) {
    if (pausa) {
      return (
        <div className="tool">
          {stepper}
          <h2 style={{ fontSize: 26 }}>Hoje o corpo pede pausa. E tudo bem.</h2>
          <p style={{ marginTop: 12 }}>Descansar também faz parte de manter um canal. Você escolhe: parar por hoje ou dar um único passo bem pequeno, de 60 segundos.</p>
          <p style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn go" type="button" onClick={() => { setNova(c?.alternativa ?? ""); setEtapa(4); }}>Quero só 60 segundos</button>
            <button className="btn ghost" type="button" onClick={() => setFim(true)}>Vou descansar hoje</button>
          </p>
          {fim && <p className="note" style={{ marginTop: 16 }} role="status">Descanse sem culpa. O seu canal continua aqui quando você voltar.</p>}
        </div>
      );
    }
    return (
      <div className="tool">
        {stepper}
        <div className="field">
          <label htmlFor="dz-frase">O que está passando na sua cabeça agora, antes de gravar?</label>
          <textarea id="dz-frase" style={TA} maxLength={400} value={frase} onChange={(e) => { setFrase(e.target.value); setNomeado(false); }} placeholder="Escreva do jeito que vier. Não precisa ficar bonito, só verdadeiro." />
          <span className="count">Nada sai do seu aparelho.</span>
        </div>

        {!nomeado && (
          <p><button className="btn go" type="button" disabled={frase.trim().length < 3} onClick={() => { if (!seguro(frase)) return; setCat(sugerirCategoria(frase)); setNomeado(true); }}>Continuar</button></p>
        )}

        {nomeado && (
          <div className="field">
            <span>Essa frase parece ser sobre:</span>
            <div className="speeds" role="radiogroup" aria-label="Categoria do pensamento" style={{ flexDirection: "column", alignItems: "stretch" }}>
              {CATS.map((k) => (
                <button key={k.id} type="button" role="radio" aria-checked={cat === k.id} className={cat === k.id ? "on" : ""} style={{ textAlign: "left", minHeight: 48, padding: "8px 16px" }} onClick={() => setCat(k.id)}>{k.nome}</button>
              ))}
            </div>
            {c && (
              <div className="result" style={{ marginTop: 16, paddingTop: 16 }}>
                <h2 style={{ fontSize: 22 }}>Você deu nome ao que estava travando.</h2>
                <p style={{ marginTop: 8 }}>{c.acolhe}</p>
                <p style={{ marginTop: 16 }}>
                  <button className="btn go" type="button" onClick={() => { setNova(c.alternativa); c.id === "cansaco" ? setPausa(true) : setEtapa(1); }}>
                    {c.id === "cansaco" ? "Ver as opções" : "Desmontar em 2 minutos"}
                  </button>
                </p>
              </div>
            )}
          </div>
        )}

        {(provas.length > 0 || ancora) && (
          <details style={{ marginTop: 20 }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>Veja o que você já reuniu aqui</summary>
            {ancora && <p style={{ marginTop: 10 }}><b>Sua âncora:</b> “{ancora}”</p>}
            {provas.length > 0 && (
              <ul style={{ margin: "10px 0 0", paddingLeft: 20 }}>
                {provas.slice(-5).reverse().map((p) => <li key={p.id}>{p.text}</li>)}
              </ul>
            )}
          </details>
        )}
      </div>
    );
  }

  // ---------- Etapa 2: desmontar ----------
  if (etapa === 1) {
    const perguntas = 4;
    return (
      <div className="tool">
        {stepper}
        <p className="count" style={{ marginBottom: 8 }}>Pergunta {q + 1} de {perguntas}</p>

        {q === 0 && (
          <div className="field">
            <label>Isso é um fato ou uma opinião?</label>
            <p className="note">Pense na frase que você escreveu. Ela descreve algo que alguém poderia comprovar, ou é uma interpretação sua?</p>
            <div className="speeds" role="radiogroup" aria-label="Fato ou opinião">
              {["Fato", "Opinião", "Não sei"].map((o) => <button key={o} type="button" role="radio" aria-checked={fato === o} className={fato === o ? "on" : ""} onClick={() => setFato(o)}>{o}</button>)}
            </div>
          </div>
        )}
        {q === 1 && (
          <div className="field">
            <label>Você tem 100% de certeza de que isso é verdade?</label>
            <p className="note">Pense com calma. Existe alguma chance, mesmo pequena, de a frase não ser totalmente verdadeira?</p>
            <div className="speeds" role="radiogroup" aria-label="Certeza">
              {["Tenho certeza", "Não tenho 100% de certeza"].map((o) => <button key={o} type="button" role="radio" aria-checked={certeza === o} className={certeza === o ? "on" : ""} onClick={() => setCerteza(o)}>{o}</button>)}
            </div>
            {certeza === "Tenho certeza" && <p className="note">Tudo bem. A próxima pergunta olha para o que essa frase faz com você, e isso importa mais do que ter razão.</p>}
          </div>
        )}
        {q === 2 && (
          <div className="field">
            <label htmlFor="dz-efeito">O que acontece com você quando acredita nisso?</label>
            <textarea id="dz-efeito" style={TA} maxLength={400} value={efeito} onChange={(e) => setEfeito(e.target.value)} placeholder="Você adia? Apaga o roteiro? Sente o peito apertar? Deixa para amanhã?" />
          </div>
        )}
        {q === 3 && (
          <div className="field">
            <label htmlFor="dz-sem">Como seria gravar sem esse pensamento?</label>
            <textarea id="dz-sem" style={TA} maxLength={400} value={sem} onChange={(e) => setSem(e.target.value)} placeholder="Imagine que ele não existe: você liga a câmera e começa. O que muda na postura, na voz, na vontade?" />
          </div>
        )}

        {q < 3 ? (
          <p className="row">
            {q > 0 && <button className="btn ghost" type="button" onClick={() => setQ(q - 1)}>Voltar</button>}
            <button className="btn go" type="button" disabled={(q === 0 && !fato) || (q === 1 && !certeza)} onClick={() => { if (q === 2 && !seguro(efeito)) return; setQ(q + 1); }}>Próxima</button>
          </p>
        ) : (
          <>
            <p className="row">
              <button className="btn ghost" type="button" onClick={() => setQ(2)}>Voltar</button>
            </p>
            <div className="result" style={{ marginTop: 16, paddingTop: 16 }}>
              <h2 style={{ fontSize: 22 }}>Uma frase que também é verdade</h2>
              <p className="note">A frase que prendia você era: “{frase}”. Esta alternativa é tão verdadeira quanto ela, mas deixa você se mexer. Edite do seu jeito.</p>
              <div className="field" style={{ marginTop: 10 }}>
                <label htmlFor="dz-nova" className="count" style={{ font: "inherit" }}>Sua nova frase</label>
                <textarea id="dz-nova" style={TA} maxLength={300} value={nova} onChange={(e) => setNova(e.target.value)} />
              </div>
              <p className="row">
                <button className="btn go" type="button" disabled={nova.trim().length < 3} onClick={() => { if (!seguro(sem, nova)) return; setEtapa(2); }}>Ver minhas provas</button>
                <CopyButton text={nova} label="Copiar a frase" />
              </p>
            </div>
          </>
        )}
      </div>
    );
  }

  // ---------- Etapa 3: provas ----------
  if (etapa === 2) {
    const preenchidas = ev.map((e) => e.trim()).filter(Boolean);
    return (
      <div className="tool">
        {stepper}
        <h2 style={{ fontSize: 24 }}>Encontre provas de que a frase nem sempre é verdade.</h2>
        <p className="note" style={{ margin: "8px 0 16px" }}>Pode ser pequeno: um comentário, uma pessoa que gostou, um vídeo seu que você mesmo achou útil. Uma prova já ajuda; três é o ideal.</p>
        {ev.map((v, i) => (
          <div className="field" key={i} style={{ marginBottom: 14 }}>
            <label htmlFor={`dz-ev${i}`} style={{ font: "700 16px var(--body)" }}>Prova {i + 1}</label>
            <input id={`dz-ev${i}`} type="text" maxLength={200} value={v} onChange={(e) => { const n = [...ev]; n[i] = e.target.value; setEv(n); setEvSalvas(false); }} placeholder={i === 0 ? "Ex.: um amigo disse que gostou da minha explicação" : ""} />
          </div>
        ))}
        {evSalvas && <p className="status" role="status" aria-live="polite">Adicionado às suas provas. Elas ficam só neste aparelho.</p>}
        <p className="row">
          <button className="btn ghost" type="button" onClick={() => setEtapa(1)}>Voltar</button>
          <button className="btn go" type="button" onClick={() => {
            if (preenchidas.length) {
              if (!seguro(...preenchidas)) return;
              const hoje = new Date().toISOString().slice(0, 10);
              setProvas([...provas, ...preenchidas.map((text, i) => ({ id: `${Date.now()}-${i}`, date: hoje, text }))].slice(-60));
              setEvSalvas(true);
            }
            setEtapa(3);
          }}>{preenchidas.length ? "Adicionar e continuar" : "Pular esta etapa"}</button>
        </p>
      </div>
    );
  }

  // ---------- Etapa 4: âncora ----------
  if (etapa === 3) {
    return (
      <div className="tool">
        {stepper}
        <h2 style={{ fontSize: 24 }}>Três minutos com o futuro</h2>
        <p className="note" style={{ margin: "8px 0 12px" }}>Se quiser, feche os olhos. O cronômetro é opcional: você pode ler e escrever no seu ritmo.</p>
        <ol style={{ paddingLeft: 22, margin: "0 0 16px", lineHeight: 1.7 }}>
          {VISUALIZACAO.map((l) => <li key={l}>{l}</li>)}
        </ol>
        <p className="row">
          {!vis.on && !vis.done && <button className="btn ghost" type="button" onClick={vis.start}>Iniciar 3 minutos</button>}
          {vis.on && <><b aria-live="off" style={{ fontSize: 24 }}>{mmss(vis.left)}</b><button className="btn ghost" type="button" onClick={vis.stop}>Parar</button></>}
          {vis.done && <b role="status">Tempo concluído. Pode abrir os olhos.</b>}
        </p>
        <div className="field" style={{ marginTop: 16 }}>
          <label htmlFor="dz-com">Escreva o comentário que você imaginou</label>
          <textarea id="dz-com" style={TA} maxLength={300} value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="O que essa pessoa disse? Como o seu vídeo a ajudou?" />
        </div>
        <p className="row">
          <button className="btn ghost" type="button" onClick={() => { vis.stop(); setEtapa(2); }}>Voltar</button>
          <button className="btn go" type="button" onClick={() => {
            vis.stop();
            if (comentario.trim()) { if (!seguro(comentario)) return; setAncora(comentario.trim()); }
            setEtapa(4);
          }}>{comentario.trim() ? "Usar como minha âncora" : "Pular esta etapa"}</button>
        </p>
      </div>
    );
  }

  // ---------- Etapa 5: primeiro passo de 60 segundos ----------
  const roteiro = `${gancho.trim() || "[sua primeira frase]"}\nMas hoje eu percebi que [o motivo pelo qual você quer gravar].\nAqui vai o que eu aprendi: [sua dica ou sua história].`;
  const itens = ["Faz a pessoa querer saber mais?", "Mostra um problema, uma dúvida ou uma contradição?", "Diz o que quem assiste vai ganhar?"];
  const n = marcas.filter(Boolean).length;
  return (
    <div className="tool">
      {stepper}
      <h2 style={{ fontSize: 24 }}>Só a primeira frase. Em 60 segundos.</h2>
      <p className="note" style={{ margin: "8px 0 14px" }}>Não pense no vídeo inteiro. Escreva uma frase que faria alguém querer ouvir a próxima.</p>
      <p className="row">
        {!micro.on && <button className="btn ghost" type="button" onClick={micro.start}>{micro.done ? "Tentar mais 60 segundos" : "Começar o cronômetro"}</button>}
        {micro.on && <><b style={{ fontSize: 28 }}>{mmss(micro.left)}</b><button className="btn ghost" type="button" onClick={micro.stop}>Parar</button></>}
        {micro.done && <b role="status">Tempo! Pode continuar escrevendo, sem pressa.</b>}
      </p>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="dz-gancho" style={{ font: "700 16px var(--body)" }}>Sua primeira frase</label>
        <textarea id="dz-gancho" style={TA} maxLength={250} value={gancho} onChange={(e) => setGancho(e.target.value)} />
      </div>
      <details>
        <summary style={{ cursor: "pointer", fontWeight: 700 }}>Sem ideia? Veja 3 modelos</summary>
        <ul style={{ margin: "10px 0 6px", paddingLeft: 20 }}>{MODELOS_GANCHO.map((m) => <li key={m}>{m}</li>)}</ul>
        <p className="count">Use um modelo só se o seu vídeo cumprir o que a frase promete.</p>
      </details>

      {gancho.trim().length > 5 && (
        <div className="field" style={{ marginTop: 16 }}>
          <span>Confira a sua frase:</span>
          {itens.map((t, i) => (
            <label key={t} style={{ display: "flex", gap: 10, alignItems: "center", font: "400 17px var(--body)" }}>
              <input type="checkbox" checked={marcas[i]} onChange={() => setMarcas(marcas.map((m, k) => (k === i ? !m : m)))} /> {t}
            </label>
          ))}
          <p className="note" role="status">{n === 3 ? "Ótimo: a sua frase tem os três elementos." : n > 0 ? `A sua frase tem ${n} de 3. Já serve para começar; se quiser, ajuste depois.` : "Não precisa ter os três. O que importa é começar."}</p>
        </div>
      )}

      <div className="result" style={{ marginTop: 20, paddingTop: 20 }}>
        <h2 style={{ fontSize: 22 }}>Seu roteiro de 3 frases</h2>
        <pre style={{ whiteSpace: "pre-wrap", font: "400 18px/1.6 var(--body)", margin: "8px 0 14px" }}>{roteiro}</pre>
        <p className="row">
          <CopyButton text={roteiro} label="Copiar roteiro" />
          <Link className="btn go" href="/ferramentas/teleprompter">Ler no teleprompter</Link>
        </p>
        {nova && <p className="note" style={{ marginTop: 14 }}>Lembrete: <b>{nova}</b></p>}
        {ancora && <p className="note" style={{ marginTop: 6 }}>Sua âncora: “{ancora}”</p>}
      </div>
      <p className="row" style={{ marginTop: 18 }}>
        <button className="btn ghost" type="button" onClick={() => { micro.stop(); setEtapa(3); }}>Voltar</button>
        <button className="btn ghost" type="button" onClick={recomecar}>Começar de novo</button>
        <Link className="link" href="/comecar/travo-na-hora">Voltar à trilha</Link>
      </p>
    </div>
  );
}
