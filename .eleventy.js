// Configuração do Eleventy (gerador do site).
// A página inicial institucional (src/index.html), as landing pages de
// produtos (src/auxilio-acidente/ e src/auxilio-doenca-negado/) e a página
// de produtos (src/produtos/) são copiadas exatamente como estão, sem
// nenhuma alteração.
// O painel do Decap CMS (src/admin/) também é copiado como está.
// Os artigos do blog ficam em src/blog/artigos/ como arquivos Markdown
// e são montados com o mesmo visual do blog atual.
module.exports = function (eleventyConfig) {
  // Copiar a página inicial institucional exatamente como está (sem processar).
  eleventyConfig.addPassthroughCopy("src/index.html");

  // Copiar a landing page do Auxílio-Acidente exatamente como está.
  eleventyConfig.addPassthroughCopy("src/auxilio-acidente");

  // Copiar a landing page do Auxílio-Doença Negado exatamente como está.
  eleventyConfig.addPassthroughCopy("src/auxilio-doenca-negado");

  // Copiar a landing page do BPC/LOAS exatamente como está.
  eleventyConfig.addPassthroughCopy("src/bpc-loas");

  // Copiar a landing page do Método Rota Segura exatamente como está.
  eleventyConfig.addPassthroughCopy("src/metodo-rota-segura");

  // Copiar a página de produtos exatamente como está.
  eleventyConfig.addPassthroughCopy("src/produtos");

  // Copiar o painel de administração do Decap CMS exatamente como está.
  eleventyConfig.addPassthroughCopy("src/admin");

  // Copiar o CSS e as logos do blog exatamente como estão.
  eleventyConfig.addPassthroughCopy("src/blog/style.css");
  eleventyConfig.addPassthroughCopy("src/blog/assets");

  // Copiar o mapa do site, o robots.txt e a página 404 exatamente como estão.
  eleventyConfig.addPassthroughCopy("src/sitemap.xml");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/404.html");

  // Coleção "posts": todos os artigos, do mais recente para o mais antigo.
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi
      .getFilteredByTag("artigos")
      .sort((a, b) => b.date - a.date)
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
