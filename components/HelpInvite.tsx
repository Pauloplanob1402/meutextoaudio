"use client";
import Link from "next/link";
import { useState } from "react";
import { AREAS } from "@/lib/talentos";
import HelpMailButtons from "@/components/HelpMailButtons";

// Convite no pé de toda ferramenta em beta: curto, com a área e um botão.
export default function HelpInvite({ toolTitle }: { toolTitle: string }) {
  const [area, setArea] = useState("Outra área");
  return (
    <aside className="cx-invite" aria-labelledby="hi-t">
      <span className="cx-tag">Em teste</span>
      <h2 id="hi-t">Ajude a melhorar esta ferramenta</h2>
      <p>Sabe como ela pode ficar melhor? Conte para o Sauim.</p>
      <div className="field">
        <label htmlFor="hi-area">Minha área</label>
        <select id="hi-area" value={area} onChange={(e) => setArea(e.target.value)}>
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
      </div>
      <HelpMailButtons tool={toolTitle} area={area} />
      <p className="count"><Link href="/talentos">Faça parte do Sauim</Link></p>
    </aside>
  );
}
