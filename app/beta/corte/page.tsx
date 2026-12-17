import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import LinkCut from "@/components/tools/LinkCut";
import { podeCortar } from "@/lib/corte";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Teste fechado · Sauim", robots: { index: false, follow: false } };

export default async function CorteBetaPage() {
  if (!(await podeCortar())) notFound();
  return (
    <Shell>
      <div className="tp">
        <h1>Baixar trecho pelo link</h1>
        <p className="lead">Teste fechado. Use só vídeos seus ou autorizados pelo dono do canal. O link vai para o nosso servidor, que corta o trecho e apaga o arquivo em seguida.</p>
        <LinkCut />
      </div>
    </Shell>
  );
}
