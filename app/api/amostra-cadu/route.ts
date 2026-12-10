import { AMOSTRA_CADU_MP3_BASE64 } from "@/lib/amostraCaduAudio";

// Amostra pré-gravada da voz gratuita Cadu: toca na hora, sem baixar o modelo
// da voz. Gerar a própria narração continua baixando a voz uma única vez.
export function GET() {
  const audio = Buffer.from(AMOSTRA_CADU_MP3_BASE64, "base64");
  return new Response(audio, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(audio.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
