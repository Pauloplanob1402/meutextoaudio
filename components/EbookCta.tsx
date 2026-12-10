import Link from "next/link";
import { PACK } from "@/lib/ebook";

// Bloco de destaque do Meu e-book (home). Mesmo peso do Texto em áudio: é uma das ferramentas principais.
export default function EbookCta() {
  return (
    <aside className="sa-ebook" aria-labelledby="eb-h">
      <div className="sa-ebook-book" aria-hidden="true"><i /><b>Seu título</b><span>Seu nome</span></div>
      <div className="sa-ebook-txt">
        <span className="sa-chip dark">Novo · Principal</span>
        <h2 id="eb-h">Você escreve. O Sauim faz o e-book.</h2>
        <p>Envie os textos que você já escreve com um clique. {`A cada ${PACK} textos`}, o Sauim organiza os capítulos e entrega o e-book pronto para publicar, com capa e ficha.</p>
        <ol>
          <li><b>1</b> Envie com um clique</li>
          <li><b>2</b> O Sauim organiza</li>
          <li><b>3</b> Baixe e publique</li>
        </ol>
        <div className="sa-actions" style={{ justifyContent: "flex-start" }}>
          <Link className="btn go" href="/ferramentas/meu-ebook">Criar meu e-book</Link>
          <Link className="btn ghost" href="/ferramentas/meu-ebook?exemplo=1">Ver um exemplo</Link>
        </div>
      </div>
    </aside>
  );
}
