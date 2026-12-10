"use client";
import { useEffect, useState } from "react";
import { BARALHOS, CHAVE_BARALHO, CHAVE_PROGRESSO, NIVEIS, getBaralho, type Nivel } from "@/lib/flashcards";
import { useStored } from "./ui";

// Baralhos de cartões em 4 níveis. Toque vira o cartão. "Estudar em ordem" vai do básico ao ninja;
// "Ver por nível" mostra a grade do nível escolhido. O progresso fica só no aparelho, separado por baralho.
// Regra do Paulo: nenhum texto desta tela cita livro ou autor.
type Progresso = Record<string, number[]>;

export default function Flashcards() {
  const [prog, setProg] = useStored<Progresso>(CHAVE_PROGRESSO, {});
  const [baralhoId, setBaralhoId] = useStored<string>(CHAVE_BARALHO, BARALHOS[0].id);
  const [modo, setModo] = useState<"estudo" | "grade">("estudo");
  const [pos, setPos] = useState(0);
  const [virado, setVirado] = useState(false);
  const [nivel, setNivel] = useState<Nivel>(1);
  const [abertos, setAbertos] = useState<number[]>([]);

  const baralho = getBaralho(baralhoId);
  const cartoes = baralho.cartoes;
  const total = cartoes.length;
  const p = Math.min(pos, total - 1);
  const c = cartoes[p];
  const nivelInfo = NIVEIS.find((n) => n.n === c.nivel)!;
  const sabidosDe = (id: string, max: number) => new Set((prog[id] ?? []).filter((i) => i >= 0 && i < max));
  const sabia = sabidosDe(baralho.id, total);

  const salvar = (s: Set<number>) => setProg({ ...prog, [baralho.id]: [...s].sort((a, b) => a - b) });
  const ir = (d: number) => { setPos((x) => Math.min(total - 1, Math.max(0, x + d))); setVirado(false); };
  const marcar = (ok: boolean) => {
    const s = new Set(sabia);
    if (ok) s.add(p); else s.delete(p);
    salvar(s);
    if (p < total - 1) ir(1);
  };
  const trocarBaralho = (id: string) => { setBaralhoId(id); setPos(0); setVirado(false); setNivel(1); setAbertos([]); setModo("estudo"); };
  const proximoNaoSabido = () => {
    const i = cartoes.findIndex((_, k) => !sabia.has(k));
    if (i >= 0) { setPos(i); setVirado(false); setModo("estudo"); }
  };

  // Teclado no modo Estudo: espaço vira, setas avançam e voltam
  useEffect(() => {
    if (modo !== "estudo") return;
    const f = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null;
      if (alvo && /INPUT|TEXTAREA|SELECT|BUTTON/.test(alvo.tagName)) return;
      if (e.key === " ") { e.preventDefault(); setVirado((v) => !v); }
      else if (e.key === "ArrowRight") ir(1);
      else if (e.key === "ArrowLeft") ir(-1);
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });

  const porNivel = (n: Nivel) => cartoes.map((x, i) => ({ x, i })).filter((o) => o.x.nivel === n);

  return (
    <div className="tool">
      <div className="fc-baralhos" role="group" aria-label="Escolha o baralho">
        {BARALHOS.map((b) => {
          const feitos = sabidosDe(b.id, b.cartoes.length).size;
          return (
            <button key={b.id} type="button" className={`fc-baralho${b.id === baralho.id ? " ativo" : ""}`} aria-pressed={b.id === baralho.id} onClick={() => trocarBaralho(b.id)}>
              <span aria-hidden="true">{b.emoji}</span>
              <b>{b.titulo}</b>
              <small>{feitos} de {b.cartoes.length} cartões</small>
            </button>
          );
        })}
      </div>
      <p className="note">{baralho.texto}</p>

      <div className="fc-topo">
        <div className="fc-modos" role="group" aria-label="Modo">
          <button type="button" className={`btn ${modo === "estudo" ? "" : "ghost"}`} onClick={() => setModo("estudo")}>Estudar em ordem</button>
          <button type="button" className={`btn ${modo === "grade" ? "" : "ghost"}`} onClick={() => setModo("grade")}>Ver por nível</button>
        </div>
        <p className="fc-placar" aria-live="polite">Você já sabe <b>{sabia.size}</b> de {total}</p>
      </div>

      <div className="fc-niveis" aria-label="Progresso por nível">
        {NIVEIS.map((n) => {
          const itens = porNivel(n.n);
          const ok = itens.filter((o) => sabia.has(o.i)).length;
          return (
            <div key={n.n} className={`fc-nivel${modo === "estudo" && c.nivel === n.n ? " atual" : ""}`}>
              <b>Nível {n.n} · {n.titulo}</b>
              <span className="fc-barra"><i style={{ width: `${itens.length ? (ok / itens.length) * 100 : 0}%` }} /></span>
              <small>{ok} de {itens.length}</small>
            </div>
          );
        })}
      </div>

      {modo === "estudo" ? (
        <>
          <button type="button" className={`fc-card grande${virado ? " virado" : ""}`} onClick={() => setVirado(!virado)} aria-label={virado ? "Mostrar a pergunta" : "Mostrar a resposta"}>
            <span className="fc-lado fc-frente">
              <small>{String(p + 1).padStart(2, "0")} · Nível {c.nivel} · {nivelInfo.titulo}{sabia.has(p) ? " · ✓ sabia" : ""}</small>
              <strong>{c.pergunta}</strong>
              <em>Toque para ver a resposta</em>
            </span>
            <span className="fc-lado fc-verso">
              <small>Resposta</small>
              <span>{c.resposta}</span>
              {c.exemplo && <em>{c.exemplo}</em>}
            </span>
          </button>
          <div className="fc-acoes">
            <button type="button" className="btn ghost" onClick={() => ir(-1)} disabled={p === 0}>← Anterior</button>
            <button type="button" className="btn ghost" onClick={() => marcar(false)}>Rever depois</button>
            <button type="button" className="btn" onClick={() => marcar(true)}>Eu sabia</button>
            <button type="button" className="btn ghost" onClick={() => ir(1)} disabled={p === total - 1}>Próximo →</button>
          </div>
          <p className="note" style={{ textAlign: "center" }}>Cartão {p + 1} de {total}. No computador: espaço vira, setas avançam.</p>
          {sabia.size === total && <p className="fc-fim" role="status">Baralho completo, do básico ao ninja. Agora é aplicar no próximo vídeo. 🥷</p>}
        </>
      ) : (
        <>
          <div className="fc-modos" role="group" aria-label="Nível">
            {NIVEIS.map((n) => (
              <button key={n.n} type="button" className={`btn ${nivel === n.n ? "" : "ghost"}`} onClick={() => { setNivel(n.n); setAbertos([]); }}>Nível {n.n}</button>
            ))}
          </div>
          <p className="note">{NIVEIS.find((n) => n.n === nivel)!.texto}</p>
          <div className="fc-grade">
            {porNivel(nivel).map(({ x, i }) => {
              const aberto = abertos.includes(i);
              return (
                <button key={i} type="button" className={`fc-card${aberto ? " virado" : ""}`} onClick={() => setAbertos(aberto ? abertos.filter((k) => k !== i) : [...abertos, i])}>
                  <span className="fc-lado fc-frente"><small>{String(i + 1).padStart(2, "0")}{sabia.has(i) ? " · ✓" : ""}</small><strong>{x.pergunta}</strong></span>
                  <span className="fc-lado fc-verso"><span>{x.resposta}</span>{x.exemplo && <em>{x.exemplo}</em>}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="fc-acoes" style={{ marginTop: 18 }}>
        {sabia.size > 0 && sabia.size < total && <button type="button" className="btn ghost" onClick={proximoNaoSabido}>Ir para o próximo que falta</button>}
        {sabia.size > 0 && <button type="button" className="btn ghost" onClick={() => { salvar(new Set()); setPos(0); setVirado(false); }}>Começar este baralho do zero</button>}
      </div>
      <p className="note">Os níveis vão do básico ao avançado. O seu progresso fica só neste aparelho.</p>
    </div>
  );
}
