# Valentina XV • Dabi Visual

Modelo estático de portfólio com dados fictícios. Funciona sem instalar dependências.

## Publicar
1. Extraia o ZIP. Envie o conteúdo da pasta para a raiz do repositório. Mantenha index.html, config.js, convite.js, estilo.css, fontes e artes no mesmo nível. Preserve as licenças das fontes.
2. No GitHub Pages, selecione a branch que recebeu os arquivos e a pasta raiz. Em outro serviço de páginas estáticas, use a raiz como diretório de publicação, sem comando de compilação.
3. Abra o endereço publicado no celular. Confira data, local, mapa, agenda e confirmação antes de compartilhar.

## Personalizar
- Edite config.js em UTF-8. Use aspas e mantenha as vírgulas. Substitua nome, frase, endereço, link do mapa, traje, lista de sugestões, prazo, data e duração. Mantenha o fuso e o deslocamento UTC coerentes.
- Fundo interno em artes/seda.webp, com efeito de seda violeta e ouro. Para usar uma arte própria, coloque o arquivo em artes e indique o caminho em fundo no config.js.
- Foto — inclua uma foto autorizada em artes e indique o caminho em foto. Exemplo "artes/foto.jpg". O campo vazio esconde a foto.
- Música — opcional. Adicione uma faixa autorizada em artes e informe o caminho em musica. Exemplo "artes/trilha.mp3". O som começa após o toque e pode ser pausado.
- Estilo — cores no início de estilo.css. O monograma é texto e as borboletas são desenhadas em CSS.
- WhatsApp — vazio mantém a demonstração. Para uso real, informe país, DDD e número, somente dígitos. A resposta abre uma conversa e o convidado deve enviar a mensagem. Não há banco de dados, planilha ou confirmação automática. Faça um teste antes da festa.
- Um site público expõe tudo que for publicado, inclusive o telefone configurado. Mantenha a demonstração pública com dados fictícios. Para uma festa privada, use hospedagem com acesso controlado e autorização para divulgar fotos e dados.

## Envelope e animação
- As abas são feitas em CSS com textura de artes/papel.svg. A abertura mostra o papel definido em fundo e o nome configurado. O nome aparece na abertura de cima e a idade na de baixo.
- artes/borboleta.webp é uma borboleta simétrica com transparência e corpo no eixo central. Use proporção 3:2 para substituí-la. O efeito de voo usa as duas metades como asas e amplia a asa direita até ocupar a tela.
- A coroa é vetorial, no index.html. As cores principais estão no começo de estilo.css.
- A abertura dura cerca de três segundos. O modo de movimento reduzido do aparelho pula a animação.
