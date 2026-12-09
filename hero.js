(() => {
  const hero = document.querySelector('.photo-hero');
  if (!hero) return;
  const scenes = [...hero.querySelectorAll('.hero-scene')];
  const caption = hero.querySelector('#hero-caption');
  const control = hero.querySelector('.hero-toggle');
  const labels = ['01 / No consultório', '02 / Atuação em hemodinâmica', '03 / Hospital Regional do Oeste'];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !motion.matches;
  let timer;
  function show(index) {
    current = (index + scenes.length) % scenes.length;
    scenes.forEach((scene, i) => scene.classList.toggle('is-active', i === current));
    caption.textContent = labels[current];
  }
  function schedule() {
    clearInterval(timer);
    control.textContent = playing ? 'Pausar' : 'Reproduzir';
    control.setAttribute('aria-label', playing ? 'Pausar troca de fotos' : 'Reproduzir troca de fotos');
    if (playing && !document.hidden) timer = setInterval(() => show(current + 1), 6000);
  }
  hero.querySelector('.hero-photo-controls').hidden = false;
  hero.querySelector('.hero-prev').addEventListener('click', () => { show(current - 1); schedule(); });
  hero.querySelector('.hero-next').addEventListener('click', () => { show(current + 1); schedule(); });
  control.addEventListener('click', () => { playing = !playing; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { playing = !motion.matches; schedule(); });
  schedule();
})();
