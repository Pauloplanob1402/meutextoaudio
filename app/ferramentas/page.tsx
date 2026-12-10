import Link from "next/link";
import type { Metadata } from "next";
import Shell from "@/components/Shell";
import ColorirCta from "@/components/ColorirCta";
import { GROUPS, MAIN_TOOLS, EXTRA_TOOLS as TOOLS } from "@/lib/tools";
import { EXTRAS, FREE_TOTAL, MAINS, STAGES, TOTAL, stageCount } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Ferramentas para criadores de YouTube · Sauim",
  description: "Texto em áudio, gerador de capítulos e legendas, thumbnail pronta e mais. Direto no navegador, sem enviar seus arquivos.",
};

export default function Ferramentas() {
  return (
    <Shell>
      <div className="tp">
        <h1>Todas as ferramentas para criadores</h1>
        <p className="lead">{TOTAL} ferramentas no total ({MAINS} principais e {EXTRAS} extras), tudo no seu navegador. {FREE_TOTAL} são gratuitas — Texto em áudio, Destravar, Ideias de vídeo, Gerador de títulos e Checklist de lançamento. As demais fazem parte do plano Criador.</p>
        <ColorirCta compact />
        <p className="sa-jump">
          {STAGES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.n} • {s.tag}</a>)}
        </p>
        {STAGES.map((s) => (
          <section className="sa-stage" id={s.id} key={s.id}>
            <p className="sa-eyebrow">{s.n} • {s.tag} • {stageCount(s)} {s.unit}</p>
            <h2 className="sa-stage-h">{s.title}</h2>
            <p className="sa-lead">{s.text}</p>
            {s.id === "feito" && (
              <Link className="sa-main" href="/#texto-audio">
                <div>
                  <span className="sa-chip dark">Principal</span> <span className="sa-chip sa-plan-chip free">Grátis</span>
                  <h3>Texto em áudio</h3>
                  <p>Cole o roteiro e baixe a narração em MP3 ou WAV, com controle de velocidade e pausas.</p>
                </div>
                <div className="sa-main-side"><b>Abrir →</b></div>
              </Link>
            )}
            {s.id === "feito" && MAIN_TOOLS.map((t) => (
              <Link className="sa-main" href={`/ferramentas/${t.slug}`} key={t.slug}>
                <div>
                  <span className="sa-chip dark">Principal</span> <span className={`sa-chip sa-plan-chip ${t.free ? "free" : "pro"}`}>{t.free ? "Grátis" : "Criador"}</span>{t.beta && <> <span className="sa-chip">beta</span></>}
                  <h3>{t.title}</h3>
                  <p>{t.short}</p>
                </div>
                <div className="sa-main-side">{(t.badges ?? []).map((b) => <span key={b}>{b}</span>)}<b>Abrir →</b></div>
              </Link>
            ))}
            {GROUPS.filter((g) => s.groups.includes(g.id) && TOOLS.some((t) => t.group === g.id)).map((g) => (
              <div className="group" key={g.id}>
                <h3 className="sa-group-h">{g.title}</h3>
                <p>{g.hint}</p>
                <div className="cards">
                  {TOOLS.filter((t) => t.group === g.id).map((t) => (
                    <Link className="tcard" href={`/ferramentas/${t.slug}`} key={t.slug}>
                      <div className="tcard-badges">
                        <span className={`badge plan-badge ${t.free ? "free" : "pro"}`}>{t.free ? "Grátis" : "Criador"}</span>
                        {t.start && <span className="badge">Bom para começar</span>}
                        {t.beta && <span className="badge">beta</span>}
                      </div>
                      <h3>{t.title}</h3>
                      <p>{t.short}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </Shell>
  );
}
