# Testar: Meu e-book (ferramenta nova, beta)

Endereço: /ferramentas/meu-ebook (grupo "Do texto ao livro"). Tudo roda no navegador, sem inteligência artificial e sem enviar nada.

## Como funciona
1. **Guardar:** o botão "Guardar no meu e-book" aparece no Texto em áudio (home, ao lado de "Usar um exemplo", quando há 40 caracteres ou mais) e nas ferramentas Descrição do roteiro e Gerador de descrição. Também dá para colar um texto na própria ferramenta.
2. **Pacotes de 10:** a cada 10 conteúdos forma-se um pacote (um e-book). A tela mostra a barra "X de 10" e botões "Todos" e "Pacote 1, 2…" para escolher o que entra no livro.
3. **Capítulos sem IA:** "Organizar sozinho" agrupa os textos de assunto parecido (palavras que mais pesam em cada texto, comparando textos entre si), limita o tamanho dos grupos para os capítulos ficarem parecidos e sugere o título do capítulo pelas palavras mais marcantes. Dá para renomear, subir ou descer capítulos e textos, e mover um texto para outro capítulo.
4. **Limpeza automática dos textos:** tira marcadores de pausa [..], links, #hashtags e linhas de capítulo do YouTube (00:00 Título). Linhas curtas sem ponto final viram subtítulos.
5. **Dados do livro:** título (com 5 ideias), subtítulo, autor, público, promessa, apresentação e conclusão (modelos editáveis), chamada final com link e "Sobre o autor".
6. **Mentor de escrita (regras):** tamanho e páginas estimadas, equilíbrio dos capítulos, frases com mais de 35 palavras, expressões informais ("a gente", "pra", "tipo"…), palavras repetidas na mesma frase e muito frequentes, restos de roteiro de vídeo ("link na descrição", "inscreva-se") e o que falta preencher.
7. **Baixar:** EPUB (Amazon KDP, Kobo, Google Play Livros, Apple Livros), Word (.docx), "Abrir para salvar em PDF" (página A5 para imprimir: Ctrl + P > Salvar como PDF), texto, copiar o livro e capa em PNG (1600 x 2560 px, 4 cores). A capa também vai dentro do EPUB.
8. **Cópia de segurança:** os conteúdos ficam só no navegador (localStorage). O botão baixa um .json e o outro restaura.

## Exemplo para a pessoa ver o resultado (botão "Ver um exemplo")
- Carrega 10 textos de demonstração (`lib/ebookExemplo.ts`) em um modo separado: ficam só na memória da tela, nunca são gravados no navegador e não alteram o livro de verdade da pessoa ("Sair do exemplo" volta a ele).
- Não existe nenhum e-book pronto no site e nenhum nome de autor fixo. O campo "Nome do autor" vem com o nome da conta, se a pessoa estiver logada (nome do Google, quando houver), ou vazio para ela digitar. Título, subtítulo, público, promessa, "Sobre o autor" e chamada final também ficam em branco para preencher. Há um atalho "Usar o nome da minha conta" no campo do autor, também fora do exemplo.
- No exemplo dá para organizar, ajustar capítulos, ver o mentor e baixar os arquivos; o aviso pede para não publicar o material.
- Para testar o nome da conta: entre logado com Google e clique em "Ver um exemplo": o autor aparece preenchido. Deslogado, aparece vazio.

## O que já foi testado (no ambiente de desenvolvimento)
- Motor: 10 textos de exemplo viram 3 capítulos equilibrados; a limpeza tira links, hashtags, pausas e horários; o mentor acusa "a gente", palavra repetida e restos de roteiro.
- EPUB validado com o epubcheck oficial (EPUB 3.3): 0 erros.
- Word aberto com python-docx e convertido em PDF pelo LibreOffice (capa cabe em uma página, sumário e capítulos corretos).
- Tela rodada em DOM simulado: guardar, 10º conteúdo ("pacote completo"), organizar, renomear, mover, dados do livro salvos, mentor, downloads EPUB/DOCX/TXT e backup.
- Capa desenhada em canvas de verdade e conferida (título longo, subtítulo e autor).

## O que o Paulo precisa testar no navegador
1. Texto em áudio: cole um texto e clique em "Guardar no meu e-book". Aparece "Guardado! N conteúdos…" e o link para o Meu e-book.
2. Guarde 10 textos (de assuntos parecidos e diferentes). Abra /ferramentas/meu-ebook, escolha "Pacote 1" e clique em "Organizar sozinho". Os capítulos fazem sentido? (Em assuntos muito parecidos entre si, como tudo sobre YouTube, o agrupamento é fraco: é uma limitação do método sem IA.)
3. Baixe o EPUB e abra no Kindle Previewer, no Apple Livros ou no app Google Play Livros; baixe o Word e abra no Word; use "Abrir para salvar em PDF".
4. Baixe a capa e confira o texto.
5. Feche o navegador, abra de novo: os conteúdos continuam lá? Teste "Baixar cópia de segurança" e "Restaurar cópia".

## Limites conhecidos
- Conteúdo só no navegador: sem sincronizar entre aparelhos (ideia: guardar na conta do plano Criador, como a Minha voz).
- O agrupamento é por palavras, não por sentido; sempre confira.
- A capa é simples (texto sobre cor). Para vender, vale uma capa feita à mão (use o PNG como ponto de partida).
- Não gera ISBN nem ficha catalográfica.
