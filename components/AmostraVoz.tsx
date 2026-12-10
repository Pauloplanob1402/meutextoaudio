"use client";

import { useRef } from "react";
import { medir } from "@/lib/medicao";

// Prova do produto: amostra pré-gravada da voz gratuita Cadu, tocável na hora,
// sem baixar o modelo da voz. A geração da própria narração baixa a voz uma
// única vez e depois roda no aparelho.
export default function AmostraVoz({ origem }: { origem: "home" | "primeiros-criadores" }) {
  const tocou = useRef(false);
  return (
    <div className="amostra-voz">
      <div>
        <b>Ouça uma amostra sem baixar nada</b>
        <span>
          Voz <strong>Cadu</strong>, uma das vozes gratuitas, em uma abertura de vídeo.
          Para gerar a sua narração, a voz baixa uma única vez e fica no seu aparelho.
        </span>
      </div>
      <audio
        controls
        preload="none"
        src="/api/amostra-cadu"
        aria-label="Ouvir amostra da voz gratuita Cadu, sem baixar nada"
        onPlay={() => {
          if (tocou.current) return;
          tocou.current = true;
          medir("amostra_voz_tocada", { voz: "pt_BR-cadu-medium", origem });
        }}
      >
        Seu navegador não reproduz áudio aqui. <a href="/api/amostra-cadu">Baixar a amostra da voz Cadu</a>
      </audio>
    </div>
  );
}
