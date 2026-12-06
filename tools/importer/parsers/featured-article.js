/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the featured-article block.
 * Instance selector: .featured-article
 *
 * One row, two columns: image | tag, heading, description, CTA button
 */
export default function parse(element, { document }) {
  // Catalog page selectors may point at the enclosing section; resolve the block root
  const root = element.matches('.featured-article')
    ? element
    : (element.querySelector('.featured-article') || element);

  // Col 1: image
  const image = root.querySelector('.featured-article-image img') || root.querySelector('img');

  // Col 2: content
  const tag = root.querySelector('.tag');
  const heading = root.querySelector('h2, h3, .h2-heading, .h3-heading');
  const description = root.querySelector('.paragraph-lg, .paragraph-md, .paragraph-sm');

  const contentCol = [];
  if (tag) contentCol.push(tag);
  if (heading) contentCol.push(heading);
  if (description) contentCol.push(description);

  // CTA button (may already be split into <p><strong><a> by wknd-cleanup)
  const ctaLink = root.querySelector('.featured-article-footer a, a.button');
  if (ctaLink) {
    const label = ctaLink.querySelector('.button-label');
    if (label) ctaLink.textContent = label.textContent.trim();
    const wrapperP = ctaLink.closest('p');
    contentCol.push(wrapperP && root.contains(wrapperP) ? wrapperP : ctaLink);
  }

  const cells = [
    [image || '', contentCol],
  ];

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'featured-article',
    cells,
  });
  element.replaceWith(block);
}
