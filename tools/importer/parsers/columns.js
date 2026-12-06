/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the columns block (all variants).
 * Instance selectors:
 *   .grid-layout:has(.pull-quote)          -> columns (columns-pullquote)  (columns-sidebar.js logic)
 *   .tablet-1-column:not(:has(.card))      -> columns (columns-about)      (columns-about.js logic)
 *   .grid-layout--2col (cards/gear lists)  -> columns (columns-promo)      (columns-promo.js logic, kept
 *                                             for any page that still routes such grids here)
 */

function buildPullquoteCells(element, document) {
  let gearChild = null;
  let quoteChild = null;
  [...element.children].forEach((child) => {
    if (child.querySelector('.pull-quote, blockquote') || child.matches('.pull-quote, blockquote')) {
      quoteChild = child;
    } else if (child.querySelector('ul, ol')) {
      gearChild = child;
    }
  });

  // Column 1: heading + gear list
  const col1 = document.createElement('div');
  if (gearChild) {
    const heading = gearChild.querySelector('h2, h3, h4');
    if (heading) {
      const h = document.createElement(heading.tagName.toLowerCase());
      h.textContent = heading.textContent.trim();
      col1.appendChild(h);
    }
    const list = gearChild.querySelector('ul, ol');
    if (list) col1.appendChild(list.cloneNode(true));
  }

  // Column 2: pull quote + attribution
  const col2 = document.createElement('div');
  if (quoteChild) {
    const pullQuote = quoteChild.matches('.pull-quote, blockquote')
      ? quoteChild
      : (quoteChild.querySelector('.pull-quote') || quoteChild.querySelector('blockquote'));
    if (pullQuote) {
      const blockquote = document.createElement('blockquote');
      const quoteBody = pullQuote.querySelector('.pull-quote-body');
      blockquote.textContent = (quoteBody || pullQuote).textContent.trim();
      col2.appendChild(blockquote);
      const attribution = pullQuote.querySelector('.pull-quote-attribution');
      if (attribution) {
        const cite = document.createElement('p');
        const em = document.createElement('em');
        em.textContent = attribution.textContent.trim();
        cite.appendChild(em);
        col2.appendChild(cite);
      }
    }
  }

  return [[col1, col2]];
}

function buildAboutCells(element, document) {
  // Detect text column vs image column by content (not position)
  let textChild = null;
  let imgChild = null;
  [...element.children].forEach((child) => {
    if (child.tagName === 'IMG' || child.querySelector('img')) {
      imgChild = child;
    } else {
      textChild = child;
    }
  });

  // Column 1: heading + paragraphs
  const col1 = document.createElement('div');
  if (textChild) {
    const heading = textChild.querySelector('h2, h3, h4');
    if (heading) {
      const h = document.createElement(heading.tagName.toLowerCase());
      h.textContent = heading.textContent.trim();
      col1.appendChild(h);
    }
    textChild.querySelectorAll('p').forEach((p) => {
      const newP = document.createElement('p');
      newP.textContent = p.textContent.trim();
      col1.appendChild(newP);
    });
  }

  // Column 2: image (bare <img> or wrapper containing an <img>)
  const col2 = document.createElement('div');
  if (imgChild) {
    const img = imgChild.tagName === 'IMG' ? imgChild : imgChild.querySelector('img');
    if (img) col2.appendChild(img.cloneNode(true));
  }

  return [[col1, col2]];
}

function buildPromoCells(element, document) {
  let items = [...element.querySelectorAll('.card')];
  if (items.length === 0) items = [...element.children];
  if (items.length === 0) return [];

  const row = [];
  items.forEach((item) => {
    const col = document.createElement('div');

    const eyebrow = item.querySelector('.tag, .hero-eyebrow');
    if (eyebrow) {
      const p = document.createElement('p');
      const em = document.createElement('em');
      em.textContent = eyebrow.textContent.trim();
      p.appendChild(em);
      col.appendChild(p);
    }

    const heading = item.querySelector('h2, h3, h4');
    if (heading) {
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent.trim();
      col.appendChild(h3);
    }

    const desc = item.querySelector('.paragraph-lg, .paragraph-md, p[class*="paragraph"]');
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc.textContent.trim();
      col.appendChild(p);
    }

    const list = item.querySelector('ul, ol');
    if (list) col.appendChild(list.cloneNode(true));

    const link = item.querySelector('a.button, a[class*="button"]');
    if (link) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      const label = link.querySelector('.button-label');
      a.textContent = (label ? label.textContent : link.textContent).trim();
      p.appendChild(a);
      col.appendChild(p);
    }

    row.push(col);
  });
  return [row];
}

const GRID_SELECTOR = '.grid-layout, .tablet-1-column';

/**
 * The matched element is normally the grid itself, but catalog page selectors
 * may point at the enclosing <section>. Resolve the grid in that case.
 */
function resolveGrid(element) {
  if (element.matches(GRID_SELECTOR)) return element;
  return element.querySelector('.grid-layout:has(.pull-quote)')
    || element.querySelector('.tablet-1-column')
    || element.querySelector('.grid-layout')
    || element;
}

export default function parse(element, { document }) {
  const grid = resolveGrid(element);
  let variant;
  let cells;
  if (grid.querySelector('.pull-quote')) {
    variant = 'columns-pullquote';
    cells = buildPullquoteCells(grid, document);
  } else if (grid.classList.contains('grid-layout--2col')) {
    variant = 'columns-promo';
    cells = buildPromoCells(grid, document);
  } else {
    variant = 'columns-about';
    cells = buildAboutCells(grid, document);
  }

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: `columns (${variant})`,
    cells,
  });
  element.replaceWith(block);
}
