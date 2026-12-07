// Configuração do Eleventy (gerador do site).
// A landing page (src/index.html) e o painel do Decap CMS (src/admin/)
// são copiados exatamente como estão, sem nenhuma alteração.
// Os artigos do blog ficam em src/blog/artigos/ como arquivos Markdown
// e são montados com o mesmo visual do blog atual.
module.exports = function (eleventyConfig) {
  // Copiar a landing page exatamente como está (sem processar).
  eleventyConfig.addPassthroughCopy("src/index.html");

  // Copiar o painel de administração do Decap CMS exatamente como está.
  eleventyConfig.addPassthroughCopy("src/admin");

  // Copiar o CSS e as logos do blog exatamente como estão.
  eleventyConfig.addPassthroughCopy("src/blog/style.css");
  eleventyConfig.addPassthroughCopy("src/blog/assets");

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
