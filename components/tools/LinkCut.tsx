"use client";
import { useRef, useState } from "react";

const secs = (t: string) => {
  const p = t.trim().replace(",", ".").split(":").map(Number);
  return t.trim() && p.length <= 3 && p.every((n) => Number.isFinite(n) && n >= 0) ? p.reduce((a, n) => a * 60 + n, 0) : NaN;
};

// ID do vídeo a partir do link, só para a prévia no player oficial. Nada é baixado.
const videoId = (u: string) => {
  const m = u.trim().match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : null;
};

// Largura da moldura 9:16 sobre um vídeo 16:9, em fração da largura total.
const MOLDURA = 81 / 256;

export default function LinkCut() {
  const [url, setUrl] = useState("");
  const [ini, setIni] = useState("0:00");
  const [fim, setFim] = useState("1:00");
  const [audio, setAudio] = useState(false);
  const [formato, setFormato] = useState("original");
  const [posicao, setPosicao] = useState(50);
  const [meu, setMeu] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [out, setOut] = useState<{ url: string; audio: boolean } | null>(null);
  const previa = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);
  const id = videoId(url);

  // Arrastar a moldura: a posição 0-100 é onde o recorte fica entre a esquerda e a direita.
  function mover(e: React.PointerEvent) {
    const caixa = previa.current?.getBoundingClientRect();
    if (!caixa) return;
    const centro = (e.clientX - caixa.left) / caixa.width;
    setPosicao(Math.round(Math.min(100, Math.max(0, ((centro - MOLDURA / 2) / (1 - MOLDURA)) * 100))));
  }

  async function cortar() {
    const start = secs(ini), end = secs(fim);
    if (!(end > start) || end - start > 600) return setMsg("Escolha um trecho de até 10 minutos.");
    setBusy(true); setMsg("Cortando. Pode levar alguns minutos.");
    if (out) URL.revokeObjectURL(out.url);
    setOut(null);
    try {
      // O corte vira trabalho no servidor: nenhuma conexão fica aberta e muda
      // por minutos, que é o que o túnel derrubava em trecho longo. O passe
      // vale 5 minutos, então cada pergunta pega um passe novo.
      const passe = async () => {
        const pass = await fetch("/api/corte", { method: "POST" });
        const p = await pass.json();
        if (!pass.ok) throw new Error(p.error);
        return p as { url: string; token: string };
      };
      const cab = (token: string) => ({ Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "1" });
      const p0 = await passe();
      const r = await fetch(`${p0.url}/cortar`, {
        method: "POST",
        headers: { ...cab(p0.token), "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), start, end, audio, formato, posicao }),
      });
      if (!r.ok) throw new Error((await r.json()).error);
      const { id } = await r.json();
      for (;;) {
        await new Promise((ok) => setTimeout(ok, 3000));
        const p = await passe();
        const s = await fetch(`${p.url}/status?id=${id}`, { headers: cab(p.token) });
        if (!s.ok) throw new Error((await s.json()).error);
        const { status, error } = await s.json();
        if (status === "erro") throw new Error(error);
        if (status === "pronto") {
          const pf = await passe();
          const f = await fetch(`${pf.url}/arquivo?id=${id}`, { headers: cab(pf.token) });
          if (!f.ok) throw new Error((await f.json()).error);
          setOut({ url: URL.createObjectURL(await f.blob()), audio });
          break;
        }
      }
      setMsg("");
    } catch (e) {
      setMsg(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Sem resposta do servidor. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  const esquerdaMoldura = (posicao / 100) * (1 - MOLDURA) * 100;

  return (
    <div className="tool">
      <div className="field">
        <label htmlFor="lc-url">Link do vídeo</label>
        <input id="lc-url" type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtu.be/…" />
        <label htmlFor="lc-ini">Começo</label>
        <input id="lc-ini" type="text" value={ini} onChange={(e) => setIni(e.target.value)} />
        <label htmlFor="lc-fim">Fim</label>
        <input id="lc-fim" type="text" value={fim} onChange={(e) => setFim(e.target.value)} />
        <label htmlFor="lc-formato">Formato</label>
        <select id="lc-formato" value={formato} onChange={(e) => setFormato(e.target.value)} disabled={audio} style={{ minHeight: 44, font: "inherit", maxWidth: "100%" }}>
          <option value="original">Original</option>
          <option value="vertical">Vertical 9:16 (Shorts/Reels)</option>
        </select>
        {formato === "vertical" && !audio && (
          <>
            <label htmlFor="lc-posicao">Enquadramento — arraste a moldura sobre o vídeo</label>
            {id ? (
              <div ref={previa} style={{ position: "relative", width: "100%", maxWidth: 560, aspectRatio: "16/9", overflow: "hidden", background: "#000" }}>
                <iframe
                  title="Prévia do vídeo"
                  src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  allow="accelerometer; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
                <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${esquerdaMoldura}%`, background: "rgba(0,0,0,.55)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: `${100 - esquerdaMoldura - MOLDURA * 100}%`, background: "rgba(0,0,0,.55)", pointerEvents: "none" }} />
                <div
                  role="slider"
                  aria-label="Posição do recorte"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={posicao}
                  onPointerDown={(e) => { arrastando.current = true; e.currentTarget.setPointerCapture(e.pointerId); mover(e); }}
                  onPointerMove={(e) => { if (arrastando.current) mover(e); }}
                  onPointerUp={() => { arrastando.current = false; }}
                  style={{
                    position: "absolute", top: 0, bottom: 0, left: `${esquerdaMoldura}%`, width: `${MOLDURA * 100}%`,
                    border: "3px solid #fff", boxSizing: "border-box", cursor: "ew-resize", touchAction: "none",
                  }}
                />
              </div>
            ) : (
              <p>Cole o link do vídeo acima para enquadrar o recorte.</p>
            )}
            <input
              id="lc-posicao"
              type="range"
              min={0}
              max={100}
              value={posicao}
              onChange={(e) => setPosicao(Number(e.target.value))}
              aria-label="Posição do recorte"
              style={{ width: "100%", maxWidth: 560, minHeight: 44 }}
            />
          </>
        )}
        <label className="check"><input type="checkbox" checked={audio} onChange={(e) => setAudio(e.target.checked)} /> Só o áudio (MP3){audio ? " — formato não se aplica" : ""}</label>
        <label className="check"><input type="checkbox" checked={meu} onChange={(e) => setMeu(e.target.checked)} /> O vídeo é meu ou tenho autorização para usar</label>
      </div>
      <div className="row">
        <button className="btn go" type="button" onClick={cortar} disabled={busy || !meu || !url.trim()}>{busy ? "Cortando…" : "Receber o trecho"}</button>
      </div>
      <p className="status" role="status" aria-live="polite">{msg}</p>
      {out && (
        <div className="result">
          <h2>Trecho pronto.</h2>
          {out.audio ? <audio src={out.url} controls /> : <video src={out.url} controls style={{ width: "100%" }} />}
          <p><a className="btn go" href={out.url} download={out.audio ? "trecho.mp3" : "trecho.mp4"}>Baixar</a></p>
        </div>
      )}
    </div>
  );
}
