/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND tabs -> consecutive "tabs" sections.
 *
 * Tabs are a SECTION STYLE in this project, not a block: consecutive sections with
 * Section Metadata `style: tabs` are grouped by decorateTabSections() in
 * scripts/scripts.js, and the first heading of each section is the tab label.
 *
 * Source patterns (detected from the DOM, no URL/template knowledge):
 *   - `.tab-container` holding a `.tab-menu` and `.tab-pane`s (activity browser)
 *   - a section/container holding `.tab-menu` + sibling `.tab-pane`s (team tabs)
 *
 * beforeTransform (run AFTER wknd-cleanup so catalog cleanup selectors still match):
 *   Pair each tab-menu button with its pane (data-tab / aria-controls -> id, else
 *   by order) and wrap the pane in a marker <div data-excat-tab-label>. Wrapping
 *   keeps the pane itself intact, so block parsers (cards, team-profile, ...) still
 *   match inside it — even when a parser replaces the pane element itself.
 *
 * afterTransform (after block tables exist; run BEFORE wknd-sections' afterTransform):
 *   For each tab group, move the parsed pane content out of its section unit and
 *   insert, right after that unit (and after its Section Metadata, if already
 *   placed), one section per tab:
 *       <hr> <div><h3>label</h3> ...pane content... [Section Metadata: style=tabs]</div>
 *   The tab menu is removed. Content left in the unit (e.g. the "Browse by
 *   Activity" / "The team" section heading) stays as the section before the tabs,
 *   which decorateTabSections() picks up as the tabs title.
 *
 * Cooperation with wknd-sections.js: its beforeTransform puts an <hr> (optionally
 * marked with a style) before every top-level unit; its afterTransform appends the
 * styled Section Metadata before the next SIBLING <hr>. Because the tab sections are
 * inserted as siblings right after the unit, the unit's own metadata lands before
 * the first tab <hr> (i.e. in the heading section) and no trailing <hr> is emitted,
 * so there is never a double <hr>. If the unit becomes empty, it is removed together
 * with the first tab <hr>, and any pending unit style is merged into the first tab's
 * metadata (e.g. "tabs, dark").
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

const LABEL_ATTR = 'data-excat-tab-label';
const GROUP_ATTR = 'data-excat-tab-group';
const MENU_ATTR = 'data-excat-tab-menu';
// Marker set by wknd-sections.js beforeTransform on the <hr> before a styled unit
const SECTION_STYLE_ATTR = 'data-excat-section-style';

const BUTTON_SELECTOR = '.tab-menu-link, [role="tab"]';
const PANE_SELECTOR = '.tab-pane, [role="tabpanel"]';

function getDoc(element, payload) {
  return (payload && payload.document) || element.ownerDocument || document;
}

function findMain(element) {
  return element.querySelector('#main-content') || element.querySelector('main');
}

function isSectionMetadata(el) {
  if (!el || el.tagName !== 'TABLE') return false;
  const firstCell = el.querySelector('th, td');
  return !!firstCell && firstCell.textContent.trim().toLowerCase() === 'section metadata';
}

function hasContent(el) {
  if (el.textContent.trim()) return true;
  return !!el.querySelector('img, picture, video, iframe, table');
}

/** Top-level section unit (direct child of main) containing node, or a sensible fallback. */
function findUnit(node, main) {
  if (main && main.contains(node)) {
    let unit = node;
    while (unit.parentElement && unit.parentElement !== main) unit = unit.parentElement;
    if (unit.parentElement === main) return unit;
  }
  let section = node.closest('section');
  while (section && section.parentElement && section.parentElement.closest('section')) {
    section = section.parentElement.closest('section');
  }
  return section || node.parentElement;
}

function beforeTransform(element, payload) {
  const doc = getDoc(element, payload);
  let groupId = 0;

  element.querySelectorAll('.tab-menu').forEach((menu) => {
    if (menu.hasAttribute(MENU_ATTR)) return;
    const root = menu.closest('.tab-container') || menu.parentElement;
    if (!root) return;

    const buttons = [...menu.querySelectorAll(BUTTON_SELECTOR)];
    const allPanes = [...root.querySelectorAll(PANE_SELECTOR)];
    // Only outermost panes (ignore panes nested inside another pane)
    const panes = allPanes.filter((p) => !allPanes.some((o) => o !== p && o.contains(p)));
    if (buttons.length === 0 || panes.length === 0) return;

    groupId += 1;
    const gid = String(groupId);
    menu.setAttribute(MENU_ATTR, gid);

    const used = new Set();
    buttons.forEach((btn, i) => {
      const targetId = btn.getAttribute('data-tab')
        || (btn.getAttribute('aria-controls') || '')
        || ((btn.getAttribute('href') || '').startsWith('#') ? btn.getAttribute('href').slice(1) : '');
      let pane = targetId ? panes.find((p) => p.id === targetId) : null;
      if (!pane || used.has(pane)) pane = panes.find((p, idx) => idx >= i && !used.has(p));
      if (!pane) return;
      used.add(pane);

      const wrapper = doc.createElement('div');
      wrapper.setAttribute(LABEL_ATTR, btn.textContent.trim());
      wrapper.setAttribute(GROUP_ATTR, gid);
      pane.before(wrapper);
      wrapper.append(pane);
    });
  });
}

function removeEmptyAncestors(node, stopAt) {
  let current = node;
  while (current && current !== stopAt && current.parentElement) {
    const parent = current.parentElement;
    if (current.children.length === 0 && !hasContent(current)) {
      current.remove();
    } else {
      break;
    }
    current = parent;
  }
}

function afterTransform(element, payload) {
  const doc = getDoc(element, payload);
  const main = findMain(element);

  const wrappers = [...element.querySelectorAll(`[${LABEL_ATTR}]`)];
  const groups = new Map();
  wrappers.forEach((w) => {
    const gid = w.getAttribute(GROUP_ATTR);
    if (!groups.has(gid)) groups.set(gid, []);
    groups.get(gid).push(w);
  });

  groups.forEach((groupWrappers, gid) => {
    const unit = findUnit(groupWrappers[0], main);
    if (!unit) return;

    // Remove the tab menu for this group
    element.querySelectorAll(`[${MENU_ATTR}="${gid}"]`).forEach((menu) => {
      const parent = menu.parentElement;
      menu.remove();
      removeEmptyAncestors(parent, unit);
    });

    // Build one section per tab
    const nodes = [];
    const metas = [];
    groupWrappers.forEach((wrapper) => {
      const label = wrapper.getAttribute(LABEL_ATTR);
      const section = doc.createElement('div');

      const h3 = doc.createElement('h3');
      h3.textContent = label;
      section.append(h3);

      while (wrapper.firstChild) section.append(wrapper.firstChild);

      const meta = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: 'tabs' },
      });
      section.append(meta);
      metas.push(meta);

      nodes.push(doc.createElement('hr'), section);

      const parent = wrapper.parentElement;
      wrapper.remove();
      removeEmptyAncestors(parent, unit);
    });
    if (nodes.length === 0) return;

    // Insert right after the unit, skipping Section Metadata already placed after it
    let anchor = unit;
    while (isSectionMetadata(anchor.nextElementSibling)) anchor = anchor.nextElementSibling;

    if (!hasContent(unit) && anchor === unit) {
      // Unit held only the tabs: drop it and the first tab <hr>; the unit's own
      // preceding <hr> (if any) becomes the first tab's section break.
      const prev = unit.previousElementSibling;
      if (prev && prev.tagName === 'HR' && prev.hasAttribute(SECTION_STYLE_ATTR)) {
        const unitStyle = prev.getAttribute(SECTION_STYLE_ATTR);
        prev.removeAttribute(SECTION_STYLE_ATTR);
        metas[0].replaceWith(WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: `tabs, ${unitStyle}` },
        }));
      }
      nodes.shift();
      unit.after(...nodes);
      unit.remove();
      return;
    }

    anchor.after(...nodes);
  });
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    beforeTransform(element, payload);
  } else if (hookName === TransformHook.afterTransform) {
    afterTransform(element, payload);
  }
}
