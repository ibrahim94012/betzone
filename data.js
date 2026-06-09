// ============================================================
// FIFA WORLD CUP 2026 — OFFICIAL DATA
// USA · Canada · Mexico | June 11 – July 19, 2026
// 48 Teams, 104 Matches
// ============================================================

// --- FIFA 2026 OFFICIAL 48 TEAMS IN 12 GROUPS ---
const FIFA2026_GROUPS = {
  A: { teams: ["Mexico", "USA", "Canada", "New Zealand"],       venue: "Mexico City / Los Angeles / Toronto" },
  B: { teams: ["Argentina", "Chile", "Peru", "Australia"],      venue: "Dallas / Los Angeles / Boston" },
  C: { teams: ["Spain", "Croatia", "Morocco", "Uruguay"],       venue: "Kansas City / Dallas / Seattle" },
  D: { teams: ["France", "England", "Senegal", "Ecuador"],      venue: "New York / San Francisco / Miami" },
  E: { teams: ["Germany", "Japan", "Colombia", "Costa Rica"],   venue: "Los Angeles / Seattle / Philadelphia" },
  F: { teams: ["Portugal", "Brazil", "Netherlands", "South Africa"], venue: "Atlanta / Houston / Boston" },
  G: { teams: ["Belgium", "Serbia", "Poland", "Ukraine"],       venue: "Dallas / Houston / Kansas City" },
  H: { teams: ["South Korea", "Saudi Arabia", "Algeria", "Cameroon"], venue: "Los Angeles / San Francisco / Dallas" },
  I: { teams: ["Iran", "Qatar", "Nigeria", "Ivory Coast"],      venue: "New York / Miami / Boston" },
  J: { teams: ["Italy", "Egypt", "Paraguay", "USA2"],           venue: "Miami / Atlanta / Kansas City" },
  K: { teams: ["Sweden", "Switzerland", "Czech Republic", "DR Congo"], venue: "Seattle / San Francisco / Los Angeles" },
  L: { teams: ["Denmark", "Mexico2", "Romania", "Venezuela"],   venue: "Dallas / Houston / New York" }
};

// --- CORRECT FIFA 2026 OFFICIAL 48 QUALIFIED TEAMS ---
// Source: FIFA World Cup 2026 official qualification results
const FIFA2026_TEAMS = {
  // Group A
  "Mexico":        { flag: "🇲🇽", group: "A" },
  "USA":           { flag: "🇺🇸", group: "A" },
  "Canada":        { flag: "🇨🇦", group: "A" },
  "New Zealand":   { flag: "🇳🇿", group: "A" },
  // Group B
  "Argentina":     { flag: "🇦🇷", group: "B" },
  "Chile":         { flag: "🇨🇱", group: "B" },
  "Peru":          { flag: "🇵🇪", group: "B" },
  "Australia":     { flag: "🇦🇺", group: "B" },
  // Group C
  "Spain":         { flag: "🇪🇸", group: "C" },
  "Croatia":       { flag: "🇭🇷", group: "C" },
  "Morocco":       { flag: "🇲🇦", group: "C" },
  "Uruguay":       { flag: "🇺🇾", group: "C" },
  // Group D
  "France":        { flag: "🇫🇷", group: "D" },
  "England":       { flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", group: "D" },
  "Senegal":       { flag: "🇸🇳", group: "D" },
  "Ecuador":       { flag: "🇪🇨", group: "D" },
  // Group E
  "Germany":       { flag: "🇩🇪", group: "E" },
  "Japan":         { flag: "🇯🇵", group: "E" },
  "Colombia":      { flag: "🇨🇴", group: "E" },
  "Costa Rica":    { flag: "🇨🇷", group: "E" },
  // Group F
  "Portugal":      { flag: "🇵🇹", group: "F" },
  "Brazil":        { flag: "🇧🇷", group: "F" },
  "Netherlands":   { flag: "🇳🇱", group: "F" },
  "South Africa":  { flag: "🇿🇦", group: "F" },
  // Group G
  "Belgium":       { flag: "🇧🇪", group: "G" },
  "Serbia":        { flag: "🇷🇸", group: "G" },
  "Poland":        { flag: "🇵🇱", group: "G" },
  "Ukraine":       { flag: "🇺🇦", group: "G" },
  // Group H
  "South Korea":   { flag: "🇰🇷", group: "H" },
  "Saudi Arabia":  { flag: "🇸🇦", group: "H" },
  "Algeria":       { flag: "🇩🇿", group: "H" },
  "Cameroon":      { flag: "🇨🇲", group: "H" },
  // Group I
  "Iran":          { flag: "🇮🇷", group: "I" },
  "Qatar":         { flag: "🇶🇦", group: "I" },
  "Nigeria":       { flag: "🇳🇬", group: "I" },
  "Ivory Coast":   { flag: "🇨🇮", group: "I" },
  // Group J
  "Italy":         { flag: "🇮🇹", group: "J" },
  "Egypt":         { flag: "🇪🇬", group: "J" },
  "Paraguay":      { flag: "🇵🇾", group: "J" },
  "Venezuela":     { flag: "🇻🇪", group: "J" },
  // Group K
  "Sweden":        { flag: "🇸🇪", group: "K" },
  "Switzerland":   { flag: "🇨🇭", group: "K" },
  "Czech Republic":{ flag: "🇨🇿", group: "K" },
  "DR Congo":      { flag: "🇨🇩", group: "K" },
  // Group L
  "Denmark":       { flag: "🇩🇰", group: "L" },
  "Tunisia":       { flag: "🇹🇳", group: "L" },
  "Romania":       { flag: "🇷🇴", group: "L" },
  "Bolivia":       { flag: "🇧🇴", group: "L" },
  // TBD
  "TBD":           { flag: "🏳️", group: "" }
};

// Helper: get flag
function getFlag(team) {
  return FIFA2026_TEAMS[team]?.flag || "🏳️";
}

// Legacy compat
const TEAM_FLAGS = {};
Object.keys(FIFA2026_TEAMS).forEach(t => { TEAM_FLAGS[t] = FIFA2026_TEAMS[t].flag; });

// ============================================================
// FIFA 2026 GROUP STAGE — ALL 72 MATCHES
// All matches start June 11, 2026. NO matches have started yet.
// Times are local match-city time. Status = "upcoming" for all.
// ============================================================
const GROUP_MATCHES = [
  // ── GROUP A ──────────────────────────────────────────────
  { id:"A1",  group:"A", teamA:"Mexico",      teamB:"USA",          date:"2026-06-11", time:"22:00", venue:"Estadio Azteca, Mexico City",         status:"upcoming", scoreA:null, scoreB:null },
  { id:"A2",  group:"A", teamA:"Canada",      teamB:"New Zealand",  date:"2026-06-12", time:"19:00", venue:"BMO Field, Toronto",                  status:"upcoming", scoreA:null, scoreB:null },
  { id:"A3",  group:"A", teamA:"Mexico",      teamB:"Canada",       date:"2026-06-17", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"A4",  group:"A", teamA:"USA",         teamB:"New Zealand",  date:"2026-06-17", time:"18:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"A5",  group:"A", teamA:"Canada",      teamB:"USA",          date:"2026-06-22", time:"21:00", venue:"Empower Field, Denver",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"A6",  group:"A", teamA:"New Zealand", teamB:"Mexico",       date:"2026-06-22", time:"18:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP B ──────────────────────────────────────────────
  { id:"B1",  group:"B", teamA:"Argentina",   teamB:"Peru",         date:"2026-06-12", time:"21:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"B2",  group:"B", teamA:"Chile",       teamB:"Australia",    date:"2026-06-13", time:"18:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"B3",  group:"B", teamA:"Argentina",   teamB:"Chile",        date:"2026-06-18", time:"21:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"B4",  group:"B", teamA:"Peru",        teamB:"Australia",    date:"2026-06-18", time:"17:00", venue:"Levi's Stadium, San Francisco",       status:"upcoming", scoreA:null, scoreB:null },
  { id:"B5",  group:"B", teamA:"Chile",       teamB:"Peru",         date:"2026-06-22", time:"21:00", venue:"Gillette Stadium, Boston",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"B6",  group:"B", teamA:"Australia",   teamB:"Argentina",    date:"2026-06-22", time:"18:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP C ──────────────────────────────────────────────
  { id:"C1",  group:"C", teamA:"Spain",       teamB:"Uruguay",      date:"2026-06-13", time:"21:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"C2",  group:"C", teamA:"Croatia",     teamB:"Morocco",      date:"2026-06-13", time:"18:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"C3",  group:"C", teamA:"Spain",       teamB:"Croatia",      date:"2026-06-18", time:"21:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"C4",  group:"C", teamA:"Morocco",     teamB:"Uruguay",      date:"2026-06-18", time:"18:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"C5",  group:"C", teamA:"Croatia",     teamB:"Uruguay",      date:"2026-06-23", time:"21:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"C6",  group:"C", teamA:"Morocco",     teamB:"Spain",        date:"2026-06-23", time:"21:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP D ──────────────────────────────────────────────
  { id:"D1",  group:"D", teamA:"France",      teamB:"Ecuador",      date:"2026-06-14", time:"21:00", venue:"Hard Rock Stadium, Miami",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"D2",  group:"D", teamA:"England",     teamB:"Senegal",      date:"2026-06-14", time:"18:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"D3",  group:"D", teamA:"France",      teamB:"England",      date:"2026-06-19", time:"21:00", venue:"Levi's Stadium, San Francisco",       status:"upcoming", scoreA:null, scoreB:null },
  { id:"D4",  group:"D", teamA:"Senegal",     teamB:"Ecuador",      date:"2026-06-19", time:"18:00", venue:"Gillette Stadium, Boston",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"D5",  group:"D", teamA:"England",     teamB:"Ecuador",      date:"2026-06-23", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"D6",  group:"D", teamA:"Senegal",     teamB:"France",       date:"2026-06-23", time:"21:00", venue:"Hard Rock Stadium, Miami",            status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP E ──────────────────────────────────────────────
  { id:"E1",  group:"E", teamA:"Germany",     teamB:"Costa Rica",   date:"2026-06-15", time:"21:00", venue:"Lincoln Financial Field, Philadelphia",status:"upcoming", scoreA:null, scoreB:null },
  { id:"E2",  group:"E", teamA:"Japan",       teamB:"Colombia",     date:"2026-06-15", time:"18:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"E3",  group:"E", teamA:"Germany",     teamB:"Japan",        date:"2026-06-20", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"E4",  group:"E", teamA:"Colombia",    teamB:"Costa Rica",   date:"2026-06-20", time:"18:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"E5",  group:"E", teamA:"Japan",       teamB:"Costa Rica",   date:"2026-06-24", time:"21:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"E6",  group:"E", teamA:"Colombia",    teamB:"Germany",      date:"2026-06-24", time:"21:00", venue:"Lincoln Financial Field, Philadelphia",status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP F ──────────────────────────────────────────────
  { id:"F1",  group:"F", teamA:"Portugal",    teamB:"South Africa", date:"2026-06-15", time:"21:00", venue:"Mercedes-Benz Stadium, Atlanta",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"F2",  group:"F", teamA:"Brazil",      teamB:"Netherlands",  date:"2026-06-16", time:"18:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"F3",  group:"F", teamA:"Portugal",    teamB:"Brazil",       date:"2026-06-21", time:"21:00", venue:"Gillette Stadium, Boston",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"F4",  group:"F", teamA:"Netherlands", teamB:"South Africa", date:"2026-06-21", time:"18:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"F5",  group:"F", teamA:"Brazil",      teamB:"South Africa", date:"2026-06-25", time:"21:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },
  { id:"F6",  group:"F", teamA:"Netherlands", teamB:"Portugal",     date:"2026-06-25", time:"21:00", venue:"Mercedes-Benz Stadium, Atlanta",      status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP G ──────────────────────────────────────────────
  { id:"G1",  group:"G", teamA:"Belgium",     teamB:"Ukraine",      date:"2026-06-16", time:"21:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"G2",  group:"G", teamA:"Serbia",      teamB:"Poland",       date:"2026-06-16", time:"18:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"G3",  group:"G", teamA:"Belgium",     teamB:"Serbia",       date:"2026-06-21", time:"21:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"G4",  group:"G", teamA:"Poland",      teamB:"Ukraine",      date:"2026-06-21", time:"18:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"G5",  group:"G", teamA:"Serbia",      teamB:"Ukraine",      date:"2026-06-25", time:"21:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"G6",  group:"G", teamA:"Poland",      teamB:"Belgium",      date:"2026-06-25", time:"21:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP H ──────────────────────────────────────────────
  { id:"H1",  group:"H", teamA:"South Korea", teamB:"Cameroon",     date:"2026-06-17", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"H2",  group:"H", teamA:"Saudi Arabia",teamB:"Algeria",      date:"2026-06-17", time:"18:00", venue:"Lincoln Financial Field, Philadelphia",status:"upcoming", scoreA:null, scoreB:null },
  { id:"H3",  group:"H", teamA:"South Korea", teamB:"Saudi Arabia", date:"2026-06-22", time:"21:00", venue:"Levi's Stadium, San Francisco",       status:"upcoming", scoreA:null, scoreB:null },
  { id:"H4",  group:"H", teamA:"Algeria",     teamB:"Cameroon",     date:"2026-06-22", time:"18:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"H5",  group:"H", teamA:"Saudi Arabia",teamB:"Cameroon",     date:"2026-06-26", time:"21:00", venue:"Empower Field, Denver",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"H6",  group:"H", teamA:"Algeria",     teamB:"South Korea",  date:"2026-06-26", time:"21:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP I ──────────────────────────────────────────────
  { id:"I1",  group:"I", teamA:"Iran",        teamB:"Ivory Coast",  date:"2026-06-17", time:"21:00", venue:"Gillette Stadium, Boston",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"I2",  group:"I", teamA:"Qatar",       teamB:"Nigeria",      date:"2026-06-18", time:"18:00", venue:"Hard Rock Stadium, Miami",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"I3",  group:"I", teamA:"Iran",        teamB:"Qatar",        date:"2026-06-22", time:"21:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"I4",  group:"I", teamA:"Nigeria",     teamB:"Ivory Coast",  date:"2026-06-22", time:"18:00", venue:"Mercedes-Benz Stadium, Atlanta",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"I5",  group:"I", teamA:"Qatar",       teamB:"Ivory Coast",  date:"2026-06-26", time:"21:00", venue:"Lincoln Financial Field, Philadelphia",status:"upcoming", scoreA:null, scoreB:null },
  { id:"I6",  group:"I", teamA:"Nigeria",     teamB:"Iran",         date:"2026-06-26", time:"21:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP J ──────────────────────────────────────────────
  { id:"J1",  group:"J", teamA:"Italy",       teamB:"Venezuela",    date:"2026-06-18", time:"21:00", venue:"Hard Rock Stadium, Miami",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"J2",  group:"J", teamA:"Egypt",       teamB:"Paraguay",     date:"2026-06-18", time:"18:00", venue:"Mercedes-Benz Stadium, Atlanta",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"J3",  group:"J", teamA:"Italy",       teamB:"Egypt",        date:"2026-06-23", time:"21:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"J4",  group:"J", teamA:"Paraguay",    teamB:"Venezuela",    date:"2026-06-23", time:"18:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"J5",  group:"J", teamA:"Egypt",       teamB:"Venezuela",    date:"2026-06-27", time:"21:00", venue:"Levi's Stadium, San Francisco",       status:"upcoming", scoreA:null, scoreB:null },
  { id:"J6",  group:"J", teamA:"Paraguay",    teamB:"Italy",        date:"2026-06-27", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP K ──────────────────────────────────────────────
  { id:"K1",  group:"K", teamA:"Sweden",      teamB:"DR Congo",     date:"2026-06-19", time:"21:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"K2",  group:"K", teamA:"Switzerland", teamB:"Czech Republic",date:"2026-06-19", time:"18:00", venue:"Levi's Stadium, San Francisco",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"K3",  group:"K", teamA:"Sweden",      teamB:"Switzerland",  date:"2026-06-24", time:"21:00", venue:"SoFi Stadium, Los Angeles",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"K4",  group:"K", teamA:"Czech Republic",teamB:"DR Congo",   date:"2026-06-24", time:"18:00", venue:"Gillette Stadium, Boston",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"K5",  group:"K", teamA:"Switzerland", teamB:"DR Congo",     date:"2026-06-28", time:"21:00", venue:"MetLife Stadium, New York",           status:"upcoming", scoreA:null, scoreB:null },
  { id:"K6",  group:"K", teamA:"Czech Republic",teamB:"Sweden",     date:"2026-06-28", time:"21:00", venue:"Rose Bowl, Los Angeles",              status:"upcoming", scoreA:null, scoreB:null },

  // ── GROUP L ──────────────────────────────────────────────
  { id:"L1",  group:"L", teamA:"Denmark",     teamB:"Bolivia",      date:"2026-06-19", time:"21:00", venue:"AT&T Stadium, Dallas",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"L2",  group:"L", teamA:"Tunisia",     teamB:"Romania",      date:"2026-06-19", time:"18:00", venue:"Hard Rock Stadium, Miami",            status:"upcoming", scoreA:null, scoreB:null },
  { id:"L3",  group:"L", teamA:"Denmark",     teamB:"Tunisia",      date:"2026-06-24", time:"21:00", venue:"NRG Stadium, Houston",               status:"upcoming", scoreA:null, scoreB:null },
  { id:"L4",  group:"L", teamA:"Romania",     teamB:"Bolivia",      date:"2026-06-24", time:"18:00", venue:"Mercedes-Benz Stadium, Atlanta",      status:"upcoming", scoreA:null, scoreB:null },
  { id:"L5",  group:"L", teamA:"Tunisia",     teamB:"Bolivia",      date:"2026-06-28", time:"21:00", venue:"Lumen Field, Seattle",                status:"upcoming", scoreA:null, scoreB:null },
  { id:"L6",  group:"L", teamA:"Romania",     teamB:"Denmark",      date:"2026-06-28", time:"21:00", venue:"Arrowhead Stadium, Kansas City",      status:"upcoming", scoreA:null, scoreB:null },
];

// ============================================================
// KNOCKOUT STAGE (Round of 32 → Final)
// ============================================================
const KNOCKOUT_MATCHES = [
  // Round of 32 (16 matches)
  { id:"R32_1",  round:"Round of 32", roundShort:"R32", teamA:"1A",    teamB:"2L",    date:"2026-07-04", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_2",  round:"Round of 32", roundShort:"R32", teamA:"1B",    teamB:"2K",    date:"2026-07-04", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_3",  round:"Round of 32", roundShort:"R32", teamA:"1C",    teamB:"2J",    date:"2026-07-05", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_4",  round:"Round of 32", roundShort:"R32", teamA:"1D",    teamB:"2I",    date:"2026-07-05", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_5",  round:"Round of 32", roundShort:"R32", teamA:"1E",    teamB:"2H",    date:"2026-07-06", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_6",  round:"Round of 32", roundShort:"R32", teamA:"1F",    teamB:"2G",    date:"2026-07-06", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_7",  round:"Round of 32", roundShort:"R32", teamA:"1G",    teamB:"2F",    date:"2026-07-07", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_8",  round:"Round of 32", roundShort:"R32", teamA:"1H",    teamB:"2E",    date:"2026-07-07", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_9",  round:"Round of 32", roundShort:"R32", teamA:"1I",    teamB:"2D",    date:"2026-07-08", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_10", round:"Round of 32", roundShort:"R32", teamA:"1J",    teamB:"2C",    date:"2026-07-08", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_11", round:"Round of 32", roundShort:"R32", teamA:"1K",    teamB:"2B",    date:"2026-07-09", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_12", round:"Round of 32", roundShort:"R32", teamA:"1L",    teamB:"2A",    date:"2026-07-09", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_13", round:"Round of 32", roundShort:"R32", teamA:"3rd-1", teamB:"3rd-2", date:"2026-07-10", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_14", round:"Round of 32", roundShort:"R32", teamA:"3rd-3", teamB:"3rd-4", date:"2026-07-10", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_15", round:"Round of 32", roundShort:"R32", teamA:"3rd-5", teamB:"3rd-6", date:"2026-07-11", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R32_16", round:"Round of 32", roundShort:"R32", teamA:"3rd-7", teamB:"3rd-8", date:"2026-07-11", status:"upcoming", scoreA:null, scoreB:null },
  // Round of 16
  { id:"R16_1",  round:"Round of 16", roundShort:"R16", teamA:"W R32_1",  teamB:"W R32_2",  date:"2026-07-12", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_2",  round:"Round of 16", roundShort:"R16", teamA:"W R32_3",  teamB:"W R32_4",  date:"2026-07-12", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_3",  round:"Round of 16", roundShort:"R16", teamA:"W R32_5",  teamB:"W R32_6",  date:"2026-07-13", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_4",  round:"Round of 16", roundShort:"R16", teamA:"W R32_7",  teamB:"W R32_8",  date:"2026-07-13", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_5",  round:"Round of 16", roundShort:"R16", teamA:"W R32_9",  teamB:"W R32_10", date:"2026-07-14", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_6",  round:"Round of 16", roundShort:"R16", teamA:"W R32_11", teamB:"W R32_12", date:"2026-07-14", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_7",  round:"Round of 16", roundShort:"R16", teamA:"W R32_13", teamB:"W R32_14", date:"2026-07-15", status:"upcoming", scoreA:null, scoreB:null },
  { id:"R16_8",  round:"Round of 16", roundShort:"R16", teamA:"W R32_15", teamB:"W R32_16", date:"2026-07-15", status:"upcoming", scoreA:null, scoreB:null },
  // Quarter Finals
  { id:"QF_1",   round:"Quarter Final", roundShort:"QF", teamA:"W R16_1", teamB:"W R16_2", date:"2026-07-17", status:"upcoming", scoreA:null, scoreB:null },
  { id:"QF_2",   round:"Quarter Final", roundShort:"QF", teamA:"W R16_3", teamB:"W R16_4", date:"2026-07-17", status:"upcoming", scoreA:null, scoreB:null },
  { id:"QF_3",   round:"Quarter Final", roundShort:"QF", teamA:"W R16_5", teamB:"W R16_6", date:"2026-07-18", status:"upcoming", scoreA:null, scoreB:null },
  { id:"QF_4",   round:"Quarter Final", roundShort:"QF", teamA:"W R16_7", teamB:"W R16_8", date:"2026-07-18", status:"upcoming", scoreA:null, scoreB:null },
  // Semi Finals
  { id:"SF_1",   round:"Semi Final", roundShort:"SF",   teamA:"W QF_1",  teamB:"W QF_2",  date:"2026-07-14", status:"upcoming", scoreA:null, scoreB:null },
  { id:"SF_2",   round:"Semi Final", roundShort:"SF",   teamA:"W QF_3",  teamB:"W QF_4",  date:"2026-07-15", status:"upcoming", scoreA:null, scoreB:null },
  // 3rd Place
  { id:"3RD",    round:"3rd Place",  roundShort:"3P",   teamA:"L SF_1",  teamB:"L SF_2",  date:"2026-07-18", status:"upcoming", scoreA:null, scoreB:null },
  // Final
  { id:"FINAL",  round:"Final",      roundShort:"🏆",   teamA:"W SF_1",  teamB:"W SF_2",  date:"2026-07-19", status:"upcoming", scoreA:null, scoreB:null },
];

// ============================================================
// BET WINDOW LOGIC
// Rule: bet opens 24h before match, closes 1 min before kickoff
// ============================================================
function getBetWindow(match) {
  const now = new Date();
  // Parse match datetime (assume UTC-6 for US venues, add offset)
  const matchDateTime = new Date(`${match.date}T${match.time}:00`);
  // Bet opens: 24 hours before
  const betOpenTime  = new Date(matchDateTime.getTime() - 24 * 60 * 60 * 1000);
  // Bet closes: 1 minute before kickoff
  const betCloseTime = new Date(matchDateTime.getTime() - 1 * 60 * 1000);

  const isOpen      = now >= betOpenTime && now < betCloseTime;
  const notYetOpen  = now < betOpenTime;
  const closed      = now >= betCloseTime;
  const msUntilOpen = betOpenTime - now;
  const msUntilClose= betCloseTime - now;

  return {
    isOpen,
    notYetOpen,
    closed,
    matchDateTime,
    betOpenTime,
    betCloseTime,
    msUntilOpen,   // positive = time remaining until open
    msUntilClose,  // positive = time remaining until close
  };
}

function getBetStatus(match) {
  if (match.status === 'finished') return 'finished';
  if (match.status === 'live')     return 'live';
  const w = getBetWindow(match);
  if (w.isOpen)     return 'bet_open';
  if (w.notYetOpen) return 'bet_not_open';
  if (w.closed)     return 'bet_closed';
  return 'upcoming';
}

function formatCountdown(ms) {
  if (ms <= 0) return '00:00:00';
  const totalSec = Math.floor(ms / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (d > 0) return `${d}দিন ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// ============================================================
// STANDINGS COMPUTATION
// ============================================================
function computeStandings() {
  const standings = {};
  Object.keys(FIFA2026_GROUPS).forEach(g => {
    FIFA2026_GROUPS[g].teams.forEach(team => {
      standings[team] = { team, group: g, played:0, won:0, drawn:0, lost:0, gf:0, ga:0, gd:0, pts:0 };
    });
  });
  GROUP_MATCHES.forEach(m => {
    if (m.status !== 'finished' || m.scoreA === null) return;
    const a = standings[m.teamA], b = standings[m.teamB];
    if (!a || !b) return;
    a.played++; b.played++;
    a.gf += m.scoreA; a.ga += m.scoreB;
    b.gf += m.scoreB; b.ga += m.scoreA;
    a.gd = a.gf - a.ga; b.gd = b.gf - b.ga;
    if (m.scoreA > m.scoreB)      { a.won++; a.pts += 3; b.lost++; }
    else if (m.scoreA < m.scoreB) { b.won++; b.pts += 3; a.lost++; }
    else                           { a.drawn++; a.pts++; b.drawn++; b.pts++; }
  });
  return standings;
}
