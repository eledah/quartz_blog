import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types"

const QuotesShuffle: QuartzComponent = () => null

QuotesShuffle.afterDOMLoaded = `
document.addEventListener("nav", (event) => {
  if (event.detail.url !== "quotes") return;

  const content = document.querySelector("article > .markdown-rendered");
  if (!content) return;

  // Obsidian's block wrappers put each blockquote inside a top-level div (div.el-blockquote).
  const getBlockquote = (child) => {
    if (child.tagName === "BLOCKQUOTE") return child;
    return Array.from(child.children ?? []).find((node) => node.tagName === "BLOCKQUOTE") ?? null;
  };
  const quotes = Array.from(content.children).map(getBlockquote).filter(Boolean);
  // Replace quote positions only, leaving every intervening node (including <br>s) in place.
  const placeholders = quotes.map((quote) => {
    const placeholder = document.createComment("quote-position");
    quote.replaceWith(placeholder);
    return placeholder;
  });
  for (let i = quotes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quotes[i], quotes[j]] = [quotes[j], quotes[i]];
  }
  placeholders.forEach((placeholder, index) => placeholder.replaceWith(quotes[index]));
});
`

export default (() => QuotesShuffle) satisfies QuartzComponentConstructor
