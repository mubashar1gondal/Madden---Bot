require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const cron = require("node-cron");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CHANNEL_ID = "1466787353933910107";
const PREFIX = "!";

const DATA_DIR = path.join(__dirname, "data");
const RESULTS_FILE = path.join(DATA_DIR, "results.json");

// Team → user mapping
const teams = {
  Eagles: "@Haiderade28",
  Cowboys: "@PrinceJames23",
  Commanders: "@LordofDT",
  Giants: "@atlas",

  Patriots: "@DRAKO_J",
  Dolphins: "@SalesmanSyed",
  Bills: "@Sheldinho",
  Jets: "@boshgondal",

  Ravens: "@LV - ravens",
  Steelers: "@Kingblockage",
  Bengals: "@DuffleBagBoy",
  Browns: "@Nicc",

  Raiders: "@Roben",
  Chiefs: "@Dayday",
  Chargers: "@Ov_Trev",
  Broncos: "@HuellJinkley",

  Falcons: "@DaRecycler",
  Saints: "@Michigan wolverines 🐺🔵🟡",
  Panthers: "@nyg36al",
  Buccaneers: "@bigteaaaa",

  Vikings: "@iamkbj",
  Bears: "@Curly",
  Packers: "@😈💎 Biggkingloso23💎😈",
  Lions: "@LIONS 🦁",

  Titans: "@Haki4three",
  Texans: "@Tusar",
  Colts: "@sayem",
  Jaguars: "@fr8tra1n7 - jets",

  Cardinals: "@23quis",
  Rams: "@kingjig",
  Seahawks: "@Seahawks",
  "49ers": "@Texans"
};

const TEAM_NAMES = Object.keys(teams);

const schedule = {
  1: [
    ["Saints","Cardinals"],
    ["Falcons","Buccaneers"],
    ["Bills","Ravens"],
    ["Jaguars","Panthers"],
    ["Bears","Vikings"],
    ["Browns","Bengals"],
    ["Eagles","Cowboys"],
    ["Broncos","Titans"],
    ["Packers","Lions"],
    ["Rams","Texans"],
    ["Colts","Dolphins"],
    ["Chargers","Chiefs"],
    ["Patriots","Raiders"],
    ["Commanders","Giants"],
    ["Jets","Steelers"],
    ["Seahawks","49ers"]
  ],

  2: [
    ["Cardinals","Panthers"],
    ["Vikings","Falcons"],
    ["Ravens","Browns"],
    ["Jets","Bills"],
    ["Lions","Bears"],
    ["Bengals","Jaguars"],
    ["Cowboys","Giants"],
    ["Colts","Broncos"],
    ["Packers","Commanders"],
    ["Texans","Buccaneers"],
    ["Chiefs","Eagles"],
    ["Raiders","Chargers"],
    ["Titans","Rams"],
    ["Dolphins","Patriots"],
    ["Saints","49ers"],
    ["Steelers","Seahawks"]
  ],

  3: [
    ["49ers","Cardinals"],
    ["Panthers","Falcons"],
    ["Ravens","Lions"],
    ["Bills","Dolphins"],
    ["Bears","Cowboys"],
    ["Vikings","Bengals"],
    ["Browns","Packers"],
    ["Chargers","Broncos"],
    ["Jaguars","Texans"],
    ["Titans","Colts"],
    ["Giants","Chiefs"],
    ["Commanders","Raiders"],
    ["Eagles","Rams"],
    ["Patriots","Steelers"],
    ["Seahawks","Saints"],
    ["Buccaneers","Jets"]
  ],

  4: [
    ["Cardinals","Seahawks"],
    ["Falcons","Commanders"],
    ["Chiefs","Ravens"],
    ["Bills","Saints"],
    ["Patriots","Panthers"],
    ["Raiders","Bears"],
    ["Broncos","Bengals"],
    ["Lions","Browns"],
    ["Cowboys","Packers"],
    ["Texans","Titans"],
    ["Rams","Colts"],
    ["49ers","Jaguars"],
    ["Giants","Chargers"],
    ["Dolphins","Jets"],
    ["Steelers","Vikings"],
    ["Buccaneers","Eagles"]
  ],

  5: [
    ["Cardinals","Titans"],
    ["Ravens","Texans"],
    ["Bills","Patriots"],
    ["Panthers","Dolphins"],
    ["Bengals","Lions"],
    ["Browns","Vikings"],
    ["Jets","Cowboys"],
    ["Eagles","Broncos"],
    ["Colts","Raiders"],
    ["Jaguars","Chiefs"],
    ["Rams","49ers"],
    ["Chargers","Commanders"],
    ["Saints","Giants"],
    ["Seahawks","Buccaneers"]
  ],

  6: [
    ["Colts","Cardinals"],
    ["Falcons","Bills"],
    ["Ravens","Rams"],
    ["Panthers","Cowboys"],
    ["Commanders","Bears"],
    ["Packers","Bengals"],
    ["Steelers","Browns"],
    ["Jets","Broncos"],
    ["Chiefs","Lions"],
    ["Jaguars","Seahawks"],
    ["Raiders","Titans"],
    ["Dolphins","Chargers"],
    ["Saints","Patriots"],
    ["Giants","Eagles"],
    ["Buccaneers","49ers"]
  ],

  7: [
    ["Cardinals","Packers"],
    ["49ers","Falcons"],
    ["Jets","Panthers"],
    ["Bears","Saints"],
    ["Bengals","Steelers"],
    ["Browns","Dolphins"],
    ["Cowboys","Commanders"],
    ["Broncos","Giants"],
    ["Lions","Buccaneers"],
    ["Seahawks","Texans"],
    ["Chargers","Colts"],
    ["Jaguars","Rams"],
    ["Chiefs","Raiders"],
    ["Vikings","Eagles"],
    ["Titans","Patriots"]
  ],

  8: [
    ["Falcons","Dolphins"],
    ["Ravens","Bears"],
    ["Panthers","Bills"],
    ["Bengals","Jets"],
    ["Patriots","Browns"],
    ["Broncos","Cowboys"],
    ["Steelers","Packers"],
    ["Texans","49ers"],
    ["Colts","Titans"],
    ["Chiefs","Commanders"],
    ["Chargers","Vikings"],
    ["Saints","Buccaneers"],
    ["Eagles","Giants"]
  ],

  9: [
    ["Cowboys","Cardinals"],
    ["Patriots","Falcons"],
    ["Dolphins","Ravens"],
    ["Bills","Chiefs"],
    ["Packers","Panthers"],
    ["Bengals","Bears"],
    ["Texans","Broncos"],
    ["Lions","Vikings"],
    ["Steelers","Colts"],
    ["Raiders","Jaguars"],
    ["Rams","Saints"],
    ["Titans","Chargers"],
    ["Giants","49ers"],
    ["Commanders","Seahawks"]
  ],

  10: [
    ["Seahawks","Cardinals"],
    ["Colts","Falcons"],
    ["Vikings","Ravens"],
    ["Dolphins","Bills"],
    ["Panthers","Saints"],
    ["Bears","Giants"],
    ["Jets","Browns"],
    ["Broncos","Raiders"],
    ["Commanders","Lions"],
    ["Packers","Eagles"],
    ["Texans","Jaguars"],
    ["49ers","Rams"],
    ["Chargers","Steelers"],
    ["Buccaneers","Patriots"]
  ],

  11: [
    ["Cardinals","49ers"],
    ["Falcons","Panthers"],
    ["Browns","Ravens"],
    ["Bills","Buccaneers"],
    ["Vikings","Bears"],
    ["Steelers","Bengals"],
    ["Raiders","Cowboys"],
    ["Broncos","Chiefs"],
    ["Eagles","Lions"],
    ["Giants","Packers"],
    ["Titans","Texans"],
    ["Jaguars","Chargers"],
    ["Rams","Seahawks"],
    ["Dolphins","Commanders"],
    ["Patriots","Jets"]
  ],

  12: [
    ["Cardinals","Jaguars"],
    ["Saints","Falcons"],
    ["Ravens","Jets"],
    ["Texans","Bills"],
    ["49ers","Panthers"],
    ["Bears","Steelers"],
    ["Bengals","Patriots"],
    ["Raiders","Browns"],
    ["Cowboys","Eagles"],
    ["Lions","Giants"],
    ["Packers","Vikings"],
    ["Chiefs","Colts"],
    ["Rams","Buccaneers"],
    ["Titans","Seahawks"]
  ],

  13: [
    ["Buccaneers","Cardinals"],
    ["Jets","Falcons"],
    ["Ravens","Bengals"],
    ["Steelers","Bills"],
    ["Panthers","Rams"],
    ["Eagles","Bears"],
    ["Browns","49ers"],
    ["Cowboys","Chiefs"],
    ["Commanders","Broncos"],
    ["Lions","Packers"],
    ["Colts","Texans"],
    ["Titans","Jaguars"],
    ["Chargers","Raiders"],
    ["Dolphins","Saints"],
    ["Seahawks","Vikings"],
    ["Patriots","Giants"]
  ],

  14: [
    ["Cardinals","Rams"],
    ["Falcons","Seahawks"],
    ["Ravens","Steelers"],
    ["Bills","Bengals"],
    ["Packers","Bears"],
    ["Browns","Titans"],
    ["Lions","Cowboys"],
    ["Raiders","Broncos"],
    ["Chiefs","Texans"],
    ["Jaguars","Colts"],
    ["Chargers","Eagles"],
    ["Jets","Dolphins"],
    ["Vikings","Commanders"],
    ["Buccaneers","Saints"]
  ],

  15: [
    ["Texans","Cardinals"],
    ["Buccaneers","Falcons"],
    ["Bengals","Ravens"],
    ["Patriots","Bills"],
    ["Saints","Panthers"],
    ["Bears","Browns"],
    ["Cowboys","Vikings"],
    ["Broncos","Packers"],
    ["Rams","Lions"],
    ["Seahawks","Colts"],
    ["Jaguars","Jets"],
    ["Chiefs","Chargers"],
    ["Eagles","Raiders"],
    ["Steelers","Dolphins"],
    ["Giants","Commanders"],
    ["49ers","Titans"]
  ],

  16: [
    ["Cardinals","Falcons"],
    ["Ravens","Patriots"],
    ["Browns","Bills"],
    ["Panthers","Buccaneers"],
    ["Bears","Packers"],
    ["Dolphins","Bengals"],
    ["Cowboys","Chargers"],
    ["Broncos","Jaguars"],
    ["Lions","Steelers"],
    ["Texans","Raiders"],
    ["Colts","49ers"],
    ["Titans","Chiefs"],
    ["Seahawks","Rams"],
    ["Giants","Vikings"],
    ["Saints","Jets"],
    ["Commanders","Eagles"]
  ],

  17: [
    ["Bengals","Cardinals"],
    ["Falcons","Rams"],
    ["Packers","Ravens"],
    ["Bills","Eagles"],
    ["Panthers","Seahawks"],
    ["49ers","Bears"],
    ["Browns","Steelers"],
    ["Commanders","Cowboys"],
    ["Chiefs","Broncos"],
    ["Vikings","Lions"],
    ["Chargers","Texans"],
    ["Colts","Jaguars"],
    ["Raiders","Giants"],
    ["Dolphins","Buccaneers"],
    ["Jets","Patriots"],
    ["Titans","Saints"]
  ],

  18: [
    ["Rams","Cardinals"],
    ["Falcons","Saints"],
    ["Steelers","Ravens"],
    ["Bills","Jets"],
    ["Buccaneers","Panthers"],
    ["Bears","Lions"],
    ["Bengals","Browns"],
    ["Giants","Cowboys"],
    ["Broncos","Chargers"],
    ["Vikings","Packers"],
    ["Texans","Colts"],
    ["Jaguars","Titans"],
    ["Raiders","Chiefs"],
    ["Patriots","Dolphins"],
    ["Eagles","Commanders"],
    ["49ers","Seahawks"]
  ]
};

// ---------- data helpers ----------
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESULTS_FILE)) {
    fs.writeFileSync(RESULTS_FILE, JSON.stringify([], null, 2));
  }
}

function loadResults() {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(RESULTS_FILE, "utf8"));
}

function saveResults(results) {
  ensureDataFile();
  fs.writeFileSync(RESULTS_FILE, JSON.stringify(results, null, 2));
}

// ---------- team helpers ----------
function normalizeTeamName(input) {
  if (!input) return null;

  const cleaned = input.trim().toLowerCase();

  const aliases = {
    eagles: "Eagles",
    cowboys: "Cowboys",
    commanders: "Commanders",
    washington: "Commanders",
    giants: "Giants",
    patriots: "Patriots",
    dolphins: "Dolphins",
    bills: "Bills",
    jets: "Jets",
    ravens: "Ravens",
    steelers: "Steelers",
    bengals: "Bengals",
    browns: "Browns",
    raiders: "Raiders",
    chiefs: "Chiefs",
    chargers: "Chargers",
    broncos: "Broncos",
    falcons: "Falcons",
    saints: "Saints",
    panthers: "Panthers",
    buccaneers: "Buccaneers",
    bucs: "Buccaneers",
    vikings: "Vikings",
    bears: "Bears",
    packers: "Packers",
    lions: "Lions",
    titans: "Titans",
    texans: "Texans",
    colts: "Colts",
    jaguars: "Jaguars",
    jags: "Jaguars",
    cardinals: "Cardinals",
    cards: "Cardinals",
    rams: "Rams",
    seahawks: "Seahawks",
    hawks: "Seahawks",
    "49ers": "49ers",
    niners: "49ers"
  };

  return aliases[cleaned] || null;
}

function findScheduledMatchupAnyOrder(week, teamA, teamB) {
  if (!schedule[week]) return null;

  return schedule[week].find(([home, away]) => {
    return (
      (home === teamA && away === teamB) ||
      (home === teamB && away === teamA)
    );
  }) || null;
}

function findExistingGameAnyOrder(results, week, teamA, teamB) {
  return results.findIndex((g) => {
    return (
      g.week === week &&
      (
        (g.homeTeam === teamA && g.awayTeam === teamB) ||
        (g.homeTeam === teamB && g.awayTeam === teamA)
      )
    );
  });
}

// ---------- standings ----------
function getEmptyStandings() {
  const standings = {};
  for (const team of TEAM_NAMES) {
    standings[team] = {
      team,
      owner: teams[team],
      wins: 0,
      losses: 0,
      ties: 0,
      gamesPlayed: 0,
      pf: 0,
      pa: 0,
      pd: 0,
      recent: [],
      opponents: [],
      streak: "-",
      winPct: 0
    };
  }
  return standings;
}

function getWinPct(team) {
  const totalGames = team.wins + team.losses + team.ties;
  if (totalGames === 0) return 0;
  return (team.wins + team.ties * 0.5) / totalGames;
}

function getStreak(recentResults) {
  if (!recentResults.length) return "-";
  const last = recentResults[recentResults.length - 1];
  let count = 0;

  for (let i = recentResults.length - 1; i >= 0; i--) {
    if (recentResults[i] === last) count++;
    else break;
  }

  return `${last}${count}`;
}

function getRecentScore(recentResults, takeLast = 5) {
  const slice = recentResults.slice(-takeLast);
  let score = 0;

  for (const result of slice) {
    if (result === "W") score += 1;
    if (result === "T") score += 0.5;
  }

  return score;
}

function computeStandings(results) {
  const standings = getEmptyStandings();

  for (const game of results) {
    const { homeTeam, awayTeam, homeScore, awayScore } = game;

    if (!standings[homeTeam] || !standings[awayTeam]) continue;

    standings[homeTeam].gamesPlayed += 1;
    standings[awayTeam].gamesPlayed += 1;

    standings[homeTeam].pf += homeScore;
    standings[homeTeam].pa += awayScore;
    standings[awayTeam].pf += awayScore;
    standings[awayTeam].pa += homeScore;

    standings[homeTeam].opponents.push(awayTeam);
    standings[awayTeam].opponents.push(homeTeam);

    if (homeScore > awayScore) {
      standings[homeTeam].wins += 1;
      standings[awayTeam].losses += 1;
      standings[homeTeam].recent.push("W");
      standings[awayTeam].recent.push("L");
    } else if (awayScore > homeScore) {
      standings[awayTeam].wins += 1;
      standings[homeTeam].losses += 1;
      standings[awayTeam].recent.push("W");
      standings[homeTeam].recent.push("L");
    } else {
      standings[homeTeam].ties += 1;
      standings[awayTeam].ties += 1;
      standings[homeTeam].recent.push("T");
      standings[awayTeam].recent.push("T");
    }
  }

  for (const team of TEAM_NAMES) {
    standings[team].pd = standings[team].pf - standings[team].pa;
    standings[team].winPct = getWinPct(standings[team]);
    standings[team].streak = getStreak(standings[team].recent);
  }

  return standings;
}

function buildStandingsTable(standings) {
  return Object.values(standings).sort((a, b) => {
    if (b.winPct !== a.winPct) return b.winPct - a.winPct;
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.pd !== a.pd) return b.pd - a.pd;
    if (b.pf !== a.pf) return b.pf - a.pf;
    return a.team.localeCompare(b.team);
  });
}

function getStrengthOfSchedule(teamRow, standings) {
  if (!teamRow.opponents.length) return 0;

  let total = 0;
  for (const opp of teamRow.opponents) {
    total += standings[opp]?.winPct || 0;
  }
  return total / teamRow.opponents.length;
}

function buildPowerRankings(standings) {
  const rows = Object.values(standings).map((teamRow) => {
    const recentScore = getRecentScore(teamRow.recent, 5);
    const sos = getStrengthOfSchedule(teamRow, standings);

    const powerScore =
      (teamRow.wins * 10) +
      (teamRow.winPct * 20) +
      (teamRow.pd * 0.35) +
      (teamRow.pf * 0.03) +
      (recentScore * 3) +
      (sos * 8);

    return {
      ...teamRow,
      sos,
      powerScore: Number(powerScore.toFixed(2))
    };
  });

  rows.sort((a, b) => {
    if (b.powerScore !== a.powerScore) return b.powerScore - a.powerScore;
    if (b.winPct !== a.winPct) return b.winPct - a.winPct;
    if (b.pd !== a.pd) return b.pd - a.pd;
    return a.team.localeCompare(b.team);
  });

  return rows;
}

function formatRecord(row) {
  return `${row.wins}-${row.losses}${row.ties ? `-${row.ties}` : ""}`;
}

// ---------- game of the week ----------
function getGameOfTheWeek(week, standings) {
  const matchups = schedule[week];
  if (!matchups || !matchups.length) return null;

  const power = buildPowerRankings(standings);
  const powerMap = {};

  for (const row of power) {
    powerMap[row.team] = row;
  }

  const scoredGames = matchups.map(([home, away]) => {
    const homeRow = powerMap[home] || { powerScore: 0, wins: 0, losses: 0, ties: 0, pd: 0 };
    const awayRow = powerMap[away] || { powerScore: 0, wins: 0, losses: 0, ties: 0, pd: 0 };

    const combinedPower = homeRow.powerScore + awayRow.powerScore;
    const competitiveness = 100 - Math.abs(homeRow.powerScore - awayRow.powerScore);
    const score = combinedPower + competitiveness;

    return {
      home,
      away,
      homeRow,
      awayRow,
      score: Number(score.toFixed(2))
    };
  });

  scoredGames.sort((a, b) => b.score - a.score);
  return scoredGames[0];
}

// ---------- spreads ----------
function roundToHalf(num) {
  return Math.round(num * 2) / 2;
}

function getPowerMap(standings) {
  const rankings = buildPowerRankings(standings);
  const powerMap = {};

  for (const row of rankings) {
    powerMap[row.team] = row;
  }

  return powerMap;
}

function getProjectedSpread(homeTeam, awayTeam, standings) {
  const powerMap = getPowerMap(standings);

  const home = powerMap[homeTeam] || {
    powerScore: 0,
    winPct: 0,
    pd: 0,
    recent: []
  };

  const away = powerMap[awayTeam] || {
    powerScore: 0,
    winPct: 0,
    pd: 0,
    recent: []
  };

  const homeRecent = getRecentScore(home.recent || [], 5);
  const awayRecent = getRecentScore(away.recent || [], 5);

  const projectedMargin =
    ((home.winPct - away.winPct) * 14) +
    ((home.pd - away.pd) * 0.08) +
    ((homeRecent - awayRecent) * 1.2) +
    ((home.powerScore - away.powerScore) * 0.08) +
    1.5;

  return roundToHalf(projectedMargin);
}

function formatSpread(homeTeam, awayTeam, spread) {
  if (spread === 0) {
    return `**${homeTeam}** PK vs **${awayTeam}**`;
  }

  if (spread > 0) {
    return `**${homeTeam}** -${spread} vs **${awayTeam}**`;
  }

  return `**${awayTeam}** -${Math.abs(spread)} vs **${homeTeam}**`;
}

// ---------- unplayed ----------
function getUnplayedGames(week, results) {
  const matchups = schedule[week];
  if (!matchups) return [];

  return matchups.filter(([home, away]) => {
    return !results.some(
      (g) =>
        g.week === week &&
        g.homeTeam === home &&
        g.awayTeam === away
    );
  });
}

function getWhoHasntPlayed(week, results) {
  const unplayedGames = getUnplayedGames(week, results);
  const owners = new Map();

  for (const [home, away] of unplayedGames) {
    owners.set(home, teams[home]);
    owners.set(away, teams[away]);
  }

  return Array.from(owners.entries()).map(([team, owner]) => ({
    team,
    owner
  }));
}

// ---------- posting ----------
async function postWeek(channel, week) {
  const matchups = schedule[week];
  if (!matchups) {
    await channel.send(`No schedule found for week ${week}.`);
    return;
  }

  const description = matchups
    .map(
      ([home, away], i) =>
        `${i + 1}. 🏈 **${home} (${teams[home]}) vs ${away} (${teams[away]})**`
    )
    .join("\n");

  const embed = new EmbedBuilder()
    .setTitle(`📅 Week ${week} Matchups`)
    .setDescription(description)
    .setColor(0x00AE86);

  await channel.send({ embeds: [embed] });
}

async function postStandings(channel, standings) {
  const rows = buildStandingsTable(standings);

  const lines = rows.map((row, idx) => {
    return `${idx + 1}. **${row.team}** — ${formatRecord(row)} | PF: ${row.pf} | PA: ${row.pa} | PD: ${row.pd >= 0 ? "+" : ""}${row.pd} | Streak: ${row.streak}`;
  });

  const embed = new EmbedBuilder()
    .setTitle("🏆 League Standings")
    .setDescription(lines.join("\n").slice(0, 4000))
    .setColor(0x3498db);

  await channel.send({ embeds: [embed] });
}

async function postPowerRankings(channel, standings) {
  const rankings = buildPowerRankings(standings);

  const lines = rankings.map((row, idx) => {
    return `${idx + 1}. **${row.team}** — ${formatRecord(row)} | Power: ${row.powerScore} | PD: ${row.pd >= 0 ? "+" : ""}${row.pd} | Last5: ${row.recent.slice(-5).join("") || "-"}`;
  });

  const embed = new EmbedBuilder()
    .setTitle("🔥 Power Rankings")
    .setDescription(lines.join("\n").slice(0, 4000))
    .setColor(0xe67e22);

  await channel.send({ embeds: [embed] });
}

async function postGameOfTheWeek(channel, week, standings) {
  const gotw = getGameOfTheWeek(week, standings);

  if (!gotw) {
    await channel.send(`No Game of the Week found for week ${week}.`);
    return;
  }

  const embed = new EmbedBuilder()
    .setTitle(`🌟 Week ${week} Game of the Week`)
    .setDescription(
      [
        `🏈 **${gotw.home}** (${teams[gotw.home]}) vs **${gotw.away}** (${teams[gotw.away]})`,
        "",
        `**${gotw.home}**: ${formatRecord(gotw.homeRow)} | PD: ${gotw.homeRow.pd >= 0 ? "+" : ""}${gotw.homeRow.pd} | Power: ${gotw.homeRow.powerScore}`,
        `**${gotw.away}**: ${formatRecord(gotw.awayRow)} | PD: ${gotw.awayRow.pd >= 0 ? "+" : ""}${gotw.awayRow.pd} | Power: ${gotw.awayRow.powerScore}`
      ].join("\n")
    )
    .setColor(0xf1c40f);

  await channel.send({ embeds: [embed] });
}

async function postSpreads(channel, week, standings) {
  const matchups = schedule[week];

  if (!matchups || !matchups.length) {
    await channel.send(`No spreads found for week ${week}.`);
    return;
  }

  const lines = matchups.map(([home, away], idx) => {
    const spread = getProjectedSpread(home, away, standings);
    return `${idx + 1}. ${formatSpread(home, away, spread)}`;
  });

  const embed = new EmbedBuilder()
    .setTitle(`📉 Week ${week} Projected Spreads`)
    .setDescription(lines.join("\n").slice(0, 4000))
    .setColor(0x8e44ad);

  await channel.send({ embeds: [embed] });
}

async function postWhoHasntPlayed(channel, week) {
  const results = loadResults();
  const pending = getWhoHasntPlayed(week, results);
  const unplayedGames = getUnplayedGames(week, results);

  if (!schedule[week]) {
    await channel.send(`No schedule found for week ${week}.`);
    return;
  }

  if (!pending.length) {
    await channel.send(`✅ Everyone has played their Week ${week} games.`);
    return;
  }

  const ownerLines = pending.map((entry, idx) => {
    return `${idx + 1}. **${entry.team}** — ${entry.owner}`;
  });

  const matchupLines = unplayedGames.map(([home, away], idx) => {
    return `${idx + 1}. **${home}** (${teams[home]}) vs **${away}** (${teams[away]})`;
  });

  const embed = new EmbedBuilder()
    .setTitle(`⏳ Who Hasn't Played Yet — Week ${week}`)
    .setDescription(
      [
        `**Owners still needing to play:**`,
        ownerLines.join("\n"),
        "",
        `**Unplayed matchups:**`,
        matchupLines.join("\n")
      ].join("\n").slice(0, 4000)
    )
    .setColor(0xe74c3c);

  await channel.send({ embeds: [embed] });
}

// ---------- commands ----------
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const command = args.shift()?.toLowerCase();

  try {
    if (command === "week" || command === "schedule") {
      const week = parseInt(args[0], 10);
      if (!week) {
        await message.reply("Use: `!week 1` or `!schedule 1`");
        return;
      }
      await postWeek(message.channel, week);
      return;
    }

   if (command === "result") {
  const week = parseInt(args[0], 10);
  const teamA = normalizeTeamName(args[1]);
  const scoreA = parseInt(args[2], 10);
  const teamB = normalizeTeamName(args[3]);
  const scoreB = parseInt(args[4], 10);

  if (!week || !teamA || Number.isNaN(scoreA) || !teamB || Number.isNaN(scoreB)) {
    await message.reply("Use: `!result 1 Eagles 31 Cowboys 21`");
    return;
  }

  if (teamA === teamB) {
    await message.reply("Both teams cannot be the same.");
    return;
  }

  const scheduledMatchup = findScheduledMatchupAnyOrder(week, teamA, teamB);

  if (!scheduledMatchup) {
    await message.reply(`That matchup is not scheduled in week ${week}.`);
    return;
  }

  // Always store in the official scheduled order
  const [homeTeam, awayTeam] = scheduledMatchup;

  let homeScore;
  let awayScore;

  if (teamA === homeTeam && teamB === awayTeam) {
    homeScore = scoreA;
    awayScore = scoreB;
  } else {
    homeScore = scoreB;
    awayScore = scoreA;
  }

  const results = loadResults();
  const existingIndex = findExistingGameAnyOrder(results, week, teamA, teamB);

  const gameData = {
    week,
    homeTeam,
    awayTeam,
    homeScore,
    awayScore,
    winner:
      homeScore > awayScore
        ? homeTeam
        : awayScore > homeScore
          ? awayTeam
          : "Tie",
    recordedAt: new Date().toISOString(),
    recordedBy: message.author.tag
  };

  if (existingIndex >= 0) {
    results[existingIndex] = gameData;
    saveResults(results);
    await message.reply(
      `Updated result for Week ${week}: **${homeTeam} ${homeScore} - ${awayScore} ${awayTeam}**`
    );
  } else {
    results.push(gameData);
    saveResults(results);
    await message.reply(
      `Saved result for Week ${week}: **${homeTeam} ${homeScore} - ${awayScore} ${awayTeam}**`
    );
  }

  return;
}
    if (command === "gotw") {
      const week = parseInt(args[0], 10);
      if (!week) {
        await message.reply("Use: `!gotw 1`");
        return;
      }

      const results = loadResults();
      const standings = computeStandings(results);
      await postGameOfTheWeek(message.channel, week, standings);
      return;
    }

    if (command === "spreads") {
      const week = parseInt(args[0], 10);
      if (!week) {
        await message.reply("Use: `!spreads 1`");
        return;
      }

      const results = loadResults();
      const standings = computeStandings(results);
      await postSpreads(message.channel, week, standings);
      return;
    }

    if (command === "whohasntplayed" || command === "unfinished" || command === "pending") {
      const week = parseInt(args[0], 10);
      if (!week) {
        await message.reply("Use: `!whohasntplayed 1`");
        return;
      }

      await postWhoHasntPlayed(message.channel, week);
      return;
    }

    if (command === "results") {
      const week = parseInt(args[0], 10);
      const results = loadResults();

      const filtered = week
        ? results.filter((g) => g.week === week)
        : [...results].sort((a, b) => a.week - b.week);

      if (!filtered.length) {
        await message.reply(week ? `No results found for week ${week}.` : "No results saved yet.");
        return;
      }

      const lines = filtered.map((g) => {
        return `Week ${g.week}: **${g.homeTeam} ${g.homeScore} - ${g.awayScore} ${g.awayTeam}**`;
      });

      const embed = new EmbedBuilder()
        .setTitle(week ? `📘 Week ${week} Results` : "📘 All Results")
        .setDescription(lines.join("\n").slice(0, 4000))
        .setColor(0x2ecc71);

      await message.channel.send({ embeds: [embed] });
      return;
    }

    if (command === "standings") {
      const results = loadResults();
      const standings = computeStandings(results);
      await postStandings(message.channel, standings);
      return;
    }

    if (command === "powerrankings" || command === "power") {
      const results = loadResults();
      const standings = computeStandings(results);
      await postPowerRankings(message.channel, standings);
      return;
    }

    if (command === "help") {
      const embed = new EmbedBuilder()
        .setTitle("🤖 Madden Bot Commands")
        .setDescription(
          [
            "`!week 1` - post a week schedule",
            "`!schedule 1` - same as !week 1",
            "`!result 1 Eagles 31 Cowboys 21` - save or update a result",
            "`!results` - show all saved results",
            "`!results 1` - show week 1 results",
            "`!standings` - show league standings",
            "`!powerrankings` - show power rankings",
            "`!gotw 1` - show game of the week for a given week",
            "`!spreads 1` - show projected spreads for a given week",
            "`!whohasntplayed 1` - show owners and matchups still not played for a week"
          ].join("\n")
        )
        .setColor(0x9b59b6);

      await message.channel.send({ embeds: [embed] });
      return;
    }
  } catch (error) {
    console.error(error);
    await message.reply("Something went wrong while running that command.");
  }
});

// Monday 6 PM autopost (currently Week 1)
cron.schedule("0 18 * * 1", async () => {
  try {
    const channel = await client.channels.fetch(CHANNEL_ID);
    const week = 1;

    await postWeek(channel, week);

    const results = loadResults();
    const standings = computeStandings(results);

    await postGameOfTheWeek(channel, week, standings);
    await postSpreads(channel, week, standings);
  } catch (err) {
    console.error("Auto-post failed:", err);
  }
});

client.once("clientReady", () => {
  console.log(`Logged in as ${client.user.tag}`);
  ensureDataFile();
});

client.login(process.env.DISCORD_TOKEN);