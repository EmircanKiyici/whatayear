const cards = [...document.querySelectorAll('.memory')];
const viewer = document.querySelector('#viewer');
const photo = document.querySelector('#large-photo');
let current = 0;

function showMemory(index) {
  current = (index + cards.length) % cards.length;
  const card = cards[current];
  const thumbnail = card.querySelector('img');
  photo.src = thumbnail.src;
  photo.alt = thumbnail.alt;
  document.querySelector('#viewer-title').textContent = card.querySelector('h3').textContent;
  document.querySelector('#viewer-caption').textContent = card.querySelector('p').textContent;
  document.querySelector('#position').textContent = `${current + 1} / ${cards.length}`;
  if (!viewer.open) viewer.showModal();
}

cards.forEach((card, index) => {
  card.querySelector('button').addEventListener('click', () => showMemory(index));
});
document.querySelector('#random').addEventListener('click', () => {
  const offset = 1 + Math.floor(Math.random() * (cards.length - 1));
  showMemory(current + offset);
});
document.querySelector('#prev').addEventListener('click', () => showMemory(current - 1));
document.querySelector('#next').addEventListener('click', () => showMemory(current + 1));
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showMemory(current - 1);
  if (event.key === 'ArrowRight') showMemory(current + 1);
});

const confetti = document.querySelector('#confetti');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let cleanup;
function celebrate() {
  const status = document.querySelector('#status');
  status.textContent = 'İlk ayımız kutlu olsun!';
  if (reducedMotion.matches) return;
  const colors = ['#e22a77', '#9543dc', '#147e5b', '#d48500', '#375ed0'];
  const pieces = Array.from({length: 65}, (_, index) => {
    const piece = document.createElement('span');
    piece.className = 'piece';
    piece.textContent = ['♥', '✷', '■'][index % 3];
    piece.style.setProperty('--color', colors[index % colors.length]);
    piece.style.setProperty('--x', `${Math.random() * 100}%`);
    piece.style.setProperty('--time', `${1.5 + Math.random() * 1.4}s`);
    piece.style.setProperty('--delay', `${Math.random() * .28}s`);
    piece.style.setProperty('--size', `${10 + Math.random() * 18}px`);
    piece.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
    return piece;
  });
  confetti.replaceChildren(...pieces);
  clearTimeout(cleanup);
  cleanup = setTimeout(() => confetti.replaceChildren(), 3300);
}
document.querySelector('#celebrate').addEventListener('click', celebrate);
document.querySelector('.letter').addEventListener('toggle', (event) => {
  if (event.target.open) celebrate();
});
