"use client";
// Capa simples do e-book em PNG, no tamanho mais usado pelas lojas (1600 x 2560 px, proporção 1,6:1). Só no navegador (canvas).
export type CoverTheme = { id: string; name: string; bg: string; fg: string; accent: string };
export const COVER_THEMES: CoverTheme[] = [
  { id: "azul", name: "Azul Sauim", bg: "#3b3bf0", fg: "#ffffff", accent: "#ffd84d" },
  { id: "noite", name: "Noite", bg: "#12122a", fg: "#f4f4ff", accent: "#8b8bff" },
  { id: "creme", name: "Creme", bg: "#f6efe2", fg: "#1c1a17", accent: "#c0492b" },
  { id: "verde", name: "Verde", bg: "#12503b", fg: "#f2fff8", accent: "#ffd84d" },
];

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

export async function makeCover(title: string, subtitle: string, author: string, theme: CoverTheme): Promise<Blob> {
  const W = 1600, H = 2560, pad = 140;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("canvas indisponível");
  ctx.fillStyle = theme.bg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = theme.accent; ctx.fillRect(pad, 420, 220, 18); // detalhe
  ctx.fillStyle = theme.fg; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";

  const fit = (txt: string, weight: string, start: number, min: number, maxLines: number) => {
    for (let s = start; s >= min; s -= 6) {
      ctx.font = `${weight} ${s}px Georgia, "Times New Roman", serif`;
      const ls = wrap(ctx, txt, W - pad * 2);
      if (ls.length <= maxLines) return { s, ls };
    }
    ctx.font = `${weight} ${min}px Georgia, "Times New Roman", serif`;
    return { s: min, ls: wrap(ctx, txt, W - pad * 2).slice(0, maxLines) };
  };
  const t = fit(title || "Meu e-book", "bold", 190, 90, 5);
  ctx.font = `bold ${t.s}px Georgia, "Times New Roman", serif`;
  let y = 560 + t.s;
  t.ls.forEach((l) => { ctx.fillText(l, pad, y); y += t.s * 1.15; });
  if (subtitle.trim()) {
    const s = fit(subtitle, "italic", 72, 44, 4);
    ctx.font = `italic ${s.s}px Georgia, "Times New Roman", serif`;
    ctx.globalAlpha = 0.9; y += 40;
    s.ls.forEach((l) => { ctx.fillText(l, pad, y); y += s.s * 1.3; });
    ctx.globalAlpha = 1;
  }
  if (author.trim()) {
    const a = fit(author, "bold", 80, 48, 2);
    ctx.font = `bold ${a.s}px Georgia, "Times New Roman", serif`;
    ctx.fillStyle = theme.accent;
    let ay = H - pad - (a.ls.length - 1) * a.s * 1.2;
    a.ls.forEach((l) => { ctx.fillText(l, pad, ay); ay += a.s * 1.2; });
  }
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("não foi possível gerar a capa"))), "image/png"));
}
