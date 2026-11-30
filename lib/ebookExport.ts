// Exporta o e-book montado: EPUB (o formato aceito pelas lojas de e-book), Word (.docx), página para imprimir em PDF e texto.
// Tudo roda no navegador, sem biblioteca: o EPUB e o DOCX são zips simples (lib/zipStore.ts).
import { makeZip, type ZipFile } from "./zipStore";
import type { Book, Para } from "./ebookEngine";

const enc = new TextEncoder();
const bytes = (s: string) => enc.encode(s);

// remove caracteres que o XML não aceita e escapa o resto
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "");
export const esc = (s: string) => clean(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function fileSlug(t: string): string {
  const s = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s.slice(0, 60) || "meu-ebook";
}

const sectionBody = (paras: Para[]) => paras.map((p) => (p.kind === "h" ? `<h2>${esc(p.text)}</h2>` : `<p>${esc(p.text)}</p>`)).join("\n");

// ---------------- EPUB 3 ----------------

export type CoverImage = { data: Uint8Array; mime: "image/png" | "image/jpeg" };

const CSS = `body{font-family:Georgia,"Times New Roman",serif;line-height:1.5;margin:0 5%}
h1{font-size:1.6em;margin:2em 0 1em;text-align:center;page-break-before:always}
h2{font-size:1.2em;margin:1.6em 0 .6em}
p{margin:0 0 .9em;text-align:justify;text-indent:1.2em}
p.sem{text-indent:0}
.centro{text-align:center;text-indent:0}
.capa-titulo{font-size:2em;margin-top:30%;font-weight:bold}
.capa-sub{font-size:1.2em;margin-top:1em;font-style:italic}
.capa-autor{margin-top:3em;font-size:1.1em}
nav ol{list-style:none;padding:0}
nav li{margin:.5em 0}
img.capa{max-width:100%;height:auto}`;

const xhtml = (title: string, body: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="pt-BR" xml:lang="pt-BR">\n<head><meta charset="utf-8"/><title>${esc(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>\n<body>\n${body}\n</body>\n</html>`;

export type EpubExtra = { description?: string; keywords?: string[] };

export async function buildEpub(book: Book, cover?: CoverImage, id = `urn:uuid:${crypto.randomUUID()}`, extra: EpubExtra = {}): Promise<Blob> {
  const m = book.meta;
  const title = m.title.trim() || "Meu e-book";
  const files: ZipFile[] = [];
  files.push({ name: "mimetype", data: bytes("application/epub+zip") }); // tem de ser o primeiro, sem compressão
  files.push({ name: "META-INF/container.xml", data: bytes(`<?xml version="1.0" encoding="UTF-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`) });
  files.push({ name: "OEBPS/style.css", data: bytes(CSS) });

  const manifest: string[] = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
  const spine: string[] = [];
  const toc: { href: string; label: string }[] = [];

  if (cover) {
    const ext = cover.mime === "image/png" ? "png" : "jpg";
    files.push({ name: `OEBPS/capa.${ext}`, data: cover.data });
    manifest.push(`<item id="capa-img" href="capa.${ext}" media-type="${cover.mime}" properties="cover-image"/>`);
    files.push({ name: "OEBPS/capa.xhtml", data: bytes(xhtml("Capa", `<div class="centro"><img class="capa" src="capa.${ext}" alt="Capa de ${esc(title)}"/></div>`)) });
    manifest.push(`<item id="capa" href="capa.xhtml" media-type="application/xhtml+xml"/>`);
    spine.push(`<itemref idref="capa" linear="yes"/>`);
    toc.push({ href: "capa.xhtml", label: "Capa" });
  }

  const rosto = `<p class="centro capa-titulo">${esc(title)}</p>${m.subtitle.trim() ? `<p class="centro capa-sub">${esc(m.subtitle)}</p>` : ""}${m.author.trim() ? `<p class="centro capa-autor">${esc(m.author)}</p>` : ""}<p class="centro" style="margin-top:6em;font-size:.8em">© ${book.year}${m.author.trim() ? " " + esc(m.author) : ""}. Todos os direitos reservados.</p>`;
  files.push({ name: "OEBPS/rosto.xhtml", data: bytes(xhtml(title, rosto)) });
  manifest.push(`<item id="rosto" href="rosto.xhtml" media-type="application/xhtml+xml"/>`);
  spine.push(`<itemref idref="rosto"/>`);
  toc.push({ href: "rosto.xhtml", label: "Folha de rosto" });

  book.sections.forEach((s, i) => {
    const name = `s${i + 1}.xhtml`;
    files.push({ name: `OEBPS/${name}`, data: bytes(xhtml(s.title, `<h1 id="t${i + 1}">${esc(s.title)}</h1>\n${sectionBody(s.paras)}`)) });
    manifest.push(`<item id="s${i + 1}" href="${name}" media-type="application/xhtml+xml"/>`);
    spine.push(`<itemref idref="s${i + 1}"/>`);
    toc.push({ href: name, label: s.title });
  });

  files.push({ name: "OEBPS/nav.xhtml", data: bytes(xhtml("Sumário", `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>${toc.map((t) => `<li><a href="${t.href}">${esc(t.label)}</a></li>`).join("")}</ol></nav>`)) });
  files.push({ name: "OEBPS/toc.ncx", data: bytes(`<?xml version="1.0" encoding="UTF-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${esc(id)}"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head><docTitle><text>${esc(title)}</text></docTitle><navMap>${toc.map((t, i) => `<navPoint id="n${i + 1}" playOrder="${i + 1}"><navLabel><text>${esc(t.label)}</text></navLabel><content src="${t.href}"/></navPoint>`).join("")}</navMap></ncx>`) });

  const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  files.push({ name: "OEBPS/content.opf", data: bytes(`<?xml version="1.0" encoding="UTF-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="pt-BR">\n<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n<dc:identifier id="bookid">${esc(id)}</dc:identifier>\n<dc:title>${esc(title)}</dc:title>\n<dc:language>pt-BR</dc:language>\n${m.author.trim() ? `<dc:creator>${esc(m.author)}</dc:creator>\n` : ""}${(extra.description || m.subtitle).trim() ? `<dc:description>${esc((extra.description || m.subtitle).trim())}</dc:description>\n` : ""}${(extra.keywords ?? []).map((k) => `<dc:subject>${esc(k)}</dc:subject>\n`).join("")}<dc:rights>© ${book.year}${m.author.trim() ? " " + esc(m.author) : ""}. Todos os direitos reservados.</dc:rights>\n<meta property="dcterms:modified">${now}</meta>\n</metadata>\n<manifest>\n${manifest.join("\n")}\n</manifest>\n<spine toc="ncx">\n${spine.join("\n")}\n</spine>\n</package>`) });

  const zip = await makeZip(files);
  return new Blob([zip], { type: "application/epub+zip" });
}

// ---------------- Word (.docx) ----------------

const W = `xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"`;
const run = (t: string, rpr = "") => `<w:r>${rpr ? `<w:rPr>${rpr}</w:rPr>` : ""}<w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const para = (t: string, style?: string, extra = "") => `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ""}${extra}</w:pPr>${t ? run(t) : ""}</w:p>`;
const pageBreak = `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;

export async function buildDocx(book: Book): Promise<Blob> {
  const m = book.meta;
  const title = m.title.trim() || "Meu e-book";
  const body: string[] = [];
  body.push(para("", undefined, `<w:spacing w:before="1500"/>`));
  body.push(para(title, "Title"));
  if (m.subtitle.trim()) body.push(para(m.subtitle, "Subtitle"));
  if (m.author.trim()) body.push(para(m.author, "Author"));
  body.push(pageBreak);
  body.push(para(`© ${book.year}${m.author.trim() ? " " + m.author : ""}. Todos os direitos reservados.`, "Normal", `<w:jc w:val="center"/>`));
  body.push(pageBreak);
  body.push(para("Sumário", "Heading1"));
  book.sections.forEach((s) => body.push(para(s.title, "Normal", `<w:ind w:firstLine="0"/>`)));
  book.sections.forEach((s) => {
    body.push(pageBreak);
    body.push(para(s.title, "Heading1"));
    s.paras.forEach((p) => body.push(para(p.text, p.kind === "h" ? "Heading2" : "Normal")));
  });
  const sect = `<w:sectPr><w:pgSz w:w="8392" w:h="11906"/><w:pgMar w:top="1417" w:right="1134" w:bottom="1417" w:left="1134" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr>`;
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document ${W}><w:body>${body.join("")}${sect}</w:body></w:document>`;

  const font = `<w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:cs="Georgia"/>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:styles ${W}>
<w:docDefaults><w:rPrDefault><w:rPr>${font}<w:sz w:val="24"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="336" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:firstLine="340"/><w:jc w:val="both"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:ind w:firstLine="0"/><w:spacing w:before="240" w:after="360"/><w:jc w:val="center"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="40"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:ind w:firstLine="0"/><w:spacing w:before="320" w:after="120"/><w:jc w:val="left"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:firstLine="0"/><w:spacing w:after="240"/><w:jc w:val="center"/></w:pPr><w:rPr><w:b/><w:sz w:val="52"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:firstLine="0"/><w:spacing w:after="480"/><w:jc w:val="center"/></w:pPr><w:rPr><w:i/><w:sz w:val="30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Author"><w:name w:val="Author"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:firstLine="0"/><w:jc w:val="center"/></w:pPr><w:rPr><w:sz w:val="28"/></w:rPr></w:style>
</w:styles>`;
  const ct = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(title)}</dc:title>${m.author.trim() ? `<dc:creator>${esc(m.author)}</dc:creator>` : ""}<dc:language>pt-BR</dc:language></cp:coreProperties>`;

  const zip = await makeZip([
    { name: "[Content_Types].xml", data: bytes(ct) },
    { name: "_rels/.rels", data: bytes(rels) },
    { name: "word/document.xml", data: bytes(doc) },
    { name: "word/styles.xml", data: bytes(styles) },
    { name: "word/_rels/document.xml.rels", data: bytes(docRels) },
    { name: "docProps/core.xml", data: bytes(core) },
  ]);
  return new Blob([zip], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

// ---------------- página para imprimir / salvar em PDF ----------------

export function buildPrintHtml(book: Book): string {
  const m = book.meta;
  const title = m.title.trim() || "Meu e-book";
  const secs = book.sections.map((s) => `<section><h1>${esc(s.title)}</h1>${sectionBody(s.paras)}</section>`).join("\n");
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"/><title>${esc(title)}</title><style>
@page{size:A5;margin:18mm 16mm}
*{box-sizing:border-box}
body{font:12pt/1.55 Georgia,"Times New Roman",serif;color:#111;margin:0}
.aviso{background:#eef;border:1px solid #99c;padding:10px 14px;margin:12px;font:14px/1.4 system-ui,sans-serif}
.capa,.rosto,section{page-break-after:always}
.capa{display:flex;flex-direction:column;justify-content:center;min-height:170mm;text-align:center}
.capa h1{font-size:30pt;margin:0 0 12pt}
.capa .sub{font-size:14pt;font-style:italic;margin:0 0 30pt}
.capa .autor{font-size:13pt}
.rosto{text-align:center;padding-top:60mm;font-size:10pt}
h1{font-size:20pt;text-align:center;margin:0 0 18pt}
h2{font-size:14pt;margin:18pt 0 6pt;page-break-after:avoid}
p{margin:0 0 8pt;text-align:justify;text-indent:1.2em;orphans:3;widows:3}
.sumario li{margin:6pt 0;list-style:none}
.sumario ul{padding:0}
@media print{.aviso{display:none}}
</style></head><body>
<div class="aviso"><b>Para salvar em PDF:</b> aperte <b>Ctrl + P</b> e, em “Destino”, escolha <b>Salvar como PDF</b>. Desmarque “Cabeçalhos e rodapés” para ficar limpo.</div>
<div class="capa"><h1>${esc(title)}</h1>${m.subtitle.trim() ? `<p class="sub">${esc(m.subtitle)}</p>` : ""}${m.author.trim() ? `<p class="autor">${esc(m.author)}</p>` : ""}</div>
<div class="rosto">© ${book.year}${m.author.trim() ? " " + esc(m.author) : ""}. Todos os direitos reservados.</div>
<section class="sumario"><h1>Sumário</h1><ul>${book.sections.map((s) => `<li>${esc(s.title)}</li>`).join("")}</ul></section>
${secs}
</body></html>`;
}

// ---------------- texto puro ----------------

export function buildText(book: Book): string {
  const m = book.meta;
  const out: string[] = [(m.title.trim() || "Meu e-book").toUpperCase()];
  if (m.subtitle.trim()) out.push(m.subtitle);
  if (m.author.trim()) out.push(`por ${m.author}`);
  out.push("", "SUMÁRIO", ...book.sections.map((s) => `- ${s.title}`));
  book.sections.forEach((s) => {
    out.push("", "", s.title.toUpperCase(), "");
    s.paras.forEach((p) => out.push(p.kind === "h" ? `\n${p.text}\n` : p.text, ""));
  });
  return out.join("\n").replace(/\n{4,}/g, "\n\n\n");
}

// ---------------- pacote para publicar ----------------

// Um zip com o EPUB (capa dentro), a capa em PNG, o Word e a ficha do livro (texto com descrição, palavras-chave e lista de conferência).
export async function buildPublishZip(book: Book, opts: { cover?: CoverImage; description: string; keywords: string[]; sheet: string }): Promise<Blob> {
  const slug = fileSlug(book.meta.title);
  const files: ZipFile[] = [
    { name: `${slug}.epub`, data: new Uint8Array(await (await buildEpub(book, opts.cover, undefined, { description: opts.description, keywords: opts.keywords })).arrayBuffer()) },
  ];
  if (opts.cover) files.push({ name: `${slug}-capa.${opts.cover.mime === "image/png" ? "png" : "jpg"}`, data: opts.cover.data });
  files.push({ name: `${slug}.docx`, data: new Uint8Array(await (await buildDocx(book)).arrayBuffer()) });
  files.push({ name: "ficha-do-livro.txt", data: bytes(opts.sheet) });
  return makeZip(files);
}
