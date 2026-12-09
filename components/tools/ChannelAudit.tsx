"use client";
import { useStored } from "./ui";

// Em ordem de importância (regra prática do Sauim): [id, o que conferir, como ajustar]
const ITENS = [
  ["descricao", "A descrição do canal diz para quem ele é e o que a pessoa recebe", "Escreva nas primeiras linhas para quem é o canal e o que ele entrega."],
  ["arte", "A arte do topo dá para ler no celular", "Deixe o texto curto, grande e no centro da arte, e confira no celular."],
  ["playlists", "Os vídeos estão em playlists organizadas por tema", "Crie uma playlist para o tema com mais vídeos."],
  ["trailer", "Há um trailer curto para quem ainda não é inscrito", "Grave um trailer curto dizendo o que a pessoa encontra no canal."],
  ["miniaturas", "As miniaturas têm o mesmo estilo e o seu logo", "Escolha uma cor, uma fonte e um lugar para o logo, e use nas próximas."],
  ["foto", "A foto do perfil é reconhecível em tamanho pequeno", "Use um rosto ou um símbolo simples, com bom contraste."],
];

export default function ChannelAudit() {
  const [ok, setOk] = useStored<string[]>("auditoria-canal", []);
  const faltam = ITENS.filter(([id]) => !ok.includes(id));
  const toggle = (id: string) => setOk(ok.includes(id) ? ok.filter((x) => x !== id) : [...ok, id]);

  return (
    <div className="tool">
      <div className="field">
        <span>Abra a página do seu canal e marque o que já está pronto</span>
        <ul className="checks">
          {ITENS.map(([id, texto]) => (
            <li key={id}><label><input type="checkbox" checked={ok.includes(id)} onChange={() => toggle(id)} /><span>{texto}</span></label></li>
          ))}
        </ul>
      </div>
      <div className="result" aria-live="polite">
        <h2>{faltam.length === 0 ? "A página do canal está em ordem" : faltam.length > 3 ? "Seus 3 próximos ajustes" : "O que ainda falta"}</h2>
        <p className="note">{ITENS.length - faltam.length} de {ITENS.length} itens prontos. Faça um ajuste de cada vez.</p>
        <ol>{faltam.slice(0, 3).map(([id, , ajuste]) => <li key={id}>{ajuste}</li>)}</ol>
      </div>
      <div className="rrow"><button className="btn ghost" type="button" onClick={() => setOk([])} disabled={!ok.length}>Limpar marcações</button></div>
      <p className="note">O Sauim não acessa o seu canal: o resultado vem do que você marca, e fica salvo neste aparelho.</p>
    </div>
  );
}
