// Turning the page: the photo you tap grows into the product page, and shrinks back when you return.
// Only one photo on a page may carry the name, so the big one on a product page gives it up when needed.
const hero = document.querySelector('.frames li:first-child .photo');
const clear = () => document.querySelectorAll('[style*="view-transition-name"]').forEach((el) => { el.style.viewTransitionName = ''; });
const give = (photo) => { clear(); if (!photo) return; if (hero) hero.style.viewTransitionName = 'none'; photo.style.viewTransitionName = 'photo'; };
const visible = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

document.addEventListener('click', (e) => { const card = e.target.closest?.('.card, .tile'); if (card && !e.metaKey && !e.ctrlKey && !e.shiftKey) give(card.querySelector('.photo')); });
addEventListener('pagereveal', (e) => {
  clear();
  const from = e.viewTransition && window.navigation?.activation?.from?.url, slug = from && new URL(from).pathname.match(/^\/products\/([^/]+)\/$/)?.[1];
  const photo = slug && document.querySelector(`[data-slug="${slug}"] .photo`); if (!photo || !visible(photo)) return;
  give(photo); e.viewTransition.finished.finally(clear);
});
