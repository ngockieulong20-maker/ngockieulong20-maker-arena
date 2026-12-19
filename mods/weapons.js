// =============================================================
//  mods/weapons.js · THE ARMORY            🔒 starts LOCKED
//
//  Two kinds of change in this file:
//   · NUMBERS (STEPS 1 and 2): how a blaster feels. You change
//     the numbers, the names and your reason.
//   · CODE (STEP 3): what your blaster DOES when it hits. You say
//     it in words to ChatGPT ("freeze the rival for 1 second"),
//     it writes the onHit function, you paste back the WHOLE file.
//     If the code has a mistake, the game keeps running and the
//     Locks panel (key L) shows the line to copy back to ChatGPT.
//
//  damage  = how much one laser hit takes from a rival.
//            A normal rival has 100 health.       → 10 to 60
//  rpm     = shots per minute (rounds per minute) → 300 to 1200
//  magSize = shots before you must reload         → 10 to 60
//
//  DPS (damage per second) = damage × rpm ÷ 60
//  Keep DPS between 250 and 450. Strong hits OR fast shots:
//  a good blaster trades one for the other.
//
//  reason  = WHY you chose these numbers, in your own words.
//            At least 5 words. Your teacher reads it.
// =============================================================

// STEP 1 · Unlock the Armory. This blaster copies the rifle
// and goes on key 1.
export const armory = {
  name: "Laser Rifle",
  damage: 30,
  rpm: 700,
  magSize: 30,
  reason: "Balanced rifle with steady hits, easy to aim for everyone.",
};

// STEP 2 · Your own blaster, on key 4: the BAZOOKA.
// base = which blaster it copies: "smg", "rifle" or "pistol"
// glow = the colour of its lasers, like "#00ffcc"
export const myBlaster = {
  name: "Storm Bazooka",
  base: "pistol",
  damage: 60,
  rpm: 300,
  magSize: 10,
  glow: "#ff6a00",
  reason: "Slow heavy rockets that blast rivals away like a bazooka.",
};

// EXTRA · key 3: the SHOTGUN. Same DPS idea, short and punchy.
export const twinBlaster = {
  name: "Storm Shotgun",
  base: "pistol",
  damage: 50,
  rpm: 400,
  magSize: 8,
  glow: "#00e5ff",
  reason: "Big close range hits, only eight shells, then reload.",
};

// STEP 3 · CODE · BAZOOKA blast: when key 4 hits a rival,
// throw it back, and the blast hurts and throws the rival next to it.
export function onHit(rival, shot, api, player) {
  api.push(rival, player, 9);
  const next = api.nearestRival(rival);
  if (next && api.distance(rival, next) < 6) {
    api.zap(rival, next);
    api.damage(next, 25);
    api.push(next, rival, 7);
  }
}
