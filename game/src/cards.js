// Lantern Duel card pool: 24 named cards in 4 suits, 6 rivals, 8 quests, 3 modes.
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
];

export const RIVALS = [
  { name:'Pip the Spark',   suit:'flame', life:24, skill:1, taunt:'My lantern burns first!' },
  { name:'Fern the Quiet',  suit:'leaf',  life:27, skill:2, taunt:'The grove always answers.' },
  { name:'Bram Boulder',    suit:'stone', life:30, skill:2, taunt:'Hit the rock. See what breaks.' },
  { name:'Sela of Tides',   suit:'wave',  life:30, skill:3, taunt:'The tide takes every flame.' },
  { name:'General Cinder',  suit:'flame', life:33, skill:3, taunt:'I have never lost a dusk.' },
  { name:'The Lantern King',suit:'stone', life:36, skill:4, taunt:'Bring me a brighter light.' },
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
];

export const MODES = [
  { id:'duel',     name:'Duel',     blurb:'One rival, full deck, best lantern wins.' },
  { id:'gauntlet', name:'Gauntlet', blurb:'Climb all 6 rivals, life carries over.' },
  { id:'puzzle',   name:'Puzzle',   blurb:'Find lethal this turn with a set hand.' },
];

export function cardById(id) { return CARDS.find((c) => c.id === id); }
export function counterBonus(attackerSuit, defenderSuit) {
  return SUITS[attackerSuit].beats === defenderSuit ? 2 : 0;
}
