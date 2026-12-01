import type { Metadata } from "next";
import Shell from "@/components/Shell";
import BetaCards from "@/components/BetaCards";
import TalentForm from "@/components/TalentForm";

export const metadata: Metadata = {
  title: "Faça parte · Sauim",
  description: "O Sauim constrói ferramentas em teste aberto e melhora com a ajuda de quem testa. Veja como participar.",
};

export default function Talentos() {
  return (
    <Shell>
      <div className="tp cx">
        <section className="cx-hero">
          <h1>Construímos ferramentas em teste aberto</h1>
          <p className="lead">Cada ferramenta melhora com o uso e com a ajuda de quem testa.</p>
          <a className="btn go" href="#ajudar">Quero ajudar</a>
        </section>

        <section className="cx-sec" aria-labelledby="cx-t">
          <h2 id="cx-t">Ferramentas em teste</h2>
          <BetaCards />
        </section>

        <section className="cx-sec" aria-labelledby="cx-f">
          <h2 id="cx-f">Faça parte</h2>
          <ul className="cx-3">
            <li><b>Quem pode ajudar</b><span>Desenvolvimento, design, voz e áudio, redação e testes.</span></li>
            <li><b>Como pode ser</b><span>Projeto pontual (freela) ou dedicação em home office.</span></li>
            <li><b>E depois?</b><span>O Sauim responde quando houver uma demanda para o seu perfil.</span></li>
          </ul>
          <div id="ajudar" className="cx-card cx-formcard">
            <h3>Quero ajudar</h3>
            <TalentForm />
          </div>
          <p className="count">Enviar uma mensagem não cria vínculo nem promessa de contratação.</p>
        </section>
      </div>
    </Shell>
  );
}
