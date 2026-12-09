"use client";
import { useState } from "react";
import { useStored } from "./ui";

export type Marca = { borda: boolean; fonte: string; logo: string };
export const FONTES: Record<string, string> = { Sauim: '"Bricolage Grotesque", "Arial Black", Arial, sans-serif', Serifada: "Georgia, serif", Máquina: '"Courier New", monospace' };
export type Estilo = Marca & { nome: string; layout: string; theme: string; channel: string };

export default function ChannelStyle({ atual, onMarca, onUsar }: { atual: Omit<Estilo, "nome">; onMarca: (m: Marca) => void; onUsar: (e: Estilo) => void }) {
  const [estilos, setEstilos] = useStored<Estilo[]>("miniatura-estilos", []);
  const [nome, setNome] = useState("");
  const marca = { borda: atual.borda, fonte: atual.fonte, logo: atual.logo };

  function lerLogo(f?: File) {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 240 / Math.max(im.width, im.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
      c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
      onMarca({ ...marca, logo: c.toDataURL("image/png") });
      URL.revokeObjectURL(url);
    };
    im.src = url;
  }

  return (
    <details className="field">
      <summary>Estilo do canal: logo, fonte, borda e playlists</summary>
      <div className="field"><label htmlFor="es-l">Seu logo</label><input id="es-l" type="file" accept="image/*" onChange={(e) => lerLogo(e.target.files?.[0])} />
        {atual.logo && <button className="btn ghost" type="button" onClick={() => onMarca({ ...marca, logo: "" })}>Tirar o logo</button>}</div>
      <div className="speeds" role="group" aria-label="Fonte">
        {Object.keys(FONTES).map((f) => <button key={f} type="button" className={atual.fonte === f ? "on" : ""} onClick={() => onMarca({ ...marca, fonte: f })}>{f}</button>)}
      </div>
      <label className="field"><span><input type="checkbox" checked={atual.borda} onChange={(e) => onMarca({ ...marca, borda: e.target.checked })} /> Borda na cor de destaque</span></label>
      <div className="field">
        <label htmlFor="es-n">Guardar este estilo para a playlist</label>
        <div className="addrow"><input id="es-n" type="text" maxLength={40} value={nome} onChange={(e) => setNome(e.target.value)} />
          <button className="btn go" type="button" disabled={!nome.trim()} onClick={() => { setEstilos([...estilos.filter((x) => x.nome !== nome.trim()), { ...atual, nome: nome.trim() }].slice(-12)); setNome(""); }}>Guardar</button></div>
      </div>
      {estilos.map((e) => <div key={e.nome} className="rrow"><button className="btn ghost" type="button" onClick={() => onUsar(e)}>Usar {e.nome}</button><button className="btn ghost" type="button" onClick={() => setEstilos(estilos.filter((x) => x.nome !== e.nome))}>Apagar {e.nome}</button></div>)}
    </details>
  );
}
