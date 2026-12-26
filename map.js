// ========== CYWILIZACJE ==========
const CIVILIZATIONS = [
  {
    id: 'rome',
    name: 'Imperium Rzymskie',
    color: '#c0392b',
    colorDark: '#7b241c',
    bonus: { manpower: 1.15, discipline: 1.1, construction: 0.9 },
    description: 'Legiony i inżynieria. +15% manpower, +10% dyscypliny, tańsze budowle.'
  },
  {
    id: 'persia',
    name: 'Imperium Perskie',
    color: '#8e44ad',
    colorDark: '#5b2c6f',
    bonus: { gold: 1.2, cavalry: 1.15, diplomacy: 1.1 },
    description: 'Bogactwo Orientu. +20% złota, +15% kawalerii, lepsza dyplomacja.'
  },
  {
    id: 'greece',
    name: 'Hellada',
    color: '#2980b9',
    colorDark: '#1a5276',
    bonus: { research: 1.25, navy: 1.2, culture: 1.15 },
    description: 'Kolebka cywilizacji. +25% badań, +20% floty, bonus kulturowy.'
  },
  {
    id: 'egypt',
    name: 'Egipt',
    color: '#f1c40f',
    colorDark: '#b7950b',
    bonus: { food: 1.3, population: 1.15, stability: 1.1 },
    description: 'Nil i plony. +30% żywności, +15% populacji, stabilność.'
  },
  {
    id: 'carthage',
    name: 'Kartagina',
    color: '#e67e22',
    colorDark: '#a04000',
    bonus: { trade: 1.25, navy: 1.25, gold: 1.1 },
    description: 'Handlowe imperium. +25% handlu i floty, +10% złota.'
  },
  {
    id: 'gaul',
    name: 'Galia',
    color: '#27ae60',
    colorDark: '#196f3d',
    bonus: { infantry: 1.2, wood: 1.2, fort: 1.15 },
    description: 'Wojownicy lasów. +20% piechoty i drewna, silniejsze forty.'
  },
  {
    id: 'germanic',
    name: 'Germania',
    color: '#7f8c8d',
    colorDark: '#566573',
    bonus: { manpower: 1.2, infantry: 1.15, raid: 1.25 },
    description: 'Dzikie plemiona. +20% manpower, +15% piechoty, silniejsze rajdy.'
  },
  {
    id: 'scythia',
    name: 'Scytia',
    color: '#16a085',
    colorDark: '#0e6655',
    bonus: { cavalry: 1.3, mobility: 1.2, food: 0.9 },
    description: 'Jeźdźcy stepów. +30% kawalerii, +20% mobilności.'
  },
  {
    id: 'parthia',
    name: 'Partia',
    color: '#9b59b6',
    colorDark: '#6c3483',
    bonus: { cavalry: 1.25, archery: 1.2, gold: 1.1 },
    description: 'Łucznicy konni. +25% kawalerii, +20% łucznictwa.'
  },
  {
    id: 'britannia',
    name: 'Britannia',
    color: '#3498db',
    colorDark: '#1f618d',
    bonus: { navy: 1.15, wood: 1.25, fort: 1.1 },
    description: 'Wyspiarze. +15% floty, +25% drewna, bonusy obronne.'
  }
];

// ========== BUDYNKI ==========
const BUILDINGS = [
  { id: 'farm', name: 'Farma', cost: { gold: 40, wood: 20 }, effect: { food: 8 }, time: 2, req: null },
  { id: 'mine', name: 'Kopalnia', cost: { gold: 50, wood: 15 }, effect: { iron: 5, gold: 3 }, time: 3, req: null },
  { id: 'lumber', name: 'Tartak', cost: { gold: 35, wood: 10 }, effect: { wood: 10 }, time: 2, req: null },
  { id: 'market', name: 'Targ', cost: { gold: 60, wood: 25 }, effect: { gold: 12, trade: 5 }, time: 3, req: null },
  { id: 'barracks', name: 'Koszary', cost: { gold: 80, iron: 20, wood: 30 }, effect: { manpower: 15, recruitment: 1 }, time: 4, req: null },
  { id: 'stable', name: 'Stajnia', cost: { gold: 90, wood: 40, iron: 15 }, effect: { cavalry: 1 }, time: 4, req: 'barracks' },
  { id: 'fort', name: 'Fort', cost: { gold: 120, iron: 40, wood: 50 }, effect: { defense: 25, garrison: 50 }, time: 5, req: null },
  { id: 'temple', name: 'Świątynia', cost: { gold: 70, wood: 30 }, effect: { stability: 10, culture: 5 }, time: 3, req: null },
  { id: 'academy', name: 'Akademia', cost: { gold: 100, wood: 40 }, effect: { research: 8 }, time: 5, req: 'temple' },
  { id: 'port', name: 'Port', cost: { gold: 90, wood: 50 }, effect: { trade: 10, navy: 1 }, time: 4, req: null, coastal: true },
  { id: 'workshop', name: 'Warsztat', cost: { gold: 75, iron: 25, wood: 20 }, effect: { construction: 0.15, iron: 3 }, time: 3, req: 'mine' },
  { id: 'palace', name: 'Pałac', cost: { gold: 200, wood: 80, iron: 40 }, effect: { gold: 20, stability: 15, admin: 10 }, time: 8, req: 'temple' }
];

// ========== JEDNOSTKI ==========
const UNITS = [
  { id: 'militia', name: 'Milicja', cost: { gold: 15, manpower: 20 }, strength: 8, type: 'infantry', speed: 1 },
  { id: 'legion', name: 'Legion', cost: { gold: 40, iron: 10, manpower: 40 }, strength: 22, type: 'infantry', speed: 1 },
  { id: 'archer', name: 'Łucznicy', cost: { gold: 30, wood: 15, manpower: 25 }, strength: 16, type: 'ranged', speed: 1 },
  { id: 'cavalry', name: 'Kawaleria', cost: { gold: 55, iron: 15, manpower: 30 }, strength: 28, type: 'cavalry', speed: 2 },
  { id: 'heavy_cav', name: 'Ciężka kawaleria', cost: { gold: 80, iron: 30, manpower: 35 }, strength: 40, type: 'cavalry', speed: 1.5 },
  { id: 'siege', name: 'Machiny oblężnicze', cost: { gold: 100, iron: 40, wood: 50, manpower: 20 }, strength: 15, type: 'siege', speed: 0.5 }
];

// ========== TECH ==========
const TECHNOLOGIES = [
  { id: 'agriculture', name: 'Rolnictwo', cost: 50, effect: { food: 1.1 }, desc: '+10% produkcji żywności' },
  { id: 'mining', name: 'Górnictwo', cost: 60, effect: { iron: 1.15 }, desc: '+15% żelaza' },
  { id: 'military', name: 'Sztuka wojenna', cost: 80, effect: { discipline: 1.1 }, desc: '+10% dyscypliny armii' },
  { id: 'trade', name: 'Szlaki handlowe', cost: 70, effect: { gold: 1.12 }, desc: '+12% złota z handlu' },
  { id: 'fortification', name: 'Fortyfikacje', cost: 90, effect: { defense: 1.2 }, desc: '+20% obrony fortów' },
  { id: 'naval', name: 'Żegluga', cost: 75, effect: { navy: 1.2 }, desc: '+20% siły floty' },
  { id: 'administration', name: 'Administracja', cost: 100, effect: { tax: 1.15 }, desc: '+15% podatków' },
  { id: 'engineering', name: 'Inżynieria', cost: 110, effect: { construction: 0.85 }, desc: '-15% kosztu budowli' }
];

// ========== GENERAŁOWIE ==========
const GENERAL_TRAITS = [
  { id: 'aggressive', name: 'Agresywny', effect: { attack: 1.15 } },
  { id: 'defensive', name: 'Obrońca', effect: { defense: 1.2 } },
  { id: 'logistic', name: 'Logistyk', effect: { supply: 1.25 } },
  { id: 'charismatic', name: 'Charyzmatyczny', effect: { morale: 1.15 } },
  { id: 'engineer', name: 'Inżynier', effect: { siege: 1.3 } },
  { id: 'scout', name: 'Zwiadowca', effect: { speed: 1.2, vision: 1.3 } }
];

const GENERAL_NAMES = [
  'Marcus Aurelius', 'Lucius Vorenus', 'Gaius Julius', 'Titus Pullo', 'Scipio Africanus',
  'Hannibal Barca', 'Hasdrubal', 'Mithridates', 'Vercingetorix', 'Arminius',
  'Cyrus the Great', 'Darius', 'Alexander', 'Pyrrhus', 'Leonidas',
  'Boudica', 'Ambiorix', 'Decebalus', 'Shapur', 'Odenathus'
];

// ========== SEASONS ==========
const SEASONS = ['Wiosna', 'Lato', 'Jesień', 'Zima'];
const SEASON_EFFECTS = {
  'Wiosna': { food: 1.1, movement: 1.0 },
  'Lato': { food: 1.2, movement: 1.1 },
  'Jesień': { food: 1.0, movement: 0.95 },
  'Zima': { food: 0.7, movement: 0.7, attrition: 1.3 }
};
