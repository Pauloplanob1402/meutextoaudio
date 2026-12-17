"use client";
import { useState } from "react";

const secs = (t: string) => {
  const p = t.trim().replace(",", ".").split(":").map(Number);
  return t.trim() && p.length <= 3 && p.every((n) => Number.isFinite(n) && n >= 0) ? p.reduce((a, n) => a * 60 + n, 0) : NaN;
};

export default function LinkCut() {
  const [url, setUrl] = useState("");
  const [ini, setIni] = useState("0:00");
  const [fim, setFim] = useState("1:00");
  const [audio, setAudio] = useState(false);
  const [meu, setMeu] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [out, setOut] = useState<{ url: string; audio: boolean } | null>(null);

  async function cortar() {
    const start = secs(ini), end = secs(fim);
    if (!(end > start) || end - start > 600) return setMsg("Escolha um trecho de até 10 minutos.");
    setBusy(true); setMsg("Cortando. Pode levar alguns minutos.");
    if (out) URL.revokeObjectURL(out.url);
    setOut(null);
    try {
      const pass = await fetch("/api/corte", { method: "POST" });
      const p = await pass.json();
      if (!pass.ok) throw new Error(p.error);
      const r = await fetch(`${p.url}/cortar`, {
        method: "POST",
        headers: { Authorization: `Bearer ${p.token}`, "Content-Type": "application/json", "ngrok-skip-browser-warning": "1" },
        body: JSON.stringify({ url: url.trim(), start, end, audio }),
      });
      if (!r.ok) throw new Error((await r.json()).error);
      setOut({ url: URL.createObjectURL(await r.blob()), audio });
      setMsg("");
    } catch (e) {
      setMsg(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Sem resposta do servidor. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="tool">
      <div className="field">
        <label htmlFor="lc-url">Link do vídeo</label>
        <input id="lc-url" type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtu.be/…" />
        <label htmlFor="lc-ini">Começo</label>
        <input id="lc-ini" type="text" value={ini} onChange={(e) => setIni(e.target.value)} />
        <label htmlFor="lc-fim">Fim</label>
        <input id="lc-fim" type="text" value={fim} onChange={(e) => setFim(e.target.value)} />
        <label className="check"><input type="checkbox" checked={audio} onChange={(e) => setAudio(e.target.checked)} /> Só o áudio (MP3)</label>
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
