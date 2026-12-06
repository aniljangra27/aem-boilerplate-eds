/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the ticker block.
 * Instance selector: .ticker-strip
 *
 * One cell holding each unique ticker item as a paragraph (the source track
 * repeats the list twice for the marquee loop; duplicates are dropped).
 */
export default function parse(element, { document }) {
  const track = element.querySelector('.ticker-track') || element;
  const seen = new Set();
  const items = [];

  // Split on the "·" separators — robust whether items are <span>s or text nodes
  track.textContent.split('·').map((s) => s.trim()).filter(Boolean).forEach((text) => {
    if (!seen.has(text)) {
      seen.add(text);
      items.push(text);
    }
  });

  // Single wrapper element avoids array-spread issues in createBlock serialization
  const wrapper = document.createElement('div');
  items.forEach((item) => {
    const p = document.createElement('p');
    p.textContent = item;
    wrapper.appendChild(p);
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'ticker',
    cells: [[wrapper]],
  });
  element.replaceWith(block);
}
