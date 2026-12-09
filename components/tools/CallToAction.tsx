"use client";
import { useState } from "react";
import { contarChamadas } from "@/lib/roteiro";
import { CopyButton } from "./ui";

const ACOES = [["Se inscrever", "se inscreva no canal"], ["Ver outro vídeo", "assista ao próximo vídeo, que está na tela"], ["Baixar um material", "baixe o material pelo link na descrição"], ["Comentar", "conte nos comentários a sua maior dúvida"], ["Compartilhar", "mande este vídeo para alguém que precisa dele"]];

export default function CallToAction() {
  const [texto, setTexto] = useState("");
  const [frase, setFrase] = useState("");
  const [para, setPara] = useState("");
  const achadas = contarChamadas(texto);
  const F = frase.charAt(0).toUpperCase() + frase.slice(1);
  const b = para.trim().replace(/[.!?]+$/, "");
  const versoes = !frase ? [] : [`Se este vídeo te ajudou, ${frase}.`, ...(b ? [`${F}, para ${b}.`, `Quer ${b}? ${F}.`] : [])];

  return (
    <div className="tool">
      <div className="field">
        <label htmlFor="cta-t">Cole o final do seu roteiro (opcional)</label>
        <textarea id="cta-t" value={texto} onChange={(e) => setTexto(e.target.value)} />
        {texto.trim() && <p className="note" role="status">{achadas.length === 0 ? "Não achei nenhuma chamada." : achadas.length === 1 ? `Há uma chamada (${achadas[0]}). Uma só é fácil de seguir.` : `Há ${achadas.length} chamadas: ${achadas.join(", ")}. Vale escolher só a mais importante.`} A busca é por palavras e pode errar.</p>}
      </div>
      <div className="field">
        <span>Qual é o único próximo passo que você quer pedir?</span>
        <div className="speeds" role="group" aria-label="Próximo passo">
          {ACOES.map(([nome, f]) => <button key={nome} type="button" className={frase === f ? "on" : ""} onClick={() => setFrase(f)}>{nome}</button>)}
        </div>
      </div>
      {frase && (
        <div className="field">
          <label htmlFor="cta-b">Para quê? Comece com um verbo</label>
          <input id="cta-b" type="text" maxLength={100} value={para} onChange={(e) => setPara(e.target.value)} placeholder="Ex.: ver a parte 2" />
        </div>
      )}
      {versoes.map((v) => <div key={v} className="field"><p>{v}</p><CopyButton text={v} /></div>)}
      <p className="note">Peça uma coisa só e não prometa resultado. O texto não sai do seu aparelho.</p>
    </div>
  );
}
