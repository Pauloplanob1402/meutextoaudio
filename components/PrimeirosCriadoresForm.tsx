"use client";
import { useRef, useState } from "react";
import {
  PRIMEIROS_CRIADORES,
  TAMANHOS_CANAL,
  candidaturaGmail,
  candidaturaMailto,
  candidaturaOutlook,
  candidaturaPlainText,
  type Candidatura,
} from "@/lib/primeirosCriadores";
import { LEGAL } from "@/lib/legal";
import { medir } from "@/lib/medicao";

const VAZIA: Candidatura = {
  nome: "",
  contato: "",
  canal: "",
  tamanho: "",
  trava: "",
  aceitaContato: false,
  permiteDepoimento: false,
};

function contatoValido(valor: string): boolean {
  const v = valor.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return true;
  return v.replace(/\D/g, "").length >= 10;
}

function validar(c: Candidatura): string[] {
  const erros: string[] = [];
  if (c.nome.trim().length < 2) erros.push("Conte seu nome.");
  if (!contatoValido(c.contato)) erros.push("Deixe um e-mail válido ou um WhatsApp com DDD.");
  if (c.canal.trim().length < 2) erros.push("Conte o nome ou o link do seu canal. Se ainda não tem canal, escreva isso.");
  if (!c.tamanho) erros.push("Escolha o tamanho aproximado do canal.");
  if (c.trava.trim().length < 10) erros.push("Conte, em uma frase, qual é a sua maior trava hoje.");
  if (!c.aceitaContato) erros.push("Marque o aceite de contato para o Sauim poder responder.");
  return erros;
}

// A candidatura é enviada para contato@sauim.com.br pela rota
// /api/primeiros-criadores (mesmo serviço de e-mail do site). Se o envio
// falhar, a pessoa ainda pode mandar pelo próprio e-mail, Gmail, Outlook
// ou copiando o texto. Nada é guardado em banco.
export default function PrimeirosCriadoresForm() {
  const [form, setForm] = useState<Candidatura>(VAZIA);
  const [erros, setErros] = useState<string[]>([]);
  const [pronta, setPronta] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [enviada, setEnviada] = useState(false);
  const [falhaEnvio, setFalhaEnvio] = useState("");
  const [isca, setIsca] = useState("");
  const [copiado, setCopiado] = useState<"" | "ok" | "erro">("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function mudar<K extends keyof Candidatura>(campo: K, valor: Candidatura[K]) {
    setForm((f) => ({ ...f, [campo]: valor }));
    setPronta(false);
    setFalhaEnvio("");
    setCopiado("");
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const lista = validar(form);
    setErros(lista);
    if (lista.length > 0) return;
    setEnviando(true);
    setFalhaEnvio("");
    try {
      const res = await fetch("/api/primeiros-criadores", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, site: isca }),
      });
      if (!res.ok) throw new Error("envio recusado");
      medir("candidatura_enviada");
      setEnviada(true);
    } catch {
      medir("candidatura_falha_envio");
      // Sem confirmação do servidor, não fingimos sucesso: mostramos o
      // caminho do e-mail pronto para a candidatura não se perder.
      setFalhaEnvio("Não conseguimos enviar por aqui agora. Sua candidatura não se perdeu: envie pelo seu e-mail usando um dos botões abaixo.");
      setPronta(true);
    } finally {
      setEnviando(false);
    }
  }

  async function copiar() {
    const text = candidaturaPlainText(form);
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); ok = document.execCommand("copy"); document.body.removeChild(ta);
      } catch { ok = false; }
    }
    setCopiado(ok ? "ok" : "erro");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(""), 9000);
  }

  if (enviada) {
    return (
      <div className="pc-enviar" role="status" aria-live="polite" style={{ marginTop: 16 }}>
        <p><b>Candidatura enviada, {form.nome.trim().split(" ")[0]}!</b> Ela chegou para <b>{LEGAL.email}</b>.</p>
        <p>A Equipe Sauim lê cada candidatura pessoalmente e responde {PRIMEIROS_CRIADORES.prazoResposta}. Se você for uma das {PRIMEIROS_CRIADORES.vagas} pessoas escolhidas, combinamos uma conversa curta e liberamos o plano Criador por {PRIMEIROS_CRIADORES.diasGratis} dias.</p>
      </div>
    );
  }

  return (
    <form className="cx-form pc-form" onSubmit={enviar} noValidate>
      <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label>Não preencha<input tabIndex={-1} autoComplete="off" value={isca} onChange={(e) => setIsca(e.target.value)} /></label>
      </div>
      <div className="field">
        <label htmlFor="pc-nome">Seu nome</label>
        <input id="pc-nome" className="pc-input" autoComplete="name" value={form.nome}
          onChange={(e) => mudar("nome", e.target.value)} placeholder="Como podemos te chamar?" />
      </div>
      <div className="field">
        <label htmlFor="pc-contato">E-mail ou WhatsApp</label>
        <input id="pc-contato" className="pc-input" autoComplete="email" value={form.contato}
          onChange={(e) => mudar("contato", e.target.value)} placeholder="voce@exemplo.com ou (11) 99999-9999" />
      </div>
      <div className="field">
        <label htmlFor="pc-canal">Nome ou link do canal</label>
        <input id="pc-canal" className="pc-input" value={form.canal}
          onChange={(e) => mudar("canal", e.target.value)} placeholder="youtube.com/@seucanal ou “ainda vou começar”" />
      </div>
      <div className="field">
        <label htmlFor="pc-tamanho">Tamanho aproximado do canal</label>
        <select id="pc-tamanho" className="pc-input" value={form.tamanho}
          onChange={(e) => mudar("tamanho", e.target.value)}>
          <option value="">Escolha uma opção</option>
          {TAMANHOS_CANAL.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="pc-trava">Qual é a sua maior trava hoje?</label>
        <textarea id="pc-trava" className="pc-input pc-textarea" rows={3} value={form.trava}
          onChange={(e) => mudar("trava", e.target.value)}
          placeholder="Ex.: gravo, mas travo na hora de publicar. Ou: não sei transformar a ideia em roteiro." />
      </div>
      <label className="pc-check">
        <input type="checkbox" checked={form.aceitaContato}
          onChange={(e) => mudar("aceitaContato", e.target.checked)} />
        <span>Aceito ser contatado pelo Sauim sobre esta candidatura.</span>
      </label>
      <label className="pc-check">
        <input type="checkbox" checked={form.permiteDepoimento}
          onChange={(e) => mudar("permiteDepoimento", e.target.checked)} />
        <span>Se a experiência for boa, permito publicar meu nome, canal e depoimento. <small>(opcional; pode decidir depois)</small></span>
      </label>

      {erros.length > 0 && (
        <div className="pc-erros" role="alert">
          <b>Falta pouquinho:</b>
          <ul>{erros.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}

      {!pronta ? (
        <>
          <button className="btn go pc-submit" type="submit" disabled={enviando}>
            {enviando ? "Enviando…" : "Enviar minha candidatura"}
          </button>
          <p className="count">Ao enviar, sua candidatura chega por e-mail para <b>{LEGAL.email}</b> e a Equipe Sauim responde {PRIMEIROS_CRIADORES.prazoResposta}.</p>
        </>
      ) : (
        <div className="pc-enviar" role="status" aria-live="polite">
          <p><b>Quase lá, {form.nome.trim().split(" ")[0]}!</b> {falhaEnvio} Ela só chega quando você enviar o e-mail para <b>{LEGAL.email}</b>.</p>
          <div className="help-send">
            <a className="btn go" href={candidaturaMailto(form)}>Enviar pelo meu e-mail</a>
            <div className="help-alt" role="group" aria-label="Outras formas de enviar">
              <a className="chip" href={candidaturaGmail(form)} target="_blank" rel="noopener noreferrer">Gmail</a>
              <a className="chip" href={candidaturaOutlook(form)} target="_blank" rel="noopener noreferrer">Outlook</a>
              <button className="chip" type="button" onClick={copiar}>Copiar texto</button>
            </div>
            <p className="count">
              {copiado === "ok"
                ? <>Copiado! Cole em um e-mail para <b>{LEGAL.email}</b> e envie.</>
                : copiado === "erro"
                  ? <>Não deu para copiar. Escreva para <b>{LEGAL.email}</b> contando os dados acima.</>
                  : <>Depois do envio, a Equipe Sauim lê e responde {PRIMEIROS_CRIADORES.prazoResposta}.</>}
            </p>
          </div>
        </div>
      )}
      <p className="count">Seus dados vão só para a caixa de entrada do Sauim, para responder a esta candidatura. Nada é publicado sem a sua permissão.</p>
    </form>
  );
}
