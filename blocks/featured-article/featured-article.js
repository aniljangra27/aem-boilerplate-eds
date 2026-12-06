/**
 * Wraps the image in a link to the CTA target, like the source site.
 * The link duplicates the CTA, so it is hidden from assistive tech and
 * skipped in tab order — the CTA stays the single accessible link.
 */
function linkImage(block) {
  const imgCol = block.querySelector('.featured-article-img-col');
  const cta = block.querySelector('.featured-article-cta a[href]');
  if (!imgCol || !cta || imgCol.querySelector('a')) return;
  const media = imgCol.querySelector('picture') || imgCol.querySelector('img');
  if (!media) return;
  const link = document.createElement('a');
  link.href = cta.getAttribute('href');
  link.className = 'featured-article-img-link';
  link.setAttribute('aria-hidden', 'true');
  link.tabIndex = -1;
  media.replaceWith(link);
  link.append(media);
}

export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  [...row.children].forEach((col) => {
    const pic = col.querySelector('picture');
    if (pic) {
      const picWrapper = pic.closest('div');
      if (picWrapper && picWrapper.children.length === 1) {
        picWrapper.classList.add('featured-article-img-col');
      }
    } else {
      const img = col.querySelector(':scope > p > img');
      if (img && col.children.length === 1) {
        col.classList.add('featured-article-img-col');
      } else {
        col.classList.add('featured-article-content');
        // tag pill — first p in content column
        const tag = col.querySelector(':scope > p:first-child');
        if (tag && !tag.querySelector('a, img')) tag.classList.add('tag-pill');
        // CTA paragraph — standalone link (no surrounding text), last one wins
        const ctas = [...col.querySelectorAll(':scope > p')].filter((p) => {
          const a = p.querySelector('a');
          return a && p.textContent.trim() === a.textContent.trim();
        });
        if (ctas.length) ctas[ctas.length - 1].classList.add('featured-article-cta');
        // em-wrapped tag pills
        col.querySelectorAll('em').forEach((em) => {
          if (!em.querySelector('a') && em.closest('.featured-article')) {
            em.classList.add('tag-pill');
          }
        });
      }
    }
  });

  linkImage(block);
}
