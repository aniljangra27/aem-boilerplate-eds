/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND sections (generic).
 * Detects section boundaries and styles from CSS classes on the source page.
 * No template/URL dependency — works on any page, any order of sections.
 *
 * Section units are the direct element children of #main-content / <main>
 * (normally <section>, but also stray content like `div.ticker-strip`, which gets
 * its own section). Header/nav/footer chrome is still present in beforeTransform
 * (it is removed by wknd-cleanup in afterTransform), so units are only taken from
 * inside main.
 *
 * beforeTransform: insert <hr> before every non-first unit (and a temporary <hr>
 *   before a styled first unit), marking styled ones with data-excat-section-style.
 * Article body (content-driven: a unit with class `blog-article-section` or containing
 *   `.blog-content`): the unit gets the `article-body` style. Every wide figure in it
 *   (`figure` holding `img.gallery-img--wide`) becomes its own `full-bleed` section:
 *     <hr> <p><img></p> <p><em>caption</em></p> [Section Metadata: full-bleed]
 *     <hr> ...article text continues... [Section Metadata: article-body]
 *   These <hr> are nested inside the unit, so afterTransform places each Section
 *   Metadata before the next <hr> in DOCUMENT order (not just the next sibling).
 *
 * afterTransform: insert a Section Metadata block at the end of each marked
 *   section, drop the markers and the temporary first <hr>.
 */

const MARKER_ATTR = 'data-excat-section-style';
const FIRST_ATTR = 'data-excat-section-first';

// Map source CSS classes to EDS section styles
const STYLE_MAP = {
  'inverse-section': 'dark',
  'secondary-section': 'secondary',
  'accent-section': 'accent',
  'hero-section': 'dark',
};

// Map child element classes to compound style modifiers
const COMPOUND_MAP = {
  'container--narrow': 'narrow',
  'utility-text-align-center': 'center',
  'text-center': 'center',
};

// Article body sections and the wide figures inside them
const ARTICLE_STYLE = 'article-body';
const FULL_BLEED_STYLE = 'full-bleed';
const WIDE_IMG_SELECTOR = 'img.gallery-img--wide, img.gallery-img-wide';

const NON_CONTENT_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'LINK', 'TEMPLATE', 'META', 'HR']);

/**
 * Derive the EDS section style from a source element's CSS classes.
 * Returns null if no style applies, or a string like "dark" or "secondary, narrow".
 */
function detectSectionStyle(sectionEl) {
  let style = null;
  for (const [cssClass, edsStyle] of Object.entries(STYLE_MAP)) {
    if (sectionEl.classList.contains(cssClass)) {
      style = edsStyle;
      break;
    }
  }

  const compounds = [];
  for (const [childClass, modifier] of Object.entries(COMPOUND_MAP)) {
    if (sectionEl.classList.contains(childClass) || sectionEl.querySelector(`.${childClass}`)) {
      compounds.push(modifier);
    }
  }

  if (isArticleUnit(sectionEl)) compounds.push(ARTICLE_STYLE);

  const unique = [...new Set(compounds)];
  if (style && unique.length > 0) return `${style}, ${unique.join(', ')}`;
  if (style) return style;
  if (unique.length > 0) return unique.join(', ');
  return null;
}

function isArticleUnit(el) {
  return el.classList.contains('blog-article-section') || !!el.querySelector('.blog-content');
}

/**
 * Split an article unit around each wide figure: the figure becomes a full-bleed
 * section (image paragraph + italic caption paragraph), and the text after it a new
 * section carrying the unit's own style (article-body, plus any compound modifiers).
 */
function splitWideFigures(unit, unitStyle, doc) {
  if (!isArticleUnit(unit)) return;
  const figures = [...new Set(
    [...unit.querySelectorAll(WIDE_IMG_SELECTOR)].map((img) => img.closest('figure')).filter(Boolean),
  )];
  figures.forEach((figure) => {
    const img = figure.querySelector(WIDE_IMG_SELECTOR);
    const caption = figure.querySelector('figcaption');

    const before = doc.createElement('hr');
    before.setAttribute(MARKER_ATTR, FULL_BLEED_STYLE);
    const imgP = doc.createElement('p');
    imgP.append(img);
    const nodes = [before, imgP];
    if (caption && caption.textContent.trim()) {
      const capP = doc.createElement('p');
      const em = doc.createElement('em');
      em.textContent = caption.textContent.trim();
      capP.append(em);
      nodes.push(capP);
    }
    // Only re-open an article section when content follows the figure inside the unit
    let hasFollowing = false;
    for (let n = figure; n && n !== unit; n = n.parentElement) {
      if (n.nextElementSibling) { hasFollowing = true; break; }
    }
    if (hasFollowing) {
      const after = doc.createElement('hr');
      if (unitStyle) after.setAttribute(MARKER_ATTR, unitStyle);
      nodes.push(after);
    }
    figure.replaceWith(...nodes);
  });
}

function findMain(element) {
  return element.querySelector('#main-content') || element.querySelector('main');
}

function getUnits(element) {
  const main = findMain(element);
  if (main) {
    return [...main.children].filter((el) => !NON_CONTENT_TAGS.has(el.tagName));
  }
  // Fallback: top-level <section> elements not inside chrome
  return [...element.querySelectorAll('section')].filter(
    (s) => !s.closest('header, footer, nav, [role="navigation"], [role="contentinfo"]')
      && !s.parentElement.closest('section'),
  );
}

export default function transform(hookName, element, payload) {
  const doc = (payload && payload.document) || element.ownerDocument || document;

  if (hookName === 'beforeTransform') {
    const units = getUnits(element);
    if (units.length === 0) return;

    // Reverse order to avoid DOM position shifts when inserting nodes
    for (let i = units.length - 1; i >= 0; i -= 1) {
      const unit = units[i];
      const style = detectSectionStyle(unit);
      splitWideFigures(unit, style, doc);
      if (i > 0 || style) {
        const hr = doc.createElement('hr');
        if (style) hr.setAttribute(MARKER_ATTR, style);
        if (i === 0) hr.setAttribute(FIRST_ATTR, 'true');
        unit.before(hr);
      }
    }
    return;
  }

  if (hookName === 'afterTransform') {
    const allHrs = [...element.querySelectorAll('hr')];
    const markers = allHrs.filter((hr) => hr.hasAttribute(MARKER_ATTR));
    for (let i = markers.length - 1; i >= 0; i -= 1) {
      const hr = markers[i];
      const style = hr.getAttribute(MARKER_ATTR);
      const metaBlock = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style },
      });

      // Section ends at the next <hr> in document order (section breaks may be nested
      // inside a unit, e.g. around wide article figures) or at the end of the parent
      const next = allHrs[allHrs.indexOf(hr) + 1];
      if (next) next.before(metaBlock);
      else hr.parentElement.append(metaBlock);

      hr.removeAttribute(MARKER_ATTR);
    }

    // Remove the temporary <hr> before a styled first section
    element.querySelectorAll(`hr[${FIRST_ATTR}]`).forEach((hr) => hr.remove());
  }
}
