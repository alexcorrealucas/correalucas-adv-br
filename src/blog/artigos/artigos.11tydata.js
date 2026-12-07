// Dados aplicados a todos os artigos em src/blog/artigos/.
// O título da aba do navegador é gerado automaticamente a partir do título
// do artigo, e o endereço da página fica sempre /blog/<nome-do-arquivo>.html.
module.exports = {
  layout: "layouts/artigo.njk",
  permalink: "/blog/{{ page.fileSlug }}.html",
  tags: "artigos",
  eleventyComputed: {
    meta_title: (data) => `${data.title} — Blog Corrêa Lucas Advocacia`,
  },
};
