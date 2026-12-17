import { createServer } from "node:http";
import { createHmac, timingSafeEqual } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdtemp, readdir, rm, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { CORTE_SECRET, SITE_ORIGIN, PORT = 8080 } = process.env;
if (!CORTE_SECRET || !SITE_ORIGIN) throw new Error("Defina CORTE_SECRET e SITE_ORIGIN");
const MAX_SEG = 600, MAX_JOBS = 2;
const HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];
let jobs = 0;

const valid = (token = "") => {
  const [exp, sig = ""] = token.split(".");
  const good = createHmac("sha256", CORTE_SECRET).update(exp).digest("hex");
  return Number(exp) > Date.now() && sig.length === good.length && timingSafeEqual(Buffer.from(sig), Buffer.from(good));
};

const run = (cmd, args) => new Promise((ok, fail) => {
  const p = spawn(cmd, args, { timeout: 240_000 });
  let err = "";
  p.stderr.on("data", (d) => (err = (err + d).slice(-2000)));
  p.stdout.resume();
  p.on("error", fail);
  p.on("close", (c) => (c === 0 ? ok() : fail(new Error(err))));
});

createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", SITE_ORIGIN);
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, ngrok-skip-browser-warning");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  const send = (code, error) => res.writeHead(code, { "Content-Type": "application/json" }).end(JSON.stringify({ error }));
  if (req.method !== "POST" || req.url !== "/cortar") return send(404, "Não encontrado.");
  if (!valid(req.headers.authorization?.replace("Bearer ", ""))) return send(401, "Acesso expirado. Tente de novo.");
  if (jobs >= MAX_JOBS) return send(429, "Muitos cortes agora. Tente em um minuto.");
  jobs++;
  let dir;
  try {
    let body = "";
    for await (const c of req) { body += c; if (body.length > 2000) throw new Error("grande"); }
    const { url, start, end, audio, formato = "original", posicao = 50 } = JSON.parse(body);
    if (!["original", "vertical"].includes(formato)) return send(400, "Escolha o formato original ou vertical.");
    if (typeof posicao !== "number" || !Number.isFinite(posicao) || posicao < 0 || posicao > 100)
      return send(400, "Escolha a posição do recorte entre 0 e 100.");
    const u = new URL(url);
    if (u.protocol !== "https:" || !HOSTS.includes(u.hostname)) return send(400, "Cole um link do YouTube.");
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || end - start > MAX_SEG)
      return send(400, "Escolha um trecho de até 10 minutos.");
    dir = await mkdtemp(join(tmpdir(), "corte-"));
    await run("yt-dlp", [
      "--no-playlist", "--max-filesize", "1G",
      "--download-sections", `*${start}-${end}`, "--force-keyframes-at-cuts",
      ...(audio ? ["-x", "--audio-format", "mp3"] : ["-S", "res:1080,vcodec:h264,acodec:aac", "--merge-output-format", "mp4"]),
      "-o", join(dir, "trecho.%(ext)s"), "--", u.href,
    ]);
    const file = (await readdir(dir)).find((f) => f === (audio ? "trecho.mp3" : "trecho.mp4"));
    if (!file) throw new Error("arquivo não gerado");
    let path = join(dir, file);
    if (!audio && formato === "vertical") {
      // Recorte 9:16 na posição escolhida (0 = esquerda, 50 = centro, 100 = direita), saída 1080x1920.
      const x = `(iw-ow)*${posicao / 100}`;
      const vertical = join(dir, "trecho-vertical.mp4");
      await run("ffmpeg", [
        "-y", "-i", path,
        "-vf", `crop='trunc(min(iw,ih*9/16)/2)*2':'trunc(min(ih,iw*16/9)/2)*2':'${x}':'(ih-oh)/2',scale=1080:1920`,
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
        "-c:a", "aac", "-movflags", "+faststart", vertical,
      ]);
      path = vertical;
    }
    res.writeHead(200, { "Content-Type": audio ? "audio/mpeg" : "video/mp4", "Content-Length": (await stat(path)).size });
    await new Promise((ok) => { res.on("close", ok); createReadStream(path).pipe(res); });
  } catch (e) {
    console.error(e.message);
    if (!res.headersSent) send(502, "Não foi possível cortar este vídeo.");
  } finally {
    jobs--;
    if (dir) await rm(dir, { recursive: true, force: true });
  }
}).listen(PORT, () => console.log(`corte na porta ${PORT}`));
