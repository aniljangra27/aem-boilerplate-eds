export default function decorate(block) {
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // aem.js wrapTextNodes wraps cells that start with a <blockquote> in a <p>,
      // producing invalid <p><blockquote>…</blockquote><p>…</p></p>; unwrap it.
      const only = col.children.length === 1 ? col.firstElementChild : null;
      if (only && only.tagName === 'P' && only.querySelector(':scope > blockquote, :scope > p')) {
        only.replaceWith(...only.childNodes);
      }

      const pic = col.querySelector('picture');
      const img = col.querySelector(':scope > p > img');
      if ((pic && col.children.length === 1) || (img && col.children.length === 1)) {
        col.classList.add('columns-img-col');
      } else {
        col.classList.add('columns-text-col');
      }
      if (col.querySelector('blockquote')) col.classList.add('columns-quote-col');
    });
  });
}
