import Link from "next/link";
import { TRILHAS } from "@/lib/trilhas";

// "Por onde começar?": 4 portas (dores). A primeira vem em destaque como caminho recomendado.
export default function Portas() {
  return (
    <section id="comecar" className="sa-sec">
      <div className="wrap">
        <p className="sa-eyebrow">Por onde começar?</p>
        <h2>Do primeiro vídeo ao canal no ar, sem se perder.</h2>
        <p className="sa-lead">Escolha o que combina com você agora. O Sauim leva você por um caminho curto, um passo de cada vez.</p>
        <div className="sa-steps">
          {TRILHAS.map((t) => (
            <Link key={t.id} href={`/comecar/${t.id}`} className={`sa-step${t.recomendada ? " rec" : ""}`}>
              {t.recomendada && <span className="sa-chip dark">Recomendado para começar</span>}
              <h3>{t.porta}</h3>
              <p>{t.resumo}</p>
              <div className="sa-step-foot"><span>{t.passos.length} passos</span><b>Ver o caminho →</b></div>
            </Link>
          ))}
        </div>
        <p className="sa-more">Já conhece o Sauim? <Link className="link" href="/mapa">Ver o mapa →</Link>&nbsp;·&nbsp;<Link className="link" href="/ferramentas">Ver todas as ferramentas →</Link></p>
      </div>
    </section>
  );
}
