/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND cleanup.
 * Removes non-authorable site chrome from the WKND source pages.
 * Selectors from captured DOM (migration-work/cleaned.html).
 *
 * beforeTransform (catalog-migration contract):
 *   1. Replay payload.template.pageCleanup for the current page (matched by URL,
 *      like pageInstances): each selector in order, removing the single element it
 *      matches; selectors matching none or several elements are skipped.
 *   2. For pages NOT listed in the catalog cleanup pages, remove what still matches
 *      the catalog cleanup.rules[] outside <main>.
 *   3. Convert .button-group links into <p><strong|em><a> button wrappers
 *      (must happen before parsers run).
 *   Catalog selectors were captured with header/footer/chrome in place, so no chrome
 *   removal happens here.
 *
 * afterTransform:
 *   Site-chrome removal (nav, header, footer, skip link, noscript, link, iframe)
 *   and relative image URL resolution.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

// Snapshot of migration-work/catalog-template.json "cleanup" (inlined: the import
// bundle runs in the browser and cannot read files). Currently empty for this site.
const CATALOG_CLEANUP = {
  rules: [],
  pages: {},
};

const CHROME_SELECTORS = [
  '.navbar',
  'nav',
  'header',
  '[role="navigation"]',
  '.footer',
  'footer',
  '[role="contentinfo"]',
  '.skip-link',
  '[class*="skip"]',
  'noscript',
  'link',
  'iframe',
];

function normalizeUrl(u) {
  if (!u) return '';
  try {
    const parsed = new URL(u);
    let path = parsed.pathname.replace(/\/+$/, '');
    if (!path) path = '/index.html';
    return `${parsed.host}${path}`.toLowerCase();
  } catch (e) {
    return String(u).split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase();
  }
}

function getPageUrl(payload) {
  const params = payload.params || {};
  return params.originalURL || payload.url || (payload.document && payload.document.URL) || '';
}

/** Find the entry for the current page in a URL-keyed map (exact, then normalized). */
function lookupByUrl(map, pageUrl) {
  if (!map || typeof map !== 'object' || Array.isArray(map) || !pageUrl) return undefined;
  if (Object.prototype.hasOwnProperty.call(map, pageUrl)) return map[pageUrl];
  const target = normalizeUrl(pageUrl);
  const key = Object.keys(map).find((k) => normalizeUrl(k) === target);
  return key !== undefined ? map[key] : undefined;
}

function ruleSelector(rule) {
  if (!rule) return null;
  if (typeof rule === 'string') return rule;
  return rule.selector || null;
}

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    console.warn(`wknd-cleanup: invalid selector "${selector}"`, e);
    return [];
  }
}

function replayPageCleanup(element, payload, pageUrl) {
  const template = payload.template || {};
  const selectors = lookupByUrl(template.pageCleanup, pageUrl);
  if (!Array.isArray(selectors)) return;
  const root = payload.document || element.ownerDocument || element;
  selectors.forEach((entry) => {
    const selector = ruleSelector(entry);
    if (!selector) return;
    const matches = safeQueryAll(root, selector);
    if (matches.length === 1) matches[0].remove();
  });
}

function applyCatalogRules(element, payload, pageUrl) {
  const rules = Array.isArray(CATALOG_CLEANUP.rules) ? CATALOG_CLEANUP.rules : [];
  if (!rules.length) return;
  if (lookupByUrl(CATALOG_CLEANUP.pages, pageUrl) !== undefined) return;
  const root = payload.document || element.ownerDocument || element;
  rules.forEach((rule) => {
    const selector = ruleSelector(rule);
    if (!selector) return;
    safeQueryAll(root, selector)
      .filter((el) => !el.closest('main'))
      .forEach((el) => el.remove());
  });
}

function convertButtonGroups(element, payload) {
  // Split .button-group links into separate <p><strong><a> wrappers
  // so EDS decorates each link as a button.
  // The import DOM may merge adjacent <a> tags, so use .button-label spans
  // as the reliable indicator of individual buttons.
  const { document } = payload;
  element.querySelectorAll('.button-group').forEach((group) => {
    const labels = group.querySelectorAll('.button-label');

    if (labels.length > 0) {
      // Each .button-label is inside a separate <a> — extract text + href from parent
      const count = labels.length;
      [...labels].forEach((label, i) => {
        const link = label.closest('a');
        const text = label.textContent.trim();
        const href = link ? link.getAttribute('href') || '' : '';
        const isGhost = link && link.classList.contains('button--ghost');

        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        const p = document.createElement('p');

        if (!isGhost && (count === 1 || i === 0)) {
          // Multi-button: first is primary
          const strong = document.createElement('strong');
          strong.appendChild(a);
          p.appendChild(strong);
        } else {
          // Multi-button: subsequent are secondary
          const em = document.createElement('em');
          em.appendChild(a);
          p.appendChild(em);
        }
        group.before(p);
      });
    } else {
      // Fallback: process all <a> tags directly
      const links = [...group.querySelectorAll('a')];
      links.forEach((link, i) => {
        const a = document.createElement('a');
        a.href = link.getAttribute('href') || '';
        a.textContent = link.textContent.trim();
        const p = document.createElement('p');

        if (links.length === 1 || i === 0) {
          const strong = document.createElement('strong');
          strong.appendChild(a);
          p.appendChild(strong);
        } else {
          const em = document.createElement('em');
          em.appendChild(a);
          p.appendChild(em);
        }
        group.before(p);
      });
    }
    group.remove();
  });
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    const pageUrl = getPageUrl(payload);
    replayPageCleanup(element, payload, pageUrl);
    applyCatalogRules(element, payload, pageUrl);
    convertButtonGroups(element, payload);
  }
  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome (header nav, footer, skip link).
    // Runs after parsing so catalog selectors (captured with chrome in place) stay valid.
    WebImporter.DOMUtils.remove(element, CHROME_SELECTORS);

    // Resolve all relative image URLs to absolute using the source page URL
    // Runs after block parsing so parser-created images are also resolved
    const sourceUrl = payload.params && payload.params.originalURL;
    if (sourceUrl) {
      element.querySelectorAll('img').forEach((img) => {
        const src = img.getAttribute('src');
        if (src && !src.startsWith('http') && !src.startsWith('data:') && !src.startsWith('blob:')) {
          try {
            img.setAttribute('src', new URL(src, sourceUrl).href);
          } catch (e) {
            // skip malformed URLs
          }
        }
      });
    }
  }
}
