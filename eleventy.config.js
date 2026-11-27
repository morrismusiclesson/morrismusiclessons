export default function (eleventyConfig) {
  // Static files copied as-is
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });

  // Self-hosted fonts (no Google Fonts request = faster + more private)
  const fonts = "node_modules/@fontsource-variable";
  eleventyConfig.addPassthroughCopy({
    [`${fonts}/fraunces/files/fraunces-latin-wght-normal.woff2`]: "fonts/fraunces.woff2",
    [`${fonts}/fraunces/files/fraunces-latin-wght-italic.woff2`]: "fonts/fraunces-italic.woff2",
    [`${fonts}/inter/files/inter-latin-wght-normal.woff2`]: "fonts/inter.woff2",
  });

  // Inline the stylesheet into each page (one less request on a one-page site)
  eleventyConfig.addWatchTarget("src/_includes/");

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // Warn at build time about any copy still marked [TODO: ...]
  eleventyConfig.on("eleventy.after", async ({ results }) => {
    const todos = new Set();
    for (const r of results) {
      for (const m of r.content.matchAll(/\[TODO:[^\]]*\]/g)) todos.add(m[0]);
    }
    if (todos.size) {
      console.warn(`\n⚠️  ${todos.size} placeholder(s) still on the site:`);
      for (const t of todos) console.warn("   " + t);
      console.warn("   Edit src/_data/site.json (or use Pages CMS) to fill them in.\n");
    }
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
