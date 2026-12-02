{
  const root = document.documentElement;

  if (root.classList.contains('has-frame-intro')) {
    const intro = document.querySelector('.frame-intro');
    const title = intro.querySelector('.frame-intro__word');
    const landing = title.querySelector('.frame-intro__landing');
    const target = document.querySelector('[data-frame-intro-target]');

    function textBounds(node) {
      const range = document.createRange();
      range.selectNode(node);
      return range.getBoundingClientRect();
    }

    function matchHeroWord() {
      title.style.setProperty('transform', 'none', 'important');
      const titleBox = title.getBoundingClientRect();
      const from = textBounds(landing.firstChild);
      const to = textBounds(target.firstChild);
      const scale = to.width / from.width;
      const originX = titleBox.left + titleBox.width / 2;
      const originY = titleBox.top + titleBox.height / 2;
      const x = to.left - originX - (from.left - originX) * scale;
      const y = (to.top + to.height / 2) - originY - (from.top + from.height / 2 - originY) * scale;
      title.style.removeProperty('transform');
      title.style.setProperty('--frame-landing-x', `${x}px`);
      title.style.setProperty('--frame-landing-y', `${y}px`);
      title.style.setProperty('--frame-landing-scale', scale);
    }

    function cleanUp() {
      window.removeEventListener('resize', matchHeroWord);
      window.removeEventListener('scroll', skipIntro);
    }

    function skipIntro() {
      root.classList.remove('has-frame-intro', 'frame-intro-playing');
      cleanUp();
    }

    intro.addEventListener('animationend', event => {
      if (event.target === intro) cleanUp();
    });
    matchHeroWord();
    root.classList.add('frame-intro-playing');
    window.addEventListener('resize', matchHeroWord);
    window.addEventListener('scroll', skipIntro, { passive: true, once: true });
  }
}
