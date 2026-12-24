import { createServer } from "node:http";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdtemp, readdir, rm, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { CORTE_SECRET, SITE_ORIGIN, PORT = 8080 } = process.env;
if (!CORTE_SECRET || !SITE_ORIGIN) throw new Error("Defina CORTE_SECRET e SITE_ORIGIN");
const MAX_SEG = 600, MAX_JOBS = 2;
// Corte longo leva minutos e a conexão não pode ficar aberta e muda esse tempo
// todo: o túnel fecha conexão sem dados por 5 minutos e o navegador mostra
// erro de CORS. Por isso o corte vira trabalho: POST /cortar responde na hora
// com um id, a página pergunta em GET /status e baixa em GET /arquivo.
const EXPIRA_MS = 20 * 60_000;
const trabalhos = new Map();
let rodando = 0;

const valid = (token = "") => {
  const [exp, sig = ""] = token.split(".");
  const good = createHmac("sha256", CORTE_SECRET).update(exp).digest("hex");
  return Number(exp) > Date.now() && sig.length === good.length && timingSafeEqual(Buffer.from(sig), Buffer.from(good));
};

const run = (cmd, args) => new Promise((ok, fail) => {
  const p = spawn(cmd, args, { timeout: 900_000 });
  let err = "";
  p.stderr.on("data", (d) => (err = (err + d).slice(-2000)));
  p.stdout.resume();
  p.on("error", fail);
  p.on("close", (c) => (c === 0 ? ok() : fail(new Error(err))));
});

async function apagar(id) {
  const t = trabalhos.get(id);
  trabalhos.delete(id);
  if (t?.dir) await rm(t.dir, { recursive: true, force: true });
}

async function processar(t, { u, start, end, audio, formato, posicao }) {
  rodando++;
  try {
    t.dir = await mkdtemp(join(tmpdir(), "corte-"));
    await run("yt-dlp", [
      "--no-playlist", "--max-filesize", "1G",
      "--download-sections", `*${start}-${end}`, "--force-keyframes-at-cuts",
      ...(audio ? ["-x", "--audio-format", "mp3"] : ["-S", "res:1080,vcodec:h264,acodec:aac", "--merge-output-format", "mp4"]),
      "-o", join(t.dir, "trecho.%(ext)s"), "--", u.href,
    ]);
    const file = (await readdir(t.dir)).find((f) => f === (audio ? "trecho.mp3" : "trecho.mp4"));
    if (!file) throw new Error("arquivo não gerado");
    t.path = join(t.dir, file);
    if (!audio && formato === "vertical") {
      // Recorte 9:16 na posição escolhida (0 = esquerda, 50 = centro, 100 = direita), saída 1080x1920.
      const x = `(iw-ow)*${posicao / 100}`;
      const vertical = join(t.dir, "trecho-vertical.mp4");
      await run("ffmpeg", [
        "-y", "-i", t.path,
        "-vf", `crop='trunc(min(iw,ih*9/16)/2)*2':'trunc(min(ih,iw*16/9)/2)*2':'${x}':'(ih-oh)/2',scale=1080:1920`,
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
        "-c:a", "aac", "-movflags", "+faststart", vertical,
      ]);
      t.path = vertical;
    }
    t.status = "pronto";
  } catch (e) {
    console.error(e.message);
    t.status = "erro";
    t.error = "Não foi possível cortar este vídeo.";
  } finally {
    rodando--;
    setTimeout(() => apagar(t.id), EXPIRA_MS).unref();
  }
}

createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", SITE_ORIGIN);
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, ngrok-skip-browser-warning");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  const send = (code, obj) => res.writeHead(code, { "Content-Type": "application/json" }).end(JSON.stringify(obj));
  const rota = new URL(req.url, "http://localhost");
  if (!valid(req.headers.authorization?.replace("Bearer ", ""))) return send(401, { error: "Acesso expirado. Tente de novo." });

  if (req.method === "GET" && (rota.pathname === "/status" || rota.pathname === "/arquivo")) {
    const t = trabalhos.get(rota.searchParams.get("id") || "");
    if (!t) return send(404, { error: "Trabalho não encontrado. Tente de novo." });
    if (rota.pathname === "/status") return send(200, { status: t.status, error: t.error });
    if (t.status !== "pronto") return send(409, { error: "Ainda cortando." });
    res.writeHead(200, { "Content-Type": t.audio ? "audio/mpeg" : "video/mp4", "Content-Length": (await stat(t.path)).size });
    await new Promise((ok) => { res.on("close", ok); createReadStream(t.path).pipe(res); });
    return apagar(t.id);
  }

  if (req.method !== "POST" || rota.pathname !== "/cortar") return send(404, { error: "Não encontrado." });
  if (rodando >= MAX_JOBS) return send(429, { error: "Muitos cortes agora. Tente em um minuto." });
  try {
    let body = "";
    for await (const c of req) { body += c; if (body.length > 2000) throw new Error("grande"); }
    const { url, start, end, audio, formato = "original", posicao = 50 } = JSON.parse(body);
    if (!["original", "vertical"].includes(formato)) return send(400, { error: "Escolha o formato original ou vertical." });
    if (typeof posicao !== "number" || !Number.isFinite(posicao) || posicao < 0 || posicao > 100)
      return send(400, { error: "Escolha a posição do recorte entre 0 e 100." });
    const u = new URL(url);
    if (u.protocol !== "https:" || !["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(u.hostname))
      return send(400, { error: "Cole um link do YouTube." });
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || end - start > MAX_SEG)
      return send(400, { error: "Escolha um trecho de até 10 minutos." });
    const t = { id: randomUUID(), status: "cortando", audio: !!audio };
    trabalhos.set(t.id, t);
    processar(t, { u, start, end, audio, formato, posicao });
    return send(202, { id: t.id });
  } catch (e) {
    console.error(e.message);
    return send(502, { error: "Não foi possível cortar este vídeo." });
  }
}).listen(PORT, () => console.log(`corte na porta ${PORT}`));
