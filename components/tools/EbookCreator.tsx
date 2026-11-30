"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { EBOOK_EVENT, EBOOK_KEY, PACK, SOURCE_LABEL, addItem, guessTitle, loadItems, saveItems, savedMessage, toNextPack, type EbookItem } from "@/lib/ebook";
import { analyze, assemble, bookSheet, bookTitleIdeas, publishChecks, storeDescription, bookWords, chapterTitleIdeas, defaultConclusion, defaultIntro, emptyMeta, keywordsOf, mentor, organize, plainText, suggestedChapters, toParagraphs, countWords, type BookMeta, type Chapter } from "@/lib/ebookEngine";
import { buildDocx, buildEpub, buildPrintHtml, buildPublishZip, buildText, fileSlug, type CoverImage } from "@/lib/ebookExport";
import { COVER_THEMES, makeCover } from "@/lib/ebookCover";
import { EXEMPLO } from "@/lib/ebookExemplo";
import { createClient } from "@/lib/supabase/client";
import { CopyButton, downloadBlob, downloadText, fmtNum, useStored } from "./ui";

const LEVEL: Record<string, string> = { ok: "✓", atencao: "!", dica: "→" };

export default function EbookCreator() {
  const [realItems, setItems] = useState<EbookItem[]>([]);
  const [metaR, setMetaR] = useStored<BookMeta>("sauim-ebook-livro", emptyMeta());
  const [chR, setChR] = useStored<Chapter[]>("sauim-ebook-capitulos", []);
  const [scopeR, setScope] = useStored<string>("sauim-ebook-pacote", "todos");
  // Modo exemplo: 10 textos de demonstração só na memória da tela, separados do livro real (nunca gravados no navegador)
  const [ex, setEx] = useState(false);
  const [metaE, setMetaE] = useState<BookMeta>(emptyMeta());
  const [chE, setChE] = useState<Chapter[]>([]);
  const [userName, setUserName] = useState(""); // nome da conta, se a pessoa estiver logada
  const items = ex ? EXEMPLO : realItems;
  const meta = ex ? metaE : metaR;
  const setMeta = ex ? setMetaE : setMetaR;
  const chapters = ex ? chE : chR;
  const setChapters = ex ? setChE : setChR;
  const scope = ex ? "todos" : scopeR;
  const [k, setK] = useState(0);
  const [theme, setTheme] = useState("azul");
  const [draft, setDraft] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // lê a gaveta e acompanha mudanças (botões "Mandar para o meu e-book" em outras ferramentas, outras abas)
  useEffect(() => {
    const read = () => setItems(loadItems());
    read();
    window.addEventListener(EBOOK_EVENT, read);
    const onStorage = (e: StorageEvent) => { if (e.key === EBOOK_KEY) read(); };
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(EBOOK_EVENT, read); window.removeEventListener("storage", onStorage); };
  }, []);

  useEffect(() => {
    let alive = true;
    try {
      createClient().auth.getUser().then(({ data }) => {
        const md = (data.user?.user_metadata ?? {}) as { full_name?: string; name?: string };
        const n = String(md.full_name || md.name || "").trim();
        if (alive && n) setUserName(n);
      }).catch(() => {});
    } catch { /* sem login ou sem configuração: o autor é digitado */ }
    return () => { alive = false; };
  }, []);

  function startExample() {
    setMetaE({ ...emptyMeta(), author: userName }); // só o autor vem da conta; o resto fica para a pessoa preencher
    setChE(organize(EXEMPLO, suggestedChapters(EXEMPLO.length)).chapters);
    setK(0); setMsg(""); setEx(true);
  }
  useEffect(() => { // link "Ver um exemplo" da home: /ferramentas/meu-ebook?exemplo=1
    try { if (new URLSearchParams(window.location.search).get("exemplo") === "1") startExample(); } catch { /* ignora */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (ex && userName && !metaE.author) setMetaE({ ...metaE, author: userName }); }, [ex, userName]); // eslint-disable-line react-hooks/exhaustive-deps

  function leaveExample() { setEx(false); setMsg(""); setK(0); }

  function commit(next: EbookItem[]) {
    if (ex) return;
    if (!saveItems(next)) { setMsg("Não foi possível salvar: a memória do navegador está cheia. Baixe o e-book e apague conteúdos antigos."); return; }
    setItems(next);
  }
  const upd = (id: string, patch: Partial<EbookItem>) => commit(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const del = (id: string) => commit(items.filter((i) => i.id !== id));

  // conteúdos que entram no livro: todos ou um pacote de 10
  const packs = Math.ceil(items.length / PACK);
  const inScope = useMemo(() => {
    if (scope.startsWith("p")) { const p = Number(scope.slice(1)); return items.slice(p * PACK, (p + 1) * PACK); }
    return items;
  }, [items, scope]);

  const an = useMemo(() => analyze(inScope.map((i) => plainText(toParagraphs(i.text)))), [inScope]);
  const allIdx = useMemo(() => inScope.map((_, i) => i), [inScope]);

  // capítulos efetivos: tira o que não está no escopo e junta os conteúdos novos num capítulo final
  const eff: Chapter[] = useMemo(() => {
    const ids = new Set(inScope.map((i) => i.id));
    const used = new Set<string>();
    const base = chapters.map((c) => ({ ...c, itemIds: c.itemIds.filter((id) => ids.has(id) && !used.has(id) && (used.add(id), true)) })).filter((c) => c.itemIds.length > 0);
    const rest = inScope.filter((i) => !used.has(i.id)).map((i) => i.id);
    return rest.length ? [...base, { id: "extra", title: base.length ? "Outros conteúdos" : "Conteúdos", itemIds: rest }] : base;
  }, [chapters, inScope]);

  const book = useMemo(() => assemble(meta, eff, inScope), [meta, eff, inScope]);
  const tips = useMemo(() => mentor(book, inScope.length), [book, inScope.length]);
  const words = bookWords(book);
  const titleIdeas = useMemo(() => bookTitleIdeas(keywordsOf(an, allIdx, 3), inScope.length), [an, allIdx, inScope.length]);
  const kk = k || suggestedChapters(inScope.length);
  const checks = useMemo(() => publishChecks(book, inScope.length, tips.filter((t) => t.level === "atencao").length), [book, inScope.length, tips]);
  const storeText = useMemo(() => storeDescription(book), [book]);
  const storeKeywords = useMemo(() => keywordsOf(an, allIdx, 7), [an, allIdx]);
  const m = (patch: Partial<BookMeta>) => setMeta({ ...meta, ...patch });
  const byId = new Map(items.map((i) => [i.id, i]));

  function auto() {
    if (inScope.length === 0) return;
    setChapters(organize(inScope, kk).chapters);
    setMsg(`Organizei ${inScope.length} conteúdos em ${Math.min(kk, inScope.length)} capítulos, por assunto parecido. Confira os títulos e a ordem.`);
  }
  const setCh = (next: Chapter[]) => setChapters(next.filter((c) => c.itemIds.length > 0 || c.id !== "extra"));
  const base = () => (chapters.length || !eff.length ? chapters : eff); // se ainda não organizou, edita a partir dos efetivos
  function moveCh(i: number, d: number) { const a = [...eff]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; setChapters(a); }
  function renameCh(i: number, title: string) { setChapters(eff.map((c, x) => (x === i ? { ...c, title } : c))); }
  function moveItem(ci: number, ii: number, d: number) { const a = eff.map((c) => ({ ...c, itemIds: [...c.itemIds] })); const j = ii + d; const ids = a[ci].itemIds; if (j < 0 || j >= ids.length) return; [ids[ii], ids[j]] = [ids[j], ids[ii]]; setChapters(a); }
  function sendItem(ci: number, ii: number, to: number) {
    if (to === ci) return;
    const a = eff.map((c) => ({ ...c, itemIds: [...c.itemIds] }));
    const [id] = a[ci].itemIds.splice(ii, 1);
    a[to].itemIds.push(id);
    setChapters(a.filter((c) => c.itemIds.length > 0));
  }
  void base; void setCh;

  function addManual() {
    if (ex) return;
    const r = addItem(draft, "manual", draftTitle || undefined);
    setMsg(savedMessage(r));
    if (r.status === "ok") { setDraft(""); setDraftTitle(""); setItems(loadItems()); }
  }

  const slug = fileSlug(meta.title);
  async function run(name: string, fn: () => Promise<void>) {
    setBusy(name);
    try { await fn(); } catch (e) { console.error(e); setMsg("Não foi possível gerar o arquivo neste navegador. Tente no Chrome ou no Edge, no computador."); }
    setBusy("");
  }
  const coverTheme = COVER_THEMES.find((t) => t.id === theme) || COVER_THEMES[0];
  // a capa é desenhada no navegador; se não der (navegador antigo), o EPUB sai sem capa
  async function tryCover(): Promise<CoverImage | undefined> {
    try { const b = await makeCover(meta.title, meta.subtitle, meta.author, coverTheme); return { data: new Uint8Array(await b.arrayBuffer()), mime: "image/png" }; } catch { return undefined; }
  }
  const ready = inScope.length > 0;

  function backup() {
    downloadText(JSON.stringify({ versao: 1, itens: items, livro: meta, capitulos: chapters }, null, 1), `backup-meu-ebook.json`, "application/json");
  }
  async function restore(f: File | undefined) {
    if (!f || ex) return;
    try {
      const j = JSON.parse(await f.text());
      if (!Array.isArray(j.itens)) throw new Error("formato");
      if (!window.confirm(`Restaurar ${j.itens.length} conteúdos? Isso substitui o que está no seu e-book agora.`)) return;
      commit(j.itens); if (j.livro) setMeta({ ...emptyMeta(), ...j.livro }); setChapters(Array.isArray(j.capitulos) ? j.capitulos : []);
      setMsg("Backup restaurado.");
    } catch { setMsg("Esse arquivo não parece um backup do Meu e-book."); }
    if (fileRef.current) fileRef.current.value = "";
  }

  const falta = toNextPack(items.length);

  return (
    <div className="tool">
      {ex && (
        <div className="result" role="status" style={{ borderColor: "var(--ink, #3b3bf0)" }}>
          <p className="count"><b>Você está vendo um exemplo.</b> São 10 textos de demonstração: nada disso entrou no seu e-book e o seu livro de verdade não foi alterado. Preencha os dados abaixo, organize os capítulos e baixe para ver como o resultado fica. Não publique este material.</p>
          <div className="rrow"><button className="btn ghost" type="button" onClick={leaveExample}>Sair do exemplo</button></div>
        </div>
      )}
      {/* 1. progresso */}
      <div className="result" style={ex ? { marginTop: 12 } : undefined}>
        <p className="count"><b>{items.length}</b> {items.length === 1 ? "texto no seu e-book" : "textos no seu e-book"}. {items.length === 0 ? `Clique em “Mandar para o meu e-book” no Texto em áudio ou nas descrições de vídeo, ou cole um texto abaixo. A cada ${PACK} textos, o Sauim organiza o seu e-book.` : falta === 0 ? `Você completou ${items.length / PACK} ${items.length / PACK === 1 ? "pacote" : "pacotes"} de ${PACK}: o seu e-book já pode ser organizado.` : `Faltam ${falta} para o próximo pacote de ${PACK}.`}</p>
        <div aria-hidden style={{ height: 10, background: "var(--line, #ddd)", borderRadius: 6, overflow: "hidden", margin: "8px 0" }}>
          <div style={{ width: `${((items.length % PACK === 0 && items.length > 0 ? PACK : items.length % PACK) / PACK) * 100}%`, height: "100%", background: "var(--ink, #3b3bf0)" }} />
        </div>
        {!ex && items.length > 0 && (
          <div className="chips" role="group" aria-label="O que entra no livro">
            <button className="chip" type="button" aria-pressed={scope === "todos"} onClick={() => setScope("todos")}>Todos ({items.length})</button>
            {Array.from({ length: packs }, (_, p) => {
              const n = Math.min(PACK, items.length - p * PACK);
              return <button key={p} className="chip" type="button" aria-pressed={scope === `p${p}`} onClick={() => setScope(`p${p}`)}>Pacote {p + 1} ({n}/{PACK})</button>;
            })}
          </div>
        )}
        {!ex && <div className="rrow" style={{ marginTop: 8 }}><button className="link" type="button" onClick={startExample}>Ver um exemplo com 10 textos de demonstração</button></div>}
        {msg && <p className="count" role="status" aria-live="polite" style={{ marginTop: 8 }}>{msg}</p>}
      </div>

      {/* 2. conteúdos */}
      <h2 style={{ marginTop: 24 }}>1. Os seus textos</h2>
      {items.map((it, n) => (
        <details key={it.id} className="result" style={{ marginTop: 8 }}>
          <summary><b>{n + 1}. {it.title}</b> <span className="count">· {SOURCE_LABEL[it.source]} · {fmtNum(countWords(it.text))} palavras{scope.startsWith("p") && !inScope.some((x) => x.id === it.id) ? " · fora do pacote escolhido" : ""}</span></summary>
          <div className="field" style={{ marginTop: 8 }}>
            <label htmlFor={`t-${it.id}`}>Título do conteúdo</label>
            <input id={`t-${it.id}`} type="text" value={it.title} readOnly={ex} onChange={(e) => upd(it.id, { title: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor={`x-${it.id}`}>Texto</label>
            <textarea id={`x-${it.id}`} value={it.text} rows={8} readOnly={ex} onChange={(e) => upd(it.id, { text: e.target.value })} />
          </div>
          {!ex && <div className="rrow"><button className="btn ghost" type="button" onClick={() => del(it.id)}>Apagar este conteúdo</button></div>}
        </details>
      ))}
      {!ex && <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="eb-d">Cole um texto para entrar no livro</label>
        <textarea id="eb-d" value={draft} rows={5} onChange={(e) => setDraft(e.target.value)} placeholder="Cole aqui um roteiro, uma descrição ou qualquer texto seu." />
        <div className="addrow" style={{ marginTop: 8 }}>
          <input type="text" value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} placeholder={draft.trim() ? `Título (se vazio: ${guessTitle(draft)})` : "Título (opcional)"} aria-label="Título do conteúdo" />
          <button className="btn go" type="button" onClick={addManual} disabled={draft.trim().length < 40}>Mandar para o e-book</button>
        </div>
      </div>}

      {ready && (
        <>
          {/* 3. dados do livro */}
          <h2 style={{ marginTop: 28 }}>2. Sobre o livro</h2>
          <p className="note">Preencha só o que quiser: o Sauim sugere o título e já escreve a apresentação e a conclusão para você.</p>
          <div className="field">
            <label htmlFor="eb-t">Título</label>
            <input id="eb-t" type="text" value={meta.title} onChange={(e) => m({ title: e.target.value })} placeholder="Ex.: Canal no YouTube: o essencial" />
            {titleIdeas.length > 0 && <div className="chips" style={{ marginTop: 6 }}>{titleIdeas.map((t) => <button key={t} className="chip" type="button" onClick={() => m({ title: t })}>{t}</button>)}</div>}
          </div>
          <div className="field"><label htmlFor="eb-s">Subtítulo (opcional)</label><input id="eb-s" type="text" value={meta.subtitle} onChange={(e) => m({ subtitle: e.target.value })} placeholder="Ex.: Um guia prático para quem está começando" /></div>
          <div className="field">
            <label htmlFor="eb-a">Nome do autor</label>
            <input id="eb-a" type="text" value={meta.author} onChange={(e) => m({ author: e.target.value })} placeholder="Como o seu nome deve aparecer na capa" />
            {userName && meta.author !== userName && <div className="chips" style={{ marginTop: 6 }}><button className="chip" type="button" onClick={() => m({ author: userName })}>Usar o nome da minha conta: {userName}</button></div>}
          </div>
          <div className="field"><label htmlFor="eb-p">Para quem é o livro</label><input id="eb-p" type="text" value={meta.audience} onChange={(e) => m({ audience: e.target.value })} placeholder="Ex.: quem quer começar um canal sem gastar muito" /></div>
          <div className="field"><label htmlFor="eb-m">A promessa: o que o leitor ganha</label><input id="eb-m" type="text" value={meta.promise} onChange={(e) => m({ promise: e.target.value })} placeholder="Ex.: sair do zero e publicar o primeiro vídeo em uma semana" /></div>
          <div className="field">
            <label htmlFor="eb-i">Apresentação</label>
            <textarea id="eb-i" rows={6} value={meta.intro} onChange={(e) => m({ intro: e.target.value })} placeholder="Deixe vazio para usar o modelo, ou clique em “Usar o modelo” para editar." />
            <button className="link" type="button" onClick={() => m({ intro: defaultIntro(meta, inScope.length, eff.length || kk) })}>Usar o modelo e editar</button>
          </div>
          <div className="field">
            <label htmlFor="eb-c">Conclusão</label>
            <textarea id="eb-c" rows={5} value={meta.conclusion} onChange={(e) => m({ conclusion: e.target.value })} placeholder="Deixe vazio para usar o modelo." />
            <button className="link" type="button" onClick={() => m({ conclusion: defaultConclusion(meta) })}>Usar o modelo e editar</button>
          </div>
          <div className="field"><label htmlFor="eb-cta">Chamada final: o próximo passo do leitor</label><input id="eb-cta" type="text" value={meta.cta} onChange={(e) => m({ cta: e.target.value })} placeholder="Ex.: Assista ao próximo vídeo do canal e deixe seu comentário." /></div>
          <div className="field"><label htmlFor="eb-l">Link da chamada (opcional)</label><input id="eb-l" type="text" value={meta.ctaLink} onChange={(e) => m({ ctaLink: e.target.value })} placeholder="https://" /></div>
          <div className="field"><label htmlFor="eb-ab">Sobre o autor</label><textarea id="eb-ab" rows={4} value={meta.about} onChange={(e) => m({ about: e.target.value })} placeholder="Duas ou três frases sobre você e o seu trabalho." /></div>

          {/* 4. capítulos */}
          <h2 style={{ marginTop: 28 }}>3. Capítulos (o Sauim organiza sozinho)</h2>
          <p className="note">Clique em “Organizar sozinho” e o Sauim junta os textos de assuntos parecidos e sugere o título de cada capítulo. É por regras, sem inteligência artificial: dê uma olhada e, se quiser, ajuste.</p>
          <div className="addrow">
            <label htmlFor="eb-k" className="count">Capítulos</label>
            <input id="eb-k" type="number" min={1} max={Math.max(1, Math.min(12, inScope.length))} value={kk} onChange={(e) => setK(Math.max(1, Math.min(12, Number(e.target.value) || 1)))} style={{ maxWidth: 90 }} />
            <button className="btn go" type="button" onClick={auto}>Organizar sozinho</button>
          </div>
          {eff.map((c, ci) => {
            const idxs = c.itemIds.map((id) => inScope.findIndex((i) => i.id === id)).filter((i) => i >= 0);
            const ideas = chapterTitleIdeas(keywordsOf(an, idxs), c.itemIds.length === 1 ? byId.get(c.itemIds[0])?.title : undefined);
            return (
              <div key={c.id} className="result" style={{ marginTop: 12 }}>
                <div className="field">
                  <label htmlFor={`ch-${ci}`}>Capítulo {ci + 1}</label>
                  <input id={`ch-${ci}`} type="text" value={c.title} onChange={(e) => renameCh(ci, e.target.value)} />
                  {ideas.length > 0 && <div className="chips" style={{ marginTop: 6 }}>{ideas.map((t) => <button key={t} className="chip" type="button" onClick={() => renameCh(ci, t)}>{t}</button>)}</div>}
                </div>
                <div className="rrow" style={{ marginBottom: 8 }}>
                  <button className="chip" type="button" onClick={() => moveCh(ci, -1)} disabled={ci === 0}>Subir capítulo</button>
                  <button className="chip" type="button" onClick={() => moveCh(ci, 1)} disabled={ci === eff.length - 1}>Descer capítulo</button>
                </div>
                <ol style={{ paddingLeft: 20, margin: 0 }}>
                  {c.itemIds.map((id, ii) => (
                    <li key={id} style={{ margin: "6px 0" }}>
                      {byId.get(id)?.title ?? "(removido)"}{" "}
                      <button className="link" type="button" onClick={() => moveItem(ci, ii, -1)} disabled={ii === 0} aria-label="Subir texto">↑</button>{" "}
                      <button className="link" type="button" onClick={() => moveItem(ci, ii, 1)} disabled={ii === c.itemIds.length - 1} aria-label="Descer texto">↓</button>{" "}
                      {eff.length > 1 && (
                        <select aria-label="Mover para outro capítulo" value="" onChange={(e) => sendItem(ci, ii, Number(e.target.value))} style={{ maxWidth: 200 }}>
                          <option value="">Mover para…</option>
                          {eff.map((o, oi) => oi !== ci && <option key={o.id} value={oi}>Capítulo {oi + 1}</option>)}
                        </select>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}

          {/* 5. mentor */}
          <h2 style={{ marginTop: 28 }}>4. Mentor de escrita</h2>
          <p className="note">Conferência por regras, sem IA: tamanho, equilíbrio dos capítulos, frases longas, tom, repetição e o que falta preencher. {fmtNum(words)} palavras no livro.</p>
          <ul className="problems" aria-live="polite">{tips.map((t, i) => <li key={i}><b>{LEVEL[t.level]}</b> {t.text}</li>)}</ul>

          {/* 6. pronto para publicar */}
          <h2 style={{ marginTop: 28 }}>5. Pronto para publicar</h2>
          <p className="note">Confira o que falta, baixe o pacote e envie o arquivo EPUB na loja ou plataforma de e-books que você escolher. O Sauim não publica por você e não envia nada: o arquivo sai do seu navegador direto para o seu computador.</p>
          <ul className="problems" aria-live="polite">
            {checks.map((c, i) => <li key={i}><b>{c.ok ? "✓" : "○"}</b> {c.text}</li>)}
          </ul>
          <p className="count">{checks.filter((c) => c.ok).length} de {checks.length} itens prontos. Dá para baixar mesmo com itens pendentes.</p>
          <div className="addrow" style={{ marginTop: 8 }}>
            <label htmlFor="eb-th" className="count">Cor da capa</label>
            <select id="eb-th" value={theme} onChange={(e) => setTheme(e.target.value)}>{COVER_THEMES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
          </div>
          <div className="rrow" style={{ marginTop: 12 }}>
            <button className="btn go" type="button" disabled={!!busy} onClick={() => run("pacote", async () => {
              const cover = await tryCover();
              downloadBlob(await buildPublishZip(book, { cover, description: storeText, keywords: storeKeywords, sheet: bookSheet(book, storeKeywords, checks) }), `${slug}-pacote-para-publicar.zip`);
            })}>{busy === "pacote" ? "Gerando…" : "Baixar pacote para publicar (.zip)"}</button>
          </div>
          <p className="note">O pacote traz o <b>EPUB com a capa dentro</b> (é o arquivo que você envia), a <b>capa em PNG</b> (1600 x 2560 px, a medida mais usada), o <b>livro em Word</b> para revisar e a <b>ficha do livro</b> com descrição, palavras-chave sugeridas e uma lista de conferência para copiar no cadastro.</p>

          <h3 style={{ marginTop: 20 }}>Outros formatos</h3>
          <div className="rrow">
            <button className="btn ghost" type="button" disabled={!!busy} onClick={() => run("epub", async () => downloadBlob(await buildEpub(book, await tryCover(), undefined, { description: storeText, keywords: storeKeywords }), `${slug}.epub`))}>{busy === "epub" ? "Gerando…" : "Só o EPUB"}</button>
            <button className="btn ghost" type="button" disabled={!!busy} onClick={() => run("docx", async () => downloadBlob(await buildDocx(book), `${slug}.docx`))}>Word (.docx)</button>
            <button className="btn ghost" type="button" disabled={!!busy} onClick={() => run("capa", async () => downloadBlob(await makeCover(meta.title, meta.subtitle, meta.author, coverTheme), `${slug}-capa.png`))}>Só a capa (PNG)</button>
            <button className="btn ghost" type="button" disabled={!!busy} onClick={() => { const u = URL.createObjectURL(new Blob([buildPrintHtml(book)], { type: "text/html;charset=utf-8" })); window.open(u, "_blank"); setTimeout(() => URL.revokeObjectURL(u), 60000); }}>Abrir para salvar em PDF</button>
            <button className="btn ghost" type="button" onClick={() => downloadText(buildText(book), `${slug}.txt`)}>Texto</button>
            <CopyButton text={buildText(book)} label="Copiar o livro" />
          </div>
          <p className="note">O EPUB é o formato aceito pelas principais lojas e plataformas de e-book. A capa é simples (texto sobre cor): serve para começar, e você pode trocá-la por uma capa feita à mão antes de publicar. O Word (.docx) serve para revisar no computador.</p>
        </>
      )}

      {/* backup */}
      <h2 style={{ marginTop: 28 }}>Cópia de segurança</h2>
      <p className="note">Seus conteúdos ficam só neste navegador. Se limpar os dados do navegador ou trocar de computador, eles somem: baixe a cópia de segurança de vez em quando.</p>
      <div className="rrow">
        <button className="btn ghost" type="button" onClick={backup} disabled={ex || items.length === 0}>Baixar cópia de segurança</button>
        <label className="btn ghost" style={{ cursor: ex ? "not-allowed" : "pointer", opacity: ex ? 0.5 : 1 }}>Restaurar cópia<input ref={fileRef} type="file" accept="application/json,.json" hidden disabled={ex} onChange={(e) => restore(e.target.files?.[0])} /></label>
      </div>
    </div>
  );
}
