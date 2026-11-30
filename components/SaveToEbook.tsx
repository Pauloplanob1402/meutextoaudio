"use client";
import { useState } from "react";
import Link from "next/link";
import { addItem, savedMessage, type EbookSource } from "@/lib/ebook";

// Botão "Mandar para o meu e-book": põe o texto no Meu e-book em um clique (fica só neste navegador).
export default function SaveToEbook({ text, source, title, label = "Mandar para o meu e-book" }: { text: string; source: EbookSource; title?: string; label?: string }) {
  const [msg, setMsg] = useState("");
  function save() {
    setMsg(savedMessage(addItem(text, source, title)));
  }
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", gap: 4 }}>
      <button className="chip" type="button" onClick={save} disabled={text.trim().length < 20}>{label}</button>
      {msg && (
        <span className="count" role="status" aria-live="polite">
          {msg} <Link href="/ferramentas/meu-ebook">Ver o meu e-book</Link>
        </span>
      )}
    </span>
  );
}
