# Explicação de algumas coisas

## Estrutura

Cada pasta e arquivo possui uma função específica. Para manter o projeto organizado, é importante salvar cada conteúdo no lugar correto.

### Pastas

- img: aqui vamos colocar todas as imagens do site.
- pages: aqui vamos organizar as pastas HTML "adicionais" (sem ser o index).
- js: aqui vai ficar os arquivos de JavaScript.
 
### Arquivos principais

- index.html: arquivo principal do site, responsável pela página inicial.
- input.css: arquivo de entrada do Tailwind CSS. É nele que ficam as instruções de estilo utilizadas pelo projeto.
- output.css: arquivo CSS gerado automaticamente pelo Tailwind. Não deve ser editado manualmente.
- package.json: registra as dependências e os comandos necessários para executar o projeto.
- package-lock.json: registra as versões específicas das dependências instaladas.

## Como salvar e enviar alterações para o GitHub (Commit e Push)

Sempre que você modificar algum arquivo do projeto, vai precisar registrar essas alterações e enviar para o GitHub para que os outros possam acessar.

### Source Control

No VS Code, procure o ícone de controle de código-fonte na barra lateral esquerda. O símbolo é parecido com três pontos conectados por linhas.

Clique nele para abrir o painel **Source Control**.

Nesse painel aparecem os arquivos que foram modificados, criados ou removidos desde a última versão registrada pelo Git.

### Os botões e símbolos

- Changes: mostra os arquivos que foram modificados e ainda não foram preparados para o commit.
- Staged Changes: mostra os arquivos selecionados para entrar no próximo commit.
- + (Stage Changes): prepara um arquivo para ser incluído no commit. Também é possível usar o botão de adicionar ao lado de changes para preparar todos os arquivos de uma vez.
- - (Unstage Changes): retira um arquivo da lista de preparados, sem apagar suas alterações.
- Commit: registra as alterações preparadas no histórico local do projeto.
- Sync Changes: sincroniza as alterações locais com o GitHub, enviando commits e recebendo atualizações. É importante verificar se não existem conflitos antes de sincronizar.

### Commit

1. Abra o painel Source Control.
2. Confira os arquivos que aparecem em Changes.
3. Clique no botão **+** ao lado de cada arquivo que deseja incluir no commit. Se todas as alterações forem suas e estiverem prontas, você pode preparar todas de uma vez.
4. Os arquivos selecionados passarão para Staged Changes.
5. Na caixa de mensagem, escreva uma descrição curta explicando o que foi feito.
6. Clique em **Commit**.

Exemplos de mensagens:

- `Adicionando imagens à página inicial`
- `Corrigindo informações da página sobre nós`
- `Criando seção de curiosidades`
- `Atualização dos estilos do menu`

A mensagem deve explicar a alteração realizada.

### Enviando as alterações com Push

Depois do commit, as alterações ainda estão salvas apenas no computador.

Para enviá-las ao GitHub:

1. Procure o botão **Sync Changes** no painel Source Control.
2. Clique nele.
3. Se aparecer uma confirmação, confira a ação e prossiga.
4. Aguarde a sincronização terminar.

Também pode aparecer uma opção chamada **Push**. Ela tem a função de enviar os commits locais ao GitHub.
Quando o envio terminar sem erros, as alterações estarão disponíveis no repositório.

### Antes de dar o Commit

- Confira se os arquivos modificados são realmente aqueles em que você trabalhou.
- Não inclua alterações de outra pessoa.
- Não edite o mesmo trecho de código que outra integrante está modificando (ao mesmo tempo).
- Se aparecer algum aviso de conflito ou erro durante a sincronização, peça ajuda.