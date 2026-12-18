// Eclipse pressure: kindle your own beasts into sky-lanterns to hold back the
// dark. A kindled beast returns to your hand as its stronger Skyform, delays
// the eclipse by 1, and lights 1 of 6 lanterns. Six lanterns call Skyfall.
import { say, addFx, hurtBeast, hurtHero, completeQuest, checkWin, drawCard } from './engine.js';
import { lightConstellationStar } from './fusion.js';

export const SKYFIRE_MAX = 6;

export function kindleBeast(state, uid) {
  const i = state.player.board.findIndex((b) => b.uid === uid);
  if (i < 0 || state.winner) return { ok: false, why: 'Pick one of your beasts to kindle.' };
  const [beast] = state.player.board.splice(i, 1);
  state.kindled += 1;
  const lit = beast.cardId.startsWith('sky:') ? 2 : 1;
  state.skyfire = Math.min(SKYFIRE_MAX, state.skyfire + lit);
  state.eclipse = Math.min(5, state.eclipse + 1);
  state.lanterns.push(beast.name);
  const skyId = 'sky:' + beast.cardId.replace(/^sky:/, '');
  if (state.player.hand.length < 8) state.player.hand.push(skyId);
  say(state, `You kindle ${beast.name} into ${lit} sky-lantern${lit > 1 ? 's' : ''}! Eclipse delayed, Skyform drawn.`);
  addFx(state, `🔥 KINDLED! 🏮 ${state.skyfire}/${SKYFIRE_MAX}`, 'kindle');
  if (state.kindled >= 2) completeQuest(state, 'kindle');
  lightConstellationStar(state, beast.suit);
  return { ok: true, name: beast.name, skyfire: state.skyfire };
}

export function unleashSkyfall(state) {
  if (state.skyfire < SKYFIRE_MAX || state.winner) return { ok: false, why: `Skyfall needs ${SKYFIRE_MAX} lanterns lit.` };
  state.skyfire = 0; state.skyfalls += 1; state.eclipse = 4; state.lanterns = [];
  say(state, 'SKYFALL! Six lanterns burst over the rival: 4 to every foe beast, 2 to the hero.');
  addFx(state, '☄️ SKYFALL! -4 ALL FOES', 'skyfall');
  [...state.foe.board].forEach((b) => hurtBeast(state, b, 4, 'player'));
  hurtHero(state, 'foe', 2, 'player');
  state.player.life = Math.min(state.player.maxLife, state.player.life + 2);
  completeQuest(state, 'skyfall');
  if (state.relic && state.relic.name === 'Lantern Vault') { drawCard(state,'player'); drawCard(state,'player'); }
  checkWin(state);
  return { ok: true };
}

// What the rival will visibly do next: readable, counterable intent.
export function foeIntent(state) {
  const turnsToPower = 3 - (state.turn % 3);
  const ready = state.foe.board.filter((b) => b.ready && !b.frozen);
  const face = ready.reduce((n, b) => n + b.atk, 0);
  if (state.eclipse <= 2 && state.foe.board.length >= 2) return `🔥 ${state.rival.name} will kindle a weak beast to delay the eclipse — strike first!`;
  if (turnsToPower === 1 || state.turn % 3 === 0) return `⚠ ${state.rival.name} fires ${state.rival.power} next turn`;
  if (face >= 7) return `⚠ ${ready.length} foe beasts ready — up to ${face} damage incoming`;
  return `${state.rival.name} is gathering beasts (${state.foe.hand.length} cards in hand)`;
}
