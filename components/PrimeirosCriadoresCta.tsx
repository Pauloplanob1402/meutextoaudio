import Link from "next/link";
import { PRIMEIROS_CRIADORES } from "@/lib/primeirosCriadores";

// Convite honesto para o primeiro grupo de teste: sem depoimento inventado,
// sem número de usuários. A confiança vem de testar e de falar com quem faz.
export default function PrimeirosCriadoresCta() {
  return (
    <section id="primeiros-criadores" className="sa-sec" aria-labelledby="pc-home-h">
      <div className="wrap">
        <div className="pc-home">
          <span className="sa-chip dark">Primeiros criadores</span>
          <h2 id="pc-home-h">Estamos começando. Venha crescer com o Sauim.</h2>
          <p>
            Abrimos {PRIMEIROS_CRIADORES.vagas} vagas para criadores testarem o Sauim de perto, com o plano
            Criador grátis por {PRIMEIROS_CRIADORES.diasGratis} dias e suporte direto com o fundador.
          </p>
          <ul className="pc-home-lista">
            <li>Todas as vozes e ferramentas liberadas durante o teste</li>
            <li>Condição de fundador para quem continuar depois</li>
            <li>Em troca, só pedimos feedback sincero: sem obrigação de elogiar</li>
          </ul>
          <div className="sa-actions" style={{ justifyContent: "flex-start" }}>
            <Link className="btn go" href="/primeiros-criadores">Quero uma vaga</Link>
            <Link className="btn ghost" href="/primeiros-criadores#como-funciona">Como funciona</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
