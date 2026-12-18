// Rendering: title screen, duel table (both hands, boards, life, energy),
// quest rail, win and loss screens. Cards are big, suit shape + colour coded.
import { SUITS, QUESTS, MODES, RIVALS, KEYWORDS, cardById, cardArt } from './cards.js';
import { forecast } from './engine.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function cardHtml(card, opts = {}) {
  const suit = SUITS[card.suit];
  const stats = card.kind === 'beast'
    ? `<div class="stats"><span class="atk">⚔ ${card.atk}</span><span class="hp">♥ ${card.hp}</span></div>`
    : `<div class="stats spell">✦ SPELL</div>`;
  return `<button class="card ${opts.cls || ''}" style="--suit:${suit.color};--dark:${suit.dark}"
    data-action="${opts.action || ''}" data-index="${opts.index ?? ''}" ${opts.disabled ? 'disabled' : ''}>
    <span class="cost">${card.cost}</span><span class="suitshape">${suit.shape}</span>
    <span class="art">${cardArt(card)}</span>
    <span class="cname">${esc(card.name)}</span>
    <span class="ctext">${esc(card.text)}</span>${stats}</button>`;
}

function beastHtml(b, opts = {}) {
  const suit = SUITS[b.suit];
  return `<button class="beast ${b.ready && b.owner === 'player' ? 'ready' : ''} ${opts.selected ? 'selected' : ''} ${opts.targetable ? 'targetable' : ''}"
    style="--suit:${suit.color};--dark:${suit.dark}" data-action="${opts.action || ''}" data-uid="${b.uid}">
    <span class="suitshape">${suit.shape}</span><span class="art">${cardArt(cardById(b.cardId))}</span>
    <span class="cname">${esc(b.name)}</span>
    <span class="tags">${b.guard ? '<span class="tag">GUARD</span>' : ''}${b.thorns ? '<span class="tag">THORNS</span>' : ''}${b.venom ? '<span class="tag venom">VENOM</span>' : ''}${b.aegis ? '<span class="tag aegis">AEGIS</span>' : ''}${b.drain ? '<span class="tag drain">DRAIN</span>' : ''}${b.frozen ? '<span class="tag frozen">❄ FROZEN</span>' : ''}${opts.forecast ? `<span class="tag forecast">-${opts.forecast.dealt}${opts.forecast.kills ? ' KILL!' : ''}</span>` : ''}</span>
    <span class="stats"><span class="atk">⚔ ${b.atk}</span><span class="hp ${b.hp < b.maxHp ? 'hurt' : ''}">♥ ${b.hp}</span></span></button>`;
}

function heroHtml(name, life, maxLife, energy, maxEnergy, suitKey, action) {
  const suit = SUITS[suitKey];
  const pips = Array.from({ length: maxEnergy }, (_, i) => `<i class="${i < energy ? 'on' : ''}"></i>`).join('');
  return `<button class="hero" style="--suit:${suit.color}" data-action="${action || ''}">
    <span class="face">${suit.shape}</span>
    <span class="hmeta"><b>${esc(name)}</b><span class="life">♥ ${life} / ${maxLife}</span>
    <span class="pips">${pips}</span></span></button>`;
}

export function titleHtml(selectedMode, rivalIndex) {
  const fan = ['solar-dragon', 'jade-serpent', 'crystal-giant', 'abyss-whale', 'phoenix-pup']
    .map((id, i) => `<div class="fan f${i}">${cardHtml(cardById(id))}</div>`).join('');
  const modes = MODES.map((m) => `<button class="mode ${m.id === selectedMode ? 'on' : ''}" data-action="mode" data-index="${m.id}">
    <b>${m.name}</b><span>${m.blurb}</span></button>`).join('');
  const rivals = RIVALS.map((r, i) => `<button class="rival ${i === rivalIndex ? 'on' : ''}" data-action="rival" data-index="${i}"
    style="--suit:${SUITS[r.suit].color}"><span>${SUITS[r.suit].shape}</span><b>${esc(r.name)}</b><small>♥ ${r.life}</small></button>`).join('');
  return `<main class="screen title">
    <div class="lanterns">🏮 ✦ 🏮 ✦ 🏮</div>
    <h1>LANTERN DUEL</h1>
    <p class="tagline">48 cards · 8 rivals · 12 quests · 5 modes · relics & dusk events — outshine the dusk!</p>
    <div class="fanrow">${fan}</div>
    <div class="modes">${modes}</div>
    <div class="rivals">${rivals}</div>
    <button class="big" data-action="start">▶ LIGHT THE LANTERNS</button>
    <p class="keywords">${KEYWORDS.join(' · ')}</p>
    <p class="howto">Click a card to play it · click a glowing beast, then a foe (forecast shows the trade) · suits counter: ▲ Flame &gt; ● Leaf &gt; ■ Stone &gt; ◆ Wave &gt; ▲ (+2) · 3 attacks = COMBO +2 · a dusk event strikes every 3 turns</p>
  </main>`;
}

export function tableHtml(state, ui) {
  const foeHand = state.foe.hand.map(() => '<div class="cardback">🏮</div>').join('');
  const attacker = state.player.board.find((b) => b.uid === ui.selectedUid);
  const foeBoard = state.foe.board.map((b) => beastHtml(b, {
    action: 'target', targetable: ui.selectedUid != null,
    forecast: attacker ? forecast(state, attacker, b) : null,
  })).join('') || '<div class="empty">No beasts — strike the hero!</div>';
  const myBoard = state.player.board.map((b) => beastHtml(b, {
    action: 'attacker', selected: ui.selectedUid === b.uid,
  })).join('') || '<div class="empty">Play a beast card from your hand</div>';
  const hand = state.player.hand.map((id, i) => {
    const card = cardById(id);
    return cardHtml(card, { action: 'play', index: i, cls: card.cost <= state.player.energy ? 'playable' : 'dim' });
  }).join('');
  const quests = QUESTS.map((q) => `<li class="${state.questsDone.has(q.id) ? 'done' : ''}">
    ${state.questsDone.has(q.id) ? '✓' : '○'} <b>${q.name}</b><span>${q.goal} → ${q.reward}</span></li>`).join('');
  const log = state.log.map((l) => `<div>${esc(l)}</div>`).join('');
  return `<main class="screen table">
    <section class="felt">
      <div class="row foe-row">
        ${heroHtml(state.rival.name, state.foe.life, state.foe.maxLife, state.foe.energy, state.foe.maxEnergy, state.rival.suit, 'hero-target')}
        <div class="foehand">${foeHand}</div>
        <div class="turnbox">TURN ${state.turn}<span>${state.mode.toUpperCase()}</span></div>
      </div>
      <div class="board foe-board">${foeBoard}</div>
      <div class="banner">${esc(ui.banner || state.banner || 'Your move — play cards, then attack!')}</div>
      <div class="fxrow">${(state.fx || []).map((f) => `<span class="fx ${f.cls}">${esc(f.text)}</span>`).join('')}</div>
      <div class="board my-board">${myBoard}</div>
      <div class="row my-row">
        ${heroHtml('You, Lantern Keeper', state.player.life, state.player.maxLife, state.player.energy, state.player.maxEnergy, 'flame')}
        ${state.turn === 1 ? '<button class="mulligan" data-action="mulligan">↻ MULLIGAN</button>' : ''}
        <button class="endturn" data-action="end">END TURN ⏭</button>
      </div>
      <div class="hand">${hand}</div>
    </section>
    <aside class="rail">
      <div class="relic">✦ RELIC · <b>${esc(state.relic.name)}</b><span>${esc(state.relic.text)}</span></div>
      <div class="combo">COMBO ${'●'.repeat(Math.min(3, state.combo || 0))}${'○'.repeat(Math.max(0, 3 - (state.combo || 0)))}<span>3 attacks = +2 damage</span></div>
      <div class="power">RIVAL POWER · ${esc(state.rival.power || '')}<span>fires every 3rd turn</span></div>
      <h2>QUESTS ${state.questsDone.size}/12</h2><ul>${quests}</ul>
      <h2>DUEL LOG</h2><div class="log">${log}</div>
      <div class="wheel">▲&gt;●&gt;■&gt;◆&gt;▲<span>counter = +2 damage</span></div>
    </aside>
  </main>`;
}

export function endHtml(state, won) {
  const fan = ['bloom-queen', 'mountain-king', 'solar-dragon']
    .map((id, i) => `<div class="fan f${i + 1}">${cardHtml(cardById(id))}</div>`).join('');
  return `<main class="screen end ${won ? 'win' : 'loss'}">
    <div class="lanterns">${won ? '🏮 ✦ 🏆 ✦ 🏮' : '🌑 ✦ 🏮 ✦ 🌑'}</div>
    <h1>${won ? 'VICTORY!' : 'DEFEAT'}</h1>
    <p class="tagline">${won
      ? `Your lantern outshines ${esc(state.rival.name)} — ♥ ${state.player.life} left, ${state.questsDone.size}/12 quests done in ${state.turn} turns!`
      : `${esc(state.rival.name)} dims your lantern on turn ${state.turn}. Shuffle up and relight it!`}</p>
    <div class="fanrow">${fan}</div>
    <div class="scoreboard">
      <span>YOU ♥ ${Math.max(0, state.player.life)}</span><span>QUESTS ${state.questsDone.size}/12</span>
      <span>${esc(state.rival.name)} ♥ ${Math.max(0, state.foe.life)}</span>
    </div>
    <button class="big" data-action="again">${won ? '▶ NEXT RIVAL' : '↻ REMATCH'}</button>
    <button class="ghost" data-action="title">Title screen</button>
  </main>`;
}
