// Rendering: title with vows, eclipse table (both hands, boards, sky-lantern
// rail, foe intent), win and loss screens. Big suit-coded cards, one banner.
import { SUITS, QUESTS, MODES, RIVALS, KEYWORDS, VOWS, CONSTELLATIONS, cardById, cardArt } from './cards.js';
import { canFuse } from './fusion.js';
import { forecast } from './engine.js';
import { foeIntent, SKYFIRE_MAX } from './eclipse.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function cardHtml(card, opts = {}) {
  const suit = SUITS[card.suit];
  const stats = card.kind === 'beast'
    ? `<span class="stats"><span class="atk">⚔ ${card.atk}</span><span class="hp">♥ ${card.hp}</span></span>`
    : `<span class="stats spell">✦ SPELL</span>`;
  return `<button class="card ${card.skyform ? 'skyform' : ''} ${opts.cls || ''}" style="--suit:${suit.color};--dark:${suit.dark}"
    data-action="${opts.action || ''}" data-index="${opts.index ?? ''}" ${opts.disabled ? 'disabled' : ''}>
    <span class="cost">${card.cost}</span><span class="suitshape">${suit.shape}</span>
    <span class="artwindow"><span class="art">${cardArt(card)}</span>${card.skyform ? '<span class="skyband">☄ SKYFORM</span>' : card.fusion ? '<span class="skyband">✦ FUSION</span>' : ''}</span>
    <span class="cname">${esc(card.name)}</span>
    <span class="ctext">${esc(card.text)}</span>${stats}</button>`;
}

function beastHtml(b, opts = {}) {
  const suit = SUITS[b.suit];
  const tags = [b.fusion && '✦ FUSION', b.guard && 'GUARD', b.thorns && 'THORNS', b.venom && 'VENOM', b.aegis && 'AEGIS',
    b.drain && 'DRAIN', b.frozen && '❄ FROZEN'].filter(Boolean)
    .map((t) => `<span class="tag">${t}</span>`).join('');
  return `<button class="beast ${b.ready && b.owner === 'player' ? 'ready' : ''} ${opts.selected ? 'selected' : ''} ${opts.targetable ? 'targetable' : ''}"
    style="--suit:${suit.color};--dark:${suit.dark}" data-action="${opts.action || ''}" data-uid="${b.uid}">
    <span class="suitshape">${suit.shape}</span>
    <span class="artwindow"><span class="art">${cardArt(cardById(b.cardId))}</span></span>
    <span class="cname">${esc(b.name)}</span>
    <span class="tags">${tags}</span>${opts.forecast ? `<span class="forecastbadge">-${opts.forecast.dealt}${opts.forecast.kills ? ' KILL!' : ''}</span>` : ''}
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

export function titleHtml(selectedMode, rivalIndex, selectedVow) {
  const fan = ['sky:solar-dragon', 'jade-serpent', 'crystal-giant', 'abyss-whale', 'phoenix-pup']
    .map((id, i) => `<div class="fan f${i}">${cardHtml(cardById(id))}</div>`).join('');
  const modes = MODES.map((m) => `<button class="mode ${m.id === selectedMode ? 'on' : ''}" data-action="mode" data-index="${m.id}">
    <b>${m.name}</b><span>${m.blurb}</span></button>`).join('');
  const vows = VOWS.map((v) => `<button class="vow ${v.id === selectedVow ? 'on' : ''}" data-action="vow" data-index="${v.id}">
    <b>${v.icon} ${v.name}</b><span>${v.text}</span></button>`).join('');
  const rivals = RIVALS.map((r, i) => `<button class="rival ${i === rivalIndex ? 'on' : ''}" data-action="rival" data-index="${i}"
    style="--suit:${SUITS[r.suit].color}"><span>${SUITS[r.suit].shape}</span><b>${esc(r.name)}</b><small>♥ ${r.life}</small></button>`).join('');
  return `<main class="screen title">
    <div class="moonrow"><span class="eclipsemoon"></span></div>
    <h1>KINDLEFALL</h1>
    <p class="tagline">🌑 The eclipse eats the table in 4 turns — burn your own beasts into sky-lanterns to hold back the dark!</p>
    <p class="scaleline">120 forms (60 cards + 48 Skyforms + 12 Fusions) · 10 rivals · 16 quests · 6 modes · 4 vows · 12 relics</p>
    <div class="fanrow">${fan}</div>
    <div class="modes">${modes}</div>
    <div class="vows">${vows}</div>
    <div class="rivals">${rivals}</div>
    <button class="big" data-action="start">🔥 KINDLE THE FIRST BEAST</button>
    <p class="howto">Click a card to play it · click your beast, then a foe (forecast shows the trade) · or KINDLE it into a Skyform + constellation star · FUSE two same-suit beasts into a Fusion form · 6 lanterns = ☄ SKYFALL · suits counter ▲ Flame &gt; ● Leaf &gt; ■ Stone &gt; ◆ Wave &gt; ▲ (+2)</p>
    <p class="keywords">${KEYWORDS.join(' · ')}</p>
  </main>`;
}

export function tableHtml(state, ui) {
  const foeHand = state.foe.hand.map(() => '<div class="cardback">🏮</div>').join('');
  const attacker = state.player.board.find((b) => b.uid === ui.selectedUid);
  const foeBoard = state.foe.board.map((b) => beastHtml(b, {
    action: 'target', targetable: !!attacker && attacker.ready,
    forecast: attacker && attacker.ready ? forecast(state, attacker, b) : null,
  })).join('') || '<div class="empty">No beasts — strike the hero!</div>';
  const myBoard = state.player.board.map((b) => beastHtml(b, {
    action: 'attacker', selected: ui.selectedUid === b.uid,
  })).join('') || '<div class="empty">Play a beast card from your hand</div>';
  const hand = state.player.hand.map((id, i) => {
    const card = cardById(id);
    return cardHtml(card, { action: 'play', index: i, cls: card.cost <= state.player.energy ? 'playable' : 'dim' });
  }).join('');
  const lanterns = Array.from({ length: SKYFIRE_MAX }, (_, i) =>
    `<span class="lantern ${i < state.skyfire ? 'lit' : ''}">🏮</span>`).join('');
  const questDots = QUESTS.map((q) => `<span class="qdot ${state.questsDone.has(q.id) ? 'done' : ''}" title="${esc(q.name)}: ${esc(q.goal)}">${state.questsDone.has(q.id) ? '✓' : '○'}</span>`).join('');
  const nextQuest = QUESTS.find((q) => !state.questsDone.has(q.id));
  const banner = state.eclipse === 1
    ? '🌑 ECLIPSE FALLS NEXT TURN — kindle a beast or freeze!'
    : (ui.banner || state.banner || 'Your move — play cards, attack, or kindle!');
  const fx = (state.fx || []).slice(0, 2).map((f) => `<span class="fx ${f.cls}">${esc(f.text)}</span>`).join('');
  return `<main class="screen table">
    <section class="felt">
      <div class="skyline"><span class="eclipsemoon small" style="--bite:${(5 - state.eclipse) * 18}%"></span>
        <span class="eclipseclock">🌑 ECLIPSE IN ${state.eclipse} · PHASE ${["I","II","III"][state.eclipsePhase-1]}</span>
        <span class="intent">${esc(foeIntent(state))}</span>
        <span class="turnbox">TURN ${state.turn} · ${state.mode.toUpperCase()}</span></div>
      <div class="row foe-row">
        ${heroHtml(state.rival.name, state.foe.life, state.foe.maxLife, state.foe.energy, state.foe.maxEnergy, state.rival.suit, 'hero-target')}
        <div class="foehand">${foeHand}</div>
        <div class="combo">COMBO ${'●'.repeat(Math.min(3, state.combo || 0))}${'○'.repeat(Math.max(0, 3 - (state.combo || 0)))}<span>3 attacks = +2</span></div>
      </div>
      <div class="board foe-board">${foeBoard}</div>
      <div class="banner ${state.eclipse === 1 ? 'danger' : ''}">${esc(banner)}</div>
      <div class="fxrow">${fx}</div>
      <div class="board my-board">${myBoard}</div>
      <div class="row my-row">
        ${heroHtml('You, Lantern Keeper', state.player.life, state.player.maxLife, state.player.energy, state.player.maxEnergy, 'flame')}
        <div class="quests"><b>QUESTS ${state.questsDone.size}/16</b><span class="qdots">${questDots}</span>
          <span class="nextq">${nextQuest ? `Next: ${esc(nextQuest.name)} — ${esc(nextQuest.goal)} → ${esc(nextQuest.reward)}` : 'All quests done!'}</span></div>
        ${state.turn === 1 ? '<button class="mulligan" data-action="mulligan">↻ MULLIGAN</button>' : ''}
      </div>
      <div class="hand">${hand}</div>
    </section>
    <aside class="rail">
      <div class="skybox"><b>🏮 SKY-LANTERNS ${state.skyfire}/${SKYFIRE_MAX}</b>
        <div class="lanternrow">${lanterns}</div>
        <span>Kindle a beast: +1 lantern (Skyform +2), eclipse +1, draw its Skyform</span></div>
      <div class="starchart"><b>✦ CONSTELLATIONS</b>${Object.entries(CONSTELLATIONS).map(([suit,c]) => `<span style="--suit:${SUITS[suit].color}">${SUITS[suit].shape} ${c.name} ${'★'.repeat((state.constellations||{})[suit]||0)}${'☆'.repeat(Math.max(0,2-((state.constellations||{})[suit]||0)))}</span>`).join('')}</div>
      <button class="fuse" data-action="fuse" ${attacker && canFuse(state, attacker.uid) ? '' : 'disabled'}>✦ FUSE${attacker ? ' ' + esc(attacker.name).toUpperCase() : ' TWO BEASTS'}</button>
      <button class="kindle" data-action="kindle" ${attacker ? '' : 'disabled'}>🔥 KINDLE${attacker ? ' ' + esc(attacker.name).toUpperCase() : ' A BEAST'}</button>
      <button class="skyfall" data-action="skyfall" ${state.skyfire >= SKYFIRE_MAX ? '' : 'disabled'}>☄ SKYFALL ${state.skyfire}/${SKYFIRE_MAX}</button>
      <button class="endturn" data-action="end">END TURN ⏭</button>
      <div class="relic">✦ RELIC · <b>${esc(state.relic.name)}</b><span>${esc(state.relic.text)}</span></div>
      <div class="power">RIVAL POWER · ${esc(state.rival.power || '')}<span>fires every 3rd turn — counter it!</span></div>
      <div class="wheel">▲&gt;●&gt;■&gt;◆&gt;▲<span>suit counter = +2 damage</span></div>
      <h2>DUEL LOG</h2><div class="log">${state.log.slice(0, 4).map((l) => `<div>${esc(l)}</div>`).join('')}</div>
      <div class="keys">Keys: 1–8 play · F fuse · K kindle · S skyfall · E end turn</div>
    </aside>
  </main>`;
}

export function endHtml(state, won) {
  const fan = ['sky:bloom-queen', 'sky:mountain-king', 'sky:solar-dragon']
    .map((id, i) => `<div class="fan f${i + 1}">${cardHtml(cardById(id))}</div>`).join('');
  return `<main class="screen end ${won ? 'win' : 'loss'}">
    <div class="lanterns">${won ? '🏮 ☄ 🏆 ☄ 🏮' : '🌑 🏮 🌑'}</div>
    <h1>${won ? 'SKYFALL VICTORY!' : 'THE DARK WINS'}</h1>
    <p class="tagline">${won
      ? `Your ${state.kindled} kindled lanterns outshine ${esc(state.rival.name)} — ♥ ${state.player.life} left, ${state.skyfalls} Skyfall${state.skyfalls === 1 ? '' : 's'}, ${state.questsDone.size}/16 quests in ${state.turn} turns!`
      : `${esc(state.rival.name)} dims your last lantern on turn ${state.turn}. Kindle earlier, Keeper — shuffle up!`}</p>
    <div class="fanrow">${fan}</div>
    <div class="scoreboard">
      <span>YOU ♥ ${Math.max(0, state.player.life)}</span><span>🔥 KINDLED ${state.kindled}</span>
      <span>☄ SKYFALLS ${state.skyfalls}</span><span>QUESTS ${state.questsDone.size}/16</span>
      <span>${esc(state.rival.name)} ♥ ${Math.max(0, state.foe.life)}</span>
    </div>
    <button class="big" data-action="again">${won ? '▶ NEXT RIVAL' : '↻ REMATCH'}</button>
    <button class="ghost" data-action="title">Title screen</button>
  </main>`;
}
