"use client";
import { agrupar } from "@/lib/playlists";
import { CopyButton, useStored } from "./ui";

export default function Playlists() {
  const [texto, setTexto] = useStored<string>("playlists-titulos", "");
  const titulos = [...new Set(texto.split("\n").map((t) => t.trim()).filter(Boolean))].slice(0, 200);
  const { grupos, orfaos } = agrupar(titulos);
  return (
    <div className="tool">
      <div className="field">
        <label htmlFor="pl">Cole os títulos dos seus vídeos, um por linha</label>
        <textarea id="pl" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <span className="count">{titulos.length} títulos (até 200)</span>
      </div>
      {titulos.length > 1 && (
        <div className="result">
          <h2>{grupos.length === 0 ? "Ainda não há temas repetidos" : "Sugestão de playlists"}</h2>
          {grupos.map((g) => <div key={g.titulos[0]} className="field"><b>{g.tema} ({g.titulos.length})</b><ul>{g.titulos.map((t) => <li key={t}>{t}</li>)}</ul><CopyButton text={g.titulos.join("\n")} /></div>)}
          {orfaos.length > 0 && <div className="field"><b>Sem grupo ({orfaos.length})</b><ul>{orfaos.map((t) => <li key={t}>{t}</li>)}</ul></div>}
        </div>
      )}
      <p className="note">O agrupamento é por palavras parecidas, não pelo sentido. Revise antes de criar as playlists.</p>
    </div>
  );
}
