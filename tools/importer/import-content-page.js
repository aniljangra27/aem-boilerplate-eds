/* eslint-disable */
/* global WebImporter */

import heroParser from './parsers/hero.js';
import cardsParser from './parsers/cards.js';
import columnsParser from './parsers/columns.js';
import featuredArticleParser from './parsers/featured-article.js';
import editorialIndexParser from './parsers/editorial-index.js';
import faqListParser from './parsers/faq-list.js';
import tickerParser from './parsers/ticker.js';
import galleryParser from './parsers/gallery.js';
import teamProfileParser from './parsers/team-profile.js';
import cleanupTransformer from './transformers/wknd-cleanup.js';
import tabsTransformer from './transformers/wknd-tabs.js';
import sectionsTransformer from './transformers/wknd-sections.js';

const PAGE_TEMPLATE = {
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

const parsers = {
  'hero': heroParser,
  'cards': cardsParser,
  'columns': columnsParser,
  'featured-article': featuredArticleParser,
  'editorial-index': editorialIndexParser,
  'faq-list': faqListParser,
  'ticker': tickerParser,
  'gallery': galleryParser,
  'team-profile': teamProfileParser,
};
// Late transformers change the DOM (tab markers, section <hr> markers), so their beforeTransform
// runs after block discovery. Hook order: cleanup -> tabs -> sections.
const sectionTransformers = [tabsTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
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

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
