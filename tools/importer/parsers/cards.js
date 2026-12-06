/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the cards block (all variants).
 * Instance selectors:
 *   .grid-layout:has(.article-card)                          -> cards (cards-article)
 *   .grid-layout:has(.card-body):not(:has(.article-card))    -> cards (cards-feature)
 *
 * cards-article (logic from cards-article.js): 2 columns per row — image | body
 *   (tag, linked title, description, optional author/date line).
 * cards-feature (logic from cards-feature.js, extended): 1 column per row —
 *   optional tag pill, heading, description paragraph(s), optional CTA as
 *   <p><strong><a></strong></p>.
 */

function buildArticleCells(element, document) {
  const cells = [];
  element.querySelectorAll('.article-card').forEach((card) => {
    // Column 1: card image
    const col1 = document.createElement('div');
    const img = card.querySelector('.article-card-image img') || card.querySelector('img');
    if (img) col1.appendChild(img.cloneNode(true));

    // Column 2: tag, title, description, author/date
    const col2 = document.createElement('div');

    const tag = card.querySelector('.tag');
    if (tag) {
      const tagP = document.createElement('p');
      tagP.textContent = tag.textContent.trim();
      col2.appendChild(tagP);
    }

    const title = card.querySelector('h3, h4, h5, h6');
    // The card itself is usually the <a>; title becomes the link
    const href = card.getAttribute('href')
      || (card.querySelector('a[href]') && card.querySelector('a[href]').getAttribute('href'));
    if (title) {
      const h3 = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = title.textContent.trim();
        h3.appendChild(a);
      } else {
        h3.textContent = title.textContent.trim();
      }
      col2.appendChild(h3);
    }

    const desc = card.querySelector('.paragraph-sm, .paragraph-md, .paragraph-lg');
    if (desc) {
      const descP = document.createElement('p');
      descP.textContent = desc.textContent.trim();
      col2.appendChild(descP);
    }

    // Utility text only when it differs from the description (avoid duplicates)
    const authorDate = card.querySelector('.utility-text-secondary, .text-secondary, .text-muted');
    if (authorDate) {
      const descText = desc ? desc.textContent.trim() : '';
      const utilityText = authorDate.textContent.trim();
      if (utilityText && utilityText !== descText) {
        const authorP = document.createElement('p');
        const em = document.createElement('em');
        em.textContent = utilityText;
        authorP.appendChild(em);
        col2.appendChild(authorP);
      }
    }

    cells.push([col1, col2]);
  });
  return cells;
}

function buildFeatureCells(element, document) {
  const cells = [];
  element.querySelectorAll('.card').forEach((card) => {
    const cell = document.createElement('div');

    // Optional tag pill (rendered as first <p> -> .tag-pill by cards.js)
    const tag = card.querySelector('.tag');
    if (tag && tag.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = tag.textContent.trim();
      cell.appendChild(p);
    }

    const heading = card.querySelector('h2, h3, h4, h5, h6');
    if (heading) {
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent.trim();
      cell.appendChild(h3);
    }

    // Description paragraph(s): every <p> that is not the tag and holds no link
    card.querySelectorAll('p').forEach((para) => {
      if (para === tag || para.classList.contains('tag') || para.querySelector('a')) return;
      const text = para.textContent.trim();
      if (!text) return;
      const p = document.createElement('p');
      p.textContent = text;
      cell.appendChild(p);
    });

    // Optional CTA -> <p><strong><a> so EDS decorates it as a button
    const link = card.querySelector('a[href]');
    if (link) {
      const label = link.querySelector('.button-label');
      const text = (label ? label.textContent : link.textContent).trim();
      if (text) {
        const p = document.createElement('p');
        const strong = document.createElement('strong');
        const a = document.createElement('a');
        a.href = link.getAttribute('href');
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

export default function parse(element, { document }) {
  // A catalog page selector can point at the wrapper of several tab panes, each with its
  // own card grid: parse each grid in place so the tabs transformer keeps one pane per tab.
  const grids = element.matches('.grid-layout') ? [] : [...element.querySelectorAll('.grid-layout')]
    .filter((g) => g.querySelector('.article-card, .card-body') && !g.parentElement.closest('.grid-layout'));
  if (grids.length > 1 || (grids.length === 1 && element.querySelector('.tab-pane'))) {
    grids.forEach((grid) => parse(grid, { document }));
    return;
  }
  const isArticle = !!element.querySelector('.article-card');
  const cells = isArticle
    ? buildArticleCells(element, document)
    : buildFeatureCells(element, document);

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: isArticle ? 'cards (cards-article)' : 'cards (cards-feature)',
    cells,
  });
  element.replaceWith(block);
}
