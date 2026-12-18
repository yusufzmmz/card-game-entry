// KINDLEFALL v3 card pool: 48 named cards + 36 Skyforms = 84 forms, 4 suits,
// 8 rivals, 13 quests, 5 modes, 8 relics, 6 dusk events, 3 vows. The eclipse
// eats the table in 4 turns: kindle your own beasts into sky-lanterns to hold
// back the dark; 6 lanterns call Skyfall. Keywords: Swift, Guard, Thorns,
// Rekindle, Venom, Aegis, Drain, Freeze, Rally, Roar, Bloom, Echo.
// Suits counter in a wheel: Flame > Leaf > Stone > Wave > Flame (+2 damage).
export const SUITS = {
  flame: { name: 'Flame', shape: '▲', color: '#ff7847', dark: '#8f2d12', beats: 'leaf' },
  leaf:  { name: 'Leaf',  shape: '●', color: '#7ed957', dark: '#2e6b1e', beats: 'stone' },
  stone: { name: 'Stone', shape: '■', color: '#f2c14e', dark: '#8a5d10', beats: 'wave' },
  wave:  { name: 'Wave',  shape: '◆', color: '#4cc9f0', dark: '#155e7a', beats: 'flame' },
};

// cost, attack, health, kind: beast | spell. Every card has a readable effect line.
export const CARDS = [
  { id:'ember-fox',    name:'Ember Fox',    suit:'flame', cost:1, atk:2, hp:1, kind:'beast', text:'Swift: can attack at once.', swift:true },
  { id:'cinder-imp',   name:'Cinder Imp',   suit:'flame', cost:2, atk:3, hp:2, kind:'beast', text:'Burns bright, falls fast.' },
  { id:'magma-turtle', name:'Magma Turtle', suit:'flame', cost:3, atk:2, hp:6, kind:'beast', text:'Guard: foes must hit it first.', guard:true },
  { id:'phoenix-pup',  name:'Phoenix Pup',  suit:'flame', cost:4, atk:4, hp:4, kind:'beast', text:'Rekindle: returns as a 2/2 once.', rekindle:true },
  { id:'solar-dragon', name:'Solar Dragon', suit:'flame', cost:6, atk:7, hp:6, kind:'beast', text:'Roar: 2 damage to all foes.', roar:2 },
  { id:'flare-burst',  name:'Flare Burst',  suit:'flame', cost:2, atk:0, hp:0, kind:'spell', text:'Deal 3 damage to any target.', damage:3 },
  { id:'moss-sprite',  name:'Moss Sprite',  suit:'leaf', cost:1, atk:1, hp:3, kind:'beast', text:'Mend: heal your hero 2.', heal:2 },
  { id:'thorn-wolf',   name:'Thorn Wolf',   suit:'leaf', cost:2, atk:3, hp:3, kind:'beast', text:'Thorns: attackers take 1.', thorns:1 },
  { id:'elder-oak',    name:'Elder Oak',    suit:'leaf', cost:4, atk:3, hp:8, kind:'beast', text:'Guard: foes must hit it first.', guard:true },
  { id:'jade-serpent', name:'Jade Serpent', suit:'leaf', cost:5, atk:6, hp:5, kind:'beast', text:'Swift: can attack at once.', swift:true },
  { id:'bloom-queen',  name:'Bloom Queen',  suit:'leaf', cost:6, atk:5, hp:7, kind:'beast', text:'Bloom: your beasts get +1/+1.', bloom:true },
  { id:'wild-growth',  name:'Wild Growth',  suit:'leaf', cost:1, atk:0, hp:0, kind:'spell', text:'Gain 2 energy this turn.', energy:2 },
  { id:'pebble-golem', name:'Pebble Golem', suit:'stone', cost:1, atk:1, hp:4, kind:'beast', text:'Guard: foes must hit it first.', guard:true },
  { id:'quartz-bat',   name:'Quartz Bat',   suit:'stone', cost:2, atk:2, hp:2, kind:'beast', text:'Swift: can attack at once.', swift:true },
  { id:'iron-boar',    name:'Iron Boar',    suit:'stone', cost:3, atk:4, hp:4, kind:'beast', text:'Charges through the line.' },
  { id:'crystal-giant',name:'Crystal Giant',suit:'stone', cost:5, atk:5, hp:9, kind:'beast', text:'Guard: foes must hit it first.', guard:true },
  { id:'mountain-king',name:'Mountain King',suit:'stone', cost:7, atk:8, hp:8, kind:'beast', text:'Roar: 2 damage to all foes.', roar:2 },
  { id:'rockslide',    name:'Rockslide',    suit:'stone', cost:3, atk:0, hp:0, kind:'spell', text:'Deal 2 damage to all foes.', damageAll:2 },
  { id:'bubble-crab',  name:'Bubble Crab',  suit:'wave', cost:1, atk:2, hp:2, kind:'beast', text:'Snaps twice as hard wet.' },
  { id:'mist-heron',   name:'Mist Heron',   suit:'wave', cost:2, atk:2, hp:3, kind:'beast', text:'Draw a card when played.', draw:1 },
  { id:'tide-serpent', name:'Tide Serpent', suit:'wave', cost:4, atk:5, hp:4, kind:'beast', text:'Swift: can attack at once.', swift:true },
  { id:'coral-knight', name:'Coral Knight', suit:'wave', cost:4, atk:3, hp:7, kind:'beast', text:'Guard: foes must hit it first.', guard:true },
  { id:'abyss-whale',  name:'Abyss Whale',  suit:'wave', cost:6, atk:6, hp:8, kind:'beast', text:'Mend: heal your hero 4.', heal:4 },
  { id:'tidal-wave',   name:'Tidal Wave',   suit:'wave', cost:3, atk:0, hp:0, kind:'spell', text:'Deal 3 damage, draw a card.', damage:3, draw:1 },
  { id:'ash-viper',    name:'Ash Viper',    suit:'flame', cost:2, atk:1, hp:2, kind:'beast', text:'Venom: destroys any beast it wounds.', venom:true, art:'🐍' },
  { id:'lantern-warden',name:'Lantern Warden',suit:'flame',cost:3, atk:3, hp:4, kind:'beast', text:'Aegis: blocks the first damage.', aegis:true, art:'🏮' },
  { id:'ember-djinn',  name:'Ember Djinn',  suit:'flame', cost:5, atk:5, hp:5, kind:'beast', text:'Drain: its damage heals your hero.', drain:true, art:'🧞' },
  { id:'pyre-herald',  name:'Pyre Herald',  suit:'flame', cost:4, atk:3, hp:3, kind:'beast', text:'Rally: your beasts get +1 attack.', rally:1, art:'🔥' },
  { id:'cinder-rain',  name:'Cinder Rain',  suit:'flame', cost:4, atk:0, hp:0, kind:'spell', text:'Deal 3 damage to all foes.', damageAll:3, art:'☄️' },
  { id:'second-dawn',  name:'Second Dawn',  suit:'flame', cost:3, atk:0, hp:0, kind:'spell', text:'Draw 2 cards, gain 1 energy.', draw:2, energy:1, art:'🌅' },
  { id:'briar-dryad',  name:'Briar Dryad',  suit:'leaf',  cost:2, atk:2, hp:4, kind:'beast', text:'Thorns: attackers take 2.', thorns:2, art:'🌿' },
  { id:'venom-moth',   name:'Venom Moth',   suit:'leaf',  cost:3, atk:2, hp:3, kind:'beast', text:'Venom + Swift: a tiny assassin.', venom:true, swift:true, art:'🦋' },
  { id:'grove-guardian',name:'Grove Guardian',suit:'leaf',cost:5, atk:4, hp:8, kind:'beast', text:'Guard + Aegis: a living wall.', guard:true, aegis:true, art:'🌳' },
  { id:'sap-drinker',  name:'Sap Drinker',  suit:'leaf',  cost:4, atk:4, hp:5, kind:'beast', text:'Drain: its damage heals your hero.', drain:true, art:'🍯' },
  { id:'root-snare',   name:'Root Snare',   suit:'leaf',  cost:2, atk:0, hp:0, kind:'spell', text:'Freeze all foe beasts for a turn.', freezeAll:true, art:'🪢' },
  { id:'harvest-moon', name:'Harvest Moon', suit:'leaf',  cost:3, atk:0, hp:0, kind:'spell', text:'Heal 5, draw a card.', heal:5, draw:1, art:'🌕' },
  { id:'obsidian-rhino',name:'Obsidian Rhino',suit:'stone',cost:4, atk:5, hp:6, kind:'beast', text:'Aegis: blocks the first damage.', aegis:true, art:'🦏' },
  { id:'rune-smith',   name:'Rune Smith',   suit:'stone', cost:3, atk:2, hp:5, kind:'beast', text:'Rally: your beasts get +1 attack.', rally:1, art:'⚒️' },
  { id:'gargoyle',     name:'Gargoyle',     suit:'stone', cost:4, atk:4, hp:5, kind:'beast', text:'Guard + Thorns: stone bites back.', guard:true, thorns:1, art:'🗿' },
  { id:'echo-golem',   name:'Echo Golem',   suit:'stone', cost:5, atk:4, hp:6, kind:'beast', text:'Echo: summons a 2/2 Echo Twin.', echo:true, art:'🪨' },
  { id:'quake',        name:'Quake',        suit:'stone', cost:5, atk:0, hp:0, kind:'spell', text:'Deal 4 damage to all foes.', damageAll:4, art:'🌋' },
  { id:'fortify',      name:'Fortify',      suit:'stone', cost:2, atk:0, hp:0, kind:'spell', text:'Your beasts gain Aegis.', aegisAll:true, art:'🛡️' },
  { id:'frost-eel',    name:'Frost Eel',    suit:'wave',  cost:2, atk:3, hp:2, kind:'beast', text:'Swift: can attack at once.', swift:true, art:'🐍' },
  { id:'mirror-jelly', name:'Mirror Jelly', suit:'wave',  cost:3, atk:2, hp:5, kind:'beast', text:'Aegis: blocks the first damage.', aegis:true, art:'🪼' },
  { id:'siren',        name:'Siren of Shoals',suit:'wave',cost:4, atk:3, hp:5, kind:'beast', text:'Freeze a foe beast when played.', freezeOne:true, art:'🧜' },
  { id:'leviathan',    name:'Leviathan',    suit:'wave',  cost:7, atk:8, hp:9, kind:'beast', text:'Roar: 3 damage to all foes.', roar:3, art:'🐋' },
  { id:'deep-freeze',  name:'Deep Freeze',  suit:'wave',  cost:3, atk:0, hp:0, kind:'spell', text:'Freeze all foes, draw a card.', freezeAll:true, draw:1, art:'🧊' },
  { id:'undertow',     name:'Undertow',     suit:'wave',  cost:2, atk:0, hp:0, kind:'spell', text:'Deal 2 damage, heal 2.', damage:2, heal:2, art:'🌊' },
];

export const RIVALS = [
  { name:'Pip the Spark',   suit:'flame', life:24, skill:1, taunt:'My lantern burns first!' , power:'Spark Toss: burn 1' },
  { name:'Fern the Quiet',  suit:'leaf',  life:27, skill:2, taunt:'The grove always answers.' , power:'Grove Gift: heal 2' },
  { name:'Bram Boulder',    suit:'stone', life:30, skill:2, taunt:'Hit the rock. See what breaks.' , power:'Boulder Skin: heal 2' },
  { name:'Sela of Tides',   suit:'wave',  life:30, skill:3, taunt:'The tide takes every flame.' , power:'Tide Call: draw a card' },
  { name:'General Cinder',  suit:'flame', life:33, skill:3, taunt:'I have never lost a dusk.' , power:'War Drum: rally +1' },
  { name:'The Lantern King',suit:'stone', life:36, skill:4, taunt:'Bring me a brighter light.', power:'Stone Skin: heal 2' },
  { name:'Nox the Eclipse', suit:'wave',  life:38, skill:5, taunt:'I duel in the dark between lanterns.', power:'Eclipse: freeze a beast' },
  { name:'Auntie Ember',    suit:'flame', life:34, skill:5, taunt:'Tea first. Then we burn.', power:'Ember Tea: burn 2' },
];

export const QUESTS = [
  { id:'first-blood', name:'First Blood',   goal:'Deal the first damage',        reward:'+1 energy' },
  { id:'counter',     name:'Counter Wheel', goal:'Win a suit-counter clash',     reward:'Draw a card' },
  { id:'synergy',     name:'Kindred Suits', goal:'Field 3 beasts of one suit',   reward:'They gain +1 attack' },
  { id:'guard-wall',  name:'Guard Wall',    goal:'Block with a Guard beast',     reward:'Heal 3' },
  { id:'big-hit',     name:'Lantern Slam',  goal:'Deal 7+ damage in one turn',   reward:'Draw a card' },
  { id:'comeback',    name:'Last Ember',    goal:'Win a clash at 10 life or less', reward:'Heal 4' },
  { id:'spellcraft',  name:'Spellcraft',    goal:'Cast 2 spells in one duel',    reward:'+1 energy' },
  { id:'champion',    name:'Dusk Champion', goal:'Defeat the rival',             reward:'Next rival unlocked' },
  { id:'combo',       name:'Triple Tempo',  goal:'Attack 3 times in one turn',   reward:'+2 combo damage' },
  { id:'full-board',  name:'Full Lanterns', goal:'Field 4 beasts at once',       reward:'Draw a card' },
  { id:'dusk',        name:'Dusk Survivor', goal:'Reach turn 6',                 reward:'Heal 3' },
  { id:'venom',       name:'Venom Kiss',    goal:'Destroy a beast with Venom',   reward:'+1 energy' },
  { id:'kindle',      name:'Burn Bright',   goal:'Kindle 2 of your own beasts',  reward:'+1 Skyfire' },
];

export const MODES = [
  { id:'duel',     name:'Duel',     blurb:'One rival, full deck, best lantern wins.' },
  { id:'gauntlet', name:'Gauntlet', blurb:'Climb all 8 rivals, life carries over.' },
  { id:'puzzle',   name:'Puzzle',   blurb:'Find lethal this turn with a set hand.' },
  { id:'draft',    name:'Draft',    blurb:'A suit-drafted deck, synergy from turn 1.' },
  { id:'endless',  name:'Endless',  blurb:'Wave after wave of rivals, life carries.' },
];

export const CARD_ART = { 'ember-fox':'🦊','cinder-imp':'👺','magma-turtle':'🐢','phoenix-pup':'🐦‍🔥','solar-dragon':'🐉','flare-burst':'💥','moss-sprite':'🧚','thorn-wolf':'🐺','elder-oak':'🌳','jade-serpent':'🐍','bloom-queen':'👑','wild-growth':'🌱','pebble-golem':'🪨','quartz-bat':'🦇','iron-boar':'🐗','crystal-giant':'💎','mountain-king':'⛰️','rockslide':'🪨','bubble-crab':'🦀','mist-heron':'🦩','tide-serpent':'🐉','coral-knight':'🪸','abyss-whale':'🐋','tidal-wave':'🌊' };
export function cardArt(card) { return card.art || CARD_ART[card.baseId || card.id] || SUITS[card.suit].shape; }
export function skyformOf(card) {
  return { ...card, id: 'sky:' + card.id, baseId: card.id, name: 'Sky ' + card.name,
    cost: card.cost, atk: card.atk + 2, hp: card.hp + 2, swift: true,
    skyform: true, text: 'Skyform · Swift. ' + card.text };
}
export function cardById(id) {
  if (typeof id === 'string' && id.startsWith('sky:')) {
    const base = CARDS.find((c) => c.id === id.slice(4));
    return base ? skyformOf(base) : undefined;
  }
  return CARDS.find((c) => c.id === id);
}
export const VOWS = [
  { id:'embers', name:'Vow of Embers', text:'Start with 2 sky-lanterns lit', icon:'🔥' },
  { id:'tides',  name:'Vow of Tides',  text:'Draw +1, eclipse starts 1 later', icon:'🌊' },
  { id:'stone',  name:'Vow of Stone',  text:'+6 life, your hero has Thorns 1', icon:'🪨' },
];
export function counterBonus(attackerSuit, defenderSuit) {
  return SUITS[attackerSuit].beats === defenderSuit ? 2 : 0;
}

export const RELICS = [
  { name:'Ember Charm', text:'Start with +1 energy' },
  { name:'Moon Vial', text:'Heal 2 every turn' },
  { name:'Counter Lens', text:'Suit counters deal +3' },
  { name:'Dusk Bell', text:'Draw an extra opening card' },
  { name:'Thorn Crown', text:'Your hero has Thorns 1' },
  { name:'Gilded Wick', text:'Quests also heal 1' },
  { name:'Storm Lantern', text:'First spell each duel is free' },
  { name:'Heart of Glass', text:'+6 max life' },
];
export const DUSK_EVENTS = [
  { id:'ember-rain', name:'EMBER RAIN', text:'1 damage to every beast' },
  { id:'moonlit', name:'MOONLIT TIDE', text:'Both heroes draw a card' },
  { id:'festival', name:'FESTIVAL FEAST', text:'Both heroes heal 3' },
  { id:'surge', name:'LANTERN SURGE', text:'Both heroes gain 2 energy' },
  { id:'gust', name:'DUSK GUST', text:'Every beast gets +1 attack' },
  { id:'eclipse', name:'ECLIPSE', text:'All beasts freeze for a turn' },
];
export const KEYWORDS = ['Swift','Guard','Thorns','Rekindle','Venom','Aegis','Drain','Freeze','Rally','Roar','Bloom','Echo'];
