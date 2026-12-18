// Table feel: kindle embers rise, skyfall flashes and shakes the felt,
// eclipse dims the whole table. Pure DOM/CSS, no assets.
export function spawnKindleEmbers() {
  const felt = document.querySelector('.felt');
  if (!felt) return;
  for (let i = 0; i < 14; i++) {
    const e = document.createElement('span');
    e.className = 'ember';
    e.textContent = '✦';
    e.style.left = `${38 + Math.random() * 24}%`;
    e.style.animationDelay = `${i * 0.05}s`;
    felt.appendChild(e);
    setTimeout(() => e.remove(), 1600);
  }
}
export function flashSkyfall() {
  const felt = document.querySelector('.felt');
  if (!felt) return;
  felt.classList.remove('skyflash'); void felt.offsetWidth;
  felt.classList.add('skyflash');
  setTimeout(() => felt.classList.remove('skyflash'), 900);
}
export function dimForEclipse() {
  const felt = document.querySelector('.felt');
  if (!felt) return;
  felt.classList.remove('eclipsedim'); void felt.offsetWidth;
  felt.classList.add('eclipsedim');
  setTimeout(() => felt.classList.remove('eclipsedim'), 1400);
}
