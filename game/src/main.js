// KINDLEFALL entry point: screens, clicks, keyboard, screenshot presets.
import { newDuel, playCard, attack, endTurn, legalTargets, mulligan } from './engine.js';
import { kindleBeast, unleashSkyfall } from './eclipse.js';
import { fuseBeasts } from './fusion.js';
import { RIVALS } from './cards.js';
import { spawnKindleEmbers, flashSkyfall, dimForEclipse } from './fx.js';
import { titleHtml, tableHtml, endHtml } from './render.js';
import { unlockAudio, sfx } from './audio.js';
import { cardById } from './cards.js';

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
let screen = 'title';
let mode = 'duel';
let rivalIndex = 3;
let vow = 'embers';
let state = null;
const ui = { selectedUid: null, banner: '' };

function render() {
  if (screen === 'title') app.innerHTML = titleHtml(mode, rivalIndex, vow);
  else if (screen === 'table') app.innerHTML = tableHtml(state, ui);
  else app.innerHTML = endHtml(state, state.winner === 'player');
}
function startDuel() {
  state = newDuel({ mode, rivalIndex, vow, seed: Number(params.get('seed') || 7) });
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
  else if (action === 'vow') { vow = el.dataset.index; render(); }
  else if (action === 'start') { sfx.play(); startDuel(); }
  else if (action === 'title') { screen = 'title'; render(); }
  else if (action === 'again') {
    if (state.winner === 'player' && (mode === 'gauntlet' || mode === 'endless')) rivalIndex = mode === 'endless' ? (rivalIndex + 1) % RIVALS.length : Math.min(RIVALS.length - 1, rivalIndex + 1);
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
    if (beast) {
      ui.selectedUid = ui.selectedUid === uid ? null : uid;
      const targets = legalTargets(state, beast);
      afterAction(ui.selectedUid
        ? (beast.ready
          ? `${beast.name} ready — strike a foe${targets.includes('hero') ? ' or the hero' : ' (Guard blocks!)'} · or 🔥 KINDLE it`
          : `${beast.name} is resting — 🔥 KINDLE it into a sky-lantern!`)
        : '');
    }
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
  } else if (action === 'kindle') {
    if (ui.selectedUid == null) { afterAction('Pick one of your beasts first, then KINDLE it.'); return; }
    const before = state.questsDone.size;
    const result = kindleBeast(state, ui.selectedUid);
    ui.selectedUid = null;
    if (result.ok) { sfx.kindle(); afterAction(`🔥 ${result.name} burns into a sky-lantern (${result.skyfire}/6) — its Skyform joins your hand!`); }
    else afterAction(result.why);
    if (result.ok) spawnKindleEmbers();
    if (state.questsDone.size > before) sfx.quest();
  } else if (action === 'fuse') {
    if (ui.selectedUid == null) { afterAction('Pick one of your beasts first, then FUSE it with a same-suit partner.'); return; }
    const before = state.questsDone.size;
    const result = fuseBeasts(state, ui.selectedUid);
    ui.selectedUid = null;
    if (result.ok) { sfx.kindle(); afterAction(`✦ FUSION! ${result.name} ${result.atk}/${result.hp} enters ready!`); }
    else afterAction(result.why);
    if (state.questsDone.size > before) sfx.quest();
  } else if (action === 'skyfall') {
    const result = unleashSkyfall(state);
    if (result.ok) { sfx.skyfall(); afterAction('☄ SKYFALL! 4 damage to every foe beast, 2 to the rival!'); }
    else afterAction(result.why);
    if (result.ok) flashSkyfall();
  } else if (action === 'mulligan') { mulligan(state); afterAction('Fresh hand dealt — good luck, Keeper!'); }
  else if (action === 'end') {
    ui.selectedUid = null;
    endTurn(state);
    afterAction(state.winner ? '' : `Turn ${state.turn} — ${state.player.energy} energy. Strike!`);
  }
});

document.addEventListener('keydown', (event) => {
  if (screen === 'title' && (event.key === 'Enter' || event.key === ' ')) startDuel();
  else if (screen === 'table' && (event.key === 'e' || event.key === 'E')) { endTurn(state); afterAction(''); }
  else if (screen === 'table' && (event.key === 'k' || event.key === 'K') && ui.selectedUid != null) {
    const r = kindleBeast(state, ui.selectedUid); ui.selectedUid = null;
    if (r.ok) sfx.kindle(); afterAction(r.ok ? `🔥 Kindled! Lanterns ${r.skyfire}/6` : r.why);
  }
  else if (screen === 'table' && (event.key === 'f' || event.key === 'F') && ui.selectedUid != null) {
    const r = fuseBeasts(state, ui.selectedUid); ui.selectedUid = null;
    if (r.ok) sfx.kindle(); afterAction(r.ok ? `✦ FUSION! ${r.name} ${r.atk}/${r.hp}` : r.why);
  }
  else if (screen === 'table' && (event.key === 's' || event.key === 'S')) {
    const r = unleashSkyfall(state); if (r.ok) sfx.skyfall(); afterAction(r.ok ? '☄ SKYFALL!' : r.why);
  }
  else if (screen === 'table' && /^[1-8]$/.test(event.key)) {
    const i = Number(event.key) - 1;
    if (state.player.hand[i]) { playCard(state, 'player', i); afterAction(''); }
  }
});

// Screenshot presets: ?shot=title|play|win|loss renders a rich real game state.
function preset(shot) {
  if (shot === 'title') { screen = 'title'; render(); return; }
  mode = 'duel'; rivalIndex = shot === 'play' ? 6 : 3;
  state = newDuel({ mode, rivalIndex, vow: 'embers', seed: 7 });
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
    state.foe.hand = ['grove-guardian', 'ash-viper', 'mirror-jelly', 'briar-dryad']; state.foe.energy = 20; state.foe.board = [];
    for (let i = 0; i < 4; i++) playCard(state, 'foe', 0);
    state.player.board = [];
    state.player.hand = ['sky:ember-djinn', 'venom-moth', 'lantern-warden', 'solar-dragon', 'cinder-rain'];
    state.player.energy = 20; state.player.maxEnergy = 10;
    playCard(state, 'player', 0); playCard(state, 'player', 0); playCard(state, 'player', 0);
    state.foe.hand = ['solar-dragon','elder-oak','tidal-wave','quake'];
    state.player.hand = ['sky:solar-dragon', 'cinder-rain', 'leviathan', 'deep-freeze', 'second-dawn'];
    state.player.energy = 7;
    state.player.board.forEach((b) => { b.ready = true; });
    state.turn = 6; state.combo = 2; state.attacksThisTurn = 2;
    state.foe.life = 14; state.player.life = 22;
    state.eclipse = 1; state.eclipsePhase = 2; state.skyfire = 6; state.kindled = 4;
    state.constellations = { flame: 1, leaf: 1, stone: 0, wave: 1 }; state.fusions = 1;
    state.fx = [{ text: '☄ SKYFALL READY! 🏮 6/6', cls: 'skyfall' }, { text: '✦ FUSION READY · COUNTER -11 KILL!', cls: 'fusion' }];
    state.questsDone = new Set(['first-blood','counter','synergy','guard-wall','big-hit','combo','venom','kindle','fusion','constellation']);
    ui.banner = '';
    const ready = state.player.board[0];
    ui.selectedUid = ready ? ready.uid : null;
    screen = 'table';
  } else if (shot === 'win') {
    state.foe.life = 0; state.winner = 'player'; state.player.life = 17;
    state.questsDone = new Set(['first-blood','counter','synergy','big-hit','spellcraft','champion','combo','venom','full-board','dusk','kindle']);
    state.kindled = 5; state.skyfalls = 1; state.turn = 9;
    screen = 'end';
  } else if (shot === 'loss') {
    state.player.life = 0; state.winner = 'foe';
    state.questsDone = new Set(['first-blood', 'counter', 'guard-wall']); state.kindled = 1; state.turn = 8;
    screen = 'end';
  }
  render();
}
if (params.get('shot')) { document.body.classList.add('shot'); preset(params.get('shot')); } else render();
