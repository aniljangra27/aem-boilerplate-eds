/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the faq-list block.
 * Instance selector: .faq-list
 *
 * One row per question: question | answer
 */
export default function parse(element, { document }) {
  let items = element.querySelectorAll('.faq-item');
  // Fallback: native <details> disclosure pattern
  if (items.length === 0) {
    items = element.querySelectorAll('details');
  }

  const cells = [];
  items.forEach((item) => {
    const question = item.querySelector('.faq-question, summary');
    const answer = item.querySelector('.faq-answer') || item.querySelector(':scope > div:last-child');
    cells.push([question || '', answer || '']);
  });

  // Guard: if no items found, leave the element unchanged
  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'faq-list',
    cells,
  });
  element.replaceWith(block);
}
