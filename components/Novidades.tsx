import Link from "next/link";
import { NOVIDADES } from "@/lib/novidades";

// "Novidades no Sauim": até 3 cartões. Fica separado das portas para não competir com elas.
export default function Novidades() {
  if (NOVIDADES.length === 0) return null;
  return (
    <section id="novidades" className="sa-sec">
      <div className="wrap">
        <p className="sa-eyebrow">Novidades no Sauim</p>
        <h2>O que chegou há pouco.</h2>
        <div className="sa-steps nv-lista">
          {NOVIDADES.map((n) => (
            <Link key={n.id} href={n.href} className="sa-step">
              <span className="sa-chip">{n.tipo}</span>
              <h3>{n.titulo}</h3>
              <p>{n.texto}</p>
              <div className="sa-step-foot"><span /><b>{n.botao} →</b></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
