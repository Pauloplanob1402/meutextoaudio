# Instruções para quem trabalha neste projeto (inclui o Claude)

No começo de TODA sessão, leia o "MAPA DE ETAPAS" e a seção "O que falta fazer" do `IDEIAS.md`, diga ao Paulo em que etapa parou e continue dela. Antes de começar uma etapa, marque [EM ANDAMENTO]; ao terminar, marque [FEITA] com data, arquivos, como testar e o que sobrou. Nunca apague uma etapa e nunca deixe o mapa desatualizado no fim da sessão.

Antes de qualquer mudança:
1. Leia `PADROES.md` (medidas e decisões que valem sempre, como o tamanho padrão do mascote).
2. Leia `IDEIAS.md` (a lista de ideias para o Sauim ser a melhor plataforma do mundo para criadores).
3. Leia `BIBLIOTECA.md` (os livros-guia, em 3 categorias).

Regras:
- Toda ferramenta nova entra em `lib/tools.ts` e `components/tools/ToolView.tsx`, e o número de ferramentas mostrado no site tem que subir (43 vira 44, depois 45...). O número é calculado de `lib/tools.ts`: nunca escreva à mão. Veja "Regra do contador de ferramentas" no `IDEIAS.md` e confira o número depois do build.
- Não mude as medidas padrão sem o Paulo pedir.
- Nenhuma ferramenta nova pode quebrar a engenharia do que já existe (regra de ouro no `IDEIAS.md`): camada nova, SQL opcional rodado antes do deploy, fácil de desfazer, conferida antes de entregar.
- Ao escrever textos, siga livros de copywriting e persuasão (categoria B). Ao construir a plataforma, siga livros de produto, UX, crescimento e comunidade (categoria C).
- Em toda sessão, sugira 3 melhorias ou ferramentas novas com base na biblioteca ou em lançamentos recentes (pesquisando na internet e confirmando que o livro existe).
- Textos em português do Brasil, tom profissional e humano.
- Entregue o trabalho em um zip pronto para baixar.
