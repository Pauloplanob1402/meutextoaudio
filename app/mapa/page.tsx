import Link from "next/link";
import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { CATEGORIAS_MAPA, itensDaCategoria } from "@/lib/mapa";

export const metadata: Metadata = {
  title: "Mapa do Sauim · Sauim",
  description: "Veja o Sauim em 5 categorias e abra só o que você precisa agora.",
};

// 5 cartões. Cada um abre a lista da sua categoria (sem JavaScript: elemento nativo <details>).
export default function MapaPage() {
  const cats = CATEGORIAS_MAPA.map((c) => ({ ...c, itens: itensDaCategoria(c.id) }));
  return (
    <Shell>
      <div className="mp">
        <p className="crumb"><Link href="/#comecar">← Por onde começar</Link></p>
        <h1>O mapa do Sauim</h1>
        <p className="lead">Cada categoria resolve um problema. Toque na que combina com você agora e veja só o que importa.</p>
        <div className="mp-lista">
          {cats.map((c) => (
            <details key={c.id} className={`mp-cat${c.recomendada ? " rec" : ""}`} id={c.id}>
              <summary>
                <span>
                  {c.recomendada && <span className="sa-chip dark">Para quem está travado</span>}
                  <b>{c.titulo}</b>
                  <small>{c.texto}</small>
                </span>
                <em>{c.itens.length} {c.itens.length === 1 ? "ferramenta" : "ferramentas"}</em>
              </summary>
              <ul>
                {c.itens.map((i) => (
                  <li key={i.slug}>
                    <Link href={i.href}>
                      <span><b>{i.title}</b>{i.beta && <span className="chip" style={{ marginLeft: 8, fontSize: 12, padding: "1px 8px" }}>beta</span>}</span>
                      <small>{i.short}</small>
                    </Link>
                    {(i.free || i.start) && <span className="mp-tag">{i.free ? "Grátis" : "Bom para começar"}</span>}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <p className="count" style={{ marginTop: 22 }}>Prefere a lista completa? <Link className="link" href="/ferramentas">Ver todas as ferramentas →</Link></p>
      </div>
    </Shell>
  );
}
