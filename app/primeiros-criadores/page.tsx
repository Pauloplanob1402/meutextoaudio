import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PrimeirosCriadoresForm from "@/components/PrimeirosCriadoresForm";
import AmostraVoz from "@/components/AmostraVoz";
import { CONDICAO_FUNDADOR, PRIMEIROS_CRIADORES } from "@/lib/primeirosCriadores";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Primeiros criadores · Sauim",
  description: `O Sauim está começando e procura ${PRIMEIROS_CRIADORES.vagas} criadores para testar de perto: plano Criador grátis por ${PRIMEIROS_CRIADORES.diasGratis} dias, suporte direto com a Equipe Sauim e feedback sincero em troca.`,
};

export default function PrimeirosCriadores() {
  return (
    <Shell>
      <div className="tp cx">
        <section className="cx-hero pc-hero">
          <div>
            <span className="cx-tag">Primeiros criadores · {PRIMEIROS_CRIADORES.vagas} vagas · {PRIMEIROS_CRIADORES.diasGratis} dias de Criador grátis</span>
            <h1>Estamos começando. Venha crescer com o Sauim.</h1>
            <p className="lead">
              Ainda não temos depoimentos para mostrar, e preferimos dizer isso com clareza.
              O que temos é um produto pronto para testar e vontade de ouvir quem cria.
            </p>
            <a className="btn go" href="#candidatura">Quero uma vaga</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pc-hero-img" src="/sauim-mascote.jpg" alt="Mascote do Sauim, um sauim de fone de ouvido, sorrindo" width={1264} height={843} />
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
              <span>Plano Criador grátis por {PRIMEIROS_CRIADORES.diasGratis} dias, suporte direto com a Equipe Sauim e {CONDICAO_FUNDADOR}.</span>
            </li>
            <li>
              <b>O que pedimos em troca</b>
              <span>Feedback sincero e uma conversa curta de acompanhamento. Se a experiência for boa, pedimos permissão para publicar seu nome, canal e depoimento. Sem obrigação de elogiar.</span>
            </li>
          </ul>
          <p className="count">
            São {PRIMEIROS_CRIADORES.vagas} vagas porque queremos acompanhar cada pessoa de perto.
            A candidatura não garante a vaga: a Equipe Sauim lê todas e responde pessoalmente {PRIMEIROS_CRIADORES.prazoResposta}.
            Quem for escolhido recebe a liberação do plano Criador depois da conversa inicial.
          </p>
        </section>

        <AmostraVoz origem="primeiros-criadores" />

        <section className="cx-sec" aria-labelledby="pc-depois">
          <h2 id="pc-depois">O que acontece depois da candidatura</h2>
          <ol className="pc-passos">
            <li><b>Você envia</b><span>A candidatura chega por e-mail para {LEGAL.email}. Nada é publicado e nenhum dado é vendido.</span></li>
            <li><b>A Equipe Sauim responde</b><span>Resposta pessoal {PRIMEIROS_CRIADORES.prazoResposta}, escolhida ou não a sua candidatura.</span></li>
            <li><b>Conversa curta</b><span>Se você for uma das {PRIMEIROS_CRIADORES.vagas} pessoas escolhidas, combinamos uma conversa breve para conhecer o seu canal.</span></li>
            <li><b>Criador liberado</b><span>Depois da conversa, o plano Criador fica grátis por {PRIMEIROS_CRIADORES.diasGratis} dias, com suporte direto. Antes do fim, você recebe a condição de fundador para decidir com calma se continua.</span></li>
          </ol>
          <div className="pc-humano">
            <p>
              Somos uma equipe apaixonada por tecnologia e YouTube. Criamos o Sauim para quem trava
              entre a ideia e o vídeo publicado. Ainda estamos no começo, e é justamente por isso que
              queremos os primeiros criadores por perto: para ouvir o que ajuda, o que confunde e o que
              falta, e melhorar com vocês. Se entrar, você fala direto com a gente pelo{" "}
              <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
            </p>
            <p className="pc-assina">— Equipe Sauim</p>
          </div>
        </section>

        <section className="cx-sec" aria-labelledby="pc-candidatura">
          <h2 id="pc-candidatura">Sua candidatura</h2>
          <div id="candidatura" className="cx-card cx-formcard">
            <h3>Conte um pouquinho de você</h3>
            <p>Leva menos de 2 minutos. Ao enviar, a candidatura chega por e-mail para <b>{LEGAL.email}</b> e você vê a confirmação aqui na tela.</p>
            <PrimeirosCriadoresForm />
          </div>
        </section>
      </div>
    </Shell>
  );
}
