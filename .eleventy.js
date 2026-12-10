const path = require("path");
const trimClientLogos = require("./scripts/client-logos");

module.exports = function (eleventyConfig) {
  ["css", "js", "img", "fonts"].forEach((dir) => {
    eleventyConfig.addPassthroughCopy(dir);
  });

  eleventyConfig.on("eleventy.after", () => {
    return trimClientLogos(path.join(__dirname, "_site", "img", "clients"));
  });

  return {
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
  };
};
