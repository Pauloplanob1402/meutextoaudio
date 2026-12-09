"use client";
import { useEffect, useRef, useState } from "react";
import { downloadBlob, fmtNum } from "./ui";
import ChannelStyle, { FONTES, type Marca } from "./ChannelStyle";
import { CATEGORIAS, FUNDOS, HEADLINES, NICHOS, TITULOS, type CategoriaId } from "@/lib/miniaturaBanco";

const W = 1280;
const H = 720;
let FONT = '"Bricolage Grotesque", "Arial Black", Arial, sans-serif';

const THEMES = [
  { id: "azul", name: "Azul", bg: ["#3D3DF0", "#2B2BD0"], fg: "#FFFFFF", accent: "#FFD400", accentText: "#12122B" },
  { id: "amarelo", name: "Amarelo", bg: ["#FFD400", "#FFB800"], fg: "#12122B", accent: "#12122B", accentText: "#FFFFFF" },
  { id: "vermelho", name: "Vermelho", bg: ["#E5322D", "#B71C18"], fg: "#FFFFFF", accent: "#FFFFFF", accentText: "#B71C18" },
  { id: "escuro", name: "Escuro", bg: ["#12122B", "#2A2A5A"], fg: "#FFFFFF", accent: "#FFD400", accentText: "#12122B" },
];
type Theme = (typeof THEMES)[number];

const LAYOUTS = [
  { id: "direita", name: "Imagem à direita", uso: true },
  { id: "fundo", name: "Imagem de fundo", uso: true },
  { id: "centro", name: "Texto no centro", uso: true },
  { id: "diagonal", name: "Corte na diagonal", uso: true },
  { id: "faixa", name: "Faixa embaixo", uso: true },
  { id: "texto", name: "Só texto", uso: false },
] as const;
type LayoutId = (typeof LAYOUTS)[number]["id"];

type Rect = { x: number; y: number; w: number; h: number };

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    let cur = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = cur ? cur + " " + w : w;
      if (cur && ctx.measureText(t).width > maxW) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
  }
  return lines;
}

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, r: Rect) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(r.x, r.y, r.w, r.h);
  ctx.clip();
  const s = Math.max(r.w / img.width, r.h / img.height);
  const dw = img.width * s;
  const dh = img.height * s;
  ctx.drawImage(img, r.x + (r.w - dw) / 2, r.y + (r.h - dh) / 2, dw, dh);
  ctx.restore();
}

function themeBg(ctx: CanvasRenderingContext2D, t: Theme) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, t.bg[0]);
  g.addColorStop(1, t.bg[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function fade(ctx: CanvasRenderingContext2D, from: "baixo" | "tudo", força: number) {
  if (from === "tudo") {
    ctx.fillStyle = `rgba(8,8,30,${força})`;
    ctx.fillRect(0, 0, W, H);
    return;
  }
  const g = ctx.createLinearGradient(0, H * 0.25, 0, H);
  g.addColorStop(0, "rgba(8,8,30,0)");
  g.addColorStop(1, `rgba(8,8,30,${força})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

// Escreve título e headline dentro de um retângulo. O título ocupa o que sobrar depois da headline.
function drawText(
  ctx: CanvasRenderingContext2D,
  r: Rect,
  title: string,
  headline: string,
  o: { fg: string; band: string; bandText: string; align: "left" | "center"; shadow: boolean; headlineFirst?: boolean },
) {
  const gap = 22;
  let hSize = 0;
  let hLines: string[] = [];
  let hBlock = 0;
  if (headline.trim()) {
    for (hSize = 46; hSize >= 26; hSize -= 2) {
      ctx.font = `700 ${hSize}px ${FONT}`;
      hLines = wrap(ctx, headline.trim(), r.w - 48);
      if (hLines.length <= 2) break;
    }
    hBlock = hLines.length * hSize * 1.18 + 28;
  }
  const areaH = r.h - (hBlock ? hBlock + gap : 0);
  let size = 200;
  let lines: string[] = [];
  const text = title.trim().toUpperCase();
  if (text) {
    for (; size >= 44; size -= 4) {
      ctx.font = `800 ${size}px ${FONT}`;
      lines = wrap(ctx, text, r.w);
      const widest = Math.max(0, ...lines.map((l) => ctx.measureText(l).width));
      if (lines.length * size * 1.02 <= areaH && widest <= r.w) break;
    }
  }
  const tBlock = lines.length * size * 1.02;
  const total = tBlock + (hBlock ? hBlock + gap : 0);
  let y = r.y + Math.max(0, (r.h - total) / 2);

  ctx.textBaseline = "top";
  ctx.textAlign = o.align;
  const tx = o.align === "center" ? r.x + r.w / 2 : r.x;
  const drawHeadline = () => {
    if (!hBlock) return;
    ctx.font = `700 ${hSize}px ${FONT}`;
    const widest = Math.max(...hLines.map((l) => ctx.measureText(l).width));
    const bw = widest + 48;
    const bx = o.align === "center" ? r.x + (r.w - bw) / 2 : r.x;
    ctx.fillStyle = o.band;
    ctx.beginPath();
    ctx.roundRect(bx, y, bw, hBlock, 14);
    ctx.fill();
    ctx.fillStyle = o.bandText;
    let ly = y + 14;
    for (const l of hLines) { ctx.fillText(l, o.align === "center" ? bx + bw / 2 : bx + 24, ly); ly += hSize * 1.18; }
    y += hBlock + gap;
  };
  const drawTitle = () => {
    if (!lines.length) return;
    ctx.font = `800 ${size}px ${FONT}`;
    if (o.shadow) { ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowOffsetY = 6; ctx.shadowBlur = 0; }
    ctx.lineJoin = "round";
    for (const l of lines) {
      if (o.shadow) { ctx.lineWidth = Math.max(6, size * 0.07); ctx.strokeStyle = "rgba(8,8,30,.85)"; ctx.strokeText(l, tx, y); }
      ctx.fillStyle = o.fg;
      ctx.fillText(l, tx, y);
      y += size * 1.02;
    }
    ctx.shadowColor = "transparent";
    y += 0;
  };
  if (o.headlineFirst) { drawHeadline(); drawTitle(); } else { drawTitle(); y += gap; drawHeadline(); }
  ctx.textAlign = "left";
}

function badge(ctx: CanvasRenderingContext2D, x: number, y: number, label: string, t: Theme, align: "left" | "center" | "right" = "left") {
  if (!label.trim()) return;
  const txt = label.trim().toUpperCase();
  ctx.font = `800 34px ${FONT}`;
  const tw = ctx.measureText(txt).width;
  const bw = tw + 40;
  const bx = align === "center" ? x - bw / 2 : align === "right" ? x - bw : x;
  ctx.fillStyle = t.accent;
  ctx.beginPath();
  ctx.roundRect(bx, y, bw, 60, 30);
  ctx.fill();
  ctx.fillStyle = t.accentText;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(txt, bx + 20, y + 32);
}

function render(
  ctx: CanvasRenderingContext2D,
  s: { layout: LayoutId; theme: Theme; title: string; headline: string; channel: string; img: HTMLImageElement | null; marca: Marca; logo: HTMLImageElement | null },
) {
  FONT = FONTES[s.marca.fonte] || FONTES.Sauim;
  const { layout, theme: t, title, headline, channel, img } = s;
  const hasImg = !!img;
  ctx.clearRect(0, 0, W, H);
  themeBg(ctx, t);

  if (layout === "direita") {
    const ix = hasImg ? 700 : W;
    if (img) {
      cover(ctx, img, { x: ix, y: 0, w: W - ix, h: H });
      ctx.fillStyle = t.accent;
      ctx.fillRect(ix - 12, 0, 12, H);
    }
    const tw = (hasImg ? ix - 12 - 40 : W - 64) - 64;
    drawText(ctx, { x: 64, y: 110, w: tw, h: H - 110 - 56 }, title, headline, { fg: t.fg, band: t.accent, bandText: t.accentText, align: "left", shadow: t.id !== "amarelo" });
    badge(ctx, 64, 40, channel, t);
  } else if (layout === "fundo") {
    if (img) cover(ctx, img, { x: 0, y: 0, w: W, h: H });
    fade(ctx, "baixo", img ? 0.8 : 0.35);
    drawText(ctx, { x: 64, y: 190, w: W - 128, h: H - 190 - 48 }, title, headline, { fg: "#FFFFFF", band: t.accent, bandText: t.accentText, align: "left", shadow: true, headlineFirst: true });
    badge(ctx, 64, 40, channel, t);
  } else if (layout === "centro") {
    if (img) cover(ctx, img, { x: 0, y: 0, w: W, h: H });
    fade(ctx, "tudo", img ? 0.5 : 0.22);
    drawText(ctx, { x: 100, y: 120, w: W - 200, h: H - 120 - 80 }, title, headline, { fg: "#FFFFFF", band: t.accent, bandText: t.accentText, align: "center", shadow: true });
    badge(ctx, W / 2, 36, channel, t, "center");
  } else if (layout === "diagonal") {
    if (img) cover(ctx, img, { x: 0, y: 0, w: W, h: H });
    ctx.fillStyle = t.bg[0];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(hasImg ? 860 : W, 0);
    ctx.lineTo(hasImg ? 700 : W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
    if (hasImg) {
      ctx.strokeStyle = t.accent;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(870, 0);
      ctx.lineTo(710, H);
      ctx.stroke();
    }
    drawText(ctx, { x: 64, y: 110, w: hasImg ? 640 : W - 128, h: H - 110 - 56 }, title, headline, { fg: t.fg, band: t.accent, bandText: t.accentText, align: "left", shadow: t.id !== "amarelo" });
    badge(ctx, 64, 40, channel, t);
  } else if (layout === "faixa") {
    if (img) cover(ctx, img, { x: 0, y: 0, w: W, h: H });
    ctx.fillStyle = t.bg[1];
    ctx.fillRect(0, H - 280, W, 280);
    ctx.fillStyle = t.accent;
    ctx.fillRect(0, H - 292, W, 12);
    drawText(ctx, { x: 64, y: H - 258, w: W - 128, h: 236 }, title, headline, { fg: t.fg, band: t.accent, bandText: t.accentText, align: "left", shadow: false });
    badge(ctx, 64, 40, channel, t);
  } else {
    drawText(ctx, { x: 80, y: 130, w: W - 160, h: H - 130 - 70 }, title, headline, { fg: t.fg, band: t.accent, bandText: t.accentText, align: "left", shadow: t.id !== "amarelo" });
    badge(ctx, 80, 44, channel, t);
  }
  if (s.logo) {
    const k = 90 / Math.max(s.logo.width, s.logo.height);
    ctx.drawImage(s.logo, W - 36 - s.logo.width * k, 32, s.logo.width * k, s.logo.height * k); // no alto: embaixo à direita fica a duração
  }
  if (s.marca.borda) { ctx.strokeStyle = t.accent; ctx.lineWidth = 24; ctx.strokeRect(12, 12, W - 24, H - 24); }
}

const sorteia = <T,>(lista: readonly T[], atual?: T): T => {
  if (lista.length < 2) return lista[0];
  let n = lista[Math.floor(Math.random() * lista.length)];
  while (n === atual) n = lista[Math.floor(Math.random() * lista.length)];
  return n;
};

export default function Thumbnail() {
  const cv = useRef<HTMLCanvasElement>(null);
  const hl = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("O erro mais caro");
  const [headline, setHeadline] = useState("");
  const [channel, setChannel] = useState("");
  const [layout, setLayout] = useState<LayoutId>("direita");
  const [theme, setTheme] = useState<Theme>(THEMES[0]);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fundo, setFundo] = useState("");
  const [cat, setCat] = useState<CategoriaId>("erro");
  const [nicho, setNicho] = useState<(typeof NICHOS)[number]["id"]>("financas");
  const [fmt, setFmt] = useState<"jpg" | "png">("jpg");
  const [msg, setMsg] = useState("");
  const [fontTick, setFontTick] = useState(0);
  const [marca, setMarca] = useState<Marca>({ borda: false, fonte: "Sauim", logo: "" });
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!marca.logo) return setLogo(null);
    const im = new Image();
    im.onload = () => setLogo(im);
    im.src = marca.logo;
  }, [marca.logo]);

  useEffect(() => {
    document.fonts?.load(`800 100px "Bricolage Grotesque"`).then(() => document.fonts.load(`700 40px "Bricolage Grotesque"`)).then(() => setFontTick((t) => t + 1)).catch(() => {});
  }, []);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    c.width = W;
    c.height = H;
    render(c.getContext("2d")!, { layout, theme, title, headline, channel, img, marca, logo });
  }, [layout, theme, title, headline, channel, img, fontTick, marca, logo]);

  function abrir(src: string, id: string) {
    const im = new Image();
    im.onload = () => { setImg(im); setFundo(id); };
    im.onerror = () => setMsg("Não foi possível abrir esta imagem. Use um arquivo JPG, PNG ou WebP.");
    im.src = src;
  }
  function onFile(f?: File) {
    if (f) abrir(URL.createObjectURL(f), "");
  }

  function sugerirTitulo() { setTitle(sorteia(TITULOS[cat], title)); }
  function sugerirHeadline() {
    const t = sorteia(HEADLINES[cat], headline);
    setHeadline(t);
    setMsg("Troque o que está entre [colchetes] pelo seu assunto.");
    requestAnimationFrame(() => {
      const el = hl.current;
      const a = t.indexOf("[");
      const b = t.indexOf("]");
      if (el && a >= 0 && b > a) { el.focus(); el.setSelectionRange(a, b + 1); }
    });
  }

  const canais = NICHOS.find((n) => n.id === nicho)!.canais;
  const usaImagem = LAYOUTS.find((l) => l.id === layout)!.uso;
  const falta = headline.includes("[") || title.includes("[");

  function gerar(tipo: string, q: number) {
    return new Promise<Blob | null>((res) => cv.current?.toBlob(res, tipo, q));
  }
  async function save() {
    if (fmt === "png") {
      const b = await gerar("image/png", 1);
      if (!b) return setMsg("Não foi possível gerar o arquivo.");
      const mb = b.size / 1048576;
      setMsg(`Arquivo de ${fmtNum(Math.round(mb * 10) / 10)} MB.${mb > 2 ? " Miniaturas do YouTube aceitam até 2 MB: escolha JPG." : ""}`);
      return downloadBlob(b, "miniatura.png");
    }
    let b: Blob | null = null;
    for (const q of [0.92, 0.85, 0.78, 0.7]) {
      b = await gerar("image/jpeg", q);
      if (b && b.size <= 2 * 1048576) break;
    }
    if (!b) return setMsg("Não foi possível gerar o arquivo.");
    setMsg(`Pronto! Arquivo de ${fmtNum(Math.round((b.size / 1048576) * 10) / 10)} MB, dentro do limite de 2 MB do YouTube.`);
    downloadBlob(b, "miniatura.jpg");
  }

  return (
    <div className="tool">
      <canvas ref={cv} className="preview" aria-label="Prévia da miniatura" />

      <div className="field" style={{ marginTop: 16 }}>
        <span>Modelo</span>
        <div className="speeds" role="group" aria-label="Modelo">
          {LAYOUTS.map((l) => <button key={l.id} type="button" className={layout === l.id ? "on" : ""} onClick={() => setLayout(l.id)}>{l.name}</button>)}
        </div>
      </div>

      <ChannelStyle
        atual={{ ...marca, layout, theme: theme.id, channel }}
        onMarca={setMarca}
        onUsar={(e) => { setLayout(e.layout as LayoutId); setTheme(THEMES.find((t) => t.id === e.theme) || THEMES[0]); setChannel(e.channel); setMarca({ borda: e.borda, fonte: e.fonte, logo: e.logo }); }}
      />

      <div className="field">
        <span>Ideias para o texto</span>
        <div className="speeds" role="group" aria-label="Tipo de ideia">
          {CATEGORIAS.map((c) => <button key={c.id} type="button" className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)}>{c.nome}</button>)}
        </div>
      </div>

      <div className="field">
        <label htmlFor="mt">Título (2 a 4 palavras)</label>
        <input id="mt" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Poucas palavras funcionam melhor" />
        <div className="rrow"><button className="btn ghost" type="button" onClick={sugerirTitulo}>Sugerir outro título</button></div>
      </div>

      <div className="field">
        <label htmlFor="hl">Headline (opcional)</label>
        <input id="hl" ref={hl} type="text" value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="Uma frase curta que completa o título" />
        <div className="rrow"><button className="btn ghost" type="button" onClick={sugerirHeadline}>Sugerir headline</button></div>
        {falta && <span className="count">Falta trocar o que está entre [colchetes].</span>}
      </div>

      <div className="field">
        <label htmlFor="cn">Nome do canal (opcional)</label>
        <input id="cn" type="text" value={channel} onChange={(e) => setChannel(e.target.value)} placeholder="Aparece como um selo pequeno" />
        <div className="speeds" role="group" aria-label="Nicho para sugestões de nome">
          {NICHOS.map((n) => <button key={n.id} type="button" className={nicho === n.id ? "on" : ""} onClick={() => setNicho(n.id)}>{n.nome}</button>)}
        </div>
        <div className="speeds" role="group" aria-label="Sugestões de nome">
          {canais.map((c) => <button key={c} type="button" onClick={() => setChannel(c)}>{c}</button>)}
        </div>
        <span className="count">São ideias. Confira se o nome está livre antes de usar.</span>
      </div>

      <div className="field">
        <span>Cores</span>
        <div className="speeds" role="group" aria-label="Cores">
          {THEMES.map((t) => <button key={t.id} type="button" className={theme.id === t.id ? "on" : ""} onClick={() => setTheme(t)}>{t.name}</button>)}
        </div>
      </div>

      {usaImagem && (
        <div className="field">
          <span>Imagem</span>
          <input id="im" type="file" accept="image/*" aria-label="Enviar sua imagem" onChange={(e) => onFile(e.target.files?.[0])} />
          <div className="mb-grid" role="group" aria-label="Fundos prontos">
            {FUNDOS.map((f) => (
              <button key={f.id} type="button" className={fundo === f.id ? "on" : ""} aria-label={f.nome} aria-pressed={fundo === f.id} onClick={() => abrir(f.src, f.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt="" loading="lazy" width={160} height={90} />
              </button>
            ))}
          </div>
          {img && <button className="link" type="button" onClick={() => { setImg(null); setFundo(""); }}>Tirar a imagem</button>}
        </div>
      )}

      <div className="rrow" style={{ marginTop: 16 }}>
        <button className="btn" type="button" onClick={save}>Baixar miniatura</button>
        <div className="speeds" role="group" aria-label="Formato">
          {(["jpg", "png"] as const).map((f) => <button key={f} type="button" className={fmt === f ? "on" : ""} onClick={() => setFmt(f)}>{f.toUpperCase()}</button>)}
        </div>
      </div>
      <p className="note" aria-live="polite">{msg || "Tamanho 1280×720, o padrão do YouTube. Tudo é feito no seu aparelho."}</p>
    </div>
  );
}
