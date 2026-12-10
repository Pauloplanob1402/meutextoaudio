import Link from "next/link";
import { PACK } from "@/lib/ebook";

// Bloco secundário do Meu e-book (home): compacto e discreto, sem competir
// com o Texto em áudio nem com as ferramentas de vídeo.
export default function EbookCta() {
  return (
    <aside className="sa-ebook" aria-labelledby="eb-h">
      <div className="sa-ebook-book" aria-hidden="true"><i /><b>Seu título</b><span>Seu nome</span></div>
      <div className="sa-ebook-txt">
        <span className="sa-chip">Também no Sauim · plano Criador</span>
        <h2 id="eb-h">Você escreve. O Sauim faz o e-book.</h2>
        <p>Envie os textos que você já escreve com um clique. {`A cada ${PACK} textos`}, receba o e-book organizado e pronto para publicar, com capa e ficha.</p>
        <div className="sa-actions" style={{ justifyContent: "flex-start" }}>
          <Link className="btn go" href="/ferramentas/meu-ebook">Criar meu e-book</Link>
          <Link className="btn ghost" href="/ferramentas/meu-ebook?exemplo=1">Ver um exemplo</Link>
        </div>
      </div>
    </aside>
  );
}
