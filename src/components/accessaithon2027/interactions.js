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
