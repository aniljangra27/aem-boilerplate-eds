/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the hero block (all variants).
 * Instance selector: #main-content > section.hero-section
 *
 * - `.article-byline` present -> hero (article)  (logic from hero-article.js)
 * - otherwise                 -> hero            (logic from hero-full.js)
 *
 * Both variants output:
 *   Row 1: background image (single cell)
 *   Row 2: content cell
 */

function parseArticleHero(element, document) {
  const cells = [];

  // Row 1: Background image from .hero-bg img
  const bgImg = element.querySelector('.hero-bg img');
  if (bgImg) {
    cells.push([bgImg]);
  }

  // Row 2: Content — breadcrumbs, tags, h1, author byline
  const contentWrapper = document.createElement('div');

  const breadcrumbs = element.querySelector('.breadcrumbs');
  if (breadcrumbs) {
    const breadcrumbP = document.createElement('p');
    const parts = [];
    breadcrumbs.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        const text = node.textContent.trim();
        if (text) parts.push(text);
      } else if (node.tagName === 'A') {
        parts.push(node.cloneNode(true).outerHTML);
      } else if (node.tagName === 'SPAN' && node.textContent.trim()) {
        parts.push(node.textContent.trim());
      }
    });
    breadcrumbP.innerHTML = parts.join(' ');
    contentWrapper.appendChild(breadcrumbP);
  }

  const tagEl = element.querySelector('.tag');
  if (tagEl) {
    const tagP = document.createElement('p');
    tagP.textContent = tagEl.textContent.trim();
    contentWrapper.appendChild(tagP);
  }

  const h1 = element.querySelector('h1');
  if (h1) {
    const heading = document.createElement('h1');
    heading.textContent = h1.textContent.trim();
    contentWrapper.appendChild(heading);
  }

  const byline = element.querySelector('.article-byline');
  if (byline) {
    const bylineDiv = document.createElement('div');
    const avatar = byline.querySelector('.avatar img, img');
    if (avatar) {
      bylineDiv.appendChild(avatar.cloneNode(true));
    }
    const name = byline.querySelector('.article-byline-name');
    if (name) {
      const nameP = document.createElement('p');
      nameP.innerHTML = `<strong>${name.textContent.trim()}</strong>`;
      bylineDiv.appendChild(nameP);
    }
    const meta = byline.querySelector('.article-byline-meta');
    if (meta) {
      const metaP = document.createElement('p');
      metaP.textContent = meta.textContent.trim();
      bylineDiv.appendChild(metaP);
    }
    contentWrapper.appendChild(bylineDiv);
  }

  cells.push([contentWrapper]);
  return cells;
}

function parseFullHero(element, document) {
  const bgImage = element.querySelector('.hero-bg img');
  const inner = element.querySelector('.hero-content-inner') || element.querySelector('.hero-content');

  const cells = [];

  // Row 1: Background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content — eyebrow, heading, lead, CTAs
  const contentCell = [];

  const eyebrow = inner && (inner.querySelector('.tag') || inner.querySelector('.hero-eyebrow'));
  if (eyebrow) {
    const p = document.createElement('p');
    p.textContent = eyebrow.textContent.trim();
    contentCell.push(p);
  }

  const heading = element.querySelector('h1, h2, .h1-heading');
  if (heading) contentCell.push(heading);

  const lead = element.querySelector('.hero-lead, .paragraph-xl, .paragraph-lg');
  if (lead) contentCell.push(lead);

  // CTAs: .button-group pattern, or the <p><strong|em><a> pattern already produced
  // by the wknd-cleanup transformer (beforeTransform)
  const btnGroup = element.querySelector('.button-group');
  if (btnGroup) {
    btnGroup.querySelectorAll('a').forEach((link, i) => {
      const label = link.querySelector('.button-label');
      if (label) link.textContent = label.textContent.trim();
      // first = strong (primary), rest = em (secondary)
      const p = document.createElement('p');
      const wrapper = document.createElement(i === 0 ? 'strong' : 'em');
      wrapper.appendChild(link.cloneNode(true));
      p.appendChild(wrapper);
      contentCell.push(p);
    });
  } else {
    element.querySelectorAll('p > strong > a, p > em > a').forEach((link) => {
      contentCell.push(link.closest('p'));
    });
  }

  if (contentCell.length > 0) {
    cells.push([contentCell]);
  }
  return cells;
}

export default function parse(el, { document }) {
  // A catalog page selector can point at part of the hero (e.g. only .hero-bg):
  // always parse the whole hero section.
  const element = el.closest('.hero-section') || el;
  const isArticle = !!element.querySelector('.article-byline');
  const cells = isArticle
    ? parseArticleHero(element, document)
    : parseFullHero(element, document);

  const block = WebImporter.Blocks.createBlock(document, {
    name: isArticle ? 'hero (article)' : 'hero',
    cells,
  });
  element.replaceWith(block);
}
