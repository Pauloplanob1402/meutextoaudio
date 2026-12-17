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

const run = (args) => new Promise((ok, fail) => {
  const p = spawn("yt-dlp", args, { timeout: 240_000 });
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
    const { url, start, end, audio } = JSON.parse(body);
    const u = new URL(url);
    if (u.protocol !== "https:" || !HOSTS.includes(u.hostname)) return send(400, "Cole um link do YouTube.");
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || end - start > MAX_SEG)
      return send(400, "Escolha um trecho de até 10 minutos.");
    dir = await mkdtemp(join(tmpdir(), "corte-"));
    await run([
      "--no-playlist", "--max-filesize", "1G",
      "--download-sections", `*${start}-${end}`, "--force-keyframes-at-cuts",
      ...(audio ? ["-x", "--audio-format", "mp3"] : ["-S", "res:1080,vcodec:h264,acodec:aac", "--merge-output-format", "mp4"]),
      "-o", join(dir, "trecho.%(ext)s"), "--", u.href,
    ]);
    const file = (await readdir(dir)).find((f) => f === (audio ? "trecho.mp3" : "trecho.mp4"));
    if (!file) throw new Error("arquivo não gerado");
    const path = join(dir, file);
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
