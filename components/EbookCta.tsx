import Link from "next/link";
import { PACK } from "@/lib/ebook";

// Bloco de destaque do Meu e-book (home). Mesmo peso do Texto em áudio: é uma das ferramentas principais.
export default function EbookCta() {
  return (
    <aside className="sa-ebook" aria-labelledby="eb-h">
      <div className="sa-ebook-book" aria-hidden="true"><i /><b>Seu título</b><span>Seu nome</span></div>
      <div className="sa-ebook-txt">
        <span className="sa-chip dark">Novo · Principal</span>
        <h2 id="eb-h">Do seu texto ao e-book</h2>
        <p>Guarde os roteiros e descrições que você já escreve. A cada {PACK} conteúdos, o Sauim organiza um e-book em capítulos e entrega o arquivo EPUB pronto para publicar, com capa, sumário e a ficha do livro. Sem inteligência artificial e sem enviar nada para fora do seu navegador.</p>
        <ol>
          <li><b>1</b> Guarde</li>
          <li><b>2</b> Organize</li>
          <li><b>3</b> Publique</li>
        </ol>
        <div className="sa-actions" style={{ justifyContent: "flex-start" }}>
          <Link className="btn go" href="/ferramentas/meu-ebook">Criar meu e-book</Link>
          <Link className="btn ghost" href="/ferramentas/meu-ebook?exemplo=1">Ver um exemplo</Link>
        </div>
      </div>
    </aside>
  );
}
