// =============================================================
//  mods/enemies.js · RIVALS & WAVES        🔒 starts LOCKED
//
//  A rival is a computer player. It thinks in STATES:
//  patrol → chase → attack. You choose its numbers.
//
//  look   = "vanguard", "irregular" or "breacher"
//  health = how many hit points it has        → 50 to 300
//  speed  = 1 is normal speed                  → 0.5 to 2
//  damage = how much one of its hits takes
//           from you (you have 100)            → 2 to 25
//  size   = 1 is normal size                   → 0.8 to 1.25
//  tint   = its colour, like "#ff5533"
//  sightRange  = PATROL → CHASE: it chases you when you are
//                closer than this many metres          → 10 to 60
//  attackRange = CHASE → ATTACK: it tags at you when you are
//                closer than this. Smaller than sightRange → 5 to 40
//  You can have 1 to 4 rival types. Press T in the game to see
//  each rival's state and its two ranges.
// =============================================================

export const rivals = [
  {
    id: "spark",
    look: "irregular",
    health: 70,
    speed: 1.3,
    damage: 6,
    size: 0.9,
    tint: "#00e5ff",
    sightRange: 35,
    attackRange: 15,
  },
  {
    id: "storm",
    look: "vanguard",
    health: 130,
    speed: 1,
    damage: 12,
    size: 1,
    tint: "#ff6a00",
    sightRange: 45,
    attackRange: 25,
  },
  {
    id: "titan",
    look: "breacher",
    health: 220,
    speed: 0.7,
    damage: 18,
    size: 1.2,
    tint: "#b44dff",
    sightRange: 55,
    attackRange: 30,
  },
  {
    id: "dino",
    look: "breacher",
    health: 300,
    speed: 1.6,
    damage: 25,
    size: 1.25,
    tint: "#3cb043",
    sightRange: 60,
    attackRange: 10,
  },
  ];

// WAVES · easy start, harder end, DINO BOSS last.
export const waves = [
  { rival: "spark", count: 3, delay: 3 },
  { rival: "storm", count: 3, delay: 8 },
  { rival: "storm", count: 5, delay: 10 },
  { rival: "titan", count: 4, delay: 12 },
  { rival: "dino", count: 6, delay: 15 },
  ];

// reason = WHY these rivals and waves make a fun curve.
export const reason = "Sparks and storm fighters warm you up, titans get harder, and a dino pack is the final boss fight.";

// THINK · CODE · The DINO hunts: when it sees you it charges,
// roars, and leaps at you when close.
export function think(rival, player, api) {
  if (rival.maxHealth < 300) {
    return;
  }
  if (rival.sees && rival.distance < 40) {
    api.moveToward(rival, player);
    api.say("ROAAAR!", rival);
    if (rival.distance < 8) {
      api.jump(rival);
    }
  }
}
