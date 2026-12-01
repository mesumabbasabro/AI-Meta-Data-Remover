export default function(eleventyConfig) {
  eleventyConfig.addFilter("date", (value, format = "MMMM d, yyyy") => {
    const d = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(d.getTime())) return String(value ?? "");
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(d);
  });
  // Keep the existing image cleaner and its scripts untouched.
  for (const file of ["index.html", "app.js", "styles.css", "about.html", "privacy.html", "terms.html", "favicon.svg", "robots.txt", "blog.css"]) {
    eleventyConfig.addPassthroughCopy(file);
  }
  eleventyConfig.addPassthroughCopy({"public/uploads": "uploads"});
  return {
    dir: {input:"content", includes:"_includes", output:"_site"},
    templateFormats:["md","njk"],
    markdownTemplateEngine:"njk",
    htmlTemplateEngine:"njk"
  };
}
