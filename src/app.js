const STORAGE_KEY = "pax-historia-style-save-v2";
const TUTORIAL_KEY = "pax-historia-tutorial-skipped-v1";

const TIME_JUMPS = [
  { id: "week", label: "1 week", days: 7, turns: 1 },
  { id: "month", label: "1 month", days: 30, turns: 2 },
  { id: "six-months", label: "6 months", days: 182, turns: 4 },
  { id: "year", label: "1 year", days: 365, turns: 7 }
];

const PRESETS = [
  {
    id: "ww2-delay",
    title: "1936: Delayed World War",
    date: "1936-01-01",
    era: "industrial",
    brief: "Europe is armed, bitter, and not yet committed to catastrophe.",
    nations: ["Germany", "France", "Britain", "Soviet Union", "Italy", "Poland"],
    resources: ["coal", "steel", "grain", "oil", "industry", "political capital"],
    tension: 58
  },
  {
    id: "cold-war",
    title: "1962: Missile Autumn",
    date: "1962-10-16",
    era: "modern",
    brief: "Nuclear pressure, proxy wars, fragile allies, and one bad week from disaster.",
    nations: ["United States", "Soviet Union", "Cuba", "China", "Britain", "France"],
    resources: ["oil", "uranium", "industry", "grain", "intelligence", "political capital"],
    tension: 72
  },
  {
    id: "modern-crisis",
    title: "2026: Global Escalation",
    date: "2026-01-05",
    era: "modern",
    brief: "Energy shocks, sanctions, cyber pressure, and alliances under stress.",
    nations: ["United States", "China", "Russia", "European Union", "Iran", "India"],
    resources: ["oil", "rare earths", "food", "semiconductors", "cyber", "political capital"],
    tension: 64
  },
  {
    id: "fictional",
    title: "Custom: Fractured Continent",
    date: "1848-03-01",
    era: "industrial",
    brief: "A fictional continent enters a revolutionary century.",
    nations: ["Aurelia", "Veyron", "Karsh", "Mirell", "Thalor", "Odrin"],
    resources: ["grain", "iron", "gold", "timber", "coal", "political capital"],
    tension: 42
  }
];

const REGION_BLUEPRINTS = [
  { id: "northwatch", name: "Northwatch", points: "128,84 284,54 340,154 260,250 112,220 72,142", label: [202, 151] },
  { id: "iron-vale", name: "Iron Vale", points: "340,154 492,96 586,178 536,308 380,294 260,250", label: [430, 218] },
  { id: "crown-bay", name: "Crown Bay", points: "586,178 756,126 862,220 816,366 662,358 536,308", label: [692, 263] },
  { id: "grey-marsh", name: "Grey Marsh", points: "112,220 260,250 302,394 202,512 82,450 54,312", label: [173, 356] },
  { id: "orchard-steppe", name: "Orchard Steppe", points: "260,250 380,294 430,456 326,584 202,512 302,394", label: [325, 414] },
  { id: "sunspire", name: "Sunspire", points: "380,294 536,308 592,464 506,610 430,456", label: [500, 420] },
  { id: "velar-coast", name: "Velar Coast", points: "536,308 662,358 720,526 606,644 506,610 592,464", label: [616, 483] },
  { id: "aster-dunes", name: "Aster Dunes", points: "662,358 816,366 900,506 804,650 606,644 720,526", label: [760, 509] },
  { id: "red-salt", name: "Red Salt", points: "72,142 112,220 54,312 24,244 28,176", label: [72, 230] },
  { id: "glass-delta", name: "Glass Delta", points: "804,650 900,506 952,592 908,704", label: [874, 616] }
];

const SCENARIO_MAPS = {
  "ww2-delay": {
    title: "European Crisis Map",
    note: "Regions are abstracted theaters, not exact borders. Front lines, capitals, and flashpoints are the important signals.",
    regions: [
      ["northwatch", "British Isles", "industry", "Naval airfields and imperial logistics."],
      ["iron-vale", "Northern France", "steel", "Fortified borderland and industrial heartland."],
      ["crown-bay", "Western Germany", "coal", "Factories, rail junctions, and revisionist pressure."],
      ["grey-marsh", "Iberian Approaches", "grain", "Neutral ports and vulnerable sea lanes."],
      ["orchard-steppe", "Alpine Corridor", "industry", "Mountain passes linking central Europe."],
      ["sunspire", "Northern Italy", "steel", "Industrial cities and contested alliances."],
      ["velar-coast", "Polish Corridor", "grain", "The crisis line between Germany and Poland."],
      ["aster-dunes", "Western USSR", "oil", "Deep reserves and strategic depth."],
      ["red-salt", "Atlantic Command", "oil", "Convoy routes and naval choke points."],
      ["glass-delta", "Black Sea Basin", "grain", "Ports, grain, and southern access."]
    ],
    capitals: [
      ["London", 185, 132, "britain"],
      ["Paris", 420, 224, "france"],
      ["Berlin", 686, 248, "germany"],
      ["Warsaw", 616, 464, "poland"],
      ["Rome", 490, 506, "italy"],
      ["Moscow", 810, 526, "soviet-union"]
    ],
    flashpoints: [
      ["Rhineland", 610, 244],
      ["Danzig", 634, 418],
      ["Baltic Pressure", 742, 338]
    ]
  },
  "cold-war": {
    title: "Cold War Crisis Map",
    note: "The map emphasizes spheres of influence, launch sites, and proxy pressure.",
    regions: [
      ["northwatch", "North America", "industry", "Strategic command, industry, and domestic opinion."],
      ["iron-vale", "North Atlantic", "oil", "Submarine lanes and alliance logistics."],
      ["crown-bay", "Western Europe", "industry", "NATO governments under pressure."],
      ["grey-marsh", "Caribbean", "intelligence", "Missile sites, covert networks, and naval blockade risk."],
      ["orchard-steppe", "Mediterranean", "oil", "Fleet access and regional bases."],
      ["sunspire", "Eastern Europe", "uranium", "Warsaw Pact depth and political control."],
      ["velar-coast", "Middle East", "oil", "Energy, coups, and proxy influence."],
      ["aster-dunes", "Soviet Heartland", "uranium", "Nuclear command and strategic reserves."],
      ["red-salt", "Pacific Rim", "industry", "Asian alliance chain and forward bases."],
      ["glass-delta", "South China Sea", "grain", "Shipping lanes and ideological competition."]
    ],
    capitals: [
      ["Washington", 185, 132, "united-states"],
      ["Havana", 172, 380, "cuba"],
      ["London", 700, 230, "britain"],
      ["Paris", 760, 274, "france"],
      ["Moscow", 806, 456, "soviet-union"],
      ["Beijing", 882, 620, "china"]
    ],
    flashpoints: [
      ["Cuban Missile Sites", 190, 405],
      ["Berlin", 672, 326],
      ["Nuclear Hotline", 470, 152]
    ]
  },
  "modern-crisis": {
    title: "Modern Pressure Map",
    note: "This map tracks supply chains, cyber pressure, energy routes, and contested blocs.",
    regions: [
      ["northwatch", "North America", "semiconductors", "Financial power, tech production, and alliance coordination."],
      ["iron-vale", "Atlantic Network", "cyber", "Data cables, intelligence sharing, and sanctions enforcement."],
      ["crown-bay", "European Union", "industry", "Energy politics and coalition bargaining."],
      ["grey-marsh", "Latin America", "food", "Food exports and diplomatic swing space."],
      ["orchard-steppe", "North Africa", "oil", "Migration, energy, and maritime security."],
      ["sunspire", "Middle East", "oil", "Energy routes and escalation ladders."],
      ["velar-coast", "Central Asia", "rare earths", "Minerals, corridors, and border influence."],
      ["aster-dunes", "East Asia", "semiconductors", "Trade chokepoints and high-tech deterrence."],
      ["red-salt", "Arctic Routes", "oil", "New shipping lanes and military staging."],
      ["glass-delta", "Indian Ocean", "food", "Sea lanes and non-aligned leverage."]
    ],
    capitals: [
      ["Washington", 190, 132, "united-states"],
      ["Brussels", 708, 242, "european-union"],
      ["Moscow", 606, 418, "russia"],
      ["Tehran", 512, 502, "iran"],
      ["New Delhi", 788, 608, "india"],
      ["Beijing", 842, 488, "china"]
    ],
    flashpoints: [
      ["Taiwan Strait", 834, 520],
      ["Energy Corridor", 548, 470],
      ["Sanctions Grid", 420, 170]
    ]
  },
  fictional: {
    title: "Fractured Continent Map",
    note: "A fictional continent with ports, passes, river valleys, and symbolic capitals.",
    regions: [
      ["northwatch", "Northwatch", "grain", "Cold highlands and fortress roads."],
      ["iron-vale", "Iron Vale", "iron", "Mines and cannon foundries."],
      ["crown-bay", "Crown Bay", "gold", "Ports, finance, and aristocratic influence."],
      ["grey-marsh", "Grey Marsh", "timber", "Wetlands, smugglers, and rebel safe houses."],
      ["orchard-steppe", "Orchard Steppe", "grain", "Food belt and cavalry routes."],
      ["sunspire", "Sunspire", "coal", "Industrial cities beneath temple cliffs."],
      ["velar-coast", "Velar Coast", "timber", "Shipyards and trade fleets."],
      ["aster-dunes", "Aster Dunes", "gold", "Caravan routes and old desert claims."],
      ["red-salt", "Red Salt", "iron", "Salt forts and western raiders."],
      ["glass-delta", "Glass Delta", "coal", "Delta factories and river tolls."]
    ],
    capitals: [
      ["Aurel", 206, 154, "aurelia"],
      ["Veyr", 430, 220, "veyron"],
      ["Kar Hold", 696, 266, "karsh"],
      ["Mire", 172, 356, "mirell"],
      ["Thal", 616, 486, "thalor"],
      ["Odrin", 760, 510, "odrin"]
    ],
    flashpoints: [
      ["Old Border", 380, 300],
      ["River Toll", 610, 452],
      ["Western Raids", 84, 246]
    ]
  }
};

const NEIGHBORS = {
  northwatch: ["iron-vale", "grey-marsh", "red-salt"],
  "iron-vale": ["northwatch", "crown-bay", "orchard-steppe", "sunspire"],
  "crown-bay": ["iron-vale", "sunspire", "velar-coast", "aster-dunes"],
  "grey-marsh": ["northwatch", "orchard-steppe", "red-salt"],
  "orchard-steppe": ["grey-marsh", "iron-vale", "sunspire"],
  sunspire: ["iron-vale", "orchard-steppe", "crown-bay", "velar-coast"],
  "velar-coast": ["sunspire", "crown-bay", "aster-dunes"],
  "aster-dunes": ["crown-bay", "velar-coast", "glass-delta"],
  "red-salt": ["northwatch", "grey-marsh"],
  "glass-delta": ["aster-dunes"]
};

const COLORS = ["#4db0ff", "#ffd166", "#6ee7a8", "#b692ff", "#ff667f", "#69e6f2"];

let world = normalizeWorld(loadSave());
let setup = { preset: PRESETS[0].id, country: PRESETS[0].nations[0], seed: "" };
let selectedRegionId = world?.regions?.[0]?.id || "northwatch";
let selectedNationId = world?.nations?.find((item) => item.id !== world.playerId)?.id || world?.playerId || "";
let activePanel = "actions";
let actionText = "";
let chatDraft = "";
let timeJumpId = "month";
let historyIndex = null;
let soundOn = true;
let modalMode = null;
let audioContext = null;
let tutorialOpen = Boolean(world) && localStorage.getItem(TUTORIAL_KEY) !== "true";
let onlineRoom = {
  code: localStorage.getItem("pax-room-code") || "",
  playerId: localStorage.getItem("pax-player-id") || "",
  playerName: localStorage.getItem("pax-player-name") || "Host",
  joinCode: "",
  status: "",
  data: null
};

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function rng(seed) {
  let t = seed % 2147483647;
  if (t <= 0) t += 2147483646;
  return () => {
    t = (t * 16807) % 2147483647;
    return (t - 1) / 2147483646;
  };
}

function hashSeed(text) {
  const raw = String(text || Date.now());
  let h = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick(rand, arr) {
  return arr[Math.floor(rand() * arr.length)];
}

function shuffle(rand, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function makeWorld(presetId, country, seedText) {
  const preset = PRESETS.find((item) => item.id === presetId) || PRESETS[0];
  const mapProfile = SCENARIO_MAPS[preset.id] || SCENARIO_MAPS.fictional;
  const seed = hashSeed(`${preset.id}-${country}-${seedText || Date.now()}`);
  const rand = rng(seed);
  const nations = preset.nations.map((name, index) => ({
    id: slug(name),
    name,
    color: COLORS[index % COLORS.length],
    doctrine: toTitle(pick(rand, ["status quo", "revisionist", "anti-imperial", "mercantile", "security-first", "ideological"])),
    leader: toTitle(pick(rand, ["cautious cabinet", "military council", "popular front", "royal court", "party congress", "technocratic bloc"])),
    goals: shuffle(rand, ["Secure borders", "Gain prestige", "Avoid collapse", "Build industry", "Contain rivals", "Expand influence"]).slice(0, 2),
    stats: {
      economy: Math.floor(42 + rand() * 30),
      military: Math.floor(38 + rand() * 32),
      stability: Math.floor(40 + rand() * 34),
      technology: Math.floor(34 + rand() * 34),
      influence: Math.floor(35 + rand() * 34)
    },
    resources: Object.fromEntries(preset.resources.map((resource) => [resource, Math.floor(2 + rand() * 5)])),
    relations: {},
    treaties: {},
    chat: [{ from: "system", text: `${name} enters the scenario with a ${preset.brief.toLowerCase()}` }],
    lastMove: "No move yet"
  }));

  nations.forEach((a) => {
    nations.forEach((b) => {
      if (a.id !== b.id) a.relations[b.id] = Math.floor(-preset.tension / 2 + rand() * 55);
    });
  });

  const regionProfiles = Object.fromEntries(mapProfile.regions.map((item) => [item[0], item]));
  const regions = REGION_BLUEPRINTS.map((region, index) => {
    const profile = regionProfiles[region.id] || [region.id, region.name, preset.resources[index % preset.resources.length], "Strategic region."];
    return {
    ...region,
    name: profile[1],
    owner: nations[index % nations.length].id,
    resource: profile[2],
    description: profile[3],
    unrest: Math.floor(rand() * 35 + preset.tension / 8),
    industry: Math.floor(30 + rand() * 60),
    fort: Math.floor(1 + rand() * 5),
    front: false
    };
  });

  const playerId = slug(country);
  return {
    presetId: preset.id,
    scenarioTitle: preset.title,
    brief: preset.brief,
    date: preset.date,
    turn: 1,
    seed,
    era: preset.era,
    mapTitle: mapProfile.title,
    mapNote: mapProfile.note,
    capitals: mapProfile.capitals,
    flashpoints: mapProfile.flashpoints,
    playerId,
    nations,
    regions,
    wars: [],
    inbox: [`Scenario loaded: ${preset.title}. You are playing ${country}.`],
    chronicle: [`${preset.date}: ${preset.brief}`],
    worldState: "Unstable opening position.",
    history: [],
    savedAt: null,
    gameOver: false
  };
}

function toTitle(text) {
  return String(text)
    .split(/([\s-]+)/)
    .map((part) => (/^[a-z]/.test(part) ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join("");
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function preset() {
  return PRESETS.find((item) => item.id === (world?.presetId || setup.preset)) || PRESETS[0];
}

function normalizeWorld(saved) {
  if (!saved) return null;
  const mapProfile = SCENARIO_MAPS[saved.presetId] || SCENARIO_MAPS.fictional;
  saved.mapTitle ||= mapProfile.title;
  saved.mapNote ||= mapProfile.note;
  saved.capitals ||= mapProfile.capitals;
  saved.flashpoints ||= mapProfile.flashpoints;
  if (!saved.worldState || saved.worldState === "unstable") saved.worldState = "Unstable opening position.";
  const profiles = Object.fromEntries(mapProfile.regions.map((item) => [item[0], item]));
  saved.regions = (saved.regions || []).map((region) => {
    const profile = profiles[region.id] || [region.id, region.name, region.resource, "Strategic region."];
    return {
      ...region,
      name: profile[1],
      resource: profile[2],
      description: region.description || profile[3]
    };
  });
  saved.nations = (saved.nations || []).map((item) => ({
    ...item,
    doctrine: toTitle(item.doctrine || "Status Quo"),
    leader: toTitle(item.leader || "National Cabinet"),
    goals: (item.goals || []).map(toTitle)
  }));
  return saved;
}

function nation(id) {
  return world.nations.find((item) => item.id === id);
}

function player() {
  return nation(world.playerId);
}

function selectedNation() {
  return nation(selectedNationId) || world.nations.find((item) => item.id !== world.playerId) || player();
}

function regionsOf(ownerId) {
  return world.regions.filter((region) => region.owner === ownerId);
}

function relation(aId, bId) {
  return nation(aId)?.relations?.[bId] ?? 0;
}

function setRelation(aId, bId, delta) {
  const a = nation(aId);
  const b = nation(bId);
  if (!a || !b || a.id === b.id) return;
  a.relations[b.id] = clamp((a.relations[b.id] || 0) + delta, -100, 100);
  b.relations[a.id] = clamp((b.relations[a.id] || 0) + delta, -100, 100);
}

function score(item) {
  return Object.values(item.stats).reduce((sum, value) => sum + value, 0) + regionsOf(item.id).length * 32;
}

function selectedRegion() {
  return world.regions.find((region) => region.id === selectedRegionId) || world.regions[0];
}

function snapshot() {
  world.history = [{
    date: world.date,
    turn: world.turn,
    title: world.worldState,
    data: JSON.stringify({ ...world, history: [] })
  }, ...world.history].slice(0, 24);
}

function restoreHistory(index) {
  const entry = world.history[index];
  if (!entry) return;
  const restored = JSON.parse(entry.data);
  restored.history = world.history;
  world = restored;
  historyIndex = index;
  selectedRegionId = world.regions[0]?.id || selectedRegionId;
  selectedNationId = world.nations.find((item) => item.id !== world.playerId)?.id || world.playerId;
  render();
}

function advanceDate(dateText, days) {
  const date = new Date(`${dateText}T00:00:00`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function parseIntent(text) {
  const lower = text.toLowerCase();
  return {
    war: /(invade|attack|war|annex|bomb|strike|mobilize)/.test(lower),
    diplomacy: /(treaty|alliance|talk|negotiate|diplomat|peace|summit)/.test(lower),
    economy: /(build|factory|trade|economy|invest|industry|rail|port)/.test(lower),
    stability: /(reform|stability|police|welfare|election|propaganda|unrest)/.test(lower),
    intelligence: /(spy|cyber|intelligence|sabotage|covert|coup)/.test(lower),
    target: world.nations.find((item) => item.id !== world.playerId && lower.includes(item.name.toLowerCase()))
  };
}

function simulateJump() {
  if (!world || world.gameOver) return;
  const jump = TIME_JUMPS.find((item) => item.id === timeJumpId) || TIME_JUMPS[1];
  const command = actionText.trim() || "Maintain the current policy and react cautiously to events.";
  const lines = [];
  snapshot();
  historyIndex = null;
  world.date = advanceDate(world.date, jump.days);

  for (let step = 0; step < jump.turns; step += 1) {
    const rand = rng(world.seed + world.turn * 1009 + step * 79 + command.length);
    runPlayerCommand(command, rand, lines);
    runAiNations(rand, lines);
    resolveWars(rand, lines);
    produce(rand);
    world.turn += 1;
  }

  generateWorldState(lines);
  world.inbox = [...lines.slice(-5).reverse(), ...world.inbox].slice(0, 28);
  world.chronicle = [`${world.date}: ${world.worldState}`, ...lines.reverse(), ...world.chronicle].slice(0, 60);
  actionText = "";
  saveWorld();
  playSound("jump");
  render();
}

function runPlayerCommand(command, rand, lines) {
  const actor = player();
  const intent = parseIntent(command);
  actor.lastMove = command;
  actor.chat = [...actor.chat, { from: "you", text: command }].slice(-24);

  if (intent.economy) {
    actor.stats.economy = clamp(actor.stats.economy + 5, 0, 100);
    regionsOf(actor.id).forEach((region) => {
      region.industry = clamp(region.industry + 4, 0, 100);
      region.unrest = clamp(region.unrest - 1, 0, 100);
    });
    lines.push(`${actor.name} channels policy into industry and trade.`);
  }

  if (intent.stability) {
    actor.stats.stability = clamp(actor.stats.stability + 6, 0, 100);
    regionsOf(actor.id).forEach((region) => {
      region.unrest = clamp(region.unrest - 6, 0, 100);
    });
    lines.push(`${actor.name} spends political capital on domestic control.`);
  }

  if (intent.diplomacy) {
    const target = intent.target || world.nations.filter((item) => item.id !== actor.id).sort((a, b) => relation(actor.id, a.id) - relation(actor.id, b.id))[0];
    setRelation(actor.id, target.id, 12);
    actor.stats.influence = clamp(actor.stats.influence + 5, 0, 100);
    if (relation(actor.id, target.id) > 55 && rand() < 0.45) {
      actor.treaties[target.id] = "security pact";
      target.treaties[actor.id] = "security pact";
      lines.push(`${actor.name} and ${target.name} sign a security pact.`);
    } else {
      lines.push(`${actor.name} opens diplomatic channels with ${target.name}.`);
    }
  }

  if (intent.intelligence) {
    const target = intent.target || pick(rand, world.nations.filter((item) => item.id !== actor.id));
    target.stats.stability = clamp(target.stats.stability - 5, 0, 100);
    setRelation(actor.id, target.id, -8);
    lines.push(`${actor.name} runs covert pressure against ${target.name}.`);
  }

  if (intent.war) {
    const target = intent.target || bestTarget(actor.id);
    actor.stats.military = clamp(actor.stats.military + 3, 0, 100);
    startWar(actor.id, target.id, `${actor.name} escalates militarily against ${target.name}.`, lines);
  }

  if (!intent.war && !intent.diplomacy && !intent.economy && !intent.stability && !intent.intelligence) {
    actor.stats.influence = clamp(actor.stats.influence + 2, 0, 100);
    actor.stats.stability = clamp(actor.stats.stability + 1, 0, 100);
    lines.push(`${actor.name} follows a cautious holding strategy.`);
  }
}

function runAiNations(rand, lines) {
  world.nations.forEach((actor) => {
    if (actor.id === world.playerId) return;
    const enemy = bestTarget(actor.id);
    const rel = relation(actor.id, enemy.id);
    const pressure = world.wars.length * 10 + preset().tension / 4;

    if (actor.stats.stability < 32) {
      actor.stats.stability = clamp(actor.stats.stability + 5, 0, 100);
      actor.lastMove = "Suppress unrest and consolidate the state.";
      lines.push(`${actor.name} focuses inward as unrest threatens its government.`);
    } else if (rel < -48 && rand() * 100 < pressure) {
      actor.lastMove = `Escalate against ${enemy.name}.`;
      startWar(actor.id, enemy.id, `${actor.name} declares that ${enemy.name} has crossed a red line.`, lines);
    } else if (rel > 35 && rand() < 0.28) {
      actor.treaties[enemy.id] = actor.treaties[enemy.id] || "consultation pact";
      setRelation(actor.id, enemy.id, 5);
      actor.lastMove = `Quiet diplomacy with ${enemy.name}.`;
    } else {
      const focus = pick(rand, ["economy", "military", "technology", "influence"]);
      actor.stats[focus] = clamp(actor.stats[focus] + Math.floor(2 + rand() * 5), 0, 100);
      actor.lastMove = `Invest In ${toTitle(focus)}.`;
    }
  });
}

function bestTarget(actorId) {
  return world.nations
    .filter((item) => item.id !== actorId)
    .sort((a, b) => relation(actorId, a.id) - relation(actorId, b.id) || score(b) - score(a))[0];
}

function startWar(aId, bId, reason, lines = []) {
  if (world.wars.some((war) => war.sides.includes(aId) && war.sides.includes(bId))) return;
  const a = nation(aId);
  const b = nation(bId);
  if (!a || !b) return;
  delete a.treaties[bId];
  delete b.treaties[aId];
  world.wars.push({ id: `${aId}-${bId}-${world.turn}`, sides: [aId, bId], heat: 35, started: world.date, reason });
  setRelation(aId, bId, -35);
  world.regions.forEach((region) => {
    if (region.owner === aId || region.owner === bId) region.front = true;
  });
  lines.push(reason);
  playSound("war");
}

function resolveWars(rand, lines) {
  const open = [];
  world.wars.forEach((war) => {
    const a = nation(war.sides[0]);
    const b = nation(war.sides[1]);
    if (!a || !b) return;
    const aPower = a.stats.military + a.stats.economy * 0.24 + rand() * 22;
    const bPower = b.stats.military + b.stats.economy * 0.24 + rand() * 22;
    const winner = aPower >= bPower ? a : b;
    const loser = winner.id === a.id ? b : a;
    war.heat += Math.floor(10 + rand() * 20);
    winner.stats.military = clamp(winner.stats.military - 3, 0, 100);
    loser.stats.military = clamp(loser.stats.military - 7, 0, 100);
    loser.stats.stability = clamp(loser.stats.stability - 5, 0, 100);

    if (war.heat > 78 || loser.stats.military < 18 || rand() < 0.16) {
      const prize = borderPrize(winner.id, loser.id) || regionsOf(loser.id)[0];
      if (prize) {
        prize.owner = winner.id;
        prize.unrest = clamp(prize.unrest + 28, 0, 100);
        lines.push(`${winner.name} seizes ${prize.name} from ${loser.name}.`);
      }
      lines.push(`${winner.name} forces ${loser.name} into a settlement.`);
    } else {
      lines.push(`${a.name} and ${b.name} continue fighting along contested fronts.`);
      open.push(war);
    }
  });
  world.wars = open;
}

function borderPrize(winnerId, loserId) {
  const owned = regionsOf(winnerId).flatMap((region) => NEIGHBORS[region.id] || []);
  return world.regions.filter((region) => region.owner === loserId && owned.includes(region.id)).sort((a, b) => b.industry - a.industry)[0];
}

function produce(rand) {
  world.regions.forEach((region) => {
    const owner = nation(region.owner);
    if (!owner) return;
    const amount = 1 + Math.floor(region.industry / 45);
    owner.resources[region.resource] = (owner.resources[region.resource] || 0) + amount;
    region.unrest = clamp(region.unrest + Math.floor(rand() * 7) - 3, 0, 100);
  });
}

function generateWorldState(lines) {
  const warText = world.wars.length ? `${world.wars.length} Active Conflict${world.wars.length > 1 ? "s" : ""}` : "No Open Wars";
  const top = [...world.nations].sort((a, b) => score(b) - score(a))[0];
  const unstable = world.regions.filter((region) => region.unrest > 70).length;
  world.worldState = `${warText}; ${top.name} Leads The Balance Of Power; ${unstable} Unstable Region${unstable === 1 ? "" : "s"}.`;
  world.nations.forEach((item) => {
    if (regionsOf(item.id).length === 0 || item.stats.stability <= 0) {
      world.gameOver = item.id === world.playerId;
      lines.push(`${item.name} effectively collapses as a coherent actor.`);
    }
  });
}

function sendChat() {
  const target = selectedNation();
  const p = player();
  const text = chatDraft.trim();
  if (!text || target.id === p.id) return;
  target.chat = [...target.chat, { from: "you", text }].slice(-24);
  const rel = relation(p.id, target.id);
  const tone = rel > 45 ? "cooperative" : rel < -35 ? "suspicious" : "guarded";
  const reply = aiReply(target, text, tone);
  target.chat = [...target.chat, { from: target.name, text: reply }].slice(-24);
  if (/threat|war|attack|demand/i.test(text)) setRelation(p.id, target.id, -8);
  if (/trade|peace|deal|ally|support/i.test(text)) setRelation(p.id, target.id, 6);
  chatDraft = "";
  saveWorld();
  playSound("message");
  render();
}

function aiReply(target, text, tone) {
  const goal = target.goals[0];
  if (tone === "cooperative") return `We can work with this, provided it strengthens our aim to ${goal}. Send terms that respect our security.`;
  if (tone === "suspicious") return `Your message is noted. We see pressure behind your words, and our cabinet will prepare accordingly.`;
  if (/alliance|ally|support/i.test(text)) return `An alignment is possible, but we need guarantees, resources, or a shared enemy.`;
  if (/trade|oil|grain|industry|resource/i.test(text)) return `Trade is acceptable if it improves our internal position and does not expose us strategically.`;
  return `We will study your proposal. Our current priority remains to ${goal}.`;
}

function colorFor(ownerId) {
  return nation(ownerId)?.color || "#777";
}

function relationWord(value) {
  if (value >= 60) return "allied";
  if (value >= 25) return "warm";
  if (value > -25) return "neutral";
  if (value > -55) return "tense";
  return "hostile";
}

function saveWorld() {
  if (!world) return;
  world.savedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(world));
}

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function exportSave() {
  modalMode = "export";
  render();
}

function importSave(text) {
  try {
    const parsed = JSON.parse(text);
    if (!parsed.nations || !parsed.regions) throw new Error("Invalid save");
    world = normalizeWorld(parsed);
    selectedRegionId = world.regions[0]?.id || "northwatch";
    selectedNationId = world.nations.find((item) => item.id !== world.playerId)?.id || world.playerId;
    modalMode = null;
    saveWorld();
    render();
  } catch {
    toast("Could not import that save.");
  }
}

function startScenario() {
  world = makeWorld(setup.preset, setup.country, setup.seed);
  selectedRegionId = world.regions[0].id;
  selectedNationId = world.nations.find((item) => item.id !== world.playerId)?.id || world.playerId;
  actionText = "";
  chatDraft = "";
  tutorialOpen = localStorage.getItem(TUTORIAL_KEY) !== "true";
  saveWorld();
  playSound("jump");
  render();
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Request failed");
  return payload;
}

async function createOnlineRoom() {
  if (!world) return;
  try {
    const payload = await api("/api/rooms", {
      method: "POST",
      body: JSON.stringify({
        world,
        hostName: onlineRoom.playerName || "Host",
        nationId: world.playerId
      })
    });
    onlineRoom.code = payload.code;
    onlineRoom.playerId = payload.playerId;
    onlineRoom.data = payload.room;
    onlineRoom.status = `Room ${payload.code} is online.`;
    localStorage.setItem("pax-room-code", onlineRoom.code);
    localStorage.setItem("pax-player-id", onlineRoom.playerId);
    localStorage.setItem("pax-player-name", onlineRoom.playerName);
    render();
  } catch (error) {
    toast(error.message);
  }
}

async function refreshOnlineRoom() {
  const code = (onlineRoom.code || onlineRoom.joinCode).trim().toUpperCase();
  if (!code) return toast("Enter a room code first.");
  try {
    const payload = await api(`/api/rooms/${code}`);
    onlineRoom.code = code;
    onlineRoom.data = payload.room;
    onlineRoom.status = `Room ${code} refreshed.`;
    if (payload.room.world) world = normalizeWorld(payload.room.world);
    localStorage.setItem("pax-room-code", onlineRoom.code);
    render();
  } catch (error) {
    toast(error.message);
  }
}

async function joinOnlineRoom() {
  const code = onlineRoom.joinCode.trim().toUpperCase();
  if (!code) return toast("Enter a room code first.");
  try {
    const payload = await api(`/api/rooms/${code}/join`, {
      method: "POST",
      body: JSON.stringify({
        name: onlineRoom.playerName || "Player",
        nationId: world?.playerId || ""
      })
    });
    onlineRoom.code = code;
    onlineRoom.playerId = payload.playerId;
    onlineRoom.data = payload.room;
    onlineRoom.status = `Joined room ${code}.`;
    if (payload.room.world) world = normalizeWorld(payload.room.world);
    localStorage.setItem("pax-room-code", onlineRoom.code);
    localStorage.setItem("pax-player-id", onlineRoom.playerId);
    localStorage.setItem("pax-player-name", onlineRoom.playerName);
    render();
  } catch (error) {
    toast(error.message);
  }
}

async function submitOnlineOrder() {
  if (!onlineRoom.code || !onlineRoom.playerId) return toast("Create or join a room first.");
  try {
    const payload = await api(`/api/rooms/${onlineRoom.code}/orders`, {
      method: "POST",
      body: JSON.stringify({
        playerId: onlineRoom.playerId,
        nationId: world.playerId,
        order: actionText.trim() || "Maintain current policy.",
        timeJumpId
      })
    });
    onlineRoom.data = payload.room;
    onlineRoom.status = "Order submitted.";
    render();
  } catch (error) {
    toast(error.message);
  }
}

async function publishOnlineWorld() {
  if (!onlineRoom.code || !onlineRoom.playerId) return toast("Create or join a room first.");
  try {
    const payload = await api(`/api/rooms/${onlineRoom.code}/world`, {
      method: "POST",
      body: JSON.stringify({
        playerId: onlineRoom.playerId,
        world
      })
    });
    onlineRoom.data = payload.room;
    onlineRoom.status = "World state published.";
    render();
  } catch (error) {
    toast(error.message);
  }
}

function render() {
  const root = document.querySelector("#app");
  if (!world) {
    root.innerHTML = renderSetup();
    bindSetup();
    return;
  }

  const p = player();
  const region = selectedRegion();
  const owner = nation(region.owner);
  const target = selectedNation();
  const sorted = [...world.nations].sort((a, b) => score(b) - score(a));

  root.innerHTML = `
    <main class="app">
      <header class="pax-top">
        <div>
          <div class="eyebrow">${world.scenarioTitle}</div>
          <h1>${p.name}</h1>
          <p>${world.brief}</p>
        </div>
        <div class="time-machine">
          <span class="date">${world.date}</span>
          <select class="select" id="timeJump">
            ${TIME_JUMPS.map((jump) => `<option value="${jump.id}" ${jump.id === timeJumpId ? "selected" : ""}>${jump.label}</option>`).join("")}
          </select>
          <button class="button primary" data-action="jump">Simulate</button>
        </div>
      </header>

      <nav class="pax-tabs">
        <button class="${activePanel === "chats" ? "active" : ""}" data-panel="chats">Chats</button>
        <button class="${activePanel === "actions" ? "active" : ""}" data-panel="actions">Actions</button>
        <button class="${activePanel === "history" ? "active" : ""}" data-panel="history">Timeline</button>
        <button class="${activePanel === "state" ? "active" : ""}" data-panel="state">World State</button>
        <button class="${activePanel === "multiplayer" ? "active" : ""}" data-panel="multiplayer">Multiplayer</button>
      </nav>

      <section class="pax-layout">
        <article class="map-shell">
          <div class="map-status">
            <span><b>${world.mapTitle}</b> - ${world.worldState}</span>
            <span>Turn ${world.turn}</span>
          </div>
          <svg class="world-map" viewBox="0 0 980 720" role="img" aria-label="Interactive scenario map">
            <path class="sea-lane" d="M32 620 C 220 560, 340 686, 520 628 S 822 486, 952 574" />
            <path class="sea-lane" d="M80 92 C 254 132, 386 48, 526 102 S 742 102, 900 202" />
            ${world.regions.map((item) => `
              <polygon class="region ${item.id === region.id ? "selected" : ""} ${item.front ? "at-war" : ""}" data-region="${item.id}" points="${item.points}" fill="${colorFor(item.owner)}" opacity="${0.72 + item.industry / 360}"></polygon>
              <text class="map-label" x="${item.label[0]}" y="${item.label[1]}" text-anchor="middle">${item.name}</text>
            `).join("")}
            ${(world.flashpoints || []).map((point) => `
              <g class="flashpoint">
                <circle cx="${point[1]}" cy="${point[2]}" r="9"></circle>
                <text x="${point[1] + 14}" y="${point[2] + 4}">${point[0]}</text>
              </g>
            `).join("")}
            ${(world.capitals || []).map((capital) => `
              <g class="capital ${capital[3] === world.playerId ? "player-capital" : ""}">
                <rect x="${capital[1] - 5}" y="${capital[2] - 5}" width="10" height="10" rx="2"></rect>
                <text x="${capital[1] + 12}" y="${capital[2] + 4}">${capital[0]}</text>
              </g>
            `).join("")}
          </svg>
          <div class="map-tip">
            <span class="chip"><span class="dot" style="background:${owner.color}"></span>${region.name}</span>
            <span class="chip">${owner.name}</span>
            <span class="chip">${toTitle(region.resource)}</span>
            <span class="chip">Unrest ${region.unrest}</span>
          </div>
          <div class="map-note">${world.mapNote}</div>
        </article>

        <aside class="side-panel">
          ${renderPanel(p, target, sorted, region, owner)}
        </aside>
      </section>

      <footer class="bottom-bar">
        <button class="button" data-action="save">Save</button>
        <button class="button" data-action="export">Export</button>
        <button class="button" data-action="import">Import</button>
        <button class="button" data-action="sound">${soundOn ? "Sound on" : "Sound off"}</button>
        <button class="button" data-action="tutorial">Tutorial</button>
        <button class="button danger" data-action="new">New scenario</button>
      </footer>

      <div class="modal ${modalMode ? "open" : ""}" id="modal">${renderModal()}</div>
      ${tutorialOpen ? renderTutorial() : ""}
      <div class="toast" id="toast"></div>
    </main>
  `;

  bindEvents();
}

function renderSetup() {
  const selected = PRESETS.find((item) => item.id === setup.preset) || PRESETS[0];
  if (!selected.nations.includes(setup.country)) setup.country = selected.nations[0];
  return `
    <main class="setup">
      <section class="setup-hero">
        <div class="eyebrow">AI-style alternate history sandbox</div>
        <h1>Choose a scenario, choose a country, rewrite the timeline.</h1>
        <p>Pax-style play means you write policies in plain language, jump time forward, and the simulator reacts through nations, wars, diplomacy, and regional instability.</p>
      </section>
      <section class="setup-grid">
        ${PRESETS.map((item) => `
          <button class="preset-card ${setup.preset === item.id ? "active" : ""}" data-preset="${item.id}">
            <b>${item.title}</b>
            <span>${item.date}</span>
            <p>${item.brief}</p>
          </button>
        `).join("")}
      </section>
      <section class="setup-controls">
        <label>Country
          <select class="select" id="countrySelect">
            ${selected.nations.map((name) => `<option ${setup.country === name ? "selected" : ""}>${name}</option>`).join("")}
          </select>
        </label>
        <label>Seed
          <input class="input" id="seedInput" placeholder="optional" value="${setup.seed}">
        </label>
        <button class="button primary" data-start>Start scenario</button>
        ${loadSave() ? `<button class="button" data-continue>Continue save</button>` : ""}
      </section>
    </main>
  `;
}

function renderPanel(p, target, sorted, region, owner) {
  if (activePanel === "chats") {
    return `
      <div class="card-header"><h2>Nation Chats</h2><span class="badge">${target.name}</span></div>
      <div class="nation-strip">
        ${world.nations.filter((item) => item.id !== world.playerId).map((item) => `<button class="chip ${target.id === item.id ? "active" : ""}" data-nation="${item.id}"><span class="dot" style="background:${item.color}"></span>${item.name}</button>`).join("")}
      </div>
      <div class="chat-log">
        ${target.chat.map((msg) => `<div class="message ${msg.from === "you" ? "you" : ""}"><b>${msg.from === "you" ? "You" : toTitle(msg.from)}</b><span>${msg.text}</span></div>`).join("")}
      </div>
      <textarea class="textarea" id="chatDraft" placeholder="Send a diplomatic message, threat, trade offer, or alliance proposal...">${chatDraft}</textarea>
      <button class="button primary wide" data-action="send-chat">Send message</button>
    `;
  }

  if (activePanel === "history") {
    return `
      <div class="card-header"><h2>Timeline</h2><span class="badge">${world.history.length} snapshots</span></div>
      <div class="log-list">
        ${world.history.length ? world.history.map((entry, index) => `
          <button class="history-row ${historyIndex === index ? "active" : ""}" data-history="${index}">
            <b>${entry.date}</b><span>${entry.title}</span>
          </button>
        `).join("") : `<div class="log-entry">No snapshots yet. Simulate a time jump first.</div>`}
      </div>
      <div class="card-header"><h2>Chronicle</h2></div>
      <div class="log-list">${world.chronicle.map((line) => `<div class="log-entry">${line}</div>`).join("")}</div>
    `;
  }

  if (activePanel === "state") {
    return `
      <div class="card-header"><h2>World State</h2><span class="badge">${world.wars.length} wars</span></div>
      <div class="state-grid">
        ${sorted.map((item) => `
          <button class="nation-row ${item.id === target.id ? "active" : ""}" data-nation="${item.id}">
            <span class="flag" style="background:${item.color}"></span>
            <span><b>${item.name}</b><small>${item.leader}; ${item.doctrine}</small></span>
            <strong>${score(item)}</strong>
          </button>
        `).join("")}
      </div>
      <div class="intel-box">
        <b>${region.name}</b>
        <p>${region.description}</p>
        <p>${owner.name} controls this region. It produces ${toTitle(region.resource)}, has ${region.industry} Industry, ${region.fort} Fortification, and ${region.unrest} Unrest.</p>
      </div>
      <div class="war-list">
        ${world.wars.length ? world.wars.map((war) => `<div class="war-row"><b>${nation(war.sides[0]).name} vs ${nation(war.sides[1]).name}</b><span>${war.reason}</span></div>`).join("") : `<div class="war-row">No active wars.</div>`}
      </div>
    `;
  }

  if (activePanel === "multiplayer") {
    const invite = createInviteCode();
    const publicLink = onlineRoom.code ? `${location.origin}/?room=${onlineRoom.code}` : "Create an online room to generate a link.";
    const room = onlineRoom.data;
    return `
      <div class="card-header"><h2>Online Multiplayer</h2><span class="badge">${onlineRoom.code || "No Room"}</span></div>
      <div class="multiplayer-panel">
        <div class="intel-box">
          <b>Host A Room</b>
          <p>Create an online room code. After this app is deployed to a public URL, friends can open the link below, join, and submit orders.</p>
          <input class="input" id="onlineName" value="${onlineRoom.playerName}" placeholder="Your display name">
          <button class="button primary wide-reset" data-online="create">Create Online Room</button>
          <textarea class="textarea invite-code" readonly>${publicLink}</textarea>
          <button class="button wide-reset" data-copy-link>Copy Public Link</button>
        </div>
        <div class="intel-box">
          <b>Join A Room</b>
          <p>Paste a friend's room code. This will load the shared world state from the server.</p>
          <input class="input" id="joinCode" value="${onlineRoom.joinCode}" placeholder="Room code">
          <button class="button wide-reset" data-online="join">Join Room</button>
          <button class="button wide-reset" data-online="refresh">Refresh Room</button>
        </div>
        <div class="intel-box">
          <b>Async Turn Flow</b>
          <p>Each player writes an order. The host reviews submitted orders, simulates the turn locally, then publishes the new world state for everyone.</p>
          <button class="button primary wide-reset" data-online="submit-order">Submit Current Action As Order</button>
          <button class="button wide-reset" data-online="publish-world">Publish Current World State</button>
          <p class="muted">${onlineRoom.status || "No online action yet."}</p>
        </div>
        <div class="seat-list">
          ${(room?.players || world.nations.map((item) => ({ name: "Open Seat", nationId: item.id, host: item.id === world.playerId, ready: false }))).map((playerSeat) => {
            const item = nation(playerSeat.nationId) || world.nations.find((n) => n.id === playerSeat.nationId) || world.nations[0];
            return `
            <div class="seat-row">
              <span class="flag" style="background:${item.color}"></span>
              <span><b>${playerSeat.name}</b><small>${item.name}${playerSeat.host ? " - Host" : ""}</small></span>
              <span class="badge">${playerSeat.ready ? "Ready" : "Waiting"}</span>
            </div>
          `; }).join("")}
        </div>
        <div class="intel-box">
          <b>Submitted Orders</b>
          <div class="log-list">
            ${room?.orders?.length ? room.orders.map((order) => `<div class="log-entry"><b>${order.playerName}</b>: ${order.order}</div>`).join("") : `<div class="log-entry">No submitted orders yet.</div>`}
          </div>
        </div>
        <details class="legacy-invite">
          <summary>Offline Scenario Code</summary>
          <textarea class="textarea invite-code" readonly>${invite}</textarea>
          <button class="button wide-reset" data-copy-invite>Copy Offline Code</button>
        </details>
      </div>
    `;
  }

  return `
    <div class="card-header"><h2>Action Prompt</h2><span class="badge">${p.name}</span></div>
    <textarea class="command-box" id="actionText" placeholder="Example: Negotiate a defensive pact with France, mobilize along the eastern border, and invest in rail industry.">${actionText}</textarea>
    <div class="suggestions">
      <button data-suggest="Improve relations with ${target.name} and propose a limited trade agreement.">Diplomatic approach</button>
      <button data-suggest="Mobilize reserves, secure border railways, and prepare for a short campaign against ${target.name}.">Military approach</button>
      <button data-suggest="Invest in industry, stabilize food prices, and reduce unrest in key regions.">Domestic approach</button>
      <button data-suggest="Use intelligence networks to weaken ${target.name} before making public demands.">Covert approach</button>
    </div>
    <button class="button primary wide" data-action="jump">Submit and simulate ${TIME_JUMPS.find((item) => item.id === timeJumpId).label}</button>
    <div class="card-header"><h2>Your State</h2><span class="badge">${regionsOf(p.id).length} regions</span></div>
    <div class="meters">${Object.entries(p.stats).map(([key, value]) => `<div class="meter-row"><span>${toTitle(key)}</span><div class="meter"><span style="width:${value}%"></span></div><b>${value}</b></div>`).join("")}</div>
    <div class="resource-grid">${Object.entries(p.resources).map(([key, value]) => `<div class="resource"><span>${toTitle(key)}</span><strong>${value}</strong></div>`).join("")}</div>
    <div class="card-header"><h2>Inbox</h2></div>
    <div class="log-list">${world.inbox.map((line) => `<div class="log-entry">${line}</div>`).join("")}</div>
  `;
}

function renderModal() {
  if (!modalMode) return "";
  const exportText = world ? JSON.stringify(world, null, 2) : "";
  return `
    <div class="modal-card">
      <div class="card-header">
        <h2>${modalMode === "export" ? "Export Save" : "Import Save"}</h2>
        <button class="button" data-modal-close>Close</button>
      </div>
      <div class="card-body">
        <textarea class="textarea" id="saveText">${modalMode === "export" ? exportText : ""}</textarea>
        ${modalMode === "export" ? `<button class="button primary" data-copy>Copy</button>` : `<button class="button primary" data-import>Import</button>`}
      </div>
    </div>
  `;
}

function renderTutorial() {
  return `
    <div class="tutorial-backdrop">
      <section class="tutorial-card">
        <div class="eyebrow">Quick Start</div>
        <h2>How To Play This Pax-Style Sandbox</h2>
        <div class="tutorial-grid">
          <div><b>1. Read The Map</b><p>Click regions to inspect resources, unrest, industry, owners, capitals, and flashpoints.</p></div>
          <div><b>2. Write A Move</b><p>Use the Actions tab like a prompt box: negotiate, invade, invest, reform, spy, threaten, or combine ideas.</p></div>
          <div><b>3. Jump Time</b><p>Pick 1 week, 1 month, 6 months, or 1 year. The AI nations react while wars and resources update.</p></div>
          <div><b>4. Talk To Nations</b><p>Use Chats for diplomacy. Friendly messages improve relations; threats can push rivals toward war.</p></div>
        </div>
        <div class="tutorial-actions">
          <button class="button" data-action="close-tutorial">Close For Now</button>
          <button class="button primary" data-action="skip-tutorial">Skip Tutorial Permanently</button>
        </div>
      </section>
    </div>
  `;
}

function createInviteCode() {
  if (!world) return "";
  const payload = {
    presetId: world.presetId,
    scenarioTitle: world.scenarioTitle,
    date: world.date,
    seed: world.seed,
    nations: world.nations.map((item) => item.name),
    host: player().name,
    suggestedMode: "Asynchronous orders with one host simulation"
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}

function bindSetup() {
  document.querySelectorAll("[data-preset]").forEach((node) => {
    node.addEventListener("click", () => {
      setup.preset = node.dataset.preset;
      setup.country = preset().nations[0];
      render();
    });
  });
  document.querySelector("#countrySelect")?.addEventListener("change", (event) => {
    setup.country = event.target.value;
  });
  document.querySelector("#seedInput")?.addEventListener("input", (event) => {
    setup.seed = event.target.value;
  });
  document.querySelector("[data-start]")?.addEventListener("click", startScenario);
  document.querySelector("[data-continue]")?.addEventListener("click", () => {
    world = normalizeWorld(loadSave());
    selectedRegionId = world.regions[0]?.id || "northwatch";
    selectedNationId = world.nations.find((item) => item.id !== world.playerId)?.id || world.playerId;
    render();
  });
}

function bindEvents() {
  document.querySelectorAll("[data-region]").forEach((node) => node.addEventListener("click", () => {
    selectedRegionId = node.dataset.region;
    playSound("message");
    render();
  }));
  document.querySelectorAll("[data-panel]").forEach((node) => node.addEventListener("click", () => {
    activePanel = node.dataset.panel;
    render();
  }));
  document.querySelectorAll("[data-nation]").forEach((node) => node.addEventListener("click", () => {
    selectedNationId = node.dataset.nation;
    render();
  }));
  document.querySelectorAll("[data-suggest]").forEach((node) => node.addEventListener("click", () => {
    actionText = node.dataset.suggest;
    render();
  }));
  document.querySelectorAll("[data-history]").forEach((node) => node.addEventListener("click", () => restoreHistory(Number(node.dataset.history))));
  document.querySelector("#timeJump")?.addEventListener("change", (event) => {
    timeJumpId = event.target.value;
  });
  document.querySelector("#actionText")?.addEventListener("input", (event) => {
    actionText = event.target.value;
  });
  document.querySelector("#chatDraft")?.addEventListener("input", (event) => {
    chatDraft = event.target.value;
  });
  document.querySelector("#onlineName")?.addEventListener("input", (event) => {
    onlineRoom.playerName = event.target.value;
    localStorage.setItem("pax-player-name", onlineRoom.playerName);
  });
  document.querySelector("#joinCode")?.addEventListener("input", (event) => {
    onlineRoom.joinCode = event.target.value.toUpperCase();
  });
  document.querySelectorAll("[data-action]").forEach((node) => node.addEventListener("click", () => {
    const action = node.dataset.action;
    if (action === "jump") simulateJump();
    if (action === "send-chat") sendChat();
    if (action === "save") {
      saveWorld();
      toast("Timeline saved.");
    }
    if (action === "export") exportSave();
    if (action === "import") {
      modalMode = "import";
      render();
    }
    if (action === "sound") {
      soundOn = !soundOn;
      render();
    }
    if (action === "tutorial") {
      tutorialOpen = true;
      render();
    }
    if (action === "close-tutorial") {
      tutorialOpen = false;
      render();
    }
    if (action === "skip-tutorial") {
      tutorialOpen = false;
      localStorage.setItem(TUTORIAL_KEY, "true");
      render();
    }
    if (action === "new") {
      world = null;
      localStorage.removeItem(STORAGE_KEY);
      render();
    }
  }));
  document.querySelector("[data-copy-invite]")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(createInviteCode());
    toast("Invite code copied.");
  });
  document.querySelector("[data-copy-link]")?.addEventListener("click", async () => {
    const link = onlineRoom.code ? `${location.origin}/?room=${onlineRoom.code}` : "";
    if (!link) return toast("Create a room first.");
    await navigator.clipboard.writeText(link);
    toast("Public link copied.");
  });
  document.querySelectorAll("[data-online]").forEach((node) => node.addEventListener("click", () => {
    const action = node.dataset.online;
    if (action === "create") createOnlineRoom();
    if (action === "join") joinOnlineRoom();
    if (action === "refresh") refreshOnlineRoom();
    if (action === "submit-order") submitOnlineOrder();
    if (action === "publish-world") publishOnlineWorld();
  }));
  document.querySelector("[data-modal-close]")?.addEventListener("click", () => {
    modalMode = null;
    render();
  });
  document.querySelector("[data-import]")?.addEventListener("click", () => importSave(document.querySelector("#saveText").value));
  document.querySelector("[data-copy]")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(document.querySelector("#saveText").value);
    toast("Save copied.");
  });
}

function toast(message) {
  const node = document.querySelector("#toast");
  if (!node) return;
  node.textContent = message;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), 1700);
}

function playSound(type) {
  if (!soundOn) return;
  audioContext ||= new AudioContext();
  const ctx = audioContext;
  const now = ctx.currentTime;
  const tones = {
    jump: [220, 330, 495],
    war: [90, 70, 130],
    message: [520, 690]
  }[type] || [440];
  tones.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type === "war" ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(freq, now + index * 0.06);
    gain.gain.setValueAtTime(0.001, now + index * 0.06);
    gain.gain.exponentialRampToValueAtTime(type === "war" ? 0.11 : 0.075, now + index * 0.06 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + index * 0.06);
    osc.stop(now + index * 0.06 + 0.22);
  });
}

async function boot() {
  const roomParam = new URLSearchParams(location.search).get("room");
  if (roomParam) {
    onlineRoom.code = roomParam.trim().toUpperCase();
    onlineRoom.joinCode = onlineRoom.code;
    activePanel = "multiplayer";
    try {
      await refreshOnlineRoom();
      return;
    } catch {
      render();
      return;
    }
  }
  render();
}

boot();
