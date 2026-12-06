export default function decorate(block) {
  const rows = [...block.children];

  if (rows.length >= 2) {
    const imageRow = rows[0];
    const contentRow = rows[1];
    const contentCell = contentRow.querySelector(':scope > div') || contentRow;

    // Preserve existing <picture> with its <source> elements; fall back to wrapping bare <img>
    const picture = imageRow.querySelector('picture');
    if (picture) {
      block.replaceChildren(picture, contentCell);
    } else {
      const img = imageRow.querySelector('img');
      if (img) {
        const pic = document.createElement('picture');
        pic.append(img);
        block.replaceChildren(pic, contentCell);
      } else {
        block.replaceChildren(contentCell);
      }
    }
  }

  // Tag pills: eyebrow p and em-wrapped tags
  const contentDiv = block.querySelector(':scope > div');
  if (contentDiv) {
    const firstP = contentDiv.querySelector(':scope > p:first-child');
    if (firstP && !firstP.querySelector('a, img')) firstP.classList.add('tag-pill');
    contentDiv.querySelectorAll('em').forEach((em) => {
      if (!em.querySelector('a')) em.classList.add('tag-pill');
    });

    // Classify regions after the heading: lead paragraph or article author byline
    const heading = contentDiv.querySelector(':scope > h1, :scope > h2');
    const after = [];
    let next = heading ? heading.nextElementSibling : null;
    while (next) {
      after.push(next);
      next = next.nextElementSibling;
    }
    const avatarP = after.find((el) => el.tagName === 'P' && el.querySelector('img'));
    if (avatarP) {
      // byline: avatar paragraph + following text paragraphs (name, date/read time)
      const textPs = after.slice(after.indexOf(avatarP) + 1)
        .filter((el) => el.tagName === 'P' && !el.querySelector('a'));
      const byline = document.createElement('div');
      byline.className = 'hero-byline';
      avatarP.classList.add('hero-avatar');
      avatarP.before(byline);
      byline.append(avatarP);
      if (textPs.length) {
        const text = document.createElement('div');
        text.className = 'hero-byline-text';
        textPs.forEach((p, i) => p.classList.add(i === 0 ? 'hero-author' : 'hero-meta'));
        text.append(...textPs);
        byline.append(text);
      }
    } else {
      const lead = after.find((el) => el.tagName === 'P' && !el.querySelector('a, img'));
      if (lead) lead.classList.add('hero-lead');
    }
  }
}
