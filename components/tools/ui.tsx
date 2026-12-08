"use client";
import { useEffect, useState } from "react";

// Guarda um valor no navegador (localStorage), sem quebrar se estiver bloqueado
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
  }, [key]);
  const set = (v: T) => {
    setValue(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  };
  return [value, set] as const;
}

export function CopyButton({ text, label = "Copiar", disabled }: { text: string; label?: string; disabled?: boolean }) {
  const [ok, setOk] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setOk(true);
      setTimeout(() => setOk(false), 2000);
    } catch {
      window.prompt("Copie o texto abaixo (Ctrl + C):", text);
    }
  }
  return (
    <button className="btn ghost" type="button" onClick={copy} disabled={disabled || !text}>
      {ok ? "Copiado!" : label}
    </button>
  );
}

export function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  const u = URL.createObjectURL(blob);
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 10000);
}

export const downloadText = (text: string, name: string, type = "text/plain") =>
  downloadBlob(new Blob([text], { type: `${type};charset=utf-8` }), name);

// Coloca uma ideia no calendário (usa o mesmo armazenamento da ferramenta Calendário de conteúdo)
export function addToCalendar(date: string, text: string): boolean {
  try {
    const key = "calendario-conteudo";
    const data = JSON.parse(localStorage.getItem(key) || "{}") as Record<string, { id: string; text: string; done: boolean }[]>;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    data[date] = [...(data[date] ?? []), { id, text, done: false }];
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export const fmtNum = (n: number) => n.toLocaleString("pt-BR");

// Botão "Colar texto": lê o que a pessoa copiou (WhatsApp, Word, site...) e coloca no campo, sem precisar apertar e segurar no celular.
// Se já há texto, entra onde está o cursor (ou no fim). Se o navegador não deixar ler a área de transferência, orienta o caminho manual.
export function PasteButton({ onText, targetId, current = "", max, disabled, label = "Colar texto" }: {
  onText: (v: string) => void; targetId: string; current?: string; max?: number; disabled?: boolean; label?: string;
}) {
  const [msg, setMsg] = useState("");
  async function paste() {
    setMsg("");
    const el = document.getElementById(targetId) as HTMLTextAreaElement | null;
    let clip = "";
    try {
      if (!navigator.clipboard?.readText) throw new Error("sem-suporte");
      clip = await navigator.clipboard.readText();
    } catch {
      el?.focus();
      setMsg("O navegador não deixou o botão ler o que você copiou. Toque e segure dentro do campo e escolha “Colar” (no computador: Ctrl + V).");
      return;
    }
    if (!clip.trim()) { setMsg("Não há nada copiado ainda. Copie um texto (no WhatsApp, no Word, em um site...) e toque em “Colar texto”."); return; }
    let next = clip;
    if (current.trim()) {
      if (el) {
        const a = Math.min(el.selectionStart ?? current.length, current.length);
        const b = Math.min(Math.max(el.selectionEnd ?? a, a), current.length);
        next = current.slice(0, a) + clip + current.slice(b);
      } else next = current + "\n\n" + clip;
    }
    let cut = false;
    if (max && next.length > max) { next = next.slice(0, max); cut = true; }
    onText(next);
    setMsg(cut ? `Texto colado e cortado em ${max!.toLocaleString("pt-BR")} caracteres (o limite).` : "Texto colado!");
  }
  return (
    <>
      <button className="chip chip-main" type="button" onClick={paste} disabled={disabled}>{label}</button>
      {msg && <span className="count" role="status" style={{ flexBasis: "100%", margin: 0 }}>{msg}</span>}
    </>
  );
}
