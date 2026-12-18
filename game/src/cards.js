// KINDLEFALL v4 card pool: 60 named cards + 48 Skyforms + 12 Fusions = 120 forms,
// 4 suits, 10 rivals, 16 quests, 6 modes, 12 relics, 9 dusk events, 4 vows. The eclipse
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

  { id:'comet-lynx', name:'Comet Lynx', suit:'flame', cost:3, atk:4, hp:3, kind:'beast', text:'Swift + Drain: a burning comet.', swift:true, drain:true, art:'🐆' },
  { id:'sunforge-ram', name:'Sunforge Ram', suit:'flame', cost:5, atk:6, hp:6, kind:'beast', text:'Aegis + Rally: the forge bell rings.', aegis:true, rally:1, art:'🐏' },
  { id:'ashen-oracle', name:'Ashen Oracle', suit:'flame', cost:4, atk:3, hp:5, kind:'beast', text:'Draw a card when played.', draw:1, art:'🦉' },
  { id:'moonmoth-queen', name:'Moonmoth Queen', suit:'leaf', cost:5, atk:4, hp:7, kind:'beast', text:'Bloom: your beasts get +1/+1.', bloom:true, art:'🦋' },
  { id:'briar-stag', name:'Briar Stag', suit:'leaf', cost:4, atk:5, hp:5, kind:'beast', text:'Thorns 2 + Swift.', thorns:2, swift:true, art:'🦌' },
  { id:'pollen-pixie', name:'Pollen Pixie', suit:'leaf', cost:2, atk:2, hp:3, kind:'beast', text:'Mend: heal your hero 3.', heal:3, art:'🧚' },
  { id:'basalt-bear', name:'Basalt Bear', suit:'stone', cost:5, atk:5, hp:8, kind:'beast', text:'Guard + Thorns: a walking cliff.', guard:true, thorns:1, art:'🐻' },
  { id:'geode-tortoise', name:'Geode Tortoise', suit:'stone', cost:4, atk:2, hp:9, kind:'beast', text:'Aegis + Guard: crystal shell.', aegis:true, guard:true, art:'🐢' },
  { id:'quarry-imp', name:'Quarry Imp', suit:'stone', cost:2, atk:3, hp:3, kind:'beast', text:'Echo: summons a 2/2 Echo Twin.', echo:true, art:'👺' },
  { id:'starwhale-calf', name:'Starwhale Calf', suit:'wave', cost:4, atk:4, hp:6, kind:'beast', text:'Mend 3, draw a card.', heal:3, draw:1, art:'🐳' },
  { id:'tempest-ray', name:'Tempest Ray', suit:'wave', cost:5, atk:6, hp:5, kind:'beast', text:'Swift + Venom: storm sting.', swift:true, venom:true, art:'🪽' },
  { id:'pearl-dragon', name:'Pearl Dragon', suit:'wave', cost:7, atk:7, hp:9, kind:'beast', text:'Roar: 2 damage to all foes.', roar:2, art:'🐲' },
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
  { name:'Vesper the Cartographer', suit:'leaf', life:36, skill:5, taunt:'Every lantern is a road home.', power:'Grove Gift: heal 2' },
  { name:'The Umbral Cartel', suit:'wave', life:42, skill:6, taunt:'We bought the dark. Rent is due.', power:'Eclipse: freeze a beast' },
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
  { id:'fusion',      name:'Two Become One', goal:'Fuse two same-suit beasts', reward:'Draw a card' },
  { id:'constellation', name:'Star Cartographer', goal:'Complete a constellation', reward:'+1 lantern' },
  { id:'skyfall',     name:'Call the Sky Down', goal:'Unleash Skyfall', reward:'Heal 4' },
];

export const MODES = [
  { id:'duel',     name:'Duel',     blurb:'One rival, full deck, best lantern wins.' },
  { id:'gauntlet', name:'Gauntlet', blurb:'Climb all 10 rivals, life carries over.' },
  { id:'puzzle',   name:'Puzzle',   blurb:'Find lethal this turn with a set hand.' },
  { id:'draft',    name:'Draft',    blurb:'A suit-drafted deck, synergy from turn 1.' },
  { id:'endless',  name:'Endless',  blurb:'Wave after wave of rivals, life carries.' },
  { id:'starfall', name:'Starfall', blurb:'Start at 3 lanterns, eclipse in 3 — race the dark.' },
];

export const FUSIONS = [
  { id:'fusion:solar-phoenix', name:'Solar Phoenix', suit:'flame', cost:7, atk:9, hp:8, kind:'beast', text:'Fusion · Swift + Rekindle.', swift:true, rekindle:true, art:'🐦‍🔥', fusion:true },
  { id:'fusion:forge-djinn', name:'Forge Djinn', suit:'flame', cost:8, atk:8, hp:9, kind:'beast', text:'Fusion · Drain + Rally.', drain:true, rally:1, art:'🧞', fusion:true },
  { id:'fusion:comet-herald', name:'Comet Herald', suit:'flame', cost:6, atk:7, hp:6, kind:'beast', text:'Fusion · Swift + Roar 2.', swift:true, roar:2, art:'☄️', fusion:true },
  { id:'fusion:worldtree-stag', name:'Worldtree Stag', suit:'leaf', cost:8, atk:7, hp:11, kind:'beast', text:'Fusion · Guard + Bloom.', guard:true, bloom:true, art:'🦌', fusion:true },
  { id:'fusion:venom-moonmoth', name:'Venom Moonmoth', suit:'leaf', cost:6, atk:6, hp:6, kind:'beast', text:'Fusion · Venom + Swift.', venom:true, swift:true, art:'🦋', fusion:true },
  { id:'fusion:briar-queen', name:'Briar Queen', suit:'leaf', cost:7, atk:6, hp:9, kind:'beast', text:'Fusion · Thorns 2 + Drain.', thorns:2, drain:true, art:'👑', fusion:true },
  { id:'fusion:mountain-colossus', name:'Mountain Colossus', suit:'stone', cost:9, atk:9, hp:12, kind:'beast', text:'Fusion · Guard + Aegis.', guard:true, aegis:true, art:'🗿', fusion:true },
  { id:'fusion:crystal-rhino', name:'Crystal Rhino', suit:'stone', cost:7, atk:8, hp:8, kind:'beast', text:'Fusion · Aegis + Thorns.', aegis:true, thorns:1, art:'🦏', fusion:true },
  { id:'fusion:echo-titan', name:'Echo Titan', suit:'stone', cost:8, atk:7, hp:10, kind:'beast', text:'Fusion · Echo + Guard.', echo:true, guard:true, art:'🪨', fusion:true },
  { id:'fusion:abyss-leviathan', name:'Abyss Leviathan', suit:'wave', cost:9, atk:10, hp:11, kind:'beast', text:'Fusion · Roar 3 + Drain.', roar:3, drain:true, art:'🐋', fusion:true },
  { id:'fusion:tempest-siren', name:'Tempest Siren', suit:'wave', cost:7, atk:7, hp:7, kind:'beast', text:'Fusion · Freeze + Swift.', freezeOne:true, swift:true, art:'🧜', fusion:true },
  { id:'fusion:pearl-whale', name:'Pearl Starwhale', suit:'wave', cost:8, atk:7, hp:12, kind:'beast', text:'Fusion · Mend 4 + Aegis.', heal:4, aegis:true, art:'🐳', fusion:true },
];
export const CONSTELLATIONS = {
  flame: { name:'Phoenix Crown', reward:'+2 energy' },
  leaf: { name:'Worldtree', reward:'Heal 5' },
  stone: { name:'Bastion', reward:'All beasts gain Aegis' },
  wave: { name:'Tide Serpent', reward:'Draw 2 cards' },
};

export const CARD_ART = { 'ember-fox':'🦊','cinder-imp':'👺','magma-turtle':'🐢','phoenix-pup':'🐦‍🔥','solar-dragon':'🐉','flare-burst':'💥','moss-sprite':'🧚','thorn-wolf':'🐺','elder-oak':'🌳','jade-serpent':'🐍','bloom-queen':'👑','wild-growth':'🌱','pebble-golem':'🪨','quartz-bat':'🦇','iron-boar':'🐗','crystal-giant':'💎','mountain-king':'⛰️','rockslide':'🪨','bubble-crab':'🦀','mist-heron':'🦩','tide-serpent':'🐉','coral-knight':'🪸','abyss-whale':'🐋','tidal-wave':'🌊' };
export function cardArt(card) { return card.art || CARD_ART[card.baseId || card.id] || SUITS[card.suit].shape; }
export function skyformOf(card) {
  return { ...card, id: 'sky:' + card.id, baseId: card.id, name: 'Sky ' + card.name,
    cost: card.cost, atk: card.atk + 2, hp: card.hp + 2, swift: true,
    skyform: true, text: 'Skyform · Swift. ' + card.text };
}
export function cardById(id) {
  if (typeof id === 'string' && id.startsWith('sky:')) {
    const base = CARDS.find((c) => c.id === id.slice(4)) || FUSIONS.find((c) => c.id === id.slice(4));
    return base ? skyformOf(base) : undefined;
  }
  return CARDS.find((c) => c.id === id) || FUSIONS.find((c) => c.id === id);
}
export const VOWS = [
  { id:'embers', name:'Vow of Embers', text:'Start with 2 sky-lanterns lit', icon:'🔥' },
  { id:'tides',  name:'Vow of Tides',  text:'Draw +1, eclipse starts 1 later', icon:'🌊' },
  { id:'stone',  name:'Vow of Stone',  text:'+6 life, your hero has Thorns 1', icon:'🪨' },
  { id:'stars',  name:'Vow of Stars',  text:'One star lit in every constellation', icon:'✦' },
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
  { name:'Fusion Prism', text:'Fusions enter ready with +1/+1' },
  { name:'Star Compass', text:'Constellations need 1 less star' },
  { name:'Eclipse Hourglass', text:'Eclipse starts 1 turn later' },
  { name:'Lantern Vault', text:'Skyfall also draws 2 cards' },
];
export const DUSK_EVENTS = [
  { id:'ember-rain', name:'EMBER RAIN', text:'1 damage to every beast' },
  { id:'moonlit', name:'MOONLIT TIDE', text:'Both heroes draw a card' },
  { id:'festival', name:'FESTIVAL FEAST', text:'Both heroes heal 3' },
  { id:'surge', name:'LANTERN SURGE', text:'Both heroes gain 2 energy' },
  { id:'gust', name:'DUSK GUST', text:'Every beast gets +1 attack' },
  { id:'eclipse', name:'ECLIPSE', text:'All beasts freeze for a turn' },
  { id:'star-shower', name:'STAR SHOWER', text:'Both heroes draw 2 cards' },
  { id:'fusion-flare', name:'FUSION FLARE', text:'Every beast gains Aegis' },
  { id:'lantern-fair', name:'LANTERN FAIR', text:'Light 1 sky-lantern' },
];
export const KEYWORDS = ['Swift','Guard','Thorns','Rekindle','Venom','Aegis','Drain','Freeze','Rally','Roar','Bloom','Echo','Fuse','Constellation'];
