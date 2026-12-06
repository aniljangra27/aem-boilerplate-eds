import { loadSections } from '../../scripts/aem.js';
import { BRAND_LOGO, decorateMain } from '../../scripts/scripts.js';

const isDesktop = window.matchMedia('(width >= 900px)');

/**
 * Fetches the nav fragment and decorates it like any other fragment.
 * Metadata-independent: /content first (local preview), then the site root (DA/EDS).
 * Relative image paths are resolved against the fragment URL, so the nav works
 * on pages at any depth.
 * @returns {Promise<HTMLElement|null>} the decorated fragment root
 */
async function loadNav() {
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) resp = await fetch('/nav.plain.html');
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

function closeAllPanels(nav) {
  nav.querySelectorAll('.nav-megamenu-trigger').forEach((trigger) => {
    trigger.setAttribute('aria-expanded', 'false');
  });
  nav.querySelectorAll('.nav-megamenu').forEach((panel) => {
    panel.hidden = true;
  });
}

function toggleMenu(nav, forceExpanded = null) {
  const expanded = forceExpanded !== null
    ? !forceExpanded
    : nav.getAttribute('aria-expanded') === 'true';
  const button = nav.querySelector('.nav-hamburger button');
  document.body.style.overflowY = (expanded || isDesktop.matches) ? '' : 'hidden';
  nav.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  button.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');

  if (expanded) closeAllPanels(nav);
}

/**
 * Returns the label of a list item: its text before any nested list.
 * Handles bare text and text wrapped in <p> by the CMS.
 */
function getItemLabel(li) {
  const first = li.firstElementChild;
  if (first && first.tagName === 'P') return first.textContent.trim();
  return [...li.childNodes]
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent)
    .join(' ')
    .trim();
}

/**
 * Builds a megamenu link tile from a <li> holding <a>title</a><br>description.
 */
function buildMegamenuLink(li, compact = false) {
  const link = li.querySelector('a');
  if (!link) return null;

  const prefix = compact ? 'nav-megamenu-article' : 'nav-megamenu-link';
  const tile = document.createElement('a');
  tile.href = link.getAttribute('href');
  tile.className = compact ? 'nav-megamenu-article-link' : 'nav-megamenu-link';

  const title = document.createElement('span');
  title.className = `${prefix}-title`;
  title.textContent = link.textContent.trim();
  tile.append(title);

  const br = li.querySelector('br');
  const descText = br?.nextSibling?.textContent?.trim();
  if (descText) {
    const desc = document.createElement('span');
    desc.className = `${prefix}-desc`;
    desc.textContent = descText;
    tile.append(desc);
  }

  return tile;
}

/**
 * Builds a megamenu panel from a top-level nav <li> with a nested <ul>.
 * Direct link items become tiles. An item without its own link but with a
 * nested list becomes a labelled group shown beside the tiles (e.g. a
 * "Recent from the Field" article grid).
 */
function buildMegamenuPanel(navItem) {
  const panel = document.createElement('div');
  panel.className = 'nav-megamenu';
  panel.hidden = true;

  const container = document.createElement('div');
  container.className = 'nav-megamenu-container';

  const items = [...navItem.querySelectorAll(':scope > ul > li')];
  const groups = items.filter((li) => li.querySelector(':scope > ul'));
  const links = items.filter((li) => !groups.includes(li));

  if (groups.length) {
    const pagesCol = document.createElement('div');
    pagesCol.className = 'nav-megamenu-pages';
    links.forEach((li) => {
      const tile = buildMegamenuLink(li);
      if (tile) pagesCol.append(tile);
    });

    const articlesCol = document.createElement('div');
    articlesCol.className = 'nav-megamenu-articles';
    groups.forEach((group) => {
      const labelText = getItemLabel(group);
      if (labelText) {
        const label = document.createElement('p');
        label.className = 'nav-megamenu-label';
        label.textContent = labelText;
        articlesCol.append(label);
      }
      const grid = document.createElement('div');
      grid.className = 'nav-megamenu-article-grid';
      group.querySelectorAll(':scope > ul > li').forEach((li) => {
        const tile = buildMegamenuLink(li, true);
        if (tile) grid.append(tile);
      });
      articlesCol.append(grid);
    });

    container.classList.add('nav-megamenu-stories');
    container.append(pagesCol, articlesCol);
  } else {
    const grid = document.createElement('div');
    grid.className = 'nav-megamenu-grid';
    grid.style.setProperty('--nav-megamenu-columns', Math.min(links.length, 4));
    links.forEach((li) => {
      const tile = buildMegamenuLink(li);
      if (tile) grid.append(tile);
    });
    container.append(grid);
  }

  panel.append(container);
  return panel;
}

/**
 * Builds the brand link: logo image from the nav content (falls back to the
 * shared BRAND_LOGO icon) plus the site name split over two lines.
 */
function decorateBrand(navBrand) {
  const brandLink = navBrand.querySelector('a');
  if (!brandLink) return;
  const logoImg = navBrand.querySelector('img');
  const name = brandLink.textContent.trim();

  brandLink.className = 'nav-brand-link';
  brandLink.closest('.button-wrapper')?.classList.remove('button-wrapper');
  brandLink.setAttribute('aria-label', name);

  if (logoImg) {
    const icon = document.createElement('span');
    icon.className = 'nav-logo-icon';
    logoImg.alt = '';
    logoImg.width = 32;
    logoImg.height = 32;
    icon.append(logoImg);

    const text = document.createElement('span');
    text.className = 'nav-logo-text';
    const [first, ...rest] = name.split(' ');
    text.append(first);
    if (rest.length) text.append(document.createElement('br'), rest.join(' '));

    brandLink.replaceChildren(icon, text);
  } else {
    brandLink.innerHTML = BRAND_LOGO;
  }

  navBrand.replaceChildren(brandLink);
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await loadNav();
  if (!fragment) return;

  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main');
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);

  const classes = ['brand', 'sections', 'tools'];
  classes.forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  const navBrand = nav.querySelector('.nav-brand');
  if (navBrand) decorateBrand(navBrand);

  // Sections: convert to megamenu triggers + panels
  const navSections = nav.querySelector('.nav-sections');
  if (navSections) {
    const menuList = document.createElement('ul');
    menuList.className = 'nav-sections nav-menu-list';

    const topItems = navSections.querySelectorAll(':scope .default-content-wrapper > ul > li');
    topItems.forEach((item) => {
      const menuItem = document.createElement('li');
      menuItem.className = 'nav-menu-item';

      if (item.querySelector(':scope > ul')) {
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'nav-megamenu-trigger';
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-haspopup', 'true');
        const label = document.createElement('span');
        label.textContent = getItemLabel(item);
        const caret = document.createElement('span');
        caret.className = 'nav-caret';
        caret.setAttribute('aria-hidden', 'true');
        trigger.append(label, caret);

        const panel = buildMegamenuPanel(item);
        menuItem.append(trigger, panel);

        const open = () => {
          closeAllPanels(nav);
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        };

        // Desktop: hover with grace period
        let hoverTimeout;
        let openedByHover = false;
        menuItem.addEventListener('mouseenter', () => {
          if (!isDesktop.matches) return;
          clearTimeout(hoverTimeout);
          if (trigger.getAttribute('aria-expanded') !== 'true') openedByHover = true;
          open();
        });
        menuItem.addEventListener('mouseleave', () => {
          if (!isDesktop.matches) return;
          hoverTimeout = setTimeout(() => {
            trigger.setAttribute('aria-expanded', 'false');
            panel.hidden = true;
          }, 200);
        });

        // Click toggle (mobile accordion + desktop)
        // A click right after hover-open keeps the panel open; otherwise it toggles
        trigger.addEventListener('click', () => {
          const expanded = trigger.getAttribute('aria-expanded') === 'true';
          if (expanded && !openedByHover) closeAllPanels(nav);
          else open();
          openedByHover = false;
        });
      } else {
        const link = item.querySelector('a') || document.createElement('span');
        menuItem.append(link);
      }

      menuList.append(menuItem);
    });

    // The menu list replaces the section so triggers sit at nav > ul > li
    navSections.replaceWith(menuList);
  }

  // Tools: Subscribe CTA
  const navTools = nav.querySelector('.nav-tools');
  if (navTools) {
    const toolLink = navTools.querySelector('a');
    if (toolLink) {
      toolLink.className = 'nav-subscribe';
      const wrapper = toolLink.closest('.button-wrapper');
      if (wrapper) wrapper.className = '';
    }
  }

  // Hamburger for mobile
  const hamburger = document.createElement('div');
  hamburger.classList.add('nav-hamburger');
  hamburger.innerHTML = `<button type="button" aria-controls="nav" aria-expanded="false" aria-label="Open navigation">
    <span class="nav-hamburger-icon"></span>
  </button>`;
  hamburger.addEventListener('click', () => toggleMenu(nav));
  nav.append(hamburger);
  nav.setAttribute('aria-expanded', 'false');

  // Escape to close
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
      closeAllPanels(nav);
      if (!isDesktop.matches && nav.getAttribute('aria-expanded') === 'true') {
        toggleMenu(nav);
      }
    }
  });

  // Close panels when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) closeAllPanels(nav);
  });

  // Reset state when crossing the desktop breakpoint
  toggleMenu(nav, isDesktop.matches);
  isDesktop.addEventListener('change', () => {
    toggleMenu(nav, isDesktop.matches);
    closeAllPanels(nav);
  });

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(nav);
  block.append(navWrapper);
}
