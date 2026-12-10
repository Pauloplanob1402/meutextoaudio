import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PrimeirosCriadoresForm from "@/components/PrimeirosCriadoresForm";
import { PRIMEIROS_CRIADORES } from "@/lib/primeirosCriadores";

export const metadata: Metadata = {
  title: "Primeiros criadores · Sauim",
  description: `O Sauim está começando e procura ${PRIMEIROS_CRIADORES.vagas} criadores para testar de perto: plano Criador grátis por ${PRIMEIROS_CRIADORES.diasGratis} dias, suporte direto com o fundador e feedback sincero em troca.`,
};

export default function PrimeirosCriadores() {
  return (
    <Shell>
      <div className="tp cx">
        <section className="cx-hero">
          <span className="cx-tag">Primeiros criadores · {PRIMEIROS_CRIADORES.vagas} vagas</span>
          <h1>Estamos começando. Venha crescer com o Sauim.</h1>
          <p className="lead">
            Ainda não temos depoimentos para mostrar, e preferimos dizer isso com clareza.
            O que temos é um produto pronto para testar e vontade de ouvir quem cria.
          </p>
          <a className="btn go" href="#candidatura">Quero uma vaga</a>
        </section>

        <section id="como-funciona" className="cx-sec" aria-labelledby="pc-como">
          <h2 id="pc-como">Como funciona</h2>
          <ul className="cx-3">
            <li>
              <b>Para quem é</b>
              <span>Criadores começando ou com canal pequeno, que querem sair do roteiro ao vídeo publicado sem se perder.</span>
            </li>
            <li>
              <b>O que você recebe</b>
              <span>Plano Criador grátis por {PRIMEIROS_CRIADORES.diasGratis} dias, suporte direto com o fundador e condição de fundador para continuar depois do teste.</span>
            </li>
            <li>
              <b>O que pedimos em troca</b>
              <span>Feedback sincero e uma conversa curta de acompanhamento. Se a experiência for boa, pedimos permissão para publicar seu nome, canal e depoimento. Sem obrigação de elogiar.</span>
            </li>
          </ul>
          <p className="count">
            São {PRIMEIROS_CRIADORES.vagas} vagas porque queremos acompanhar cada pessoa de perto.
            A candidatura não garante a vaga: o fundador lê todas e responde pessoalmente.
            Quem for escolhido recebe a liberação do plano Criador depois da conversa inicial.
          </p>
        </section>

        <section className="cx-sec" aria-labelledby="pc-candidatura">
          <h2 id="pc-candidatura">Sua candidatura</h2>
          <div id="candidatura" className="cx-card cx-formcard">
            <h3>Conte um pouquinho de você</h3>
            <p>Leva menos de 2 minutos. O formulário prepara um e-mail pronto para você enviar.</p>
            <PrimeirosCriadoresForm />
          </div>
        </section>
      </div>
    </Shell>
  );
}
