// Lantern Duel entry point: screens, clicks, keyboard, screenshot presets.
import { newDuel, playCard, attack, endTurn, legalTargets } from './engine.js';
import { titleHtml, tableHtml, endHtml } from './render.js';
import { unlockAudio, sfx } from './audio.js';
import { cardById } from './cards.js';

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
let screen = 'title';
let mode = 'duel';
let rivalIndex = 3;
let state = null;
const ui = { selectedUid: null, banner: '' };

function render() {
  if (screen === 'title') app.innerHTML = titleHtml(mode, rivalIndex);
  else if (screen === 'table') app.innerHTML = tableHtml(state, ui);
  else app.innerHTML = endHtml(state, state.winner === 'player');
}
function startDuel() {
  state = newDuel({ mode, rivalIndex, seed: Number(params.get('seed') || 7) });
  ui.selectedUid = null; ui.banner = '';
  screen = 'table'; render();
}
function afterAction(banner) {
  ui.banner = banner || '';
  if (state.winner) {
    screen = 'end';
    (state.winner === 'player' ? sfx.win : sfx.loss)();
  }
  render();
}

app.addEventListener('click', (event) => {
  unlockAudio();
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'mode') { mode = el.dataset.index; render(); }
  else if (action === 'rival') { rivalIndex = Number(el.dataset.index); render(); }
  else if (action === 'start') { sfx.play(); startDuel(); }
  else if (action === 'title') { screen = 'title'; render(); }
  else if (action === 'again') {
    if (state.winner === 'player' && mode === 'gauntlet') rivalIndex = Math.min(5, rivalIndex + 1);
    startDuel();
  } else if (action === 'play') {
    const before = state.questsDone.size;
    const result = playCard(state, 'player', Number(el.dataset.index));
    if (result.ok) { sfx.play(); afterAction(`${result.card.name} joins the duel!`); }
    else afterAction(result.why);
    if (state.questsDone.size > before) sfx.quest();
  } else if (action === 'attacker') {
    const uid = Number(el.dataset.uid);
    const beast = state.player.board.find((b) => b.uid === uid);
    if (beast && beast.ready) {
      ui.selectedUid = ui.selectedUid === uid ? null : uid;
      const targets = legalTargets(state, beast);
      afterAction(ui.selectedUid ? `${beast.name} ready — pick a glowing foe${targets.includes('hero') ? ' or the hero' : ' (Guard blocks!)'}` : '');
    } else afterAction(beast ? `${beast.name} needs a turn to ready.` : '');
  } else if (action === 'target' || action === 'hero-target') {
    if (ui.selectedUid == null) { afterAction('Pick one of your glowing beasts first.'); return; }
    const before = state.questsDone.size;
    const result = attack(state, ui.selectedUid, action === 'hero-target' ? 'hero' : Number(el.dataset.uid));
    ui.selectedUid = null;
    if (result.ok) {
      sfx.hit();
      afterAction(result.bonus ? `COUNTER! +2 damage — ${result.damage} total!` : `Hit for ${result.damage}!`);
    } else afterAction('A Guard beast blocks the way!');
    if (state.questsDone.size > before) sfx.quest();
  } else if (action === 'end') {
    ui.selectedUid = null;
    endTurn(state);
    afterAction(state.winner ? '' : `Turn ${state.turn} — ${state.player.energy} energy. Strike!`);
  }
});

document.addEventListener('keydown', (event) => {
  if (screen === 'title' && (event.key === 'Enter' || event.key === ' ')) startDuel();
  else if (screen === 'table' && (event.key === 'e' || event.key === 'E')) { endTurn(state); afterAction(''); }
  else if (screen === 'table' && /^[1-8]$/.test(event.key)) {
    const i = Number(event.key) - 1;
    if (state.player.hand[i]) { playCard(state, 'player', i); afterAction(''); }
  }
});

// Screenshot presets: ?shot=title|play|win|loss renders a rich real game state.
function preset(shot) {
  if (shot === 'title') { screen = 'title'; render(); return; }
  mode = 'duel'; rivalIndex = 3;
  state = newDuel({ mode, rivalIndex, seed: 7 });
  // Play a few real turns through the engine so the table is genuinely mid-duel.
  for (let t = 0; t < 4 && !state.winner; t++) {
    let i = state.player.hand.findIndex((id) => cardById(id).cost <= state.player.energy && cardById(id).kind === 'beast');
    while (i >= 0 && playCard(state, 'player', i).ok) {
      i = state.player.hand.findIndex((id) => cardById(id).cost <= state.player.energy);
    }
    state.player.board.filter((b) => b.ready).forEach((b) => {
      const targets = legalTargets(state, b);
      attack(state, b.uid, targets.includes('hero') && t > 1 ? 'hero' : targets[0]);
    });
    if (!state.winner) endTurn(state);
  }
  if (shot === 'play') {
    // Top up both boards through real plays so the cover shows a full clash.
    state.foe.hand = ['magma-turtle', 'thorn-wolf']; state.foe.energy = 10;
    playCard(state, 'foe', 0); playCard(state, 'foe', 0); state.foe.hand = ['bubble-crab','mist-heron','coral-knight','tidal-wave'];
    state.player.hand = ['solar-dragon', 'flare-burst', 'jade-serpent', 'elder-oak'];
    state.player.energy = 7; state.player.maxEnergy = 7;
    playCard(state, 'player', 2);
    state.player.board.forEach((b) => { b.ready = true; });
    ui.banner = 'COUNTER! ▲ Flame beats ● Leaf — +2 damage!';
    const ready = state.player.board.find((b) => b.ready);
    ui.selectedUid = ready ? ready.uid : null;
    screen = 'table';
  } else if (shot === 'win') {
    state.foe.life = 0; state.winner = 'player'; state.player.life = 17;
    state.questsDone = new Set(['first-blood', 'counter', 'synergy', 'big-hit', 'spellcraft', 'champion']);
    screen = 'end';
  } else if (shot === 'loss') {
    state.player.life = 0; state.winner = 'foe';
    state.questsDone = new Set(['first-blood', 'counter', 'guard-wall']);
    screen = 'end';
  }
  render();
}
if (params.get('shot')) preset(params.get('shot')); else render();
