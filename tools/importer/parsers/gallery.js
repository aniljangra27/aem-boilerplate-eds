/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the gallery block (logic from columns-gallery.js).
 * Instance selector: .grid-layout:has(.gallery-img)
 *
 * Row 1: the grid images (one cell per image)
 * Row 2: optional wide image living next to the grid in the same container
 */
export default function parse(element, { document }) {
  // Catalog page selectors may point at an ancestor; resolve the image grid
  const grid = element.matches('.grid-layout')
    ? element
    : (element.querySelector('.grid-layout:has(.gallery-img)') || element);

  const gridImages = [...grid.querySelectorAll('img')];
  const cells = [];
  if (gridImages.length > 0) {
    cells.push(gridImages);
  }

  // Row 2: wide image — first image in the parent container that is not part of the grid
  const parent = grid.parentElement;
  if (parent) {
    const wide = [...parent.querySelectorAll('img')].find((img) => !grid.contains(img));
    if (wide) {
      cells.push([wide]);
      // Remove the wide image's wrapper if it's a direct child of parent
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

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'gallery',
    cells,
  });
  element.replaceWith(block);
}
