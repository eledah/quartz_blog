// ../../node_modules/github-slugger/index.js
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Math.random().toString(8);

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// node_modules/@quartz-community/utils/dist/index.js
function simplifySlug(fp) {
  const res = stripSlashes(trimSuffix(fp, "index"), true);
  return res.length === 0 ? "/" : res;
}
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function endsWith(s2, suffix) {
  return s2 === suffix || s2.endsWith("/" + suffix);
}
function trimSuffix(s2, suffix) {
  if (endsWith(s2, suffix)) {
    s2 = s2.slice(0, -suffix.length);
  }
  return s2;
}
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (!onlyStripPrefix && s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}

// src/util/path.ts
function pathToRoot(slug2) {
  let rootPath = slug2.split("/").filter((x2) => x2 !== "").slice(0, -1).map(() => "..").join("/");
  if (rootPath.length === 0) {
    rootPath = ".";
  }
  return rootPath;
}
function iconPath(slug2) {
  return joinSegments(pathToRoot(slug2), "static/icon-header.png");
}

// src/components/PageTitle.tsx
function classNames(...parts) {
  return parts.filter(Boolean).join(" ");
}
var PageTitle = ({ fileData, cfg, displayClass }) => {
  const title = cfg?.pageTitle ?? "\u06A9\u0631\u06CC\u0633\u062A\u0627\u0644\u06CC\u0646";
  const slug2 = fileData.slug === "404" ? "index" : fileData.slug;
  const baseDir = pathToRoot(slug2);
  const homeHref = baseDir === "." ? "/" : baseDir;
  return /* @__PURE__ */ u2("div", { class: "page-title-container", children: /* @__PURE__ */ u2("h1", { class: classNames(displayClass, "page-title"), children: /* @__PURE__ */ u2("div", { class: "title-logo", children: [
    /* @__PURE__ */ u2("a", { href: homeHref, children: /* @__PURE__ */ u2("img", { id: "icon-header", src: iconPath(slug2), alt: "" }) }),
    /* @__PURE__ */ u2("a", { href: homeHref, class: displayClass, id: "header-text", children: title })
  ] }) }) });
};
PageTitle.css = `
.page-title-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.page-title {
  font-size: 1.75rem;
  margin: 0;
  font-family: var(--titleFont);
  width: 100%;
}

.title-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

#header-text {
  text-decoration: none;
  color: var(--secondary);
  transition: color 0.2s ease;

  &:hover {
    color: var(--tertiary);
  }
}
`;
var PageTitle_default = (() => PageTitle);

// src/components/styles/footer.scss
var footer_default = "footer {\n  text-align: center;\n  margin-bottom: 4rem;\n  margin-top: 2rem;\n}\nfooter ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: row;\n  gap: 1rem;\n  margin-top: -1rem;\n}\n\n.socials {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 0.75rem;\n  margin-bottom: 1.25rem;\n}\n\n.social-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.4rem;\n  height: 2.4rem;\n  border-radius: 50%;\n  color: var(--gray);\n  background: transparent;\n  border: 1px solid transparent;\n  text-decoration: none;\n  transition: color 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;\n}\n.social-link .social-icon {\n  width: 1.25rem;\n  height: 1.25rem;\n  fill: currentColor;\n  transition: transform 0.25s ease;\n}\n.social-link::after, .social-link:hover::after, .social-link:focus::after, .social-link:focus-visible::after {\n  content: none !important;\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n.social-link:hover {\n  color: var(--secondary);\n  background-color: color-mix(in srgb, var(--secondary) 10%, transparent);\n  border-color: color-mix(in srgb, var(--secondary) 25%, transparent);\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px -4px color-mix(in srgb, var(--secondary) 40%, transparent);\n}\n.social-link:hover .social-icon {\n  transform: scale(1.08);\n}\n.social-link:active {\n  transform: translateY(0);\n}\n.social-link:focus-visible {\n  outline: 2px solid var(--secondary);\n  outline-offset: 2px;\n}\n\n.about-div {\n  display: flex;\n  justify-content: center;\n}\n\n.about-link {\n  position: relative;\n  display: inline-block;\n  font-size: 0.85rem;\n  letter-spacing: 0.02em;\n  color: var(--gray);\n  text-decoration: none;\n  padding: 0.3rem 0;\n  transition: color 0.25s ease;\n}\n.about-link::after, .about-link:hover::after, .about-link:focus::after, .about-link:focus-visible::after {\n  content: none !important;\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n.about-link:hover {\n  color: var(--secondary);\n}\n.about-link:focus-visible {\n  outline: 2px solid var(--secondary);\n  outline-offset: 4px;\n  border-radius: 2px;\n}";

// src/components/Footer.tsx
var Footer = ({ displayClass, fileData }) => {
  const aboutHref = joinSegments(pathToRoot(fileData.slug), "about");
  return /* @__PURE__ */ u2("footer", { class: displayClass ?? "", children: [
    /* @__PURE__ */ u2("nav", { class: "socials", "aria-label": "Social links", children: [
      /* @__PURE__ */ u2(
        "a",
        {
          href: "https://www.aparat.com/crystalline",
          class: "social-link",
          "aria-label": "Aparat",
          target: "_blank",
          rel: "noopener noreferrer",
          children: /* @__PURE__ */ u2("svg", { class: "social-icon", viewBox: "0 0 24 24", role: "img", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ u2(
            "path",
            {
              fill: "currentColor",
              d: "M12.001 1.594c-9.27-.003-13.913 11.203-7.36 17.758a10.403 10.403 0 0 0 17.76-7.355c0-5.744-4.655-10.401-10.4-10.403zM6.11 6.783c.501-2.598 3.893-3.294 5.376-1.103 1.483 2.19-.422 5.082-3.02 4.582A2.97 2.97 0 0 1 6.11 6.783zm4.322 8.988c-.504 2.597-3.897 3.288-5.377 1.096-1.48-2.192.427-5.08 3.025-4.579a2.97 2.97 0 0 1 2.352 3.483zm1.26-2.405c-1.152-.223-1.462-1.727-.491-2.387.97-.66 2.256.18 2.04 1.334a1.32 1.32 0 0 1-1.548 1.053zm6.198 3.838c-.501 2.598-3.893 3.293-5.376 1.103-1.484-2.191.421-5.082 3.02-4.583a2.97 2.97 0 0 1 2.356 3.48zm-1.967-5.502c-2.598-.501-3.293-3.896-1.102-5.38 2.19-1.483 5.081.422 4.582 3.02a2.97 2.97 0 0 1-3.48 2.36zM13.59 23.264l2.264.61a3.715 3.715 0 0 0 4.543-2.636l.64-2.402a11.383 11.383 0 0 1-7.448 4.428zm7.643-19.665L18.87 2.97a11.376 11.376 0 0 1 4.354 7.62l.65-2.459A3.715 3.715 0 0 0 21.231 3.6zM.672 13.809l-.541 2.04a3.715 3.715 0 0 0 2.636 4.543l2.107.562a11.38 11.38 0 0 1-4.203-7.145zM10.357.702 8.15.126a3.715 3.715 0 0 0-4.547 2.637l-.551 2.082A11.376 11.376 0 0 1 10.358.702z"
            }
          ) })
        }
      ),
      /* @__PURE__ */ u2(
        "a",
        {
          href: "https://www.github.com/eledah",
          class: "social-link",
          "aria-label": "GitHub",
          target: "_blank",
          rel: "noopener noreferrer",
          children: /* @__PURE__ */ u2("svg", { class: "social-icon", viewBox: "0 0 24 24", role: "img", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ u2(
            "path",
            {
              fill: "currentColor",
              d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            }
          ) })
        }
      ),
      /* @__PURE__ */ u2(
        "a",
        {
          href: "https://www.t.me/eledah",
          class: "social-link",
          "aria-label": "Telegram",
          target: "_blank",
          rel: "noopener noreferrer",
          children: /* @__PURE__ */ u2("svg", { class: "social-icon", viewBox: "0 0 24 24", role: "img", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ u2(
            "path",
            {
              fill: "currentColor",
              "fill-rule": "evenodd",
              "clip-rule": "evenodd",
              d: "M24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12ZM12.43 8.85893C11.2629 9.3444 8.93015 10.3492 5.43191 11.8733C4.86385 12.0992 4.56628 12.3202 4.53919 12.5363C4.4934 12.9015 4.95073 13.0453 5.57349 13.2411C5.6582 13.2678 5.74598 13.2954 5.83596 13.3246C6.44866 13.5238 7.27284 13.7568 7.70131 13.766C8.08996 13.7744 8.52375 13.6142 9.00266 13.2853C12.2712 11.079 13.9584 9.96381 14.0643 9.93977C14.1391 9.92281 14.2426 9.90148 14.3128 9.96385C14.3829 10.0262 14.3761 10.1443 14.3686 10.176C14.3233 10.3691 12.5281 12.0381 11.5991 12.9018C11.3095 13.171 11.1041 13.362 11.0621 13.4056C10.968 13.5034 10.8721 13.5958 10.78 13.6846C10.2108 14.2333 9.78393 14.6448 10.8036 15.3168C11.2937 15.6397 11.6858 15.9067 12.077 16.1731C12.5042 16.4641 12.9303 16.7543 13.4816 17.1157C13.6221 17.2078 13.7562 17.3034 13.8869 17.3965C14.3841 17.751 14.8308 18.0694 15.3826 18.0186C15.7033 17.9891 16.0345 17.6876 16.2027 16.7884C16.6002 14.6632 17.3816 10.0585 17.5622 8.16098C17.5781 7.99473 17.5582 7.78197 17.5422 7.68858C17.5262 7.59518 17.4928 7.46211 17.3714 7.3636C17.2276 7.24694 17.0057 7.22234 16.9064 7.22408C16.455 7.23204 15.7626 7.47282 12.43 8.85893Z"
            }
          ) })
        }
      )
    ] }),
    /* @__PURE__ */ u2("div", { class: "about-div", children: /* @__PURE__ */ u2("a", { class: "about-link", href: aboutHref, children: "\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0646" }) })
  ] });
};
Footer.css = footer_default;
var Footer_default = (() => Footer);

// src/components/PrintButton.tsx
var PrintButton = ({ displayClass }) => /* @__PURE__ */ u2("div", { class: [displayClass, "print-actions"].filter(Boolean).join(" "), children: /* @__PURE__ */ u2("button", { type: "button", class: "print-button", title: "\u0686\u0627\u067E \u06CC\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0628\u0647 \u0635\u0648\u0631\u062A PDF", children: [
  /* @__PURE__ */ u2(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ u2("path", { d: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
        /* @__PURE__ */ u2("path", { d: "M6 14h12v7H6zM18 12h.01" })
      ]
    }
  ),
  /* @__PURE__ */ u2("span", { children: "\u0686\u0627\u067E" })
] }) });
PrintButton.css = `
.print-actions {
  display: flex;
  justify-content: flex-end;
  margin-block: 0 0.75rem;
}
.print-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--surface-border);
  border-radius: var(--radius-control);
  background: var(--content-surface);
  color: var(--darkgray);
  font: inherit;
  cursor: pointer;
}
.print-button:hover {
  border-color: var(--secondary);
  color: var(--secondary);
}
`;
PrintButton.afterDOMLoaded = `
document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest(".print-button")) {
    window.print();
  }
});
`;
var PrintButton_default = (() => PrintButton);

// src/components/PrintSource.tsx
var PrintSource = ({ cfg, fileData }) => {
  if (!cfg.baseUrl || !fileData.slug) return null;
  const base = cfg.baseUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const slug2 = simplifySlug(fileData.slug);
  const url = `https://${base}/${slug2}`;
  return /* @__PURE__ */ u2("div", { class: "print-source", dir: "rtl", children: [
    /* @__PURE__ */ u2("span", { children: [
      "\u0645\u0646\u0628\u0639: ",
      cfg.pageTitle
    ] }),
    /* @__PURE__ */ u2("a", { href: url, dir: "ltr", children: url })
  ] });
};
PrintSource.css = `.print-source { display: none; }`;
var PrintSource_default = (() => PrintSource);

// src/components/QuotesShuffle.tsx
var QuotesShuffle = () => null;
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
`;
var QuotesShuffle_default = (() => QuotesShuffle);

// src/components/IndexQuote.tsx
var IndexQuote = () => null;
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
`;
IndexQuote.css = `
.index-quote-separator hr {
  background-color: var(--gray);
}
`;
var IndexQuote_default = (() => IndexQuote);

export { Footer_default as Footer, IndexQuote_default as IndexQuote, PageTitle_default as PageTitle, PrintButton_default as PrintButton, PrintSource_default as PrintSource, QuotesShuffle_default as QuotesShuffle };
