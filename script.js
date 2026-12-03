const photos = [
  'assets/selected-work/gotham-billboard.webp',
  'assets/selected-work/creative-characters-collage.webp',
  'assets/selected-work/accessibility-webinar.webp',
  'assets/selected-work/graffica-marca.webp',
  'assets/selected-work/gotham-poster-wall.webp',
  'assets/selected-work/creative-characters-title.webp',
  'assets/selected-work/french-market-ad.webp',
  'assets/selected-work/graffica-type-specimens.webp',
  'assets/selected-work/gotham-t-shirt.webp',
  'assets/selected-work/creative-characters-reel-frames.webp',
  'assets/selected-work/static-ad-workflow.webp',
  'assets/selected-work/graffica-type.webp',
  'assets/selected-work/gotham-street-signs.webp',
  'assets/selected-work/creative-characters-reel-grid.webp',
  'assets/selected-work/webinar-banner.webp',
  'assets/selected-work/graffica-print-mockup.webp',
  'assets/selected-work/gotham-at-night.webp',
  'assets/selected-work/creative-characters-type.webp',
  'assets/selected-work/static-ad-red-keys.webp',
  'assets/selected-work/graffica-shapes.webp',
];
const ratios=['16 / 9','9 / 16','4 / 5','2 / 3','1 / 1'];
let seed=17;const rand=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
const collage=document.querySelector('.collage');
for (let column = 0; column < 10; column++) {
  const lane = document.createElement('div');
  lane.className = 'lane';
  lane.style.setProperty('--lane-offset', `${Math.round(rand() * 42 - 21)}px`);

  for (let row = 0; row < 15; row++) {
    const card = document.createElement('article');
    const extraMobileRow = row >= 10;
    card.className = 'card';
    card.classList.toggle('card--mobile-extra', extraMobileRow);
    card.style.cssText = `width:100%;aspect-ratio:${ratios[(column + row) % ratios.length]};--delay:${column * 40 + row * 45}ms`;
    const image = photos[(column * 2 + row) % photos.length];
    card.innerHTML = `<img src="${image}" alt="" loading="${extraMobileRow ? 'lazy' : 'eager'}">`;
    lane.append(card);
  }
  collage.append(lane);
}
[...collage.children].forEach(lane=>collage.append(lane.cloneNode(true)));
const lanes = [...collage.children];
const gridCards = [...collage.querySelectorAll('.card')];
const hero = document.querySelector('.animated-grid');
const allowGridExit = matchMedia('(prefers-reduced-motion: no-preference)');
const toggle = hero.querySelector('.motion-toggle');
const motionIcon = toggle.querySelector('.scribble-icon');
const motionLabel = toggle.querySelector('.motion-toggle__label');
let paused = false;
let gridVisible = false;
let driftFrame = 0;

function requestDrift() {
  if (!driftFrame && gridVisible && !paused && allowGridExit.matches && !hero.classList.contains('is-exiting')) {
    driftFrame = requestAnimationFrame(drift);
  }
}

function drift(now) {
  driftFrame = 0;
  if (!gridVisible || paused || !allowGridExit.matches || hero.classList.contains('is-exiting')) return;
  const time = now / 1000;
  lanes.forEach((lane, index) => {
    lane.style.setProperty('--drift-x', `${Math.sin(time * .22 + index * .72) * 12}px`);
    lane.style.setProperty('--drift-y', `${Math.cos(time * .31 + index * .72) * 18}px`);
  });
  requestDrift();
}

new IntersectionObserver(([entry]) => {
  gridVisible = entry.isIntersecting;
  requestDrift();
}).observe(hero);
allowGridExit.addEventListener('change', requestDrift);
toggle.addEventListener('click', () => {
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  motionIcon.classList.toggle('scribble-icon--play', paused);
  motionIcon.classList.toggle('scribble-icon--pause', !paused);
  motionLabel.textContent = paused ? 'Play motion' : 'Pause motion';
  requestDrift();
});
hero.addEventListener('pointermove', event => {
  if (paused || !allowGridExit.matches || event.pointerType === 'touch' || hero.classList.contains('is-exiting')) return;
  const bounds = hero.getBoundingClientRect();
  const progress = clampProgress((event.clientX - bounds.left) / bounds.width);
  document.documentElement.style.setProperty('--rail-x', `${-progress * bounds.width * 1.68}px`);
});
const centerCta=document.querySelector('.center-cta');if(centerCta)centerCta.addEventListener('click',e=>{e.preventDefault();document.querySelector('.outro').classList.add('show');setTimeout(()=>document.querySelector('.outro').classList.remove('show'),650)});
const taste = document.querySelector('.manifesto');
const chat = taste.querySelector('.taste-chat');
const tasteToken = chat.querySelector('.skill-token');
const tasteProfile = taste.querySelector('.taste-profile');
const profileBack = tasteProfile.querySelector('.taste-profile__back');
const clampProgress = progress => Math.max(0, Math.min(1, progress));
const root = document.documentElement;
let tasteDrag;

function openTasteProfile(direction = 1) {
  if (!tasteProfile.hidden) return;
  tasteProfile.style.setProperty('--taste-profile-entry', direction > 0 ? '46px' : '-46px');
  tasteToken.setAttribute('aria-expanded', 'true');
  tasteProfile.hidden = false;
  profileBack.focus({ preventScroll: true });
  chat.inert = true;
  chat.classList.add('is-profile-open');
}

function closeTasteProfile(restoreFocus = true) {
  if (tasteProfile.hidden) return;
  chat.inert = false;
  chat.classList.remove('is-profile-open');
  tasteToken.setAttribute('aria-expanded', 'false');
  if (restoreFocus) tasteToken.focus({ preventScroll: true });
  tasteProfile.hidden = true;
}

tasteToken.addEventListener('click', () => openTasteProfile());
tasteToken.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !event.isPrimary) return;
  tasteDrag = { x: event.clientX, y: event.clientY, id: event.pointerId };
  tasteToken.setPointerCapture(event.pointerId);
});
tasteToken.addEventListener('pointermove', event => {
  if (tasteDrag?.id !== event.pointerId) return;
  const dx = event.clientX - tasteDrag.x;
  const dy = event.clientY - tasteDrag.y;
  if (Math.abs(dx) > Math.abs(dy)) {
    tasteToken.style.setProperty('--taste-drag', `${Math.max(-68, Math.min(68, dx * .65))}px`);
  }
});

function resetTasteDrag(event) {
  if (tasteDrag?.id !== event.pointerId) return;
  tasteDrag = undefined;
  tasteToken.style.removeProperty('--taste-drag');
}

tasteToken.addEventListener('pointerup', event => {
  if (tasteDrag?.id !== event.pointerId) return;
  const dx = event.clientX - tasteDrag.x;
  const dy = event.clientY - tasteDrag.y;
  resetTasteDrag(event);
  if (Math.abs(dx) >= 28 && Math.abs(dx) > Math.abs(dy) * 1.2) openTasteProfile(dx);
});
tasteToken.addEventListener('lostpointercapture', resetTasteDrag);
profileBack.addEventListener('click', () => closeTasteProfile());
tasteProfile.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeTasteProfile();
});

function prepareGridExit(bounds) {
  const railLeft = collage.getBoundingClientRect().left;
  const middle = bounds.left + bounds.width / 2;
  const cards = gridCards.map(card => {
    const box = card.getBoundingClientRect();
    const goesLeft = (box.left + box.right) / 2 < middle;
    const distance = goesLeft ? box.right - bounds.left : bounds.right - box.left;
    const travel = Math.max(0, distance + 32) * (goesLeft ? -1 : 1);
    return { card, box, travel, delay: 0 };
  });

  const visible = cards.filter(({ box }) =>
    box.width > 0 && box.right > bounds.left && box.left < bounds.right &&
    box.bottom > 0 && box.top < Math.min(bounds.bottom, window.innerHeight)
  );
  visible.sort((a, b) => b.box.top - a.box.top);
  visible.forEach((entry, index) => {
    entry.delay = 220 * index / Math.max(1, visible.length - 1);
  });

  root.style.setProperty('--rail-x', `${railLeft - bounds.left}px`);
  cards.forEach(({ card, delay, travel }) => {
    card.style.setProperty('--card-exit-delay', `${delay}ms`);
    card.style.setProperty('--card-exit-travel', `${travel}px`);
  });
}

if (allowGridExit.matches && CSS.supports('position', 'sticky')) {
  const stage = hero.closest('.work-stage');
  const promptLength = chat.querySelector('.taste-chat__prompt').textContent.trim().length;
  const tasteAnchor = document.createElement('span');
  tasteAnchor.id = taste.id;
  tasteAnchor.className = 'work-stage__taste-anchor';
  tasteAnchor.setAttribute('aria-hidden', 'true');
  taste.removeAttribute('id');
  stage.prepend(tasteAnchor);
  root.classList.add('has-taste-handoff');

  const [first, , , , fifth] = lanes[0].children;
  const statementScrolls = .48;
  const chatScrolls = .54;
  let gridTravel = 0;
  let runway = 0;

  function showTaste() {
    prepareGridExit(hero.getBoundingClientRect());
    hero.classList.remove('is-returning');
    taste.classList.remove('is-hiding');
    hero.classList.add('is-exiting');
    taste.classList.add('is-revealing');
  }

  function showCards() {
    closeTasteProfile(false);
    hero.classList.remove('is-exiting');
    taste.classList.remove('is-revealing');
    hero.classList.add('is-returning');
    taste.classList.add('is-hiding');
    requestDrift();
  }

  function updateChat(distance) {
    const progress = (distance - runway) / hero.clientHeight - statementScrolls;
    const dock = clampProgress(progress / .25);
    const windowIn = clampProgress((progress - .02) / .21);
    const prompt = clampProgress((progress - .28) / .19);
    chat.style.setProperty('--taste-dock', dock);
    chat.style.setProperty('--chat-window', windowIn);
    chat.style.setProperty('--chat-prompt', Math.floor(prompt * promptLength) / promptLength);
    chat.classList.toggle('is-opening', windowIn > 0);
    chat.classList.toggle('is-ready', prompt === 1);
  }

  function updateStage() {
    const distance = -stage.getBoundingClientRect().top;
    collage.style.setProperty('--grid-scroll-y', `${-gridTravel * clampProgress(distance / runway)}px`);
    const showingTaste = hero.classList.contains('is-exiting');
    if (!showingTaste && distance >= runway - 1) showTaste();
    if (showingTaste && distance < runway - 6) showCards();
    updateChat(distance);
  }

  function measureRunway() {
    const viewport = hero.clientHeight;
    gridTravel = fifth.offsetTop + fifth.offsetHeight - first.offsetTop;
    runway = Math.min(gridTravel, viewport * .85);
    stage.style.setProperty('--grid-runway', `${runway}px`);
    stage.style.setProperty('--taste-runway', `${(statementScrolls + chatScrolls) * viewport}px`);
    updateStage();
  }

  window.addEventListener('scroll', updateStage, { passive: true });
  window.addEventListener('resize', measureRunway);
  measureRunway();
  if (location.hash === '#taste') tasteAnchor.scrollIntoView({ behavior: 'instant', block: 'start' });
}
