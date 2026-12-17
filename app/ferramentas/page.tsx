import type { Metadata } from "next";
import Shell from "@/components/Shell";
import CatalogoFerramentas from "@/components/CatalogoFerramentas";
import { EXTRAS, FREE_TOTAL, MAINS, TOTAL } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Ferramentas para criadores de YouTube · Sauim",
  description: "Texto em áudio, gerador de capítulos e legendas, thumbnail pronta e mais. Direto no navegador, sem enviar seus arquivos.",
};

export default function Ferramentas() {
  return (
    <Shell>
      <div className="tp">
        <h1>Todas as ferramentas para criadores</h1>
        <p className="lead">{TOTAL} ferramentas no total ({MAINS} principais e {EXTRAS} extras), tudo no seu navegador. {FREE_TOTAL} são gratuitas — Texto em áudio, Destravar, Ideias de vídeo, Gerador de títulos, Checklist de lançamento e Planejador de Cortes por Link. As demais fazem parte do plano Criador.</p>
        <CatalogoFerramentas />
      </div>
    </Shell>
  );
}
