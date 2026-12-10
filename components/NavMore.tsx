"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Menu "Mais": junta Meu e-book e Colorir grátis em um só item, para o topo não quebrar em duas linhas.
export default function NavMore() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const fora = (e: MouseEvent | TouchEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", fora);
    document.addEventListener("touchstart", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fora);
      document.removeEventListener("touchstart", fora);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div className="sa-navmore" ref={box}>
      <button type="button" className="sa-navmore-btn" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        Mais <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="sa-navmore-panel" role="menu">
          <Link href="/ferramentas/meu-ebook" role="menuitem" onClick={() => setOpen(false)}>
            <b>Meu e-book</b>
            <span>Você escreve. O Sauim faz o livro.</span>
          </Link>
          <Link href="/primeiros-criadores" role="menuitem" onClick={() => setOpen(false)}>
            <b>Primeiros criadores</b>
            <span>10 vagas com Criador grátis por 60 dias.</span>
          </Link>
          <Link href="/colorir" role="menuitem" onClick={() => setOpen(false)}>
            <b>Colorir grátis</b>
            <span>Livro do Sauim para imprimir.</span>
          </Link>
        </div>
      )}
    </div>
  );
}
