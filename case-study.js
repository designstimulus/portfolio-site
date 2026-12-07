const deck = document.querySelector('.case-deck');
const gallery = deck.closest('.case-studies');
const previousCase = gallery.querySelector('.case-gallery-controls__previous');
const nextCase = gallery.querySelector('.case-gallery-controls__next');
const casePosition = gallery.querySelector('.case-gallery-controls__position');
const openingCard = deck.querySelector('[href$="/what-the-fonts.html"]').closest('.case-card');

const galleryMotion = matchMedia('(prefers-reduced-motion: no-preference)');
let currentCard;

function setCurrentCard(card) {
  if (currentCard === card) return;
  if (currentCard) {
    const button = currentCard.querySelector('.case-card__open');
    currentCard.classList.remove('is-current');
    button.removeAttribute('aria-current');
    button.setAttribute('aria-label', `Focus ${currentCard.querySelector('.case-card__title').textContent}`);
  }
  currentCard = card;
  const button = card.querySelector('.case-card__open');
  card.classList.add('is-current');
  button.setAttribute('aria-current', 'true');
  button.setAttribute('aria-label', `Open ${card.querySelector('.case-card__title').textContent} case study`);
}

function centerCard(card, behavior = 'instant') {
  deck.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - deck.clientWidth / 2, behavior });
}

function updateCardArc() {
  if (gallery.hidden || deck.children.length < 2) return;
  const center = deck.scrollLeft + deck.clientWidth / 2;
  const step = deck.children[1].offsetLeft - deck.children[0].offsetLeft;
  if (!step) return;
  let closestCard;
  let closestDistance = Infinity;

  for (const card of deck.children) {
    const offset = card.offsetLeft + card.offsetWidth / 2 - center;
    const arc = Math.max(-2, Math.min(2, offset / step));
    const distance = Math.abs(arc);
    card.style.setProperty('--case-arc-y', `${distance ** 1.3 * 44}px`);
    card.style.setProperty('--case-arc-angle', `${arc * 11}deg`);
    card.style.zIndex = String(Math.round(30 - 10 * distance));
    if (Math.abs(offset) < closestDistance) {
      closestCard = card;
      closestDistance = Math.abs(offset);
    }
  }
  setCurrentCard(closestCard);
  const index = Array.prototype.indexOf.call(deck.children, currentCard);
  const position = `${index + 1} of ${deck.children.length}`;
  if (casePosition.textContent !== position) {
    casePosition.textContent = position;
    previousCase.setAttribute('aria-disabled', String(index === 0));
    nextCase.setAttribute('aria-disabled', String(index === deck.children.length - 1));
  }
}

function revealGallery() {
  if (gallery.hidden) {
    gallery.hidden = false;
    centerCard(openingCard);
  }
  updateCardArc();
}

for (const card of deck.children) {
  const title = card.querySelector('.case-card__title').textContent;
  card.querySelector('.case-card__open').setAttribute('aria-label', `Focus ${title}`);
  enableCardReordering(card);
}

for (const link of document.querySelectorAll('[data-show-work]')) {
  link.addEventListener('click', revealGallery);
}

function showWorkFromHash() {
  if (location.hash !== '#work' || !gallery.hidden) return;
  revealGallery();
  requestAnimationFrame(() => gallery.scrollIntoView({ behavior: 'instant' }));
}

window.addEventListener('hashchange', showWorkFromHash);
showWorkFromHash();

function moveGallery(card) {
  if (!card) return;
  centerCard(card);
  updateCardArc();
}

previousCase.addEventListener('click', () => moveGallery(currentCard?.previousElementSibling));
nextCase.addEventListener('click', () => moveGallery(currentCard?.nextElementSibling));
deck.addEventListener('scroll', updateCardArc, { passive: true });
new ResizeObserver(() => {
  if (gallery.hidden || !deck.children.length) return;
  if (!currentCard) centerCard(openingCard);
  updateCardArc();
}).observe(deck);
window.addEventListener('resize', () => {
  if (gallery.hidden || !currentCard) return;
  centerCard(currentCard);
  updateCardArc();
});
galleryMotion.addEventListener('change', updateCardArc);
deck.addEventListener('click', event => {
  const card = event.target.closest('.case-card');
  if (!card) return;
  if (card.classList.contains('is-dragging')) {
    event.preventDefault();
    return;
  }
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (card !== currentCard) {
    event.preventDefault();
    centerCard(card, galleryMotion.matches ? 'smooth' : 'instant');
    return;
  }
});

deck.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const card = event.target.closest('.case-card');
  if (!card) return;
  const next = event.key === 'ArrowLeft' ? card.previousElementSibling : card.nextElementSibling;
  if (!next) return;
  event.preventDefault();
  next.querySelector('.case-card__open').focus({ preventScroll: true });
  centerCard(next, galleryMotion.matches ? 'smooth' : 'instant');
});

function enableCardReordering(card) {
  card.draggable=true;
  card.addEventListener('dragstart',()=>{card.classList.add('is-dragging')});
  card.addEventListener('dragend',()=>{card.classList.remove('is-dragging')});
  card.addEventListener('dragover',(event)=>{event.preventDefault();card.classList.add('is-drop-target')});
  card.addEventListener('dragleave',()=>card.classList.remove('is-drop-target'));
  card.addEventListener('drop',(event)=>{
    event.preventDefault();
    const dragging=deck.querySelector('.is-dragging');
    card.classList.remove('is-drop-target');
    if(dragging && dragging!==card){const cards=[...deck.children];const from=cards.indexOf(dragging),to=cards.indexOf(card);if(from<to) card.after(dragging);else card.before(dragging);updateCardArc()}
  });
}
