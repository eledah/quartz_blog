import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types"

const IndexQuote: QuartzComponent = () => null

IndexQuote.afterDOMLoaded = `
let quotesPromise;

const loadQuotes = (url) => {
  if (!quotesPromise) {
    quotesPromise = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load quotes");
        return response.text();
      })
      .then((html) => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        const content = doc.querySelector("article > .markdown-rendered");
        if (!content) return [];
        return Array.from(
          content.querySelectorAll(
            "blockquote.farsi-blockquote, blockquote.english-blockquote",
          ),
        );
      })
      .catch((error) => {
        quotesPromise = undefined;
        throw error;
      });
  }
  return quotesPromise;
};

document.addEventListener("nav", (event) => {
  if (event.detail.url !== "index") return;

  const content = document.querySelector("article > .markdown-rendered");
  if (!content) return;

  const quotesLink = content.querySelector('a.internal[data-slug="quotes"]');
  if (!quotesLink) return;

  let linkBlock = quotesLink;
  while (linkBlock.parentElement && linkBlock.parentElement !== content) {
    linkBlock = linkBlock.parentElement;
  }
  if (linkBlock.parentElement !== content) return;

  const separator = linkBlock.previousElementSibling;
  if (separator && (separator.tagName === "HR" || separator.querySelector("hr"))) {
    separator.classList.add("index-quote-separator");
  }

  loadQuotes(quotesLink.href)
    .then((quotes) => {
      if (quotes.length === 0 || !content.isConnected || !linkBlock.isConnected) return;

      const quote = document.importNode(
        quotes[Math.floor(Math.random() * quotes.length)],
        true,
      );
      const footer = quote.querySelector("footer");
      const footerElement = footer ?? document.createElement("footer");
      if (!footer) {
        footerElement.className = quote.classList.contains("english-blockquote")
          ? "english-footer"
          : "farsi-footer";
        quote.appendChild(footerElement);
      }
      content.insertBefore(quote, linkBlock);
      footerElement.append(" · ", quotesLink);
      if (linkBlock !== quotesLink && !linkBlock.textContent.trim()) linkBlock.remove();
    })
    .catch(() => {});
});
`

IndexQuote.css = `
.index-quote-separator hr {
  background-color: var(--gray);
}
`

export default (() => IndexQuote) satisfies QuartzComponentConstructor
