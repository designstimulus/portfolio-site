const textTargets=document.querySelectorAll('.case-studies__eyebrow,.case-studies h2,.case-studies__intro');
textTargets.forEach((el,i)=>{el.classList.add('text-reveal');el.style.setProperty('--text-delay',`${i*110}ms`)});
const textObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');textObserver.unobserve(entry.target)}}),{threshold:.24});
textTargets.forEach(el=>textObserver.observe(el));

const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

document.querySelectorAll('.hero-word').forEach(word => {
  const heroSection = word.closest('.hero');
  const heroKicker = heroSection.querySelector('.hero-kicker');
  let x = 0;
  let y = 0;
  let drag;

  word.classList.add('is-draggable');
  word.tabIndex = 0;
  word.setAttribute('aria-description', 'Drag or use the arrow keys to move this word. Press Escape to reset it.');

  function moveWord(nextX, nextY) {
    const hero = heroSection.getBoundingClientRect();
    const bounds = word.getBoundingClientRect();
    const minX = Math.min(0, hero.left - bounds.left + x + 12);
    const maxX = Math.max(0, hero.right - bounds.right + x - 12);
    const minY = Math.min(0, heroKicker.getBoundingClientRect().bottom - bounds.top + y + 12);
    const maxY = Math.max(0, hero.top + hero.height * .8 - bounds.bottom + y - 12);

    x = Math.min(maxX, Math.max(minX, nextX));
    y = Math.min(maxY, Math.max(minY, nextY));
    word.style.setProperty('--word-x', `${x}px`);
    word.style.setProperty('--word-y', `${y}px`);
  }

  word.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0) return;

    drag = { id: event.pointerId, startX: event.clientX - x, startY: event.clientY - y };
    word.setPointerCapture(event.pointerId);
    word.classList.add('is-dragging');
  });

  word.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;

    moveWord(event.clientX - drag.startX, event.clientY - drag.startY);
  });

  word.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;

    drag = undefined;
    word.classList.remove('is-dragging');
  });

  word.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      moveWord(0, 0);
      return;
    }

    const direction = arrows[event.key];
    if (!direction) return;

    event.preventDefault();
    moveWord(x + direction[0] * 16, y + direction[1] * 16);
  });

  window.addEventListener('resize', () => moveWord(x, y));
});
