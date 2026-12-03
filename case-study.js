const creativeCharactersPage = './work/creative-characters.html';
const gothamPage = './work/gotham.html';
const caseImages = [
  {
    file: 'gotham-billboard',
    title: 'Gotham 25th anniversary',
    alt: 'A Times Square billboard concept celebrating 25 years of Gotham',
    year: 2026,
    tags: ['Campaign', 'Typography'],
    page: gothamPage,
    contribution: 'Developed four campaign images inspired by New York street typography.',
  },
  {
    image: 'assets/video/what-the-fonts/introduce-the-tool.webp',
    title: 'What the fonts',
    alt: 'WhatTheFont wordmark over oversized letterforms',
    year: 2023,
    featured: true,
    page: './work/what-the-fonts.html',
    tags: ['Visual design', 'Launch promo', 'Product demo'],
    contribution: 'Shaped the story and visual language for the launch promo and product demo.',
  },
  {
    file: 'monotype-motion-cover',
    title: 'Monotype motion guidelines',
    alt: 'Oversized green Japanese katakana on white from the Monotype motion reel',
    tags: ['Motion design', 'Brand guidelines'],
    page: './work/monotype-motion-guidelines.html',
    contribution: 'Founding designer on Monotype’s motion team. Helped turn years of video work into a reusable design system.',
  },
  {
    image: 'assets/selected-work/static-ad/cover.jpg',
    title: 'Static ad production system',
    alt: 'A two-by-two grid of Monotype’s French webinar ads, with letterform keys, colorful type, a phone, and a yellow cart',
    page: './work/static-ad-production.html',
    tags: ['Design systems', 'Digital ads'],
    contribution: 'Built reusable ad templates that helped cut a typical batch from three days to about one.',
  },
  {
    file: 'creative-characters-title',
    title: 'Creative characters podcast',
    alt: 'Black-and-white Creative Characters intro with the title repeated at different sizes',
    year: 2022,
    tags: ['Social campaign', 'Collage'],
    page: creativeCharactersPage,
    contribution: 'Led creative direction for a repeatable, audio-led reel format.',
  },
  {
    image: 'assets/selected-work/after-school/cover.jpg',
    title: 'Type at play',
    alt: 'After School Programs title with colourful lettering and workshop illustrations on cream',
    year: 2026,
    tags: ['Campaign', 'Typography'],
    page: './work/after-school-programs.html',
    contribution: 'Created five visual identities for one children’s workshop campaign.',
  },
];

const deck = document.querySelector('.case-deck');
const gallery = deck.closest('.case-studies');
const previousCase = gallery.querySelector('.case-gallery-controls__previous');
const nextCase = gallery.querySelector('.case-gallery-controls__next');
const casePosition = gallery.querySelector('.case-gallery-controls__position');
caseImages.forEach(({ file, image = `assets/selected-work/${file}.webp`, title, alt, year, featured, tags, contribution, page }, index) => {
  const card = document.createElement('article');
  card.className = 'case-card';
  card.dataset.index = index;
  const date = year
    ? `<time class="case-card__year" datetime="${year}">${year}</time>`
    : '<span class="case-card__year" aria-label="Year unconfirmed">—</span>';
  const contributionId = `case-contribution-${index}`;
  const control = page ? 'a' : 'button';
  const action = page ? `href="${page}"` : 'type="button"';
  card.innerHTML = `<${control} class="case-card__open" ${action} aria-label="Focus ${title}"${contribution ? ` aria-describedby="${contributionId}"` : ''}>
    <img src="${image}" alt="${alt}" loading="${featured ? 'eager' : 'lazy'}">
    <span class="case-card__info">
      <span class="case-card__heading">
        <span class="case-card__title">${title}</span>
        <span class="case-card__arrow" aria-hidden="true"><span class="scribble-icon scribble-icon--out" aria-hidden="true"></span></span>
      </span>
      ${contribution ? `<span class="case-card__contribution" id="${contributionId}">${contribution}</span>` : ''}
      <span class="case-card__meta">
        <span class="case-card__tags">${tags.map(tag => `<span>${tag}</span>`).join('')}</span>
        ${date}
      </span>
    </span>
  </${control}>`;
  deck.append(card);
});

const galleryMotion = matchMedia('(prefers-reduced-motion: no-preference)');
let currentCard;

function setCurrentCard(card) {
  if (currentCard === card) return;
  if (currentCard) {
    const button = currentCard.querySelector('.case-card__open');
    currentCard.classList.remove('is-current');
    button.removeAttribute('aria-current');
    button.setAttribute('aria-label', `Focus ${caseImages[currentCard.dataset.index].title}`);
  }
  currentCard = card;
  const button = card.querySelector('.case-card__open');
  card.classList.add('is-current');
  button.setAttribute('aria-current', 'true');
  button.setAttribute('aria-label', `Open ${caseImages[card.dataset.index].title} case study`);
}

function centerCard(card, behavior = 'instant') {
  deck.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - deck.clientWidth / 2, behavior });
}

function updateCardArc() {
  if (gallery.hidden) return;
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
    card.style.setProperty('--case-arc-scale', Math.max(.57, 1 - .26 * distance));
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

const galleryEntrance = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  const center = deck.scrollLeft + deck.clientWidth / 2;
  [...deck.children].forEach(card => {
    const offset = card.offsetLeft + card.offsetWidth / 2 - center;
    card.style.setProperty('--case-entry-angle', `${Math.max(-24, Math.min(24, offset / 14))}deg`);
    card.style.setProperty('--case-entry-delay', `${Math.min(240, Math.abs(offset) / 2.5)}ms`);
  });
  gallery.classList.replace('is-awaiting-entrance', 'is-entering');
  galleryEntrance.unobserve(gallery);
}, { threshold: .12 });

function revealGallery() {
  const firstVisit = gallery.hidden;
  gallery.hidden = false;
  if (firstVisit) centerCard(deck.children[caseImages.findIndex(project => project.featured)]);
  updateCardArc();
  if (galleryMotion.matches) {
    gallery.classList.remove('is-entering');
    gallery.classList.add('is-awaiting-entrance');
    galleryEntrance.observe(gallery);
  }
}

for (const link of document.querySelectorAll('[data-show-work]')) {
  link.addEventListener('click', revealGallery);
}
function moveGallery(card) {
  if (!card) return;
  centerCard(card);
  updateCardArc();
}

previousCase.addEventListener('click', () => moveGallery(currentCard?.previousElementSibling));
nextCase.addEventListener('click', () => moveGallery(currentCard?.nextElementSibling));
deck.addEventListener('scroll', updateCardArc, { passive: true });
new ResizeObserver(() => {
  if (gallery.hidden || !deck.clientWidth) return;
  if (!currentCard) centerCard(deck.children[caseImages.findIndex(project => project.featured)]);
  updateCardArc();
}).observe(deck);
window.addEventListener('resize', () => {
  if (gallery.hidden || !currentCard) return;
  centerCard(currentCard);
  updateCardArc();
});
galleryMotion.addEventListener('change', updateCardArc);
window.addEventListener('hashchange', () => {
  if (location.hash === '#work' && gallery.hidden) {
    revealGallery();
    gallery.scrollIntoView();
  }
});
if (location.hash === '#work') {
  revealGallery();
  requestAnimationFrame(() => gallery.scrollIntoView({ behavior: 'instant' }));
}

const modal=document.querySelector('#case-modal');
const modalTitle = modal.querySelector('.case-modal__title');
const modalIndex = modal.querySelector('.case-modal__index');
const modalImage = modal.querySelector('.case-modal__image');

deck.addEventListener('click', event => {
  const card = event.target.closest('.case-card');
  if (!card) return;
  if (card.classList.contains('is-dragging')) {
    event.preventDefault();
    return;
  }
  const index = Number(card.dataset.index);
  const project = caseImages[index];
  if (project.page && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
  if (card !== currentCard) {
    event.preventDefault();
    centerCard(card, galleryMotion.matches ? 'smooth' : 'instant');
    return;
  }

  if (project.page) return;
  modalTitle.textContent = project.title;
  modalIndex.textContent = String(index + 1).padStart(2, '0');
  const image = card.querySelector('img');
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modal.showModal();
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

modal.querySelector('.case-modal__close').addEventListener('click',()=>modal.close());
deck.querySelectorAll('.case-card').forEach((card)=>{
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
});
