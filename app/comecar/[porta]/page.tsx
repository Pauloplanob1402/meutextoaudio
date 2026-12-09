import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Shell from "@/components/Shell";
import TrilhaPassos, { type PassoView } from "@/components/TrilhaPassos";
import { TRILHAS, getTrilha, resolvePasso } from "@/lib/trilhas";

export const dynamicParams = false;
export const generateStaticParams = () => TRILHAS.map((t) => ({ porta: t.id }));

export async function generateMetadata({ params }: { params: Promise<{ porta: string }> }): Promise<Metadata> {
  const t = getTrilha((await params).porta);
  return t ? { title: `${t.titulo} · Sauim`, description: `${t.subtitulo} ${t.resumo}` } : {};
}

export default async function TrilhaPage({ params }: { params: Promise<{ porta: string }> }) {
  const { porta } = await params;
  const trilha = getTrilha(porta);
  if (!trilha) notFound();

  const passos: PassoView[] = [];
  for (const p of trilha.passos) {
    const r = resolvePasso(p.slug);
    if (!r) continue; // se uma ferramenta sair do ar, o passo some em vez de quebrar a página
    const e = p.extra ? resolvePasso(p.extra) : null;
    passos.push({ titulo: p.titulo, texto: p.texto, href: r.href, ferramenta: r.title, free: r.free, extra: e ? { href: e.href, title: e.title } : undefined });
  }
  const outras = TRILHAS.filter((t) => t.id !== trilha.id).slice(0, 3);

  return (
    <Shell>
      <div className="tr">
        <p className="crumb"><Link href="/#comecar">← Por onde começar</Link></p>
        <h1>{trilha.titulo}</h1>
        <p className="lead">{trilha.subtitulo}</p>
        <TrilhaPassos id={trilha.id} passos={passos} />
        <h2 className="tr-outras">Outros caminhos</h2>
        <ul className="tr-outras-lista">
          {outras.map((t) => <li key={t.id}><Link className="link" href={`/comecar/${t.id}`}>{t.porta}</Link></li>)}
        </ul>
      </div>
    </Shell>
  );
}
