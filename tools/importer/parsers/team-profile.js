/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the team-profile block (team-profile part of tabs-team.js).
 * Instance selector: .tab-pane:has(.profile-circle) — one block per tab pane.
 * Tab grouping is handled by the wknd-tabs transformer, not here.
 *
 * One row, two columns:
 *   avatar | role (optional, <em>) + bio paragraphs
 *   (avatar column: profile image + name paragraph)
 */
export default function parse(element, { document }) {
  // Avatar column: image + name
  const avatarCol = document.createElement('div');
  const profileImg = element.querySelector('.profile-circle img, .avatar img, .profile-image img');
  if (profileImg) {
    avatarCol.appendChild(profileImg.cloneNode(true));
  }
  const nameEl = element.querySelector('.profile-name');
  if (nameEl) {
    const nameP = document.createElement('p');
    nameP.textContent = nameEl.textContent.trim();
    avatarCol.appendChild(nameP);
  }

  // Text column: optional role + bio
  const textCol = document.createElement('div');
  const next = nameEl && nameEl.nextElementSibling;
  const role = element.querySelector('.profile-role, .profile-title')
    || (next && next.tagName === 'P' ? next : null);
  if (role) {
    const p = document.createElement('p');
    const em = document.createElement('em');
    em.textContent = role.textContent.trim();
    p.appendChild(em);
    textCol.appendChild(p);
  }
  const bio = element.querySelector('.team-profile-bio');
  if (bio) {
    bio.querySelectorAll('p').forEach((para) => {
      const text = para.textContent.trim();
      if (!text) return;
      const p = document.createElement('p');
      p.textContent = text;
      textCol.appendChild(p);
    });
  }

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'team-profile',
    cells: [[avatarCol, textCol]],
  });
  element.replaceWith(block);
}
