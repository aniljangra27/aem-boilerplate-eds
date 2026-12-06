import { loadSections } from '../../scripts/aem.js';
import { BRAND_LOGO, decorateMain } from '../../scripts/scripts.js';

/**
 * Fetches the footer fragment and decorates it like any other fragment.
 * Metadata-independent: /content first (local preview), then the site root (DA/EDS).
 * Relative image paths are resolved against the fragment URL, so the footer works
 * on pages at any depth.
 * @returns {Promise<HTMLElement|null>} the decorated fragment root
 */
async function loadFooter() {
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) resp = await fetch('/footer.plain.html');
  if (!resp.ok) return null;

  const template = document.createElement('template');
  template.innerHTML = await resp.text();
  template.content.querySelectorAll('img[src]').forEach((img) => {
    img.setAttribute('src', new URL(img.getAttribute('src'), resp.url).href);
  });

  const main = document.createElement('main');
  main.append(template.content);
  decorateMain(main);
  await loadSections(main);
  return main;
}

/**
 * Builds the (non-linked) brand mark: logo image from the footer content
 * (falls back to the shared BRAND_LOGO icon) plus the site name on two lines.
 * @param {Element[]} items brand column elements (logo, name, tagline paragraphs)
 * @returns {Element[]} brand mark followed by the remaining (tagline) elements
 */
function buildBrand(items) {
  const logoP = items.find((el) => el.querySelector('img'));
  const nameP = items.find((el) => el !== logoP && el.tagName === 'P' && el.textContent.trim());
  if (!logoP && !nameP) return items;

  const brand = document.createElement('div');
  brand.className = 'footer-brand';
  const img = logoP?.querySelector('img');
  if (img) {
    const icon = document.createElement('span');
    icon.className = 'nav-logo-icon';
    img.alt = '';
    img.width = 32;
    img.height = 32;
    icon.append(img);
    const text = document.createElement('span');
    text.className = 'nav-logo-text';
    const [first, ...rest] = (nameP?.textContent.trim() || '').split(' ');
    text.append(first);
    if (rest.length) text.append(document.createElement('br'), rest.join(' '));
    brand.append(icon, text);
  } else {
    brand.innerHTML = BRAND_LOGO;
  }

  const tagline = items.filter((el) => el !== logoP && el !== nameP);
  tagline.forEach((el) => el.classList.add('footer-tagline'));
  return [brand, ...tagline];
}

/**
 * Groups the flat section content into columns: everything before the first
 * heading is the brand column, then one column per heading.
 * @param {Element} section the first footer section
 */
function buildColumns(section) {
  const wrapper = section.querySelector('.default-content-wrapper');
  if (!wrapper) return;
  const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
  const groups = [];
  let current = [];
  [...wrapper.children].forEach((el) => {
    if (isHeading(el) && current.length) {
      groups.push(current);
      current = [];
    }
    current.push(el);
  });
  if (current.length) groups.push(current);

  const cols = groups.map((items, i) => {
    const col = document.createElement('div');
    col.className = 'footer-col';
    if (i === 0 && !isHeading(items[0])) {
      col.classList.add('footer-col-brand');
      col.append(...buildBrand(items));
    } else {
      col.append(...items);
    }
    return col;
  });
  wrapper.replaceWith(...cols);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await loadFooter();
  if (!fragment) return;

  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // first section: brand + link columns, last section: copyright bar
  const sections = footer.querySelectorAll(':scope > .section');
  if (sections.length) {
    sections[0].classList.add('footer-top');
    buildColumns(sections[0]);
  }
  if (sections.length > 1) sections[sections.length - 1].classList.add('footer-bottom');

  block.append(footer);
}
