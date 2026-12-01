"use client";
import { useRef, useState } from "react";
import { helpContent, helpGmail, helpMailto, helpOutlook, helpPlainText } from "@/lib/talentos";

// Botões para mandar o e-mail de "quero ajudar". Um link mailto: sozinho não faz nada em quem não tem programa de e-mail
// configurado (comum no Windows com Gmail pelo navegador), então há sempre quatro caminhos: programa de e-mail, Gmail,
// Outlook e copiar o texto. Nada é enviado por este site.
export default function HelpMailButtons({ tool, area, format, primaryLabel = "Quero ajudar" }: { tool?: string; area: string; format?: string; primaryLabel?: string }) {
  const opts = { tool, area, format };
  const to = helpContent(opts).to;
  const [copied, setCopied] = useState<"" | "ok" | "erro">("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copiar() {
    const text = helpPlainText(opts);
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      try { // navegadores sem a área de transferência moderna
        const ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); ok = document.execCommand("copy"); document.body.removeChild(ta);
      } catch { ok = false; }
    }
    setCopied(ok ? "ok" : "erro");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 9000);
  }

  return (
    <div className="help-send">
      <a className="btn go" href={helpMailto(opts)}>{primaryLabel}</a>
      <div className="help-alt" role="group" aria-label="Outras formas de enviar">
        <a className="chip" href={helpGmail(opts)} target="_blank" rel="noopener noreferrer">Gmail</a>
        <a className="chip" href={helpOutlook(opts)} target="_blank" rel="noopener noreferrer">Outlook</a>
        <button className="chip" type="button" onClick={copiar}>Copiar texto</button>
      </div>
      <p className="count" role="status" aria-live="polite">
        {copied === "ok"
          ? <>Copiado! Cole em um e-mail para <b>{to}</b>.</>
          : copied === "erro"
            ? <>Não deu para copiar. Escreva para <b>{to}</b>.</>
            : <>Ou escreva para <b>{to}</b>.</>}
      </p>
    </div>
  );
}
