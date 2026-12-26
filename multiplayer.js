// ========== CORE GAME STATE ==========
class Game {
  constructor() {
    this.provinces = [];
    this.players = {};
    this.localPlayerId = null;
    this.year = 1;
    this.seasonIdx = 0;
    this.turn = 1;
    this.speed = 1; // 0 = paused
    this.selectedProvince = null;
    this.log = [];
    this.generals = {};
    this.technologies = {}; // playerId -> set of tech ids
    this.roomCode = null;
    this.isHost = false;
    this.started = false;
  }

  init(provinceCount = 320) {
    const gen = new MapGenerator(provinceCount);
    this.provinces = gen.generate();
    this.log.push({ turn: 0, text: 'Świat został stworzony. Wolne ziemie czekają na kolonizację.' });
  }

  addPlayer(id, name, civId) {
    const civ = CIVILIZATIONS.find(c => c.id === civId) || CIVILIZATIONS[0];
    this.players[id] = {
      id,
      name,
      civId: civ.id,
      civName: civ.name,
      color: civ.color,
      colorDark: civ.colorDark,
      bonus: { ...civ.bonus },
      resources: {
        gold: 200,
        food: 150,
        wood: 100,
        iron: 50,
        manpower: 80
      },
      capitalId: null,
      researched: new Set(),
      generals: []
    };
    this.technologies[id] = new Set();
  }

  assignStartingLand(playerId) {
    // Find a good free province cluster
    const free = this.provinces.filter(p => p.owner === null);
    if (free.length === 0) return;

    // Prefer plains near center-ish
    free.sort((a, b) => {
      const score = (p) => {
        let s = 0;
        if (p.terrain === 'plains') s += 3;
        if (p.terrain === 'coast') s += 1;
        s += p.neighbors.length * 0.5;
        s -= Math.abs(p.x - 800) / 200;
        s -= Math.abs(p.y - 500) / 200;
        return s;
      };
      return score(b) - score(a);
    });

    const capital = free[0];
    capital.owner = playerId;
    capital.isCapital = true;
    capital.population = 3500;
    capital.development = 4;
    capital.buildings = ['farm', 'barracks', 'market'];
    capital.army = [{ unitId: 'legion', count: 3 }, { unitId: 'archer', count: 2 }];
    
    this.players[playerId].capitalId = capital.id;

    // Give 3-5 neighboring provinces
    const claimed = new Set([capital.id]);
    const queue = [...capital.neighbors];
    let given = 0;
    const maxExtra = 3 + Math.floor(Math.random() * 3);

    while (queue.length && given < maxExtra) {
      const nid = queue.shift();
      if (claimed.has(nid)) continue;
      const np = this.provinces[nid];
      if (np.owner !== null) continue;
      np.owner = playerId;
      np.population = 1200 + Math.floor(Math.random() * 1000);
      np.buildings = ['farm'];
      claimed.add(nid);
      given++;
      queue.push(...np.neighbors);
    }

    this.addLog(`${this.players[playerId].name} założył stolicę w ${capital.name}`);
  }

  getSeason() {
    return SEASONS[this.seasonIdx];
  }

  nextTurn() {
    if (!this.started) return;

    // Process production for all players
    for (const pid of Object.keys(this.players)) {
      this._produce(pid);
    }

    // Attrition in winter for armies in enemy/free land
    if (this.getSeason() === 'Zima') {
      this._winterAttrition();
    }

    // Advance time
    this.seasonIdx++;
    if (this.seasonIdx >= 4) {
      this.seasonIdx = 0;
      this.year++;
    }
    this.turn++;

    this.addLog(`— Tura ${this.turn} • ${this.getSeason()} ${this.year} —`);
  }

  _produce(playerId) {
    const player = this.players[playerId];
    if (!player) return;
    const bonus = player.bonus || {};
    const seasonMult = SEASON_EFFECTS[this.getSeason()] || {};

    let gold = 0, food = 0, wood = 0, iron = 0, manpower = 0;

    for (const p of this.provinces) {
      if (p.owner !== playerId) continue;

      // Base from population & development
      const popFactor = p.population / 1000;
      gold += 2 * p.development * popFactor;
      food += 3 * p.development * popFactor * (seasonMult.food || 1);
      manpower += 1.5 * popFactor;

      // Terrain
      if (p.terrain === 'forest') wood += 4;
      if (p.terrain === 'mountain' || p.terrain === 'hill') iron += 2;
      if (p.terrain === 'plains') food += 3;
      if (p.terrain === 'coast') gold += 2;

      // Buildings
      for (const bid of p.buildings) {
        const b = BUILDINGS.find(x => x.id === bid);
        if (!b || !b.effect) continue;
        if (b.effect.gold) gold += b.effect.gold;
        if (b.effect.food) food += b.effect.food * (seasonMult.food || 1);
        if (b.effect.wood) wood += b.effect.wood;
        if (b.effect.iron) iron += b.effect.iron;
        if (b.effect.manpower) manpower += b.effect.manpower;
        if (b.effect.trade) gold += b.effect.trade;
      }
    }

    // Civilization bonuses
    if (bonus.gold) gold *= bonus.gold;
    if (bonus.food) food *= bonus.food;
    if (bonus.wood) wood *= bonus.wood;
    if (bonus.manpower) manpower *= bonus.manpower;

    // Tech bonuses
    const techs = this.technologies[playerId] || new Set();
    if (techs.has('agriculture')) food *= 1.1;
    if (techs.has('mining')) iron *= 1.15;
    if (techs.has('trade')) gold *= 1.12;
    if (techs.has('administration')) gold *= 1.15;

    player.resources.gold += Math.floor(gold);
    player.resources.food += Math.floor(food);
    player.resources.wood += Math.floor(wood);
    player.resources.iron += Math.floor(iron);
    player.resources.manpower += Math.floor(manpower);

    // Population growth
    for (const p of this.provinces) {
      if (p.owner === playerId && player.resources.food > 0) {
        const growth = Math.floor(p.population * 0.02 * (seasonMult.food || 1));
        p.population = Math.min(15000, p.population + growth);
      }
    }
  }

  _winterAttrition() {
    for (const p of this.provinces) {
      if (!p.army || p.army.length === 0) continue;
      // Simple attrition if not in owned land
      // (simplified – full version would check supply lines)
    }
  }

  canColonize(provinceId, playerId) {
    const p = this.provinces[provinceId];
    if (!p || p.owner !== null) return false;
    // Must border owned province
    return p.neighbors.some(nid => this.provinces[nid].owner === playerId);
  }

  colonize(provinceId, playerId) {
    if (!this.canColonize(provinceId, playerId)) return false;
    const player = this.players[playerId];
    const cost = { gold: 30, manpower: 15, food: 20 };
    if (player.resources.gold < cost.gold || player.resources.manpower < cost.manpower || player.resources.food < cost.food) {
      return false;
    }
    player.resources.gold -= cost.gold;
    player.resources.manpower -= cost.manpower;
    player.resources.food -= cost.food;

    const p = this.provinces[provinceId];
    p.owner = playerId;
    p.population = 600;
    p.buildings = [];
    this.addLog(`${player.name} skolonizował ${p.name}`);
    return true;
  }

  canBuild(provinceId, buildingId, playerId) {
    const p = this.provinces[provinceId];
    if (!p || p.owner !== playerId) return false;
    if (p.buildings.includes(buildingId)) return false;
    const b = BUILDINGS.find(x => x.id === buildingId);
    if (!b) return false;
    if (b.req && !p.buildings.includes(b.req)) return false;
    if (b.coastal && p.terrain !== 'coast') return false;
    const player = this.players[playerId];
    for (const [res, amount] of Object.entries(b.cost)) {
      if ((player.resources[res] || 0) < amount) return false;
    }
    return true;
  }

  build(provinceId, buildingId, playerId) {
    if (!this.canBuild(provinceId, buildingId, playerId)) return false;
    const b = BUILDINGS.find(x => x.id === buildingId);
    const player = this.players[playerId];
    for (const [res, amount] of Object.entries(b.cost)) {
      player.resources[res] -= amount;
    }
    this.provinces[provinceId].buildings.push(buildingId);
    if (buildingId === 'fort') this.provinces[provinceId].fortLevel = 1;
    this.addLog(`${player.name} zbudował ${b.name} w ${this.provinces[provinceId].name}`);
    return true;
  }

  canRecruit(provinceId, unitId, playerId) {
    const p = this.provinces[provinceId];
    if (!p || p.owner !== playerId) return false;
    const u = UNITS.find(x => x.id === unitId);
    if (!u) return false;
    const player = this.players[playerId];
    for (const [res, amount] of Object.entries(u.cost)) {
      if ((player.resources[res] || 0) < amount) return false;
    }
    // Need barracks for advanced units
    if (['legion', 'cavalry', 'heavy_cav', 'siege'].includes(unitId) && !p.buildings.includes('barracks')) {
      return false;
    }
    if (['cavalry', 'heavy_cav'].includes(unitId) && !p.buildings.includes('stable')) {
      return false;
    }
    return true;
  }

  recruit(provinceId, unitId, playerId) {
    if (!this.canRecruit(provinceId, unitId, playerId)) return false;
    const u = UNITS.find(x => x.id === unitId);
    const player = this.players[playerId];
    for (const [res, amount] of Object.entries(u.cost)) {
      player.resources[res] -= amount;
    }
    const p = this.provinces[provinceId];
    if (!p.army) p.army = [];
    const existing = p.army.find(a => a.unitId === unitId);
    if (existing) existing.count++;
    else p.army.push({ unitId, count: 1 });
    this.addLog(`${player.name} zrekrutował ${u.name} w ${p.name}`);
    return true;
  }

  canAttack(fromId, toId, playerId) {
    const from = this.provinces[fromId];
    const to = this.provinces[toId];
    if (!from || !to) return false;
    if (from.owner !== playerId) return false;
    if (!from.army || from.army.length === 0) return false;
    if (!from.neighbors.includes(toId)) return false;
    if (to.owner === playerId) return false; // no self-attack
    return true;
  }

  attack(fromId, toId, playerId) {
    if (!this.canAttack(fromId, toId, playerId)) return null;
    const from = this.provinces[fromId];
    const to = this.provinces[toId];
    const attacker = this.players[playerId];

    // Calculate strengths
    let atkStr = 0;
    for (const a of from.army) {
      const u = UNITS.find(x => x.id === a.unitId);
      atkStr += (u ? u.strength : 10) * a.count;
    }
    // Civ bonus
    if (attacker.bonus.discipline) atkStr *= attacker.bonus.discipline;
    if (attacker.bonus.infantry) atkStr *= 1 + (attacker.bonus.infantry - 1) * 0.5;

    let defStr = 10 + to.development * 3 + to.fortLevel * 20;
    defStr += to.population / 200;
    if (to.army) {
      for (const a of to.army) {
        const u = UNITS.find(x => x.id === a.unitId);
        defStr += (u ? u.strength : 10) * a.count;
      }
    }
    if (to.owner && this.players[to.owner]?.bonus?.discipline) {
      defStr *= this.players[to.owner].bonus.discipline;
    }

    // Random factor
    atkStr *= 0.85 + Math.random() * 0.3;
    defStr *= 0.85 + Math.random() * 0.3;

    const result = {
      success: atkStr > defStr,
      atkStr: Math.floor(atkStr),
      defStr: Math.floor(defStr),
      losses: {}
    };

    if (result.success) {
      // Attacker takes province, loses some troops
      const lossRatio = Math.min(0.6, defStr / atkStr * 0.7);
      from.army = from.army.map(a => ({
        ...a,
        count: Math.max(0, Math.floor(a.count * (1 - lossRatio)))
      })).filter(a => a.count > 0);

      // Move remaining army
      to.army = [...from.army];
      from.army = [];
      to.owner = playerId;
      to.fortLevel = 0;
      // Destroy some buildings randomly
      to.buildings = to.buildings.filter(() => Math.random() > 0.3);

      const defenderName = to.owner && this.players[to.owner] ? this.players[to.owner].name : 'Wolne ziemie';
      this.addLog(`${attacker.name} zdobył ${to.name}! (${result.atkStr} vs ${result.defStr})`);
    } else {
      // Attacker loses more
      const lossRatio = Math.min(0.8, 0.4 + defStr / atkStr * 0.4);
      from.army = from.army.map(a => ({
        ...a,
        count: Math.max(0, Math.floor(a.count * (1 - lossRatio)))
      })).filter(a => a.count > 0);
      this.addLog(`${attacker.name} odparty pod ${to.name} (${result.atkStr} vs ${result.defStr})`);
    }
    return result;
  }

  research(techId, playerId) {
    const tech = TECHNOLOGIES.find(t => t.id === techId);
    if (!tech) return false;
    const player = this.players[playerId];
    if (!player) return false;
    if (this.technologies[playerId].has(techId)) return false;
    if (player.resources.gold < tech.cost) return false;
    player.resources.gold -= tech.cost;
    this.technologies[playerId].add(techId);
    this.addLog(`${player.name} zbadał technologię: ${tech.name}`);
    return true;
  }

  hireGeneral(playerId) {
    const player = this.players[playerId];
    if (!player || player.resources.gold < 80) return null;
    player.resources.gold -= 80;
    const name = GENERAL_NAMES[Math.floor(Math.random() * GENERAL_NAMES.length)];
    const trait = GENERAL_TRAITS[Math.floor(Math.random() * GENERAL_TRAITS.length)];
    const g = {
      id: 'g' + Date.now() + Math.random().toString(36).slice(2, 6),
      name,
      trait,
      level: 1,
      provinceId: player.capitalId
    };
    player.generals.push(g);
    this.addLog(`${player.name} wynajął generała ${name} (${trait.name})`);
    return g;
  }

  addLog(text) {
    this.log.push({ turn: this.turn, text });
    if (this.log.length > 100) this.log.shift();
  }

  getPlayerProvinces(playerId) {
    return this.provinces.filter(p => p.owner === playerId);
  }

  serialize() {
    // Minimal state for multiplayer sync (simplified)
    return {
      year: this.year,
      seasonIdx: this.seasonIdx,
      turn: this.turn,
      provinces: this.provinces.map(p => ({
        id: p.id,
        owner: p.owner,
        population: p.population,
        buildings: p.buildings,
        army: p.army,
        fortLevel: p.fortLevel,
        isCapital: p.isCapital
      })),
      players: Object.fromEntries(
        Object.entries(this.players).map(([id, pl]) => [id, {
          id: pl.id,
          name: pl.name,
          civId: pl.civId,
          color: pl.color,
          resources: pl.resources,
          capitalId: pl.capitalId
        }])
      )
    };
  }
}
