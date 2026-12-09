(() => {
  const carousel = document.querySelector('.review-carousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('blockquote')];
  if (slides.length < 2) return;
  const track = carousel.querySelector('.review-slides');
  const toggle = carousel.querySelector('.review-toggle');
  let index = 0;
  let paused = false;
  let timer;
  const show = () => {
    slides.forEach((slide, n) => {
      slide.hidden = n !== index;
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', `${n + 1} de ${slides.length}`);
    });
    carousel.querySelector('.review-position').textContent = `${index + 1} / ${slides.length}`;
  };
  const schedule = () => {
    clearInterval(timer);
    toggle.textContent = paused ? 'Reproduzir' : 'Pausar';
    track.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (!paused && !document.hidden) {
      timer = setInterval(() => { index = (index + 1) % slides.length; show(); }, 3000);
    }
  };
  const move = (direction) => {
    schedule();
    index = (index + direction + slides.length) % slides.length;
    show();
  };
  carousel.querySelector('.review-prev').addEventListener('click', () => move(-1));
  carousel.querySelector('.review-next').addEventListener('click', () => move(1));
  toggle.addEventListener('click', () => { paused = !paused; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  carousel.classList.add('is-ready');
  carousel.querySelector('.review-controls').hidden = false;
  show();
  schedule();
})();
