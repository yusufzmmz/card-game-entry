// Fusion + constellations: two same-suit beasts become one named Fusion form;
// kindling lights suit stars, and two stars complete a constellation reward.
import { FUSIONS, CONSTELLATIONS } from './cards.js';
import { say, addFx, completeQuest, drawCard } from './engine.js';

export function fusionFor(suit, totalCost) {
  const pool = FUSIONS.filter((f) => f.suit === suit).sort((a, b) => a.cost - b.cost);
  return totalCost >= 8 ? pool[2] : totalCost >= 6 ? pool[1] : pool[0];
}
export function canFuse(state, uid) {
  const a = state.player.board.find((b) => b.uid === uid);
  return !!a && state.player.board.some((b) => b.uid !== uid && b.suit === a.suit);
}
export function fuseBeasts(state, uid) {
  const a = state.player.board.find((b) => b.uid === uid);
  if (!a || state.winner) return { ok: false, why: 'Pick one of your beasts to fuse.' };
  const partner = state.player.board
    .filter((b) => b.uid !== uid && b.suit === a.suit)
    .sort((x, y) => (y.atk + y.hp) - (x.atk + x.hp))[0];
  if (!partner) return { ok: false, why: `Fuse needs another ${a.suit} beast beside ${a.name}.` };
  const form = fusionFor(a.suit, (a.cost || 3) + (partner.cost || 3));
  const prism = state.relic && state.relic.name === 'Fusion Prism';
  const fused = {
    uid: Math.max(...state.player.board.map((b) => b.uid), ...state.foe.board.map((b) => b.uid), 0) + 1000 + (state.fusions || 0),
    cardId: form.id, name: form.name, suit: form.suit, cost: form.cost,
    atk: Math.max(form.atk, a.atk + partner.atk - 1) + (prism ? 1 : 0),
    hp: Math.max(form.hp, a.hp + partner.hp - 2) + (prism ? 1 : 0),
    owner: 'player', ready: true, guard: !!form.guard || a.guard || partner.guard,
    thorns: Math.max(form.thorns || 0, a.thorns || 0, partner.thorns || 0),
    rekindle: !!form.rekindle || a.rekindle || partner.rekindle,
    venom: !!form.venom || a.venom || partner.venom,
    aegis: !!form.aegis || a.aegis || partner.aegis,
    drain: !!form.drain || a.drain || partner.drain,
    frozen: false, justPlayed: false, fusion: true,
  };
  fused.maxHp = fused.hp;
  state.player.board = state.player.board.filter((b) => b.uid !== a.uid && b.uid !== partner.uid);
  state.player.board.push(fused);
  state.fusions = (state.fusions || 0) + 1;
  say(state, `${a.name} + ${partner.name} FUSE into ${form.name} (${fused.atk}/${fused.hp})!`);
  addFx(state, `✦ FUSION! ${form.name} ${fused.atk}/${fused.hp}`, 'fusion');
  completeQuest(state, 'fusion');
  return { ok: true, name: form.name, atk: fused.atk, hp: fused.hp };
}
export function lightConstellationStar(state, suit) {
  state.constellations = state.constellations || { flame: 0, leaf: 0, stone: 0, wave: 0 };
  state.constellations[suit] += 1;
  const need = state.relic && state.relic.name === 'Star Compass' ? 1 : 2;
  if (state.constellations[suit] < need) return null;
  state.constellations[suit] = 0;
  const c = CONSTELLATIONS[suit];
  if (suit === 'flame') state.player.energy += 2;
  if (suit === 'leaf') state.player.life = Math.min(state.player.maxLife, state.player.life + 5);
  if (suit === 'stone') state.player.board.forEach((b) => { b.aegis = true; });
  if (suit === 'wave') { drawCard(state, 'player'); drawCard(state, 'player'); }
  state.skyfire = Math.min(6, state.skyfire + 1);
  say(state, `Constellation complete: ${c.name}! ${c.reward}, +1 lantern.`);
  addFx(state, `✦ ${c.name.toUpperCase()}! ${c.reward}`, 'constellation');
  completeQuest(state, 'constellation');
  return c;
}
