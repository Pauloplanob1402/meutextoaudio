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
  let err = "", out = "";
  p.stderr.on("data", (d) => (err = (err + d).slice(-2000)));
  p.stdout.on("data", (d) => (out = (out + d).slice(-20000)));
  p.on("error", fail);
  p.on("close", (c) => (c === 0 ? ok(out) : fail(new Error(err))));
});

// Duração e codecs reais do arquivo, para nunca entregar trecho curto ou
// com codec que o Windows não abre dizendo que está pronto.
async function probe(path) {
  const out = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration:stream=codec_type,codec_name,pix_fmt", "-of", "json", path]);
  const j = JSON.parse(out);
  const v = j.streams?.find((s) => s.codec_type === "video");
  const a = j.streams?.find((s) => s.codec_type === "audio");
  return { dur: Number(j.format?.duration) || 0, vcodec: v?.codec_name, pix: v?.pix_fmt, acodec: a?.codec_name };
}

async function apagar(id) {
  const t = trabalhos.get(id);
  trabalhos.delete(id);
  if (t?.dir) await rm(t.dir, { recursive: true, force: true });
}

async function processar(t, { u, start, end, audio, formato, posicao }) {
  rodando++;
  try {
    t.dir = await mkdtemp(join(tmpdir(), "corte-"));
    // Duração do vídeo inteiro, para saber quanto o trecho tem que ter.
    // Se esta consulta falhar, segue sem ela: a conferência final ainda vale.
    let esperado = end - start;
    if (!audio) {
      try {
        const total = Number((await run("yt-dlp", ["--no-playlist", "--skip-download", "--print", "duration", "--", u.href])).trim());
        if (Number.isFinite(total) && total > start) esperado = Math.min(end, total) - start;
      } catch {}
    }
    await run("yt-dlp", [
      "--no-playlist", "--max-filesize", "1G",
      "--download-sections", `*${start}-${end}`, "--force-keyframes-at-cuts",
      // "-S vcodec:h264" era só preferência de ordenação, não garantia: sem
      // H.264 na resolução pedida o yt-dlp entregava VP9/AV1 + Opus muxados
      // num .mp4, que o Windows recusa (0xc10100be) e o CapCut não abre.
      // Agora a seleção pede avc1+mp4a explicitamente e, mesmo no fallback,
      // o ffmpeg abaixo recodifica sempre para H.264/AAC.
      ...(audio ? ["-x", "--audio-format", "mp3"] : [
        "-f", "bv*[height<=1080][vcodec^=avc1]+ba[acodec^=mp4a]/bv*[height<=1080]+ba/b[height<=1080]/b",
      ]),
      "-o", join(t.dir, "trecho-bruto.%(ext)s"), "--", u.href,
    ]);
    const bruto = (await readdir(t.dir)).find((f) => f.startsWith("trecho-bruto.") && !f.endsWith(".part"));
    if (!bruto) throw new Error("arquivo não gerado");
    const brutoPath = join(t.dir, bruto);
    if (audio) {
      t.path = brutoPath;
    } else {
      const antes = await probe(brutoPath);
      if (!(antes.dur > 1)) throw new Error(`trecho bruto sem duração (${antes.dur}s)`);
      if (antes.dur < esperado - 5) throw new Error(`trecho curto: veio ${antes.dur.toFixed(1)}s de ${esperado}s pedidos`);
      // Normaliza sempre, original ou vertical: MP4 H.264 (yuv420p) + AAC,
      // timestamps refeitos do zero e faststart. É isso que Windows, CapCut
      // e o navegador abrem, venha o bruto em VP9, AV1 ou Opus.
      const vf = formato === "vertical"
        ? `crop='trunc(min(iw,ih*9/16)/2)*2':'trunc(min(ih,iw*16/9)/2)*2':'(iw-ow)*${posicao / 100}':'(ih-oh)/2',scale=1080:1920`
        : "scale='trunc(iw/2)*2':'trunc(ih/2)*2'";
      t.path = join(t.dir, "trecho.mp4");
      await run("ffmpeg", [
        "-y", "-fflags", "+genpts", "-i", brutoPath,
        "-map", "0:v:0", "-map", "0:a:0?",
        "-vf", vf,
        "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
        "-preset", "veryfast", "-crf", "20",
        "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
        "-avoid_negative_ts", "make_zero", "-movflags", "+faststart", t.path,
      ]);
      const depois = await probe(t.path);
      if (depois.vcodec !== "h264" || depois.pix !== "yuv420p" || (depois.acodec && depois.acodec !== "aac"))
        throw new Error(`codec errado na saída: ${depois.vcodec}/${depois.pix}/${depois.acodec}`);
      if (depois.dur < antes.dur - 2) throw new Error(`arquivo truncado: ${depois.dur.toFixed(1)}s de ${antes.dur.toFixed(1)}s`);
      console.log(`corte pronto: ${depois.dur.toFixed(1)}s h264/aac (bruto ${antes.vcodec}/${antes.acodec} ${antes.dur.toFixed(1)}s)`);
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
