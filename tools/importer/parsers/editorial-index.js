/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the editorial-index block.
 * Instance selector: .editorial-index (the whole list)
 *
 * One row per .editorial-index-item: number | content (heading + paragraph)
 * If a catalog page selector points at a single item, that item becomes one row.
 */
export default function parse(el, { document }) {
  // A catalog page selector can point at a single item: parse the whole list once.
  // The other items' entries are then no longer in the page, so the import skips them.
  const element = el.closest('.editorial-index') || el;
  const items = element.matches('.editorial-index-item')
    ? [element]
    : [...element.querySelectorAll('.editorial-index-item')];

  const cells = [];
  items.forEach((item) => {
    const number = item.querySelector('.editorial-index-number');
    const content = item.querySelector(':scope > div');
    cells.push([number || '', content || '']);
  });

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'editorial-index',
    cells,
  });
  element.replaceWith(block);
}
