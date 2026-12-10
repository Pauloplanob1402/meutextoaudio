import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import PlanosCards from "@/components/PlanosCards";
import { ANNUAL, EXTRAS, FREE_TOTAL, PRICE, TOTAL, brl } from "@/lib/brand";
import { LEGAL } from "@/lib/legal";
import { voiceNames } from "@/lib/voices";

export const metadata: Metadata = {
  title: "Planos · Sauim",
  description: `Compare os planos do Sauim: Grátis sem cadastro, Criador por ${brl(PRICE.criador)}/mês ou ${brl(ANNUAL.price)}/ano com todas as vozes e ferramentas, e Estúdio em breve.`,
};

// Página própria de planos. Preços e contagens vêm de lib/brand.ts (a mesma fonte
// da home e da cobrança) e as respostas do FAQ vêm dos Termos de Uso: nada aqui
// promete o que o produto ainda não faz.
export default function Planos() {
  const billing = Boolean(process.env.MP_ACCESS_TOKEN && process.env.MP_WEBHOOK_SECRET && Number(process.env.PRO_PRICE_BRL) > 0);
  return (
    <Shell>
      <div className="tp cx">
        <section className="cx-hero pl-hero">
          <div>
            <span className="cx-tag">Planos</span>
            <h1>Comece grátis. Cresça no seu ritmo.</h1>
            <p className="lead">
              São {TOTAL} ferramentas e a narração é gerada no seu navegador, sem créditos de áudio.
              O plano Criador libera as demais vozes e todas as ferramentas.
            </p>
          </div>
          <aside className="pl-resumo" aria-label="Resumo dos planos">
            <p><b>Grátis</b><span>R$ 0, sem cadastro</span></p>
            <p><b>Criador</b><span>{brl(PRICE.criador)}/mês ou {brl(ANNUAL.price)}/ano</span></p>
            <p><b>Estúdio</b><span>Em breve, sem data prometida</span></p>
          </aside>
        </section>

        <section className="cx-sec" aria-label="Planos do Sauim">
          <PlanosCards
            billing={billing}
            criadorMensal={brl(PRICE.criador)}
            criadorAnual={brl(ANNUAL.price)}
            anualPorMes={brl(ANNUAL.perMonth)}
            anualEconomia={brl(ANNUAL.saving)}
            anualFreeLabel={ANNUAL.freeLabel}
            estudio={brl(PRICE.estudio)}
            extras={EXTRAS}
            total={TOTAL}
            gratuitas={FREE_TOTAL}
            vozesGratis={voiceNames("free")}
            vozesCriador={voiceNames("pro")}
          />
          <p className="count" style={{ marginTop: 16 }}>
            Quer testar o Criador antes de assinar? Estamos procurando os{" "}
            <Link href="/primeiros-criadores">primeiros criadores</Link> do Sauim.
          </p>
        </section>

        <section className="cx-sec" aria-labelledby="pl-comparacao">
          <h2 id="pl-comparacao">Comparando os planos</h2>
          <div className="pl-table-wrap">
            <table className="pl-table">
              <thead>
                <tr><th scope="col"> </th><th scope="col">Grátis</th><th scope="col">Criador</th><th scope="col">Estúdio (em breve)</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Preço</th>
                  <td>R$ 0/mês</td>
                  <td>{brl(PRICE.criador)}/mês ou {brl(ANNUAL.price)}/ano</td>
                  <td>{brl(PRICE.estudio)}/mês, quando lançar</td>
                </tr>
                <tr>
                  <th scope="row">Ferramentas</th>
                  <td>{FREE_TOTAL} gratuitas</td>
                  <td>Todas as {TOTAL}</td>
                  <td>Tudo do Criador, mais recursos de escala</td>
                </tr>
                <tr>
                  <th scope="row">Vozes do Texto em áudio</th>
                  <td>{voiceNames("free")}</td>
                  <td>Todas: {voiceNames("free")}, {voiceNames("pro")}</td>
                  <td>Todas</td>
                </tr>
                <tr>
                  <th scope="row">Cadastro</th>
                  <td>Não precisa</td>
                  <td>Conta com e-mail e senha ou Google</td>
                  <td>—</td>
                </tr>
                <tr>
                  <th scope="row">Para quem</th>
                  <td>Quem está começando</td>
                  <td>Quem publica com constância</td>
                  <td>Quem produz em escala</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="cx-sec" aria-labelledby="pl-faq">
          <h2 id="pl-faq">Perguntas sobre os planos</h2>
          <div className="faq">
            <details>
              <summary>Preciso de cadastro para usar o plano Grátis?</summary>
              <p>Não. O Texto em áudio com as vozes gratuitas e as {FREE_TOTAL} ferramentas gratuitas funcionam sem conta e sem cartão. Você só cria uma conta para assinar o plano Criador.</p>
            </details>
            <details>
              <summary>Como pago o plano Criador?</summary>
              <p>No Pix ou no cartão, com pagamento processado pelo Mercado Pago. O Pix mensal vale por 30 dias e o Pix anual por 1 ano, e nenhum dos dois renova sozinho. No cartão, a assinatura renova sozinha: todo mês no mensal e uma vez por ano no anual, até você cancelar.</p>
            </details>
            <details>
              <summary>Qual é a diferença entre o mensal e o anual?</summary>
              <p>É o mesmo plano Criador, com as mesmas vozes e ferramentas. No anual você paga {brl(ANNUAL.price)} uma vez e economiza {brl(ANNUAL.saving)} em relação a 12 meses no mensal{ANNUAL.freeLabel ? ` (${ANNUAL.freeLabel})` : ""}.</p>
            </details>
            <details>
              <summary>Posso cancelar quando quiser? O que acontece?</summary>
              <p>Pode, sozinho, na página <Link href="/conta">Minha conta</Link>. No mensal no cartão, o acesso ao Criador termina na hora e nenhuma nova cobrança é feita. No anual no cartão, você cancela a renovação e continua com o Criador até o fim do período que já pagou. O Pix não renova sozinho: o plano termina na data indicada na sua conta. Depois disso, você volta a usar os recursos do plano Grátis.</p>
            </details>
            <details>
              <summary>E se eu me arrepender da assinatura?</summary>
              <p>Você pode desistir em até 7 dias corridos, contados da contratação, e pedir o reembolso integral do valor pago. Escreva para <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> usando o e-mail da sua conta.</p>
            </details>
            <details>
              <summary>Meu texto é enviado para algum servidor?</summary>
              <p>Não. A voz é carregada no seu navegador e o áudio é gerado ali mesmo: o seu texto não sai do seu aparelho, em nenhum plano. Os detalhes estão na <Link href="/privacidade">Política de Privacidade</Link>.</p>
            </details>
            <details>
              <summary>Posso usar o áudio em vídeos monetizados ou projetos comerciais?</summary>
              <p>Você pode usar o Sauim para fins pessoais ou profissionais, dentro da lei. O áudio é criado por uma voz sintética de código aberto, e a licença da voz usada também vale para o uso que você fizer do áudio: se o projeto é comercial, confira a licença da voz antes, como explicam os <Link href="/termos">Termos de Uso</Link>.</p>
            </details>
            <details>
              <summary>Quando o plano Estúdio chega?</summary>
              <p>Ainda não há data prometida. O que está marcado como “em breve” ainda não está disponível. Enquanto isso, o plano Criador já libera todas as vozes e todas as ferramentas.</p>
            </details>
            <details>
              <summary>O preço pode mudar?</summary>
              <p>Se o preço mudar, avisaremos antes, e o novo valor só vale para renovações futuras. Você poderá cancelar antes disso.</p>
            </details>
            <details>
              <summary>Como falo com vocês?</summary>
              <p>Escreva para <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. É o mesmo canal para dúvidas sobre a assinatura, reembolso e os seus dados.</p>
            </details>
          </div>
          <p className="count" style={{ marginTop: 20 }}>
            As regras completas estão nos <Link href="/termos">Termos de Uso</Link> e na{" "}
            <Link href="/privacidade">Política de Privacidade</Link>.
          </p>
        </section>
      </div>
    </Shell>
  );
}
