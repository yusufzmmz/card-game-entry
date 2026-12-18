// Duel engine: turns, energy, combat, suit counters, synergy, quests, rival AI,
// and the eclipse clock that eats the table unless beasts are kindled.
import { CARDS, RIVALS, QUESTS, RELICS, DUSK_EVENTS, cardById, counterBonus } from './cards.js';

let uid = 1;
export function makeRng(seed) {
  let s = (seed >>> 0) || 123456789;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function shuffled(ids, rng) {
  const a = [...ids];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function beast(card, owner) {
  return { uid: uid++, cardId: card.id, name: card.name, suit: card.suit, cost: card.cost, atk: card.atk,
    hp: card.hp, maxHp: card.hp, owner, ready: !!card.swift, guard: !!card.guard,
    thorns: card.thorns || 0, rekindle: !!card.rekindle, venom: !!card.venom,
    aegis: !!card.aegis, drain: !!card.drain, frozen: false, justPlayed: true };
}

export function newDuel({ mode = 'duel', rivalIndex = 0, seed = 7, playerLife = 30, vow = 'embers' } = {}) {
  const rng = makeRng(seed);
  const rival = RIVALS[Math.min(rivalIndex, RIVALS.length - 1)];
  const deckIds = CARDS.map((c) => c.id);
  const state = {
    mode, rival, rivalIndex, rng, turn: 1, phase: 'player', log: [],
    player: { life: playerLife, maxLife: 30, energy: 3, maxEnergy: 3, hand: [], deck: shuffled(deckIds, rng), board: [] },
    foe: { life: rival.life, maxLife: rival.life, energy: 3, maxEnergy: 3, hand: [], deck: shuffled(deckIds, rng), board: [] },
    questsDone: new Set(), spellsCast: 0, damageThisTurn: 0, winner: null, banner: '',
    relic: RELICS[rivalIndex % RELICS.length], combo: 0, attacksThisTurn: 0,
    fx: [], event: null, wave: rivalIndex + 1, freeSpell: rivalIndex % RELICS.length === 6,
    vow, eclipse: 4, eclipsePhase: 1, skyfire: 0, kindled: 0, skyfalls: 0, lanterns: [], heroThorns: 0,
    constellations: { flame: 0, leaf: 0, stone: 0, wave: 0 }, fusions: 0,
  };
  if (mode === 'draft') {
    const suitIds = CARDS.filter((c) => c.suit === rival.suit).map((c) => c.id);
    state.player.deck = shuffled([...suitIds, ...suitIds, ...deckIds], rng);
  }
  for (let i = 0; i < 5; i++) { drawCard(state, 'player'); drawCard(state, 'foe'); }
  if (state.relic.name === 'Ember Charm') state.player.energy += 1;
  if (state.relic.name === 'Dusk Bell') drawCard(state, 'player');
  if (state.relic.name === 'Heart of Glass') { state.player.maxLife += 6; state.player.life += 6; }
  if (vow === 'embers') state.skyfire = 2;
  if (vow === 'tides') { state.eclipse = 5; drawCard(state, 'player'); }
  if (vow === 'stone') { state.player.maxLife += 6; state.player.life += 6; state.heroThorns = 1; }
  if (vow === 'stars') state.constellations = { flame: 1, leaf: 1, stone: 1, wave: 1 };
  if (state.relic.name === 'Eclipse Hourglass') state.eclipse += 1;
  if (mode === 'starfall') { state.skyfire = Math.max(state.skyfire, 3); state.eclipse = 3; state.banner = 'STARFALL: 3 lanterns lit, eclipse in 3 — race the dark!'; }
  if (mode === 'puzzle') setupPuzzle(state);
  say(state, `${rival.name}: “${rival.taunt}”`);
  return state;
}

function setupPuzzle(state) {
  state.foe.life = 9; state.foe.maxLife = 30;
  state.player.hand = ['solar-dragon', 'flare-burst', 'ember-fox', 'wild-growth'];
  state.player.energy = 8; state.player.maxEnergy = 8;
  state.player.board = [beast(cardById('iron-boar'), 'player')];
  state.player.board[0].ready = true; state.player.board[0].justPlayed = false;
  state.foe.board = [beast(cardById('elder-oak'), 'foe')];
  state.banner = 'PUZZLE: deal 9 damage this turn!';
}

export function say(state, text) { state.log.unshift(text); state.log = state.log.slice(0, 6); }
export function addFx(state, text, cls = 'hit') { state.fx = [{ text, cls }, ...state.fx].slice(0, 4); }
export function forecast(state, attacker, target) {
  const bonus = target === 'hero' ? 0 : counterBonus(attacker.suit, target.suit) + (state.relic.name === 'Counter Lens' && counterBonus(attacker.suit, target.suit) ? 1 : 0);
  const comboBonus = state.attacksThisTurn >= 2 ? 2 : 0;
  const dealt = attacker.atk + bonus + comboBonus;
  const taken = target === 'hero' ? 0 : target.atk + counterBonus(target.suit, attacker.suit) + target.thorns;
  return { dealt, taken, bonus, kills: target !== 'hero' && (attacker.venom || dealt >= target.hp), dies: taken >= attacker.hp && !attacker.aegis };
}
export function drawCard(state, who) {
  const side = state[who];
  if (!side.deck.length) side.deck = shuffled(CARDS.map((c) => c.id), state.rng);
  if (side.hand.length < 8) side.hand.push(side.deck.pop());
}
export function completeQuest(state, id) {
  if (state.questsDone.has(id)) return;
  state.questsDone.add(id);
  const q = QUESTS.find((x) => x.id === id);
  say(state, `Quest complete: ${q.name} (${q.reward})`);
  if (id === 'first-blood' || id === 'spellcraft') state.player.energy += 1;
  if (id === 'counter' || id === 'big-hit') drawCard(state, 'player');
  if (id === 'guard-wall') state.player.life = Math.min(state.player.maxLife, state.player.life + 3);
  if (id === 'comeback') state.player.life = Math.min(state.player.maxLife, state.player.life + 4);
  if (id === 'synergy') state.player.board.forEach((b) => { b.atk += 1; });
  if (id === 'full-board' || id === 'combo') drawCard(state, 'player');
  if (id === 'dusk') state.player.life = Math.min(state.player.maxLife, state.player.life + 3);
  if (id === 'venom') state.player.energy += 1;
  if (id === 'kindle') state.skyfire = Math.min(6, state.skyfire + 1);
  if (id === 'fusion') drawCard(state, 'player');
  if (id === 'skyfall') state.player.life = Math.min(state.player.maxLife, state.player.life + 4);
  if (state.relic && state.relic.name === 'Gilded Wick') state.player.life = Math.min(state.player.maxLife, state.player.life + 1);
  addFx(state, `QUEST ✓ ${q.name}`, 'quest');
}
export function checkWin(state) {
  if (state.foe.life <= 0 && !state.winner) { state.winner = 'player'; completeQuest(state, 'champion'); }
  if (state.player.life <= 0 && !state.winner) state.winner = 'foe';
}
export function hurtHero(state, who, amount, source) {
  state[who].life -= amount;
  if (who === 'foe' && source === 'player') {
    completeQuest(state, 'first-blood');
    state.damageThisTurn += amount;
    if (state.damageThisTurn >= 7) completeQuest(state, 'big-hit');
  }
  checkWin(state);
}
export function hurtBeast(state, target, amount, source) {
  if (target.aegis && amount > 0) { target.aegis = false; say(state, `${target.name}'s Aegis shatters — no damage!`); addFx(state, 'AEGIS BLOCK!', 'block'); return; }
  target.hp -= amount;
  if (target.hp > 0) return;
  const side = state[target.owner];
  side.board = side.board.filter((b) => b.uid !== target.uid);
  say(state, `${target.name} shatters into sparks.`);
  if (target.rekindle) {
    const pup = beast(cardById('ember-fox'), target.owner);
    pup.name = 'Rekindled Pup'; pup.atk = 2; pup.hp = 2; pup.maxHp = 2;
    side.board.push(pup); say(state, 'It rekindles as a 2/2 pup!');
  }
  if (source === 'player' && target.owner === 'foe' && state.player.life <= 10) completeQuest(state, 'comeback');
}

export function synergyBonus(state, who, suit) {
  return state[who].board.filter((b) => b.suit === suit).length >= 2 ? 1 : 0;
}

export function playCard(state, who, handIndex) {
  const side = state[who];
  const card = cardById(side.hand[handIndex]);
  const freeSpell = who === 'player' && card.kind === 'spell' && state.freeSpell;
  if (!card || (!freeSpell && card.cost > side.energy)) return { ok: false, why: 'Not enough energy' };
  if (card.kind === 'beast' && side.board.length >= 4) return { ok: false, why: 'Board is full (4)' };
  if (freeSpell) state.freeSpell = false; else side.energy -= card.cost;
  side.hand.splice(handIndex, 1);
  const foeWho = who === 'player' ? 'foe' : 'player';
  if (card.kind === 'beast') {
    const b = beast(card, who);
    b.atk += synergyBonus(state, who, card.suit);
    side.board.push(b);
    say(state, `${who === 'player' ? 'You play' : state.rival.name + ' plays'} ${card.name} (${b.atk}/${b.hp}).`);
    if (who === 'player' && side.board.filter((x) => x.suit === card.suit).length >= 3) completeQuest(state, 'synergy');
    if (card.heal) side.life = Math.min(side.maxLife, side.life + card.heal);
    if (card.draw) drawCard(state, who);
    if (card.bloom) side.board.forEach((x) => { if (x.uid !== b.uid) { x.atk += 1; x.hp += 1; x.maxHp += 1; } });
    if (card.roar) [...state[foeWho].board].forEach((t) => hurtBeast(state, t, card.roar, who));
    if (card.rally) side.board.forEach((x) => { x.atk += card.rally; });
    if (card.echo && side.board.length < 4) { const twin = beast(cardById('pebble-golem'), who); twin.name = 'Echo Twin'; twin.atk = 2; twin.hp = 2; twin.maxHp = 2; side.board.push(twin); }
    if (card.freezeOne && state[foeWho].board.length) { const t = [...state[foeWho].board].sort((a,b)=>b.atk-a.atk)[0]; t.frozen = true; t.ready = false; say(state, `${t.name} is frozen!`); }
    if (who === 'player' && side.board.length >= 4) completeQuest(state, 'full-board');
  } else {
    say(state, `${who === 'player' ? 'You cast' : state.rival.name + ' casts'} ${card.name}!`);
    if (who === 'player') { state.spellsCast += 1; if (state.spellsCast >= 2) completeQuest(state, 'spellcraft'); }
    if (card.energy) side.energy += card.energy;
    if (card.heal) side.life = Math.min(side.maxLife, side.life + card.heal);
    if (card.freezeAll) state[foeWho].board.forEach((t) => { t.frozen = true; t.ready = false; });
    if (card.aegisAll) side.board.forEach((x) => { x.aegis = true; });
    if (card.draw) for (let i = 0; i < card.draw; i++) drawCard(state, who);
    if (card.damageAll) [...state[foeWho].board].forEach((t) => hurtBeast(state, t, card.damageAll, who));
    if (card.damage) {
      const guards = state[foeWho].board.filter((b) => b.guard);
      if (guards.length) hurtBeast(state, guards[0], card.damage, who);
      else hurtHero(state, foeWho, card.damage, who);
    }
  }
  checkWin(state);
  return { ok: true, card };
}

export function legalTargets(state, attacker) {
  const foeBoard = state.foe.board;
  const guards = foeBoard.filter((b) => b.guard);
  return guards.length ? guards.map((b) => b.uid) : [...foeBoard.map((b) => b.uid), 'hero'];
}

export function attack(state, attackerUid, targetUid) {
  const attacker = state.player.board.find((b) => b.uid === attackerUid);
  if (!attacker || !attacker.ready || state.winner) return { ok: false };
  if (!legalTargets(state, attacker).includes(targetUid)) {
    say(state, 'A Guard beast blocks the way!');
    return { ok: false, why: 'guard' };
  }
  attacker.ready = false;
  state.attacksThisTurn += 1; state.combo = state.attacksThisTurn;
  const comboBonus = state.attacksThisTurn >= 3 ? 2 : 0;
  if (state.attacksThisTurn >= 3) completeQuest(state, 'combo');
  if (targetUid === 'hero') {
    const dealt = attacker.atk + comboBonus;
    say(state, `${attacker.name} strikes ${state.rival.name} for ${dealt}!`);
    addFx(state, `-${dealt} ♥`, 'hit');
    if (attacker.drain) state.player.life = Math.min(state.player.maxLife, state.player.life + dealt);
    hurtHero(state, 'foe', dealt, 'player');
    return { ok: true, damage: dealt, target: 'hero' };
  }
  const target = state.foe.board.find((b) => b.uid === targetUid);
  const f = forecast(state, attacker, target);
  const bonus = f.bonus;
  const dealt = f.dealt;
  say(state, `${attacker.name} hits ${target.name} for ${dealt}${bonus ? ' (counter +2!)' : ''}.`);
  if (bonus && dealt >= target.hp) completeQuest(state, 'counter');
  if (target.guard) completeQuest(state, 'guard-wall');
  addFx(state, bonus ? `COUNTER +${bonus} · -${dealt}` : `-${dealt}`, bonus ? 'counter' : 'hit');
  if (attacker.drain) state.player.life = Math.min(state.player.maxLife, state.player.life + dealt);
  const wasAlive = state.foe.board.includes(target);
  hurtBeast(state, target, dealt, 'player');
  if (attacker.venom && wasAlive && state.foe.board.includes(target)) {
    target.hp = 0; hurtBeast(state, target, 0, 'player'); completeQuest(state, 'venom'); addFx(state, 'VENOM!', 'venom');
  }
  hurtBeast(state, attacker, target.atk + counterBonus(target.suit, attacker.suit) + target.thorns, 'foe');
  checkWin(state);
  return { ok: true, damage: dealt, bonus };
}

function foeAttack(state, attacker) {
  const guards = state.player.board.filter((b) => b.guard);
  let target = null;
  if (guards.length) target = guards[0];
  else {
    const killable = state.player.board.filter((b) => b.hp <= attacker.atk + counterBonus(attacker.suit, b.suit));
    target = killable.sort((a, b) => b.atk - a.atk)[0] || null;
    if (!target && state.player.board.length && state.rng() < 0.65) {
      // Trade into the scariest beast it can survive or nearly kill.
      target = [...state.player.board].sort((a, b) => (b.atk - b.hp * 0.3) - (a.atk - a.hp * 0.3))[0];
    }
  }
  attacker.ready = false;
  if (!target) {
    say(state, `${attacker.name} strikes you for ${attacker.atk}!`);
    hurtHero(state, 'player', attacker.atk, 'foe');
    return;
  }
  const dealt = attacker.atk + counterBonus(attacker.suit, target.suit);
  say(state, `${attacker.name} hits your ${target.name} for ${dealt}.`);
  hurtBeast(state, target, dealt, 'foe');
  hurtBeast(state, attacker, target.atk + counterBonus(target.suit, attacker.suit) + target.thorns, 'player');
}

export function mulligan(state) {
  state.player.deck = shuffled([...state.player.deck, ...state.player.hand], state.rng);
  state.player.hand = [];
  for (let i = 0; i < 5; i++) drawCard(state, 'player');
  say(state, 'You shuffle your opening hand back and redraw.');
  return state;
}
function rivalPower(state) {
  if (state.turn % 3 !== 0 || state.winner) return;
  const suit = state.rival.suit;
  say(state, `${state.rival.name} uses ${state.rival.power}!`);
  addFx(state, state.rival.power.toUpperCase(), 'power');
  if (suit === 'flame') hurtHero(state, 'player', state.rival.skill >= 5 ? 2 : 1, 'foe');
  else if (suit === 'leaf' || suit === 'stone') state.foe.life = Math.min(state.foe.maxLife, state.foe.life + 2);
  else if (state.player.board.length) { const t = [...state.player.board].sort((a,b)=>b.atk-a.atk)[0]; t.frozen = true; t.ready = false; }
  else drawCard(state, 'foe');
}
function duskEvent(state) {
  if (state.turn % 3 !== 0 || state.winner) return;
  const ev = DUSK_EVENTS[Math.floor(state.rng() * DUSK_EVENTS.length)];
  state.event = ev; state.banner = `${ev.name}: ${ev.text}`;
  say(state, `Dusk event — ${ev.name}: ${ev.text}.`);
  addFx(state, ev.name, 'event');
  if (ev.id === 'ember-rain') [...state.player.board, ...state.foe.board].forEach((b) => hurtBeast(state, b, 1, 'event'));
  if (ev.id === 'moonlit') { drawCard(state, 'player'); drawCard(state, 'foe'); }
  if (ev.id === 'festival') { state.player.life = Math.min(state.player.maxLife, state.player.life + 3); state.foe.life = Math.min(state.foe.maxLife, state.foe.life + 3); }
  if (ev.id === 'surge') { state.player.energy += 2; state.foe.energy += 2; }
  if (ev.id === 'gust') [...state.player.board, ...state.foe.board].forEach((b) => { b.atk += 1; });
  if (ev.id === 'eclipse') [...state.player.board, ...state.foe.board].forEach((b) => { b.frozen = true; b.ready = false; });
  if (ev.id === 'star-shower') { drawCard(state,'player'); drawCard(state,'player'); drawCard(state,'foe'); drawCard(state,'foe'); }
  if (ev.id === 'fusion-flare') [...state.player.board, ...state.foe.board].forEach((b) => { b.aegis = true; });
  if (ev.id === 'lantern-fair') state.skyfire = Math.min(6, state.skyfire + 1);
}
export function tickEclipse(state) {
  if (state.winner) return;
  state.eclipse -= 1;
  if (state.eclipse > 0) {
    if (state.eclipse === 1) { state.banner = '🌑 ECLIPSE FALLS NEXT TURN — kindle a beast or lose the light!'; addFx(state, '🌑 ECLIPSE IN 1!', 'eclipse'); }
    return;
  }
  // The dark arrives: every beast freezes and both heroes shiver.
  const dmg = 2 + state.eclipsePhase;
  state.banner = `🌑 THE ECLIPSE FALLS (phase ${state.eclipsePhase}) — all beasts freeze, both heroes take ${dmg}!`;
  addFx(state, '🌑 ECLIPSE FALLS!', 'eclipse');
  say(state, `The eclipse falls, phase ${state.eclipsePhase}! All beasts freeze; both heroes take ${dmg}.`);
  [...state.player.board, ...state.foe.board].forEach((b) => { b.frozen = true; b.ready = false; });
  state.player.life -= dmg; state.foe.life -= dmg;
  state.eclipsePhase = Math.min(3, state.eclipsePhase + 1);
  state.eclipse = 4;
  checkWin(state);
}
export function endTurn(state) {
  if (state.winner) return state;
  state.phase = 'foe';
  state.foe.maxEnergy = Math.min(10, state.foe.maxEnergy + (state.turn > 1 ? 1 : 0));
  state.foe.energy = state.foe.maxEnergy;
  drawCard(state, 'foe');
  // Rival plays its best affordable cards, favouring its own suit.
  let guard = 0;
  while (guard++ < 6) {
    const options = state.foe.hand.map((id, i) => ({ card: cardById(id), i }))
      .filter((o) => o.card.cost <= state.foe.energy && (o.card.kind === 'spell' || state.foe.board.length < 4))
      .sort((a, b) => (b.card.cost + (b.card.suit === state.rival.suit ? 1 : 0)) - (a.card.cost + (a.card.suit === state.rival.suit ? 1 : 0)));
    if (!options.length) break;
    if (!playCard(state, 'foe', options[0].i).ok) break;
    if (state.winner) return state;
  }
  rivalPower(state);
  if (state.eclipse <= 2 && state.foe.board.length >= 2 && !state.winner) {
    const weak = [...state.foe.board].sort((a, b) => a.atk + a.hp - (b.atk + b.hp))[0];
    state.foe.board = state.foe.board.filter((b) => b.uid !== weak.uid);
    state.eclipse = Math.min(5, state.eclipse + 1);
    if (state.foe.hand.length < 8) state.foe.hand.push('sky:' + weak.cardId.replace(/^sky:/, ''));
    say(state, `${state.rival.name} kindles ${weak.name} to hold back the eclipse!`);
    addFx(state, '🔥 RIVAL KINDLES!', 'kindle');
  }
  state.foe.board.filter((b) => b.ready && !b.frozen).forEach((b) => { if (!state.winner) foeAttack(state, b); });
  if (state.winner) return state;
  state.turn += 1;
  state.phase = 'player';
  state.damageThisTurn = 0; state.attacksThisTurn = 0; state.combo = 0;
  if (state.turn >= 6) completeQuest(state, 'dusk');
  if (state.relic.name === 'Moon Vial') state.player.life = Math.min(state.player.maxLife, state.player.life + 2);
  state.player.maxEnergy = Math.min(10, state.player.maxEnergy + 1);
  state.player.energy = state.player.maxEnergy;
  drawCard(state, 'player');
  state.player.board.forEach((b) => { b.ready = !b.frozen; b.frozen = false; b.justPlayed = false; });
  state.foe.board.forEach((b) => { b.ready = !b.frozen; b.frozen = false; b.justPlayed = false; });
  duskEvent(state);
  tickEclipse(state);
  say(state, `Turn ${state.turn}: your lantern flares (${state.player.energy} energy). Eclipse in ${state.eclipse}.`);
  return state;
}
