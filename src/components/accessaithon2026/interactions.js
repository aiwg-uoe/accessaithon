const menu = document.querySelector('#mobile-menu');
const toggle = document.querySelector('#menu-toggle');
function setMenu(open) {
  menu.hidden = !open;
  toggle.textContent = open ? '✕' : '☰';
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', () => setMenu(false));

for (const button of document.querySelectorAll('[data-mode]')) {
  button.addEventListener('click', () => {
    const active = document.documentElement.classList.toggle(button.dataset.mode);
    button.setAttribute('aria-pressed', String(active));
  });
}

for (const card of document.querySelectorAll('[data-story]')) {
  const dialog = document.getElementById('story-' + card.dataset.story);
  const video = dialog.querySelector('iframe');
  function open() {
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    if (video) video.src = video.dataset.src;
  }
  card.addEventListener('click', open);
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    video?.removeAttribute('src');
    document.body.style.overflow = '';
    card.focus();
  });
}

const photos = document.getElementById('event-photos');
for (const button of document.querySelectorAll('[data-scroll]')) {
  button.addEventListener('click', () => {
    const step = photos.firstElementChild.offsetWidth + parseFloat(getComputedStyle(photos).columnGap);
    photos.scrollBy({ left: button.dataset.scroll === 'left' ? -step : step, behavior: 'smooth' });
  });
}

for (const countdown of document.querySelectorAll('[data-countdown]')) {
  const deadline = Date.parse(countdown.dataset.countdown);
  function update() {
    const seconds = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60, seconds % 60];
    Array.from(countdown.children).forEach((box, index) => {
      box.firstElementChild.textContent = String(values[index]).padStart(2, '0');
    });
    if (seconds > 0) window.setTimeout(update, 1000);
  }
  update();
}
