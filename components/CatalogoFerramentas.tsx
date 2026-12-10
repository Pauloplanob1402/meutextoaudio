"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { GROUPS, MAIN_TOOLS, EXTRA_TOOLS, type ToolInfo } from "@/lib/tools";
import { STAGES, stageCount } from "@/lib/brand";
import { medir } from "@/lib/medicao";

// Catálogo de /ferramentas com busca e filtro "Grátis" no navegador.
// As contagens exibidas são as do que está na tela: sem conta para o visitante fazer.
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

type Item = ToolInfo & { href: string };

const TEXTO_EM_AUDIO: Item = {
  slug: "texto-em-audio",
  group: "roteiro",
  free: true,
  main: true,
  title: "Texto em áudio",
  short: "Cole o roteiro e baixe a narração em MP3 ou WAV, com controle de velocidade e pausas.",
  intro: "",
  href: "/#texto-audio",
};

export default function CatalogoFerramentas() {
  const [busca, setBusca] = useState("");
  const [soGratis, setSoGratis] = useState(false);
  const buscaMedida = useRef(false);
  const q = norm(busca.trim());

  const combina = (t: ToolInfo) =>
    (!soGratis || t.free) && (!q || norm(`${t.title} ${t.short}`).includes(q));

  const principais = useMemo(
    () => [TEXTO_EM_AUDIO, ...MAIN_TOOLS.map((t) => ({ ...t, href: `/ferramentas/${t.slug}` }))].filter(combina),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, soGratis],
  );
  const extras = useMemo(() => EXTRA_TOOLS.filter(combina), // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, soGratis]);
  const totalVisivel = principais.length + extras.length;
  const filtrando = Boolean(q) || soGratis;

  return (
    <>
      <div className="cat-busca" role="search">
        <label className="cat-busca-campo">
          <span>Buscar ferramenta</span>
          <input
            type="search"
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              // Mede só que a busca foi usada, nunca o texto buscado.
              if (!buscaMedida.current && e.target.value.trim()) {
                buscaMedida.current = true;
                medir("busca_ferramentas_usada");
              }
            }}
            placeholder="Ex.: título, legenda, miniatura…"
          />
        </label>
        <button
          type="button"
          className={"chip cat-gratis" + (soGratis ? " on" : "")}
          aria-pressed={soGratis}
          onClick={() => {
            if (!soGratis) medir("filtro_gratuitas_usado");
            setSoGratis((v) => !v);
          }}
        >
          Só as gratuitas
        </button>
        {filtrando && (
          <p className="count" role="status">
            {totalVisivel === 0
              ? "Nenhuma ferramenta encontrada com esse filtro."
              : `${totalVisivel} ${totalVisivel === 1 ? "ferramenta encontrada" : "ferramentas encontradas"}.`}{" "}
            <button type="button" className="cat-limpar" onClick={() => { setBusca(""); setSoGratis(false); }}>
              Limpar filtro
            </button>
          </p>
        )}
      </div>

      {!filtrando && (
        <p className="sa-jump">
          {STAGES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.n} • {s.tag}</a>)}
        </p>
      )}

      {STAGES.map((s) => {
        const principaisDaEtapa = s.id === "feito" ? principais : [];
        const grupos = GROUPS
          .filter((g) => s.groups.includes(g.id))
          .map((g) => ({ g, tools: extras.filter((t) => t.group === g.id) }))
          .filter(({ tools }) => tools.length > 0);
        if (filtrando && principaisDaEtapa.length === 0 && grupos.length === 0) return null;
        return (
          <section className="sa-stage" id={s.id} key={s.id}>
            <p className="sa-eyebrow">{s.n} • {s.tag} • {stageCount(s)} {s.unit}</p>
            <h2 className="sa-stage-h">{s.title}</h2>
            <p className="sa-lead">{s.text}</p>
            <div className="sa-mains">
            {principaisDaEtapa.map((t) => (
              <Link className="sa-main" href={t.href} key={t.slug}>
                <div>
                  <span className="sa-chip dark">Principal</span>{" "}
                  <span className={`sa-chip sa-plan-chip ${t.free ? "free" : "pro"}`}>{t.free ? "Grátis" : "Criador"}</span>
                  {t.beta && <> <span className="sa-chip">beta</span></>}
                  <h3>{t.title}</h3>
                  <p>{t.short}</p>
                </div>
                <div className="sa-main-side">{(t.badges ?? []).map((b) => <span key={b}>{b}</span>)}<b>Abrir →</b></div>
              </Link>
            ))}
            </div>
            {grupos.map(({ g, tools }) => (
              <div className="group" key={g.id}>
                <h3 className="sa-group-h">{g.title}</h3>
                <p>{g.hint}</p>
                <div className="cards">
                  {tools.map((t) => (
                    <Link className="tcard" href={`/ferramentas/${t.slug}`} key={t.slug}>
                      <div className="tcard-badges">
                        <span className={`badge plan-badge ${t.free ? "free" : "pro"}`}>{t.free ? "Grátis" : "Criador"}</span>
                        {t.free && t.start && <span className="badge">Bom para começar</span>}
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
        );
      })}
    </>
  );
}
