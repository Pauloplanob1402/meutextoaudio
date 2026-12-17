"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { csvDaLista, duracaoCorte, textoDaLista, textoDoCorte, validarCorte, type CortePlanejado } from "@/lib/cortes";
import { clock, parseClock, parseYoutubeId, timeLink } from "@/lib/sistema3";
import { CopyButton, downloadText, useStored } from "./ui";

type YtPlayer = {
  getCurrentTime: () => number;
  cueVideoById: (videoId: string) => void;
  destroy: () => void;
};

type YtApi = {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: { onReady?: () => void; onError?: () => void };
    },
  ) => YtPlayer;
};

declare global {
  interface Window {
    YT?: YtApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YtApi> | null = null;

function loadYoutubeApi(): Promise<YtApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("api-indisponivel"));
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => reject(new Error("api-indisponivel"));
    document.head.appendChild(script);
  });
  return apiPromise;
}

const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export default function CutPlanner() {
  const [url, setUrl] = useStored<string>("planejador-cortes-url", "");
  const [cortes, setCortes] = useStored<CortePlanejado[]>("planejador-cortes-lista", []);
  const [inicio, setInicio] = useState("");
  const [fim, setFim] = useState("");
  const [titulo, setTitulo] = useState("");
  const [nota, setNota] = useState("");
  const [editando, setEditando] = useState<string | null>(null);
  const [playerPronto, setPlayerPronto] = useState(false);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  const videoId = useMemo(() => parseYoutubeId(url), [url]);
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  const videoAtualRef = useRef<string | null>(null);

  useEffect(() => {
    if (!videoId || !playerHostRef.current) return;
    let cancelado = false;

    loadYoutubeApi()
      .then((YT) => {
        if (cancelado || !playerHostRef.current) return;
        if (playerRef.current) {
          if (videoAtualRef.current !== videoId) {
            playerRef.current.cueVideoById(videoId);
            videoAtualRef.current = videoId;
          }
          return;
        }
        playerRef.current = new YT.Player(playerHostRef.current, {
          videoId,
          host: "https://www.youtube-nocookie.com",
          playerVars: {
            enablejsapi: 1,
            origin: window.location.origin,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: () => {
              videoAtualRef.current = videoId;
              setPlayerPronto(true);
              setErro("");
            },
            onError: () => {
              setPlayerPronto(false);
              setErro("O YouTube não deixou incorporar este vídeo. Confira se ele é público e permite incorporação.");
            },
          },
        });
      })
      .catch(() => {
        if (!cancelado) {
          setPlayerPronto(false);
          setErro("Não consegui carregar o player do YouTube. Confira sua conexão e tente de novo.");
        }
      });

    return () => {
      cancelado = true;
    };
  }, [videoId]);

  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {}
      playerRef.current = null;
    };
  }, []);

  function marcar(qual: "inicio" | "fim") {
    setAviso("");
    try {
      const segundo = playerRef.current?.getCurrentTime();
      if (!playerPronto || typeof segundo !== "number" || !Number.isFinite(segundo)) {
        setErro("Aperte o play, pause no ponto certo e toque de novo.");
        return;
      }
      const tempo = clock(Math.floor(segundo));
      if (qual === "inicio") setInicio(tempo);
      else setFim(tempo);
      setErro("");
    } catch {
      setErro("Aperte o play, pause no ponto certo e toque de novo.");
    }
  }

  function limparFormulario() {
    setInicio("");
    setFim("");
    setTitulo("");
    setNota("");
    setEditando(null);
    setErro("");
  }

  function adicionarOuSalvar() {
    setAviso("");
    if (!videoId) {
      setErro("Cole um link válido do YouTube primeiro.");
      return;
    }
    const ini = parseClock(inicio);
    const end = parseClock(fim);
    const problema = validarCorte(ini, end);
    if (problema || ini === null || end === null) {
      setErro(problema);
      return;
    }

    const corte: CortePlanejado = {
      id: editando ?? novoId(),
      videoId,
      inicio: ini,
      fim: end,
      titulo: titulo.trim() || `Corte ${cortes.length + 1}`,
      nota: nota.trim(),
    };

    setCortes(editando ? cortes.map((c) => (c.id === editando ? corte : c)) : [...cortes, corte]);
    setAviso(editando ? "Corte atualizado." : "Corte adicionado à lista.");
    limparFormulario();
  }

  function editar(c: CortePlanejado) {
    setUrl(`https://www.youtube.com/watch?v=${c.videoId}`);
    setInicio(clock(c.inicio));
    setFim(clock(c.fim));
    setTitulo(c.titulo);
    setNota(c.nota);
    setEditando(c.id);
    setErro("");
    setAviso("Editando este corte. Ajuste e toque em Salvar alterações.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function excluir(id: string) {
    setCortes(cortes.filter((c) => c.id !== id));
    if (editando === id) limparFormulario();
    setAviso("Corte excluído.");
  }

  const textoLista = textoDaLista(cortes);

  return (
    <div className="tool cut-planner">
      <div className="field">
        <label htmlFor="cortes-url">1. Cole o link do vídeo</label>
        <input
          id="cortes-url"
          type="text"
          inputMode="url"
          autoComplete="off"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setErro("");
            setAviso("");
          }}
          placeholder="https://www.youtube.com/watch?v=..."
        />
        {url.trim() && !videoId && (
          <span className="count">
            <b className="bad">Link não reconhecido.</b> Cole o link do vídeo, do Shorts ou do botão Compartilhar.
          </span>
        )}
        {videoId && (
          <span className="count">
            <b className="ok">Vídeo reconhecido.</b> O Sauim não baixa o vídeo; ele só usa o player oficial.
          </span>
        )}
      </div>

      {videoId && (
        <div className="field">
          <span>2. Assista e marque os tempos</span>
          <div className="cut-player" aria-label="Player oficial do YouTube">
            <div ref={playerHostRef} />
          </div>
          <div className="cut-actions">
            <button className="btn ghost" type="button" onClick={() => marcar("inicio")}>
              Marcar início
            </button>
            <button className="btn ghost" type="button" onClick={() => marcar("fim")}>
              Marcar fim
            </button>
          </div>
          <p className="note">Pause no ponto certo e toque no botão. Se preferir, escreva o tempo na mão.</p>
        </div>
      )}

      <div className="cut-times">
        <div className="field">
          <label htmlFor="cortes-inicio">Início</label>
          <input id="cortes-inicio" type="text" inputMode="numeric" value={inicio} onChange={(e) => setInicio(e.target.value)} placeholder="0:00" />
        </div>
        <div className="field">
          <label htmlFor="cortes-fim">Fim</label>
          <input id="cortes-fim" type="text" inputMode="numeric" value={fim} onChange={(e) => setFim(e.target.value)} placeholder="0:45" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="cortes-titulo">3. Título do corte</label>
        <input id="cortes-titulo" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: A frase que resume o vídeo" />
      </div>

      <div className="field">
        <label htmlFor="cortes-nota">Legenda ou observação</label>
        <textarea id="cortes-nota" value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ex.: abrir com esta frase e comentar depois" />
      </div>

      {erro && (
        <p className="problems" role="alert">
          {erro}
        </p>
      )}
      {aviso && (
        <p className="count" role="status">
          <b className="ok">{aviso}</b>
        </p>
      )}

      <div className="rrow">
        <button className="btn go" type="button" onClick={adicionarOuSalvar} disabled={!videoId}>
          {editando ? "Salvar alterações" : "Adicionar corte"}
        </button>
        {editando && (
          <button className="btn ghost" type="button" onClick={limparFormulario}>
            Cancelar edição
          </button>
        )}
      </div>

      <section className="cut-list" aria-label="Lista de cortes planejados">
        <h2>Sua lista</h2>
        {cortes.length === 0 ? (
          <p className="note">Nenhum corte ainda. Marque início e fim e toque em Adicionar corte.</p>
        ) : (
          <>
            <ol className="cut-items">
              {cortes.map((c, i) => (
                <li key={c.id}>
                  <div className="cut-item-head">
                    <b>
                      {i + 1}. {c.titulo}
                    </b>
                    <span>
                      {clock(c.inicio)} → {clock(c.fim)} · {clock(duracaoCorte(c))}
                    </span>
                  </div>
                  {c.nota && <p>{c.nota}</p>}
                  <a className="inl" href={timeLink(c.videoId, c.inicio)} target="_blank" rel="noreferrer">
                    Abrir no segundo certo
                  </a>
                  <div className="cut-item-actions">
                    <button className="btn ghost" type="button" onClick={() => editar(c)}>
                      Editar
                    </button>
                    <CopyButton text={textoDoCorte(c, i + 1)} label="Copiar corte" />
                    <button className="btn ghost" type="button" onClick={() => excluir(c.id)}>
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rrow">
              <CopyButton text={textoLista} label="Copiar lista inteira" />
              <button className="btn ghost" type="button" onClick={() => downloadText(textoLista, "plano-de-cortes.txt")}>
                Baixar texto
              </button>
              <button
                className="btn ghost"
                type="button"
                onClick={() => downloadText("\ufeff" + csvDaLista(cortes), "plano-de-cortes.csv", "text/csv")}
              >
                Baixar CSV
              </button>
            </div>
          </>
        )}
      </section>

      <p className="note">
        Esta ferramenta planeja os tempos. Ela não baixa vídeo nem áudio. Para publicar um corte de outra pessoa, peça autorização ao dono do vídeo.
      </p>
    </div>
  );
}
