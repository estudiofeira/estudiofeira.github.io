# Site do Estúdio Feira

Site feito com Jekyll e publicado pelo GitHub Pages. O conteúdo é editado pelo painel do Pages CMS.

## Como colocar no ar (uma vez só)

### 1. Criar o repositório
1. Entre em github.com/new.
2. Em "Repository name", escreva exatamente `estudiofeira.github.io`.
3. Marque **Public**. O GitHub Pages gratuito só funciona com repositório público.
4. Não marque nenhuma outra opção. Clique em **Create repository**.

### 2. Subir os arquivos
1. Na página do repositório vazio, clique em **uploading an existing file**.
2. Descompacte o .zip no seu computador e abra a pasta `estudiofeira.github.io`.
3. Selecione **tudo o que está dentro dela** (as pastas e os arquivos) e arraste para a página do GitHub.
4. Espere terminar de carregar e clique em **Commit changes**.

### 3. Ativar o painel
1. No repositório, clique no arquivo `pages.yml`.
2. Clique no lápis (Edit) no canto direito.
3. No campo do nome lá em cima, troque `pages.yml` por `.pages.yml`, com um ponto no começo.
4. Clique em **Commit changes**.

### 4. Ligar o GitHub Pages
1. No repositório, vá em **Settings → Pages**.
2. Em "Source", escolha **Deploy from a branch**.
3. Em "Branch", escolha **main** e a pasta **/ (root)**. Clique em **Save**.
4. Espere 1 ou 2 minutos e recarregue a página. O site vai estar em `https://estudiofeira.github.io`

> O nome do repositório precisa ser exatamente `estudiofeira.github.io`. Com outro nome, o site vai para um endereço diferente e os links quebram.

### 5. Entrar no painel
1. Acesse app.pagescms.org e entre com a sua conta do GitHub.
2. Autorize o acesso só ao repositório `estudiofeira.github.io`.
3. Abra o repositório. Aparecem: Projetos, Página inicial, Sobre, Prêmios, Contato, Categorias e Ajustes do visual.

## No dia a dia

- **Projeto novo:** Projetos → Add an entry. Preencha os campos, suba a capa e as imagens, e salve. O site se atualiza em cerca de 1 minuto.
- **Esconder um projeto sem apagar:** desmarque "Publicado".
- **Mudar a ordem:** mude o número em "Ordem". Os menores aparecem primeiro.
- **Projeto em destaque:** marque "Em destaque" no projeto.
- **Trabalhos da Folha e de antes do estúdio:** marque "Antes do estúdio".
- **Cores, fonte e tamanhos:** Ajustes do visual.
- **Nova categoria:** escreva a categoria em "Categorias (filtros)" **e** na lista de categorias dentro do arquivo `.pages.yml`, para ela aparecer nas opções do projeto.

## Mais tarde: trocar para o domínio estudiofeira.com.br
Isso é feito de uma vez só, quando o site estiver pronto. Envolve três coisas: desligar o GitHub Pages do repositório antigo `em-breve` (que hoje usa www.estudiofeira.com.br), informar o domínio em Settings → Pages deste repositório e alterar o DNS no Registro.br. Só depois disso dá para apagar o `em-breve`. Peça ajuda para fazer essa parte.

## Onde fica cada coisa
- `_projetos/`: um arquivo por projeto
- `_data/`: textos das páginas, categorias e ajustes do visual
- `imagens/`: logo e imagens dos projetos
- `_layouts/`, `assets/`, `index.html` etc.: a estrutura do site (não precisa mexer)
