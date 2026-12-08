# Site da Corrêa Lucas Advocacia — com painel para escrever artigos

Este é o projeto do site do escritório, pronto para hospedar no **Cloudflare Pages (grátis)**.

O que ele tem:

- **Página inicial** (`/`) — a página institucional do escritório: áreas de atuação, destaque do Auxílio-Acidente, sobre o Dr. Alex, prévia do blog, avaliações do Google e contato.
- **Auxílio-Acidente** (`/auxilio-acidente/`) — a mesma landing page do Auxílio-Acidente que já estava no ar, sem nenhuma alteração, agora no seu próprio endereço.
- **Auxílio-Doença Negado** (`/auxilio-doenca-negado/`) — landing page para quem teve o auxílio-doença negado na perícia do INSS, com os motivos da negativa e os caminhos para contestar.
- **BPC/LOAS** (`/bpc-loas/`) — landing page para quem teve o BPC/LOAS negado pelo INSS, com os requisitos do benefício e os caminhos para contestar.
- **Produtos** (`/produtos/`) — a lista de produtos do escritório (Auxílio-Acidente, Auxílio-Doença Negado e BPC/LOAS; novos produtos entram aqui quando novas páginas forem criadas).
- **Blog** (`/blog/`) — a página do blog e os 4 artigos que já existem, com o mesmo visual de hoje (mesmas cores, logos, botões de WhatsApp e textos).
- **Painel de administração** (`/admin/`) — uma página onde o dono do site escreve um artigo novo e clica em salvar. O artigo entra no ar sozinho, sem precisar de ninguém e sem mexer em arquivo nenhum.

Tudo é gratuito: o gerador do site (Eleventy), o painel (Decap CMS), a hospedagem (Cloudflare Pages) e o armazenamento dos textos (GitHub).

---

## Como publicar um artigo novo (o dia a dia)

Depois que tudo estiver ligado (veja "O que ainda falta fazer" abaixo), publicar é assim:

1. Abra no navegador (computador ou celular): **https://correalucas.adv.br/admin/**
2. Clique em **Login with GitHub** e entre com a sua conta do GitHub.
3. Clique em **Artigos** e depois em **New Artigos** (novo artigo).
4. Preencha os campos:
   - **Título** — o título do artigo.
   - **Data de publicação** — a data de hoje. Artigos mais recentes aparecem primeiro no blog.
   - **Categoria** — já vem preenchida como "Previdenciário"; troque se for outro tema.
   - **Descrição (Google)** — o resumo que aparece no Google (1 ou 2 frases).
   - **Resumo (cartão)** — o texto curto do cartão do artigo na página do blog.
   - **Primeiro parágrafo (destaque)** — o parágrafo de abertura do artigo.
   - **Texto do artigo** — escreva o artigo aqui. Para criar um subtítulo, comece a linha com `## `. Para uma lista, comece cada linha com `- `. Para destacar uma frase, comece a linha com `> `.
   - Os outros campos (tempo de leitura, caixa do WhatsApp, aviso legal) já vêm preenchidos — só mude se quiser.
5. Clique em **Publish** (publicar) no topo da página.
6. Pronto. Em 1 ou 2 minutos o artigo novo aparece no blog, no endereço `correalucas.adv.br/blog/`.

Para **editar** um artigo que já existe, é o mesmo caminho: entre no painel, abra o artigo na lista, mude o que quiser e clique em **Publish**.

Para **apagar** um artigo, abra-o no painel e use o menu (três pontinhos) → **Delete**.

> Atenção: depois de clicar em Publish, espere 1 ou 2 minutos e recarregue a página do blog. A publicação não é instantânea — o site precisa ser montado de novo, e isso acontece sozinho.

---

## O que ainda falta fazer (antes de usar o painel)

Nada disto está no ar ainda. O site atual continua no ar, do jeito que está, até a troca ser feita. Falta:

### 1. Criar uma conta no GitHub (grátis)

1. Abra https://github.com e clique em **Sign up**.
2. Crie a conta com o seu e-mail e uma senha. Guarde bem a senha.
3. Confirme o e-mail que o GitHub enviar.

### 2. Criar o repositório com os arquivos deste projeto

1. No GitHub, clique no **+** no canto superior direito → **New repository**.
2. Nome do repositório: `correalucas-adv-br` (tem que ser exatamente este nome, porque é o nome que está na configuração do painel).
3. Deixe como **Public** e clique em **Create repository**.
4. Envie todos os arquivos desta pasta para esse repositório (é só subir os arquivos pela página do GitHub: **Add file → Upload files** — ou peça ajuda para fazer isso uma única vez).

> O repositório ainda não existe. Não foi criado nada no GitHub — isso é um passo que só o dono da conta pode fazer.

### 3. Ligar o repositório ao Cloudflare Pages (grátis)

1. Abra o painel da Cloudflare (https://dash.cloudflare.com) e entre na sua conta.
2. Vá em **Workers e Pages** → **Criar aplicativo** → **Pages** → **Conectar ao Git**.
3. Escolha o GitHub, autorize, e selecione o repositório `correalucas-adv-br`.
4. Nas configurações da compilação, preencha:
   - **Framework preset:** nenhum (ou "None").
   - **Build command (comando de compilação):** `npm run build`
   - **Build output directory (pasta de saída):** `_site`
   - **Variável de ambiente:** `NODE_VERSION` = `22`
5. Clique em **Salvar e implantar**. O site vai para o ar num endereço temporário da Cloudflare (algo como `correalucas-adv-br.pages.dev`).
6. Abra esse endereço e confira: a página inicial tem que ser a landing page, `/blog/` tem que mostrar os 4 artigos e `/admin/` tem que abrir o painel.

### 4. Mudar o domínio correalucas.adv.br do Worker para o Pages

Só faça este passo depois de conferir o endereço temporário do passo 3.

1. No projeto do Pages, vá em **Domínios personalizados** → **Configurar um domínio personalizado** e digite `correalucas.adv.br`. Confirme.
2. Depois, no Worker antigo (`aged-smoke-977a`), remova o domínio personalizado `correalucas.adv.br` (em **Configurações → Domínios**). O domínio só pode estar num lugar de cada vez.
3. Aguarde alguns minutos e abra https://correalucas.adv.br — tem que aparecer o mesmo site de antes, agora com o blog e o painel funcionando.
4. O Worker antigo pode ser apagado depois, quando tudo estiver confirmado. Não apague antes.

---

## Como testar no computador (opcional)

Se quiser ver o site no seu computador antes de subir para a internet:

1. Instale o Node.js (https://nodejs.org — versão 20 ou mais nova).
2. Nesta pasta, rode: `npm install`
3. Para montar o site: `npm run build` — o site pronto aparece na pasta `_site`.
4. Para ver o site no navegador: `npm start` e abra http://localhost:8080
5. Para testar o painel no computador (sem precisar de login): em outro terminal, rode `npx decap-server` e abra http://localhost:8080/admin/

---

## Como o login do painel funciona

O painel usa a sua conta do GitHub para confirmar quem você é. Só quem tem acesso de escrita ao repositório consegue entrar — ou seja, só você (e quem você autorizar no GitHub).

A confirmação do login usa um serviço gratuito do Decap CMS. Você não precisa de conta em nenhum outro lugar. Se um dia esse serviço parar de funcionar, existe a opção de trocar por um pequeno servidor próprio gratuito (um Worker da Cloudflare); a documentação está em https://decapcms.org/docs/github-backend/.

---

## Estrutura dos arquivos

```
site-pages-cms/
├── package.json            lista de programas usados para montar o site
├── .eleventy.js            configuração do gerador do site (Eleventy)
├── README.md               este arquivo
└── src/                    arquivos do site
    ├── index.html          landing page (copiada sem alteração)
    ├── admin/
    │   ├── index.html      página que abre o painel
    │   └── config.yml      configuração do painel (campos do artigo)
    ├── blog/
    │   ├── index.njk       página inicial do blog (monta a lista de artigos)
    │   ├── style.css       visual do blog (sem alteração)
    │   ├── assets/         logos do blog
    │   └── artigos/        os artigos, um arquivo por artigo
    │       ├── auxilio-acidente.md
    │       ├── auxilio-doenca-negado.md
    │       ├── bpc-loas.md
    │       └── revisao-aposentadoria.md
    └── _includes/layouts/  modelos das páginas (cabeçalho, rodapé, artigo)
```

- **Novo artigo:** o painel cria um arquivo novo em `src/blog/artigos/` com o nome do título. O endereço dele fica `correalucas.adv.br/blog/<nome-do-artigo>.html`.
- **Datas dos 4 artigos atuais:** foram colocadas em sequência (02 a 05/12/2026) só para manter a ordem atual no blog — o artigo do auxílio-acidente fica em destaque por ser o mais recente. A data pode ser alterada no painel a qualquer momento.
- **Imagens no artigo:** dá para enviar uma imagem pelo painel; ela é salva em `src/blog/assets/` e aparece no endereço `/blog/assets/`.

---

## Custos

| Item | Custo |
|---|---|
| Conta no GitHub | Grátis |
| Cloudflare Pages (hospedagem) | Grátis |
| Decap CMS (painel) | Grátis |
| Eleventy (gerador do site) | Grátis |
| Domínio correalucas.adv.br | Já pago (Registro.br) |

Não há mensalidade em nenhum destes itens.
