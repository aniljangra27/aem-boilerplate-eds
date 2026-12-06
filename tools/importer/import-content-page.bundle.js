/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-content-page.js
  var import_content_page_exports = {};
  __export(import_content_page_exports, {
    default: () => import_content_page_default
  });

  // tools/importer/parsers/hero.js
  function parseArticleHero(element, document2) {
    const cells = [];
    const bgImg = element.querySelector(".hero-bg img");
    if (bgImg) {
      cells.push([bgImg]);
    }
    const contentWrapper = document2.createElement("div");
    const breadcrumbs = element.querySelector(".breadcrumbs");
    if (breadcrumbs) {
      const breadcrumbP = document2.createElement("p");
      const parts = [];
      breadcrumbs.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          const text = node.textContent.trim();
          if (text) parts.push(text);
        } else if (node.tagName === "A") {
          parts.push(node.cloneNode(true).outerHTML);
        } else if (node.tagName === "SPAN" && node.textContent.trim()) {
          parts.push(node.textContent.trim());
        }
      });
      breadcrumbP.innerHTML = parts.join(" ");
      contentWrapper.appendChild(breadcrumbP);
    }
    const tagEl = element.querySelector(".tag");
    if (tagEl) {
      const tagP = document2.createElement("p");
      tagP.textContent = tagEl.textContent.trim();
      contentWrapper.appendChild(tagP);
    }
    const h1 = element.querySelector("h1");
    if (h1) {
      const heading = document2.createElement("h1");
      heading.textContent = h1.textContent.trim();
      contentWrapper.appendChild(heading);
    }
    const byline = element.querySelector(".article-byline");
    if (byline) {
      const bylineDiv = document2.createElement("div");
      const avatar = byline.querySelector(".avatar img, img");
      if (avatar) {
        bylineDiv.appendChild(avatar.cloneNode(true));
      }
      const name = byline.querySelector(".article-byline-name");
      if (name) {
        const nameP = document2.createElement("p");
        nameP.innerHTML = `<strong>${name.textContent.trim()}</strong>`;
        bylineDiv.appendChild(nameP);
      }
      const meta = byline.querySelector(".article-byline-meta");
      if (meta) {
        const metaP = document2.createElement("p");
        metaP.textContent = meta.textContent.trim();
        bylineDiv.appendChild(metaP);
      }
      contentWrapper.appendChild(bylineDiv);
    }
    cells.push([contentWrapper]);
    return cells;
  }
  function parseFullHero(element, document2) {
    const bgImage = element.querySelector(".hero-bg img");
    const inner = element.querySelector(".hero-content-inner") || element.querySelector(".hero-content");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    const eyebrow = inner && (inner.querySelector(".tag") || inner.querySelector(".hero-eyebrow"));
    if (eyebrow) {
      const p = document2.createElement("p");
      p.textContent = eyebrow.textContent.trim();
      contentCell.push(p);
    }
    const heading = element.querySelector("h1, h2, .h1-heading");
    if (heading) contentCell.push(heading);
    const lead = element.querySelector(".hero-lead, .paragraph-xl, .paragraph-lg");
    if (lead) contentCell.push(lead);
    const btnGroup = element.querySelector(".button-group");
    if (btnGroup) {
      btnGroup.querySelectorAll("a").forEach((link, i) => {
        const label = link.querySelector(".button-label");
        if (label) link.textContent = label.textContent.trim();
        const p = document2.createElement("p");
        const wrapper = document2.createElement(i === 0 ? "strong" : "em");
        wrapper.appendChild(link.cloneNode(true));
        p.appendChild(wrapper);
        contentCell.push(p);
      });
    } else {
      element.querySelectorAll("p > strong > a, p > em > a").forEach((link) => {
        contentCell.push(link.closest("p"));
      });
    }
    if (contentCell.length > 0) {
      cells.push([contentCell]);
    }
    return cells;
  }
  function parse(el, { document: document2 }) {
    const element = el.closest(".hero-section") || el;
    const isArticle = !!element.querySelector(".article-byline");
    const cells = isArticle ? parseArticleHero(element, document2) : parseFullHero(element, document2);
    const block = WebImporter.Blocks.createBlock(document2, {
      name: isArticle ? "hero (article)" : "hero",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards.js
  function buildArticleCells(element, document2) {
    const cells = [];
    element.querySelectorAll(".article-card").forEach((card) => {
      const col1 = document2.createElement("div");
      const img = card.querySelector(".article-card-image img") || card.querySelector("img");
      if (img) col1.appendChild(img.cloneNode(true));
      const col2 = document2.createElement("div");
      const tag = card.querySelector(".tag");
      if (tag) {
        const tagP = document2.createElement("p");
        tagP.textContent = tag.textContent.trim();
        col2.appendChild(tagP);
      }
      const title = card.querySelector("h3, h4, h5, h6");
      const href = card.getAttribute("href") || card.querySelector("a[href]") && card.querySelector("a[href]").getAttribute("href");
      if (title) {
        const h3 = document2.createElement("h3");
        if (href) {
          const a = document2.createElement("a");
          a.href = href;
          a.textContent = title.textContent.trim();
          h3.appendChild(a);
        } else {
          h3.textContent = title.textContent.trim();
        }
        col2.appendChild(h3);
      }
      const desc = card.querySelector(".paragraph-sm, .paragraph-md, .paragraph-lg");
      if (desc) {
        const descP = document2.createElement("p");
        descP.textContent = desc.textContent.trim();
        col2.appendChild(descP);
      }
      const authorDate = card.querySelector(".utility-text-secondary, .text-secondary, .text-muted");
      if (authorDate) {
        const descText = desc ? desc.textContent.trim() : "";
        const utilityText = authorDate.textContent.trim();
        if (utilityText && utilityText !== descText) {
          const authorP = document2.createElement("p");
          const em = document2.createElement("em");
          em.textContent = utilityText;
          authorP.appendChild(em);
          col2.appendChild(authorP);
        }
      }
      cells.push([col1, col2]);
    });
    return cells;
  }
  function buildFeatureCells(element, document2) {
    const cells = [];
    element.querySelectorAll(".card").forEach((card) => {
      const cell = document2.createElement("div");
      const tag = card.querySelector(".tag");
      if (tag && tag.textContent.trim()) {
        const p = document2.createElement("p");
        p.textContent = tag.textContent.trim();
        cell.appendChild(p);
      }
      const heading = card.querySelector("h2, h3, h4, h5, h6");
      if (heading) {
        const h3 = document2.createElement("h3");
        h3.textContent = heading.textContent.trim();
        cell.appendChild(h3);
      }
      card.querySelectorAll("p").forEach((para) => {
        if (para === tag || para.classList.contains("tag") || para.querySelector("a")) return;
        const text = para.textContent.trim();
        if (!text) return;
        const p = document2.createElement("p");
        p.textContent = text;
        cell.appendChild(p);
      });
      const link = card.querySelector("a[href]");
      if (link) {
        const label = link.querySelector(".button-label");
        const text = (label ? label.textContent : link.textContent).trim();
        if (text) {
          const p = document2.createElement("p");
          const strong = document2.createElement("strong");
          const a = document2.createElement("a");
          a.href = link.getAttribute("href");
          a.textContent = text;
          strong.appendChild(a);
          p.appendChild(strong);
          cell.appendChild(p);
        }
      }
      cells.push([cell]);
    });
    return cells;
  }
  function parse2(element, { document: document2 }) {
    const grids = element.matches(".grid-layout") ? [] : [...element.querySelectorAll(".grid-layout")].filter((g) => g.querySelector(".article-card, .card-body") && !g.parentElement.closest(".grid-layout"));
    if (grids.length > 1 || grids.length === 1 && element.querySelector(".tab-pane")) {
      grids.forEach((grid) => parse2(grid, { document: document2 }));
      return;
    }
    const isArticle = !!element.querySelector(".article-card");
    const cells = isArticle ? buildArticleCells(element, document2) : buildFeatureCells(element, document2);
    if (cells.length === 0) return;
    const block = WebImporter.Blocks.createBlock(document2, {
      name: isArticle ? "cards (cards-article)" : "cards (cards-feature)",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns.js
  function buildPullquoteCells(element, document2) {
    let gearChild = null;
    let quoteChild = null;
    [...element.children].forEach((child) => {
      if (child.querySelector(".pull-quote, blockquote") || child.matches(".pull-quote, blockquote")) {
        quoteChild = child;
      } else if (child.querySelector("ul, ol")) {
        gearChild = child;
      }
    });
    const col1 = document2.createElement("div");
    if (gearChild) {
      const heading = gearChild.querySelector("h2, h3, h4");
      if (heading) {
        const h = document2.createElement(heading.tagName.toLowerCase());
        h.textContent = heading.textContent.trim();
        col1.appendChild(h);
      }
      const list = gearChild.querySelector("ul, ol");
      if (list) col1.appendChild(list.cloneNode(true));
    }
    const col2 = document2.createElement("div");
    if (quoteChild) {
      const pullQuote = quoteChild.matches(".pull-quote, blockquote") ? quoteChild : quoteChild.querySelector(".pull-quote") || quoteChild.querySelector("blockquote");
      if (pullQuote) {
        const blockquote = document2.createElement("blockquote");
        const quoteBody = pullQuote.querySelector(".pull-quote-body");
        blockquote.textContent = (quoteBody || pullQuote).textContent.trim();
        col2.appendChild(blockquote);
        const attribution = pullQuote.querySelector(".pull-quote-attribution");
        if (attribution) {
          const cite = document2.createElement("p");
          const em = document2.createElement("em");
          em.textContent = attribution.textContent.trim();
          cite.appendChild(em);
          col2.appendChild(cite);
        }
      }
    }
    return [[col1, col2]];
  }
  function buildAboutCells(element, document2) {
    let textChild = null;
    let imgChild = null;
    [...element.children].forEach((child) => {
      if (child.tagName === "IMG" || child.querySelector("img")) {
        imgChild = child;
      } else {
        textChild = child;
      }
    });
    const col1 = document2.createElement("div");
    if (textChild) {
      const heading = textChild.querySelector("h2, h3, h4");
      if (heading) {
        const h = document2.createElement(heading.tagName.toLowerCase());
        h.textContent = heading.textContent.trim();
        col1.appendChild(h);
      }
      textChild.querySelectorAll("p").forEach((p) => {
        const newP = document2.createElement("p");
        newP.textContent = p.textContent.trim();
        col1.appendChild(newP);
      });
    }
    const col2 = document2.createElement("div");
    if (imgChild) {
      const img = imgChild.tagName === "IMG" ? imgChild : imgChild.querySelector("img");
      if (img) col2.appendChild(img.cloneNode(true));
    }
    return [[col1, col2]];
  }
  function buildPromoCells(element, document2) {
    let items = [...element.querySelectorAll(".card")];
    if (items.length === 0) items = [...element.children];
    if (items.length === 0) return [];
    const row = [];
    items.forEach((item) => {
      const col = document2.createElement("div");
      const eyebrow = item.querySelector(".tag, .hero-eyebrow");
      if (eyebrow) {
        const p = document2.createElement("p");
        const em = document2.createElement("em");
        em.textContent = eyebrow.textContent.trim();
        p.appendChild(em);
        col.appendChild(p);
      }
      const heading = item.querySelector("h2, h3, h4");
      if (heading) {
        const h3 = document2.createElement("h3");
        h3.textContent = heading.textContent.trim();
        col.appendChild(h3);
      }
      const desc = item.querySelector('.paragraph-lg, .paragraph-md, p[class*="paragraph"]');
      if (desc) {
        const p = document2.createElement("p");
        p.textContent = desc.textContent.trim();
        col.appendChild(p);
      }
      const list = item.querySelector("ul, ol");
      if (list) col.appendChild(list.cloneNode(true));
      const link = item.querySelector('a.button, a[class*="button"]');
      if (link) {
        const p = document2.createElement("p");
        const a = document2.createElement("a");
        a.href = link.getAttribute("href");
        const label = link.querySelector(".button-label");
        a.textContent = (label ? label.textContent : link.textContent).trim();
        p.appendChild(a);
        col.appendChild(p);
      }
      row.push(col);
    });
    return [row];
  }
  var GRID_SELECTOR = ".grid-layout, .tablet-1-column";
  function resolveGrid(element) {
    if (element.matches(GRID_SELECTOR)) return element;
    return element.querySelector(".grid-layout:has(.pull-quote)") || element.querySelector(".tablet-1-column") || element.querySelector(".grid-layout") || element;
  }
  function parse3(element, { document: document2 }) {
    const grid = resolveGrid(element);
    let variant;
    let cells;
    if (grid.querySelector(".pull-quote")) {
      variant = "columns-pullquote";
      cells = buildPullquoteCells(grid, document2);
    } else if (grid.classList.contains("grid-layout--2col")) {
      variant = "columns-promo";
      cells = buildPromoCells(grid, document2);
    } else {
      variant = "columns-about";
      cells = buildAboutCells(grid, document2);
    }
    if (cells.length === 0) return;
    const block = WebImporter.Blocks.createBlock(document2, {
      name: `columns (${variant})`,
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/featured-article.js
  function parse4(element, { document: document2 }) {
    const root = element.matches(".featured-article") ? element : element.querySelector(".featured-article") || element;
    const image = root.querySelector(".featured-article-image img") || root.querySelector("img");
    const tag = root.querySelector(".tag");
    const heading = root.querySelector("h2, h3, .h2-heading, .h3-heading");
    const description = root.querySelector(".paragraph-lg, .paragraph-md, .paragraph-sm");
    const contentCol = [];
    if (tag) contentCol.push(tag);
    if (heading) contentCol.push(heading);
    if (description) contentCol.push(description);
    const ctaLink = root.querySelector(".featured-article-footer a, a.button");
    if (ctaLink) {
      const label = ctaLink.querySelector(".button-label");
      if (label) ctaLink.textContent = label.textContent.trim();
      const wrapperP = ctaLink.closest("p");
      contentCol.push(wrapperP && root.contains(wrapperP) ? wrapperP : ctaLink);
    }
    const cells = [
      [image || "", contentCol]
    ];
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "featured-article",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/editorial-index.js
  function parse5(el, { document: document2 }) {
    const element = el.closest(".editorial-index") || el;
    const items = element.matches(".editorial-index-item") ? [element] : [...element.querySelectorAll(".editorial-index-item")];
    const cells = [];
    items.forEach((item) => {
      const number = item.querySelector(".editorial-index-number");
      const content = item.querySelector(":scope > div");
      cells.push([number || "", content || ""]);
    });
    if (cells.length === 0) return;
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "editorial-index",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/faq-list.js
  function parse6(element, { document: document2 }) {
    let items = element.querySelectorAll(".faq-item");
    if (items.length === 0) {
      items = element.querySelectorAll("details");
    }
    const cells = [];
    items.forEach((item) => {
      const question = item.querySelector(".faq-question, summary");
      const answer = item.querySelector(".faq-answer") || item.querySelector(":scope > div:last-child");
      cells.push([question || "", answer || ""]);
    });
    if (cells.length === 0) return;
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "faq-list",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/ticker.js
  function parse7(element, { document: document2 }) {
    const track = element.querySelector(".ticker-track") || element;
    const seen = /* @__PURE__ */ new Set();
    const items = [];
    track.textContent.split("\xB7").map((s) => s.trim()).filter(Boolean).forEach((text) => {
      if (!seen.has(text)) {
        seen.add(text);
        items.push(text);
      }
    });
    const wrapper = document2.createElement("div");
    items.forEach((item) => {
      const p = document2.createElement("p");
      p.textContent = item;
      wrapper.appendChild(p);
    });
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "ticker",
      cells: [[wrapper]]
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/gallery.js
  function parse8(element, { document: document2 }) {
    const grid = element.matches(".grid-layout") ? element : element.querySelector(".grid-layout:has(.gallery-img)") || element;
    const gridImages = [...grid.querySelectorAll("img")];
    const cells = [];
    if (gridImages.length > 0) {
      cells.push(gridImages);
    }
    const parent = grid.parentElement;
    if (parent) {
      const wide = [...parent.querySelectorAll("img")].find((img) => !grid.contains(img));
      if (wide) {
        cells.push([wide]);
        let wrapper = wide;
        while (wrapper.parentElement && wrapper.parentElement !== parent) {
          wrapper = wrapper.parentElement;
        }
        if (wrapper !== grid && wrapper.parentElement === parent) {
          wrapper.remove();
        }
      }
    }
    if (cells.length === 0) return;
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "gallery",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/team-profile.js
  function parse9(element, { document: document2 }) {
    const avatarCol = document2.createElement("div");
    const profileImg = element.querySelector(".profile-circle img, .avatar img, .profile-image img");
    if (profileImg) {
      avatarCol.appendChild(profileImg.cloneNode(true));
    }
    const nameEl = element.querySelector(".profile-name");
    if (nameEl) {
      const nameP = document2.createElement("p");
      nameP.textContent = nameEl.textContent.trim();
      avatarCol.appendChild(nameP);
    }
    const textCol = document2.createElement("div");
    const next = nameEl && nameEl.nextElementSibling;
    const role = element.querySelector(".profile-role, .profile-title") || (next && next.tagName === "P" ? next : null);
    if (role) {
      const p = document2.createElement("p");
      const em = document2.createElement("em");
      em.textContent = role.textContent.trim();
      p.appendChild(em);
      textCol.appendChild(p);
    }
    const bio = element.querySelector(".team-profile-bio");
    if (bio) {
      bio.querySelectorAll("p").forEach((para) => {
        const text = para.textContent.trim();
        if (!text) return;
        const p = document2.createElement("p");
        p.textContent = text;
        textCol.appendChild(p);
      });
    }
    const block = WebImporter.Blocks.createBlock(document2, {
      name: "team-profile",
      cells: [[avatarCol, textCol]]
    });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  var CATALOG_CLEANUP = {
    rules: [],
    pages: {}
  };
  var CHROME_SELECTORS = [
    ".navbar",
    "nav",
    "header",
    '[role="navigation"]',
    ".footer",
    "footer",
    '[role="contentinfo"]',
    ".skip-link",
    '[class*="skip"]',
    "noscript",
    "link",
    "iframe"
  ];
  function normalizeUrl(u) {
    if (!u) return "";
    try {
      const parsed = new URL(u);
      let path = parsed.pathname.replace(/\/+$/, "");
      if (!path) path = "/index.html";
      return `${parsed.host}${path}`.toLowerCase();
    } catch (e) {
      return String(u).split(/[?#]/)[0].replace(/\/+$/, "").toLowerCase();
    }
  }
  function getPageUrl(payload) {
    const params = payload.params || {};
    return params.originalURL || payload.url || payload.document && payload.document.URL || "";
  }
  function lookupByUrl(map, pageUrl) {
    if (!map || typeof map !== "object" || Array.isArray(map) || !pageUrl) return void 0;
    if (Object.prototype.hasOwnProperty.call(map, pageUrl)) return map[pageUrl];
    const target = normalizeUrl(pageUrl);
    const key = Object.keys(map).find((k) => normalizeUrl(k) === target);
    return key !== void 0 ? map[key] : void 0;
  }
  function ruleSelector(rule) {
    if (!rule) return null;
    if (typeof rule === "string") return rule;
    return rule.selector || null;
  }
  function safeQueryAll(root, selector) {
    try {
      return [...root.querySelectorAll(selector)];
    } catch (e) {
      console.warn(`wknd-cleanup: invalid selector "${selector}"`, e);
      return [];
    }
  }
  function replayPageCleanup(element, payload, pageUrl) {
    const template = payload.template || {};
    const selectors = lookupByUrl(template.pageCleanup, pageUrl);
    if (!Array.isArray(selectors)) return;
    const root = payload.document || element.ownerDocument || element;
    selectors.forEach((entry) => {
      const selector = ruleSelector(entry);
      if (!selector) return;
      const matches = safeQueryAll(root, selector);
      if (matches.length === 1) matches[0].remove();
    });
  }
  function applyCatalogRules(element, payload, pageUrl) {
    const rules = Array.isArray(CATALOG_CLEANUP.rules) ? CATALOG_CLEANUP.rules : [];
    if (!rules.length) return;
    if (lookupByUrl(CATALOG_CLEANUP.pages, pageUrl) !== void 0) return;
    const root = payload.document || element.ownerDocument || element;
    rules.forEach((rule) => {
      const selector = ruleSelector(rule);
      if (!selector) return;
      safeQueryAll(root, selector).filter((el) => !el.closest("main")).forEach((el) => el.remove());
    });
  }
  function convertButtonGroups(element, payload) {
    const { document: document2 } = payload;
    element.querySelectorAll(".button-group").forEach((group) => {
      const labels = group.querySelectorAll(".button-label");
      if (labels.length > 0) {
        const count = labels.length;
        [...labels].forEach((label, i) => {
          const link = label.closest("a");
          const text = label.textContent.trim();
          const href = link ? link.getAttribute("href") || "" : "";
          const isGhost = link && link.classList.contains("button--ghost");
          const a = document2.createElement("a");
          a.href = href;
          a.textContent = text;
          const p = document2.createElement("p");
          if (!isGhost && (count === 1 || i === 0)) {
            const strong = document2.createElement("strong");
            strong.appendChild(a);
            p.appendChild(strong);
          } else {
            const em = document2.createElement("em");
            em.appendChild(a);
            p.appendChild(em);
          }
          group.before(p);
        });
      } else {
        const links = [...group.querySelectorAll("a")];
        links.forEach((link, i) => {
          const a = document2.createElement("a");
          a.href = link.getAttribute("href") || "";
          a.textContent = link.textContent.trim();
          const p = document2.createElement("p");
          if (links.length === 1 || i === 0) {
            const strong = document2.createElement("strong");
            strong.appendChild(a);
            p.appendChild(strong);
          } else {
            const em = document2.createElement("em");
            em.appendChild(a);
            p.appendChild(em);
          }
          group.before(p);
        });
      }
      group.remove();
    });
  }
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      const pageUrl = getPageUrl(payload);
      replayPageCleanup(element, payload, pageUrl);
      applyCatalogRules(element, payload, pageUrl);
      convertButtonGroups(element, payload);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, CHROME_SELECTORS);
      const sourceUrl = payload.params && payload.params.originalURL;
      if (sourceUrl) {
        element.querySelectorAll("img").forEach((img) => {
          const src = img.getAttribute("src");
          if (src && !src.startsWith("http") && !src.startsWith("data:") && !src.startsWith("blob:")) {
            try {
              img.setAttribute("src", new URL(src, sourceUrl).href);
            } catch (e) {
            }
          }
        });
      }
    }
  }

  // tools/importer/transformers/wknd-tabs.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  var LABEL_ATTR = "data-excat-tab-label";
  var GROUP_ATTR = "data-excat-tab-group";
  var MENU_ATTR = "data-excat-tab-menu";
  var SECTION_STYLE_ATTR = "data-excat-section-style";
  var BUTTON_SELECTOR = '.tab-menu-link, [role="tab"]';
  var PANE_SELECTOR = '.tab-pane, [role="tabpanel"]';
  function getDoc(element, payload) {
    return payload && payload.document || element.ownerDocument || document;
  }
  function findMain(element) {
    return element.querySelector("#main-content") || element.querySelector("main");
  }
  function isSectionMetadata(el) {
    if (!el || el.tagName !== "TABLE") return false;
    const firstCell = el.querySelector("th, td");
    return !!firstCell && firstCell.textContent.trim().toLowerCase() === "section metadata";
  }
  function hasContent(el) {
    if (el.textContent.trim()) return true;
    return !!el.querySelector("img, picture, video, iframe, table");
  }
  function findUnit(node, main) {
    if (main && main.contains(node)) {
      let unit = node;
      while (unit.parentElement && unit.parentElement !== main) unit = unit.parentElement;
      if (unit.parentElement === main) return unit;
    }
    let section = node.closest("section");
    while (section && section.parentElement && section.parentElement.closest("section")) {
      section = section.parentElement.closest("section");
    }
    return section || node.parentElement;
  }
  function beforeTransform(element, payload) {
    const doc = getDoc(element, payload);
    let groupId = 0;
    element.querySelectorAll(".tab-menu").forEach((menu) => {
      if (menu.hasAttribute(MENU_ATTR)) return;
      const root = menu.closest(".tab-container") || menu.parentElement;
      if (!root) return;
      const buttons = [...menu.querySelectorAll(BUTTON_SELECTOR)];
      const allPanes = [...root.querySelectorAll(PANE_SELECTOR)];
      const panes = allPanes.filter((p) => !allPanes.some((o) => o !== p && o.contains(p)));
      if (buttons.length === 0 || panes.length === 0) return;
      groupId += 1;
      const gid = String(groupId);
      menu.setAttribute(MENU_ATTR, gid);
      const used = /* @__PURE__ */ new Set();
      buttons.forEach((btn, i) => {
        const targetId = btn.getAttribute("data-tab") || (btn.getAttribute("aria-controls") || "") || ((btn.getAttribute("href") || "").startsWith("#") ? btn.getAttribute("href").slice(1) : "");
        let pane = targetId ? panes.find((p) => p.id === targetId) : null;
        if (!pane || used.has(pane)) pane = panes.find((p, idx) => idx >= i && !used.has(p));
        if (!pane) return;
        used.add(pane);
        const wrapper = doc.createElement("div");
        wrapper.setAttribute(LABEL_ATTR, btn.textContent.trim());
        wrapper.setAttribute(GROUP_ATTR, gid);
        pane.before(wrapper);
        wrapper.append(pane);
      });
    });
  }
  function removeEmptyAncestors(node, stopAt) {
    let current = node;
    while (current && current !== stopAt && current.parentElement) {
      const parent = current.parentElement;
      if (current.children.length === 0 && !hasContent(current)) {
        current.remove();
      } else {
        break;
      }
      current = parent;
    }
  }
  function afterTransform(element, payload) {
    const doc = getDoc(element, payload);
    const main = findMain(element);
    const wrappers = [...element.querySelectorAll(`[${LABEL_ATTR}]`)];
    const groups = /* @__PURE__ */ new Map();
    wrappers.forEach((w) => {
      const gid = w.getAttribute(GROUP_ATTR);
      if (!groups.has(gid)) groups.set(gid, []);
      groups.get(gid).push(w);
    });
    groups.forEach((groupWrappers, gid) => {
      const unit = findUnit(groupWrappers[0], main);
      if (!unit) return;
      element.querySelectorAll(`[${MENU_ATTR}="${gid}"]`).forEach((menu) => {
        const parent = menu.parentElement;
        menu.remove();
        removeEmptyAncestors(parent, unit);
      });
      const nodes = [];
      const metas = [];
      groupWrappers.forEach((wrapper) => {
        const label = wrapper.getAttribute(LABEL_ATTR);
        const section = doc.createElement("div");
        const h3 = doc.createElement("h3");
        h3.textContent = label;
        section.append(h3);
        while (wrapper.firstChild) section.append(wrapper.firstChild);
        const meta = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: "tabs" }
        });
        section.append(meta);
        metas.push(meta);
        nodes.push(doc.createElement("hr"), section);
        const parent = wrapper.parentElement;
        wrapper.remove();
        removeEmptyAncestors(parent, unit);
      });
      if (nodes.length === 0) return;
      let anchor = unit;
      while (isSectionMetadata(anchor.nextElementSibling)) anchor = anchor.nextElementSibling;
      if (!hasContent(unit) && anchor === unit) {
        const prev = unit.previousElementSibling;
        if (prev && prev.tagName === "HR" && prev.hasAttribute(SECTION_STYLE_ATTR)) {
          const unitStyle = prev.getAttribute(SECTION_STYLE_ATTR);
          prev.removeAttribute(SECTION_STYLE_ATTR);
          metas[0].replaceWith(WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: `tabs, ${unitStyle}` }
          }));
        }
        nodes.shift();
        unit.after(...nodes);
        unit.remove();
        return;
      }
      anchor.after(...nodes);
    });
  }
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.beforeTransform) {
      beforeTransform(element, payload);
    } else if (hookName === TransformHook2.afterTransform) {
      afterTransform(element, payload);
    }
  }

  // tools/importer/transformers/wknd-sections.js
  var MARKER_ATTR = "data-excat-section-style";
  var FIRST_ATTR = "data-excat-section-first";
  var STYLE_MAP = {
    "inverse-section": "dark",
    "secondary-section": "secondary",
    "accent-section": "accent",
    "hero-section": "dark"
  };
  var COMPOUND_MAP = {
    "container--narrow": "narrow",
    "utility-text-align-center": "center",
    "text-center": "center"
  };
  var ARTICLE_STYLE = "article-body";
  var FULL_BLEED_STYLE = "full-bleed";
  var WIDE_IMG_SELECTOR = "img.gallery-img--wide, img.gallery-img-wide";
  var NON_CONTENT_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "LINK", "TEMPLATE", "META", "HR"]);
  function detectSectionStyle(sectionEl) {
    let style = null;
    for (const [cssClass, edsStyle] of Object.entries(STYLE_MAP)) {
      if (sectionEl.classList.contains(cssClass)) {
        style = edsStyle;
        break;
      }
    }
    const compounds = [];
    for (const [childClass, modifier] of Object.entries(COMPOUND_MAP)) {
      if (sectionEl.classList.contains(childClass) || sectionEl.querySelector(`.${childClass}`)) {
        compounds.push(modifier);
      }
    }
    if (isArticleUnit(sectionEl)) compounds.push(ARTICLE_STYLE);
    const unique = [...new Set(compounds)];
    if (style && unique.length > 0) return `${style}, ${unique.join(", ")}`;
    if (style) return style;
    if (unique.length > 0) return unique.join(", ");
    return null;
  }
  function isArticleUnit(el) {
    return el.classList.contains("blog-article-section") || !!el.querySelector(".blog-content");
  }
  function splitWideFigures(unit, unitStyle, doc) {
    if (!isArticleUnit(unit)) return;
    const figures = [...new Set(
      [...unit.querySelectorAll(WIDE_IMG_SELECTOR)].map((img) => img.closest("figure")).filter(Boolean)
    )];
    figures.forEach((figure) => {
      const img = figure.querySelector(WIDE_IMG_SELECTOR);
      const caption = figure.querySelector("figcaption");
      const before = doc.createElement("hr");
      before.setAttribute(MARKER_ATTR, FULL_BLEED_STYLE);
      const imgP = doc.createElement("p");
      imgP.append(img);
      const nodes = [before, imgP];
      if (caption && caption.textContent.trim()) {
        const capP = doc.createElement("p");
        const em = doc.createElement("em");
        em.textContent = caption.textContent.trim();
        capP.append(em);
        nodes.push(capP);
      }
      let hasFollowing = false;
      for (let n = figure; n && n !== unit; n = n.parentElement) {
        if (n.nextElementSibling) {
          hasFollowing = true;
          break;
        }
      }
      if (hasFollowing) {
        const after = doc.createElement("hr");
        if (unitStyle) after.setAttribute(MARKER_ATTR, unitStyle);
        nodes.push(after);
      }
      figure.replaceWith(...nodes);
    });
  }
  function findMain2(element) {
    return element.querySelector("#main-content") || element.querySelector("main");
  }
  function getUnits(element) {
    const main = findMain2(element);
    if (main) {
      return [...main.children].filter((el) => !NON_CONTENT_TAGS.has(el.tagName));
    }
    return [...element.querySelectorAll("section")].filter(
      (s) => !s.closest('header, footer, nav, [role="navigation"], [role="contentinfo"]') && !s.parentElement.closest("section")
    );
  }
  function transform3(hookName, element, payload) {
    const doc = payload && payload.document || element.ownerDocument || document;
    if (hookName === "beforeTransform") {
      const units = getUnits(element);
      if (units.length === 0) return;
      for (let i = units.length - 1; i >= 0; i -= 1) {
        const unit = units[i];
        const style = detectSectionStyle(unit);
        splitWideFigures(unit, style, doc);
        if (i > 0 || style) {
          const hr = doc.createElement("hr");
          if (style) hr.setAttribute(MARKER_ATTR, style);
          if (i === 0) hr.setAttribute(FIRST_ATTR, "true");
          unit.before(hr);
        }
      }
      return;
    }
    if (hookName === "afterTransform") {
      const allHrs = [...element.querySelectorAll("hr")];
      const markers = allHrs.filter((hr) => hr.hasAttribute(MARKER_ATTR));
      for (let i = markers.length - 1; i >= 0; i -= 1) {
        const hr = markers[i];
        const style = hr.getAttribute(MARKER_ATTR);
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style }
        });
        const next = allHrs[allHrs.indexOf(hr) + 1];
        if (next) next.before(metaBlock);
        else hr.parentElement.append(metaBlock);
        hr.removeAttribute(MARKER_ATTR);
      }
      element.querySelectorAll(`hr[${FIRST_ATTR}]`).forEach((hr) => hr.remove());
    }
  }

  // tools/importer/import-content-page.js
  var PAGE_TEMPLATE = {
    "name": "content-page",
    "urls": [
      "https://wknd-adventures.com/about.html",
      "https://wknd-adventures.com/adventures.html",
      "https://wknd-adventures.com/basecamp.html",
      "https://wknd-adventures.com/blog/alpine-cycling.html",
      "https://wknd-adventures.com/blog/desert-survival-guide.html",
      "https://wknd-adventures.com/blog/kayaking-norway.html",
      "https://wknd-adventures.com/blog/mountain-photography.html",
      "https://wknd-adventures.com/blog/patagonia-trek.html",
      "https://wknd-adventures.com/blog/surfing-costa-rica.html",
      "https://wknd-adventures.com/blog/ultralight-backpacking.html",
      "https://wknd-adventures.com/blog/wild-swimming-guide.html",
      "https://wknd-adventures.com/blog/winter-mountaineering.html",
      "https://wknd-adventures.com/blog/yosemite-rock-climbing.html",
      "https://wknd-adventures.com/community.html",
      "https://wknd-adventures.com/destinations.html",
      "https://wknd-adventures.com/expeditions.html",
      "https://wknd-adventures.com/faq.html",
      "https://wknd-adventures.com/field-notes.html",
      "https://wknd-adventures.com/gear.html",
      "https://wknd-adventures.com/index.html",
      "https://wknd-adventures.com/sustainability.html"
    ],
    "description": "Page opening with a full-width photo hero (tag, large title, optional intro and button), followed by stacked full-width sections of text, card grids, columns, tabs or accordions, ending with a call-to-action band",
    "blocks": [
      {
        "name": "hero",
        "instances": [
          "#main-content > section.hero-section"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/about.html": [
            "#main-content > section.hero-section.hero-section--full"
          ],
          "https://wknd-adventures.com/adventures.html": [
            "#main-content > section.hero-section.hero-section--full"
          ],
          "https://wknd-adventures.com/basecamp.html": [
            "#main-content > section.hero-section.hero-section--full > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/alpine-cycling.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/desert-survival-guide.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/kayaking-norway.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/mountain-photography.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/patagonia-trek.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/winter-mountaineering.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
            "#main-content > section.hero-section > div.hero-bg"
          ],
          "https://wknd-adventures.com/community.html": [
            "#main-content > section.hero-section.hero-section--full"
          ],
          "https://wknd-adventures.com/destinations.html": [
            "#main-content > section.hero-section.hero-section--full > div.hero-bg"
          ],
          "https://wknd-adventures.com/expeditions.html": [
            "#main-content > section.hero-section.hero-section--full > div.hero-bg"
          ],
          "https://wknd-adventures.com/faq.html": [
            "#main-content > section.hero-section.hero-section--full > div.hero-bg"
          ],
          "https://wknd-adventures.com/field-notes.html": [
            "#main-content > section.hero-section.hero-section--full"
          ],
          "https://wknd-adventures.com/gear.html": [
            "#main-content > section.hero-section.hero-section--full"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section.hero-section.hero-section--full > div.hero-bg"
          ],
          "https://wknd-adventures.com/sustainability.html": [
            "#main-content > section.hero-section.hero-section--full"
          ]
        }
      },
      {
        "name": "cards",
        "instances": [
          ".grid-layout:has(.article-card)",
          ".grid-layout:has(.card-body):not(:has(.article-card))"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/about.html": [
            "#main-content > section:nth-child(4) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/adventures.html": [
            "#main-content > section:nth-child(4) > div > div.tab-container.tab-container--wide > div:nth-child(2)",
            "#main-content > section:nth-child(6) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(7) > div:nth-child(2)"
          ],
          "https://wknd-adventures.com/basecamp.html": [
            "#main-content > section:nth-child(3) > div > div.tab-container.tab-container--wide > div:nth-child(2)"
          ],
          "https://wknd-adventures.com/blog/alpine-cycling.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/desert-survival-guide.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/kayaking-norway.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/mountain-photography.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/patagonia-trek.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/winter-mountaineering.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/community.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/destinations.html": [
            "#main-content > section:nth-child(4) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(9) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/expeditions.html": [
            "#main-content > section:nth-child(3) > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(6) > div > div.tab-container.tab-container--wide > div:nth-child(2)"
          ],
          "https://wknd-adventures.com/faq.html": [
            "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/field-notes.html": [
            "#main-content > section:nth-child(5) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/gear.html": [
            "#main-content > section:nth-child(4) > div > div.tab-container.tab-container--wide > div:nth-child(2)",
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section:nth-child(3) > div > div.tab-container.tab-container--wide > div:nth-child(2)"
          ],
          "https://wknd-adventures.com/sustainability.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-gap-lg",
            "#main-content > section:nth-child(6) > div > div.grid-layout.desktop-3-column.grid-gap-lg"
          ]
        }
      },
      {
        "name": "columns",
        "instances": [
          ".grid-layout:has(.pull-quote)",
          ".tablet-1-column:not(:has(.card))"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/about.html": [
            "#main-content > section:nth-child(3)"
          ],
          "https://wknd-adventures.com/blog/alpine-cycling.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/desert-survival-guide.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/kayaking-norway.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/mountain-photography.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/patagonia-trek.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/winter-mountaineering.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
            "#main-content > section.section.secondary-section"
          ]
        }
      },
      {
        "name": "featured-article",
        "instances": [
          ".featured-article"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/adventures.html": [
            "#main-content > section:nth-child(3)"
          ],
          "https://wknd-adventures.com/community.html": [
            "#main-content > section:nth-child(3)",
            "#main-content > section:nth-child(6)"
          ],
          "https://wknd-adventures.com/destinations.html": [
            "#main-content > section:nth-child(3)"
          ],
          "https://wknd-adventures.com/field-notes.html": [
            "#main-content > section.section.secondary-section"
          ],
          "https://wknd-adventures.com/gear.html": [
            "#main-content > section:nth-child(3)"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section:nth-child(2)"
          ],
          "https://wknd-adventures.com/sustainability.html": [
            "#main-content > section.section.secondary-section"
          ]
        }
      },
      {
        "name": "editorial-index",
        "instances": [
          ".editorial-index"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/adventures.html": [
            "#main-content > section:nth-child(7) > div:nth-child(1) > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(7) > div:nth-child(1) > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(7) > div:nth-child(1) > div.editorial-index > div:nth-child(3)"
          ],
          "https://wknd-adventures.com/community.html": [
            "#main-content > section:nth-child(4) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(4) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(4) > div > div.editorial-index > div:nth-child(3)"
          ],
          "https://wknd-adventures.com/expeditions.html": [
            "#main-content > section:nth-child(5) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(5) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(5) > div > div.editorial-index > div:nth-child(3)",
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(3)"
          ],
          "https://wknd-adventures.com/gear.html": [
            "#main-content > section:nth-child(6) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(6) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(6) > div > div.editorial-index > div:nth-child(3)"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(7) > div > div.editorial-index > div:nth-child(3)"
          ],
          "https://wknd-adventures.com/sustainability.html": [
            "#main-content > section:nth-child(2) > div > div.editorial-index > div:nth-child(1)",
            "#main-content > section:nth-child(2) > div > div.editorial-index > div:nth-child(2)",
            "#main-content > section:nth-child(2) > div > div.editorial-index > div:nth-child(3)"
          ]
        }
      },
      {
        "name": "faq-list",
        "instances": [
          ".faq-list"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/basecamp.html": [
            "#main-content > section:nth-child(4) > div > div.faq-list"
          ],
          "https://wknd-adventures.com/community.html": [
            "#main-content > section:nth-child(8) > div > div.faq-list"
          ],
          "https://wknd-adventures.com/faq.html": [
            "#planning > div > div.faq-list",
            "#stories > div > div.faq-list",
            "#main-content > section:nth-child(5) > div > div.faq-list",
            "#main-content > section:nth-child(6) > div > div.faq-list",
            "#main-content > section:nth-child(7) > div > div.faq-list"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section:nth-child(6) > div > div.faq-list"
          ]
        }
      },
      {
        "name": "ticker",
        "instances": [
          ".ticker-strip"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/basecamp.html": [
            "#main-content > div"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > div"
          ]
        }
      },
      {
        "name": "gallery",
        "instances": [
          ".grid-layout:has(.gallery-img)"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/blog/alpine-cycling.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/desert-survival-guide.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/kayaking-norway.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/mountain-photography.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/patagonia-trek.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/surfing-costa-rica.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/ultralight-backpacking.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/wild-swimming-guide.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/winter-mountaineering.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/blog/yosemite-rock-climbing.html": [
            "#main-content > section.section.inverse-section > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ],
          "https://wknd-adventures.com/index.html": [
            "#main-content > section:nth-child(8) > div > div.grid-layout.desktop-3-column.grid-images.grid-gap-lg"
          ]
        }
      },
      {
        "name": "team-profile",
        "instances": [
          ".tab-pane:has(.profile-circle)"
        ],
        "pageInstances": {
          "https://wknd-adventures.com/about.html": [
            "#tab-jordan"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "hero",
        "name": "Hero",
        "selector": [
          "#main-content > section.hero-section"
        ],
        "style": null,
        "blocks": [
          "hero"
        ],
        "defaultContent": []
      },
      {
        "id": "dark",
        "name": "Dark section",
        "selector": [
          "#main-content > section.inverse-section"
        ],
        "style": "dark",
        "blocks": [
          "cards",
          "gallery",
          "columns"
        ],
        "defaultContent": [
          "h2",
          "p"
        ]
      },
      {
        "id": "secondary",
        "name": "Secondary (beige) section",
        "selector": [
          "#main-content > section.secondary-section"
        ],
        "style": "secondary",
        "blocks": [
          "featured-article",
          "cards",
          "editorial-index"
        ],
        "defaultContent": [
          "h2",
          "p"
        ]
      },
      {
        "id": "accent",
        "name": "Accent (orange) CTA band",
        "selector": [
          "#main-content > section.accent-section"
        ],
        "style": "accent",
        "blocks": [],
        "defaultContent": [
          "h2",
          "p",
          ".button-group"
        ]
      },
      {
        "id": "content",
        "name": "Plain section",
        "selector": [
          "#main-content > section.section:not(.inverse-section):not(.secondary-section):not(.accent-section)"
        ],
        "style": null,
        "blocks": [
          "cards",
          "columns",
          "faq-list",
          "ticker",
          "team-profile",
          "editorial-index",
          "featured-article"
        ],
        "defaultContent": [
          "h2",
          "p",
          "ul",
          "ol",
          "img"
        ]
      }
    ]
  };
  var parsers = {
    "hero": parse,
    "cards": parse2,
    "columns": parse3,
    "featured-article": parse4,
    "editorial-index": parse5,
    "faq-list": parse6,
    "ticker": parse7,
    "gallery": parse8,
    "team-profile": parse9
  };
  var sectionTransformers = [transform2, transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document2, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document2.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document: document2, params } = payload;
    executeTransformers("beforeTransform", document2.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document2, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document2.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_content_page_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document: document2, url, params } = payload;
      const main = document2.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document2.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document: document2, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document2.createElement("hr"));
      WebImporter.rules.createMetadata(main, document2);
      WebImporter.rules.transformBackgroundImages(main, document2);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document2);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document2.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_content_page_exports);
})();
