"use client";
import { useState } from "react";
import { lerPontos, maiorQueda, noSegundo, tempo, trecho } from "@/lib/numeros";
import { useStored } from "./ui";

export default function Retention() {
  const [texto, setTexto] = useStored<string>("retencao-pontos", "");
  const [roteiro, setRoteiro] = useState("");
  const { pontos, erros } = lerPontos(texto);
  const q = pontos.length >= 5 ? maiorQueda(pontos) : null;
  const min1 = noSegundo(pontos, 60);
  const parte = q ? trecho(roteiro, q.de.s, q.ate.s) : "";
  const num = (n: number) => Math.round(n).toLocaleString("pt-BR");

  return (
    <div className="tool">
      <div className="field">
        <label htmlFor="rt-p">Digite de 5 a 10 pontos do gráfico de retenção: tempo e % que ficou</label>
        <textarea id="rt-p" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={"Um por linha:\n0:00 100\n0:30 68\n1:00 55"} />
        <span className="count">{pontos.length} {pontos.length === 1 ? "ponto lido" : "pontos lidos"}. {pontos.length < 5 && "São necessários pelo menos 5."}</span>
        {erros.length > 0 && <p className="note">Não entendi: {erros.join(" | ")}. Use o formato 0:30 68.</p>}
      </div>
      <div className="field">
        <label htmlFor="rt-r">Roteiro falado (opcional)</label>
        <textarea id="rt-r" value={roteiro} onChange={(e) => setRoteiro(e.target.value)} />
      </div>
      {pontos.length >= 5 && (
        <div className="result" aria-live="polite">
          <h2>{q ? `Maior queda: de ${tempo(q.de.s)} a ${tempo(q.ate.s)}` : "Não há queda entre os pontos"}</h2>
          {q && <p>Foi de {num(q.de.p)}% para {num(q.ate.p)}%. Intervalos mais longos tendem a acumular mais queda.</p>}
          <p>{min1 === null ? "Para ver o primeiro minuto, inclua pontos antes e depois de 1:00." : `Em 1:00 estavam cerca de ${num(min1)}%.`}</p>
          {parte && <p className="note">Trecho aproximado do roteiro: “{parte}…”</p>}
          {q && (
            <>
              <p>Hipóteses para conferir assistindo ao trecho:</p>
              <ul>
                {(q.de.s < 30 ? ["O começo demorou a entregar o que o título promete.", "A apresentação ou a vinheta ficou longa."] : ["O assunto mudou ou se afastou da promessa.", "Um trecho se repetiu ou se alongou."]).map((h) => <li key={h}>{h}</li>)}
                <li>A pessoa já tinha conseguido a resposta que queria.</li>
              </ul>
            </>
          )}
        </div>
      )}
      <p className="note">O trecho do roteiro é calculado a 150 palavras por minuto e pode não bater com o vídeo editado.</p>
    </div>
  );
}
