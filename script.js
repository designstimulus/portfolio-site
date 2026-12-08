const photos = [
  // Tiles are arranged left to right across seven lanes.
  ['assets/selected-work/gotham-billboard.webp', 1.778],
  ['assets/video/what-the-fonts/introduce-the-tool.webp', 1],
  ['assets/video/monotype-motion/ui-focus.jpg', 16 / 9, 'assets/video/monotype-motion/ui-focus.mp4'],
  ['assets/home-grid/monotype-saas/typetester-ai.webp', 16 / 9, 'assets/home-grid/monotype-saas/typetester-ai.mp4'],
  ['assets/home-grid/monotype-saas/monotype-connect-pro.webp', 16 / 9, 'assets/home-grid/monotype-saas/monotype-connect-pro.mp4'],
  ['assets/home-grid/monotype-connect-graphic-rights.webp', 16 / 9],
  ['assets/selected-work/creative-characters-title.webp', 1, 'assets/video/creative-characters-opener.mp4'],

  ['assets/selected-work/accessibility-webinar.webp', 1],
  ['assets/selected-work/graffica-marca.webp', 0.754],
  ['assets/home-grid/calling-all-type-billboard.webp', 1.8],
  ['assets/home-grid/monotype-saas/monotype-enterprise-connector.webp', 2, 'assets/home-grid/monotype-saas/monotype-enterprise-connector.mp4'],
  ['assets/video/what-the-fonts/see-the-matches.webp', 1],
  ['assets/home-grid/monotype-more-choice.webp', 16 / 9],
  ['assets/video/what-the-fonts/upload-a-photo.webp', 1],

  ['assets/selected-work/gotham-poster-wall.webp', 1.778],
  ['assets/selected-work/french-market-ad.webp', 1],
  ['assets/home-grid/monotype-saas/find-fonts-faster.webp', 16 / 9, 'assets/home-grid/monotype-saas/find-fonts-faster.mp4'],
  ['assets/home-grid/monotype-saas/font-licensing.webp', 16 / 9, 'assets/home-grid/monotype-saas/font-licensing.mp4'],
  ['assets/home-grid/vextor-watch-dial.webp', 1.25],
  ['assets/selected-work/gotham-t-shirt.webp', 1.778],
  ['assets/video/monotype-motion/word-reveal.jpg', 1, 'assets/video/monotype-motion/word-reveal.mp4'],

  ['assets/video/what-the-fonts/inspect-a-match.webp', 1],
  ['assets/home-grid/monotype-collaborate-deliver.webp', 16 / 9],
  ['assets/home-grid/winter-cabin-motion.webp', 1, 'assets/home-grid/winter-cabin-motion.mp4'],
  ['assets/home-grid/monotype-saas/monotype-design-teams.webp', 16 / 9, 'assets/home-grid/monotype-saas/monotype-design-teams.mp4'],
  ['assets/home-grid/monotype-saas/font-pairing-square.webp', 1, 'assets/home-grid/monotype-saas/font-pairing-square.mp4'],
  ['assets/home-grid/idea-improvisation-theatre.webp', 1.8],
  ['assets/home-grid/vextor-technical-visuals.webp', 1.8],

  ['assets/selected-work/graffica-type.webp', 0.754],
  ['assets/selected-work/gotham-street-signs.webp', 1.778],
  ['assets/selected-work/webinar-banner.webp', 1.8],
  ['assets/selected-work/gotham-at-night.webp', 1.8],
  ['assets/home-grid/tall-small-type-posters.webp', 1.8],
  ['assets/home-grid/ad-post-07.webp', 1],
  ['assets/home-grid/monotype-saas/font-pairing-wide.webp', 16 / 9, 'assets/home-grid/monotype-saas/font-pairing-wide.mp4'],

  ['assets/video/monotype-motion/artwork.jpg', 16 / 9, 'assets/video/monotype-motion/artwork.mp4'],
  ['assets/home-grid/ad-post-11.webp', 1],
  ['assets/home-grid/monotype-saas/type-potential.webp', 16 / 9, 'assets/home-grid/monotype-saas/type-potential.mp4'],
  ['assets/home-grid/monotype-blue-cap.webp', 1.8],
  ['assets/home-grid/vextor-watch-movement.webp', 1.25],
  ['assets/home-grid/idea-my-colorful-world.webp', 1.8],
  ['assets/home-grid/font-family-notebook.webp', 1.8],

  ['assets/home-grid/monotype-graphic-rights-keychain.webp', 16 / 9],
  ['assets/home-grid/helvet-display.webp', 1.333],
  ['assets/home-grid/monotype-creative-advantage-cap.webp', 16 / 9],
  ['assets/home-grid/gotham-04-06.webp', 0.8],
  ['assets/home-grid/object-brand-board.webp', 1.5],
  ['assets/home-grid/playhaus-hero.webp', 16 / 9],
  ['assets/home-grid/monotype-fonts-smartwatch.webp', 16 / 9],

  ['assets/home-grid/playhaus-2.webp', 0.645],
  ['assets/home-grid/vextor-watch-lifestyle.webp', 1.25],
  ['assets/home-grid/monotype-creative-advantage-unboxing.webp', 16 / 9],
  ['assets/home-grid/vextor-watch-strap.webp', 1.5],
  ['assets/home-grid/open-house-flyer-03.webp', 1],
  ['assets/selected-work/after-school/flyer-covers/storytellers-huddle.webp', 1],
  ['assets/home-grid/ad-post-06-copy-5.webp', 1],

  ['assets/home-grid/vextor-box-and-watch.webp', 1.25],
  ['assets/home-grid/vextor-identity.webp', 1.5],
  ['assets/home-grid/gotham-04-02.webp', 0.8],
  ['assets/home-grid/ad-post-12.webp', 1],
  ['assets/home-grid/vextor-campaign-board.webp', 1.5],
];
let seed = 17;
const rand = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};
const collage = document.querySelector('.collage');

function updateGridMediaFit(media) {
  const sourceWidth = media.naturalWidth ?? media.videoWidth;
  const sourceHeight = media.naturalHeight ?? media.videoHeight;
  const { clientWidth, clientHeight } = media;
  const fittedWidth = sourceHeight ? clientHeight * sourceWidth / sourceHeight : clientWidth;
  const hasSideSpace = clientHeight > 0 && fittedWidth < clientWidth - 1;
  media.classList.toggle('has-side-space', hasSideSpace);
}

const gridMediaSizes = new ResizeObserver(entries => {
  for (const { target } of entries) updateGridMediaFit(target);
});

const gridImages = new IntersectionObserver((entries, observer) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    target.src = target.dataset.src;
    observer.unobserve(target);
  }
}, { rootMargin: '100px 0px' });

const columnCount = 7;
for (let column = 0; column < columnCount; column++) {
  const lane = document.createElement('div');
  lane.className = 'lane';
  lane.style.setProperty('--lane-offset', `${Math.round(rand() * 42 - 21)}px`);

  for (let index = column; index < photos.length; index += columnCount) {
    const [imagePath, ratio, videoPath] = photos[index];
    const row = Math.floor(index / columnCount);
    const card = document.createElement('article');
    card.className = 'card';
    card.style.aspectRatio = ratio;
    card.style.setProperty('--delay', `${column * 40 + row * 45}ms`);

    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.dataset.src = imagePath;
    image.addEventListener('load', () => updateGridMediaFit(image));
    card.append(image);
    gridImages.observe(image);
    gridMediaSizes.observe(image);

    if (videoPath) {
      const clip = document.createElement('video');
      clip.muted = true;
      clip.loop = true;
      clip.playsInline = true;
      clip.preload = 'none';
      clip.dataset.src = videoPath;
      clip.addEventListener('loadedmetadata', () => updateGridMediaFit(clip));
      clip.addEventListener('playing', () => clip.classList.add('has-playing-video'));
      for (const event of ['pause', 'waiting', 'error', 'emptied']) {
        clip.addEventListener(event, () => clip.classList.remove('has-playing-video'));
      }
      card.append(clip);
      gridMediaSizes.observe(clip);
    }
    lane.append(card);
  }
  collage.append(lane);
}
const lanes = [...collage.children];
const gridCards = [...collage.querySelectorAll('.card')];
const gridClips = [...collage.querySelectorAll('video')];
const visibleGridClips = new Set();
const hero = document.querySelector('.animated-grid');
const allowGridExit = matchMedia('(prefers-reduced-motion: no-preference)');
const toggle = hero.querySelector('.motion-toggle');
const motionIcon = toggle.querySelector('.scribble-icon');
const motionLabel = toggle.querySelector('.motion-toggle__label');
let paused = false;
let gridVisible = false;
let gridReadyForVideo = false;
let driftFrame = 0;
let pendingClipStart = 0;
const maxPlayingClips = 2;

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

function syncGridClips() {
  clearTimeout(pendingClipStart);
  const canPlay = gridReadyForVideo && !document.hidden && !paused &&
    allowGridExit.matches && !hero.classList.contains('is-exiting');
  const playing = canPlay ? [...visibleGridClips].slice(0, maxPlayingClips) : [];
  for (const clip of gridClips) {
    if (!playing.includes(clip) && !clip.paused) clip.pause();
  }
  const clipsToStart = playing.filter(clip => clip.paused);
  if (!clipsToStart.length) return;

  // Let scrolling settle before fetching newly visible video.
  pendingClipStart = setTimeout(() => {
    for (const clip of clipsToStart) {
      if (!clip.hasAttribute('src')) clip.src = clip.dataset.src;
      clip.play().catch(() => {});
    }
  }, 180);
}

const clipVisibility = .6;
const clipObserver = new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) {
    if (intersectionRatio >= clipVisibility) visibleGridClips.add(target);
    else visibleGridClips.delete(target);
  }
  syncGridClips();
}, { threshold: clipVisibility });
gridClips.forEach(clip => clipObserver.observe(clip));

const gridVideoVisibility = .55;
new IntersectionObserver(([entry]) => {
  gridVisible = entry.isIntersecting;
  gridReadyForVideo = entry.intersectionRatio >= gridVideoVisibility;
  requestDrift();
  syncGridClips();
}, { threshold: [0, gridVideoVisibility] }).observe(hero);
document.addEventListener('visibilitychange', syncGridClips);
allowGridExit.addEventListener('change', () => {
  requestDrift();
  syncGridClips();
});
toggle.addEventListener('click', () => {
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  motionIcon.classList.toggle('scribble-icon--play', paused);
  motionIcon.classList.toggle('scribble-icon--pause', !paused);
  motionLabel.textContent = paused ? 'Play motion' : 'Pause motion';
  requestDrift();
  syncGridClips();
});
hero.addEventListener('pointermove', event => {
  if (paused || !allowGridExit.matches || event.pointerType === 'touch' || hero.classList.contains('is-exiting')) return;
  const bounds = hero.getBoundingClientRect();
  const progress = clampProgress((event.clientX - bounds.left) / bounds.width);
  const travel = Math.max(0, collage.offsetWidth - bounds.width);
  document.documentElement.style.setProperty('--rail-x', `${-progress * travel}px`);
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
    syncGridClips();
    taste.classList.add('is-revealing');
  }

  function showCards() {
    closeTasteProfile(false);
    hero.classList.remove('is-exiting');
    taste.classList.remove('is-revealing');
    hero.classList.add('is-returning');
    taste.classList.add('is-hiding');
    requestDrift();
    syncGridClips();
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
    const fiveCardHeight = fifth.offsetTop + fifth.offsetHeight - first.offsetTop;
    const shortestLane = Math.min(...lanes.map(lane => {
      const last = lane.lastElementChild;
      return last.offsetTop + last.offsetHeight;
    }));
    gridTravel = Math.min(fiveCardHeight, Math.max(0, shortestLane - viewport));
    runway = Math.min(fiveCardHeight, viewport * .85);
    stage.style.setProperty('--grid-runway', `${runway}px`);
    stage.style.setProperty('--taste-runway', `${(statementScrolls + chatScrolls) * viewport}px`);
    updateStage();
  }

  window.addEventListener('scroll', updateStage, { passive: true });
  window.addEventListener('resize', measureRunway);
  measureRunway();
  if (location.hash === '#taste') tasteAnchor.scrollIntoView({ behavior: 'instant', block: 'start' });
}
