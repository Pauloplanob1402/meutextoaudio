"use client";
import { useState } from "react";
import Link from "next/link";
import { FreeCardCta, ProAnnualCta, ProCardCta } from "./PlanCtas";

// Cartões da página /planos, com alternância mensal/anual do plano Criador.
// Os preços chegam prontos de lib/brand.ts (a mesma fonte da home e da cobrança);
// aqui só muda o que a pessoa vê, nenhuma regra comercial.
type Props = {
  billing: boolean;
  criadorMensal: string;
  criadorAnual: string;
  anualPorMes: string;
  anualEconomia: string;
  anualFreeLabel: string | null;
  estudio: string;
  extras: number;
  total: number;
  gratuitas: number;
  vozesGratis: string;
  vozesCriador: string;
};

export default function PlanosCards(p: Props) {
  const [period, setPeriod] = useState<"mensal" | "anual">("mensal");
  const anual = period === "anual";
  return (
    <>
      <p className="pl-periodo-label" id="pl-periodo">Período do plano Criador <span>(o Grátis e o Estúdio não mudam)</span></p>
      <div className="period" role="group" aria-labelledby="pl-periodo" style={{ maxWidth: 520 }}>
        <button type="button" aria-pressed={!anual} onClick={() => setPeriod("mensal")}>
          Mensal
          <small>{p.criadorMensal} por mês</small>
        </button>
        <button type="button" aria-pressed={anual} onClick={() => setPeriod("anual")}>
          Anual {p.anualFreeLabel && <em>{p.anualFreeLabel}</em>}
          <small>{p.criadorAnual} por ano</small>
        </button>
      </div>

      <div className="plans sa-plans">
        <div className="plan free">
          <span className="sa-chip">Para começar</span>
          <h3>Grátis</h3>
          <div className="price">R$ 0 <small>/mês</small></div>
          <p className="sa-plan-sub">Para quem está começando e quer o primeiro vídeo no ar, sem cadastro e sem cartão.</p>
          <ul>
            <li>Texto em áudio (MP3 e WAV) com as vozes {p.vozesGratis}</li>
            <li>Controle de velocidade e pausas</li>
            <li>{p.gratuitas} ferramentas gratuitas, incluindo Destravar, Ideias de vídeo, Gerador de títulos, Checklist de lançamento e Planejador de Cortes por Link</li>
            <li>Sem créditos de áudio: a narração é gerada no seu navegador</li>
          </ul>
          <FreeCardCta href="/#texto-audio" origem="planos" />
        </div>

        <div className="plan pro">
          <span className="sa-chip dark">Tudo liberado</span>
          <h3>Criador</h3>
          <div className="price">
            {anual ? p.criadorAnual : p.criadorMensal} <small>{anual ? "/ano" : "/mês"}</small>
          </div>
          <p className="sa-plan-sub">
            {anual
              ? `Equivale a ${p.anualPorMes} por mês: você economiza ${p.anualEconomia} no ano.`
              : "Do primeiro vídeo à publicação: todas as vozes e todas as ferramentas."}
          </p>
          <ul>
            <li>Tudo do plano Grátis</li>
            <li>As demais vozes: {p.vozesCriador}</li>
            <li>Todas as {p.total} ferramentas ({p.extras} extras), incluindo o Meu e-book</li>
            <li>Para quem publica com constância e quer cada etapa do vídeo em um só lugar</li>
          </ul>
          {p.billing ? (
            anual ? <ProAnnualCta label="Assinar o Criador anual" origem="planos" /> : <ProCardCta origem="planos" />
          ) : (
            <span className="soon">Assinatura em breve</span>
          )}
        </div>

        <div className="plan studio">
          <span className="sa-chip">Premium · em breve</span>
          <h3>Estúdio</h3>
          <div className="price">{p.estudio} <small>/mês</small></div>
          <p className="sa-plan-sub">Para quem produz em escala. Ainda não está disponível e não tem data prometida.</p>
          <ul>
            <li>Tudo do plano Criador</li>
            <li>Múltiplos perfis de DNA de marca salvos</li>
            <li>Exportação em lote de roteiros, capítulos e .srt</li>
            <li>Calendários editoriais separados por canal</li>
          </ul>
          <Link className="btn ghost" href="/primeiros-criadores">Entrar para os primeiros criadores</Link>
        </div>
      </div>
    </>
  );
}
