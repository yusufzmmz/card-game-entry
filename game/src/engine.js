// Duel engine: turns, energy, combat, suit counters, synergy, quests, rival AI.
import { CARDS, RIVALS, QUESTS, cardById, counterBonus } from './cards.js';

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
  return { uid: uid++, cardId: card.id, name: card.name, suit: card.suit, atk: card.atk,
    hp: card.hp, maxHp: card.hp, owner, ready: !!card.swift, guard: !!card.guard,
    thorns: card.thorns || 0, rekindle: !!card.rekindle, justPlayed: true };
}

export function newDuel({ mode = 'duel', rivalIndex = 0, seed = 7, playerLife = 30 } = {}) {
  const rng = makeRng(seed);
  const rival = RIVALS[Math.min(rivalIndex, RIVALS.length - 1)];
  const deckIds = CARDS.map((c) => c.id);
  const state = {
    mode, rival, rivalIndex, rng, turn: 1, phase: 'player', log: [],
    player: { life: playerLife, maxLife: 30, energy: 3, maxEnergy: 3, hand: [], deck: shuffled(deckIds, rng), board: [] },
    foe: { life: rival.life, maxLife: rival.life, energy: 3, maxEnergy: 3, hand: [], deck: shuffled(deckIds, rng), board: [] },
    questsDone: new Set(), spellsCast: 0, damageThisTurn: 0, winner: null, banner: '',
  };
  for (let i = 0; i < 5; i++) { drawCard(state, 'player'); drawCard(state, 'foe'); }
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
export function drawCard(state, who) {
  const side = state[who];
  if (!side.deck.length) side.deck = shuffled(CARDS.map((c) => c.id), state.rng);
  if (side.hand.length < 8) side.hand.push(side.deck.pop());
}
function completeQuest(state, id) {
  if (state.questsDone.has(id)) return;
  state.questsDone.add(id);
  const q = QUESTS.find((x) => x.id === id);
  say(state, `Quest complete: ${q.name} (${q.reward})`);
  if (id === 'first-blood' || id === 'spellcraft') state.player.energy += 1;
  if (id === 'counter' || id === 'big-hit') drawCard(state, 'player');
  if (id === 'guard-wall') state.player.life = Math.min(state.player.maxLife, state.player.life + 3);
  if (id === 'comeback') state.player.life = Math.min(state.player.maxLife, state.player.life + 4);
  if (id === 'synergy') state.player.board.forEach((b) => { b.atk += 1; });
}
function checkWin(state) {
  if (state.foe.life <= 0 && !state.winner) { state.winner = 'player'; completeQuest(state, 'champion'); }
  if (state.player.life <= 0 && !state.winner) state.winner = 'foe';
}
function hurtHero(state, who, amount, source) {
  state[who].life -= amount;
  if (who === 'foe' && source === 'player') {
    completeQuest(state, 'first-blood');
    state.damageThisTurn += amount;
    if (state.damageThisTurn >= 7) completeQuest(state, 'big-hit');
  }
  checkWin(state);
}
function hurtBeast(state, target, amount, source) {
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
  if (!card || card.cost > side.energy) return { ok: false, why: 'Not enough energy' };
  if (card.kind === 'beast' && side.board.length >= 4) return { ok: false, why: 'Board is full (4)' };
  side.energy -= card.cost;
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
  } else {
    say(state, `${who === 'player' ? 'You cast' : state.rival.name + ' casts'} ${card.name}!`);
    if (who === 'player') { state.spellsCast += 1; if (state.spellsCast >= 2) completeQuest(state, 'spellcraft'); }
    if (card.energy) side.energy += card.energy;
    if (card.draw) drawCard(state, who);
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
  if (targetUid === 'hero') {
    say(state, `${attacker.name} strikes ${state.rival.name} for ${attacker.atk}!`);
    hurtHero(state, 'foe', attacker.atk, 'player');
    return { ok: true, damage: attacker.atk, target: 'hero' };
  }
  const target = state.foe.board.find((b) => b.uid === targetUid);
  const bonus = counterBonus(attacker.suit, target.suit);
  const dealt = attacker.atk + bonus;
  say(state, `${attacker.name} hits ${target.name} for ${dealt}${bonus ? ' (counter +2!)' : ''}.`);
  if (bonus && dealt >= target.hp) completeQuest(state, 'counter');
  if (target.guard) completeQuest(state, 'guard-wall');
  hurtBeast(state, target, dealt, 'player');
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
    if (!target && state.rng() < 0.35 && state.player.board.length) {
      target = [...state.player.board].sort((a, b) => b.atk - a.atk)[0];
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
  state.foe.board.filter((b) => b.ready).forEach((b) => { if (!state.winner) foeAttack(state, b); });
  if (state.winner) return state;
  state.turn += 1;
  state.phase = 'player';
  state.damageThisTurn = 0;
  state.player.maxEnergy = Math.min(10, state.player.maxEnergy + 1);
  state.player.energy = state.player.maxEnergy;
  drawCard(state, 'player');
  state.player.board.forEach((b) => { b.ready = true; b.justPlayed = false; });
  state.foe.board.forEach((b) => { b.ready = true; b.justPlayed = false; });
  say(state, `Turn ${state.turn}: your lantern flares (${state.player.energy} energy).`);
  return state;
}
