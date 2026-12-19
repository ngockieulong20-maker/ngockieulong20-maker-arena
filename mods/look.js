// =============================================================
//  mods/look.js · YOUR LOOK
//
//  The game has two looks:
//    "realistic"  like a real place
//    "blocky"     boxes and flat colours, like a block game
//  Change style: below, press "Commit changes", wait 1-2 minutes,
//  then reload your game. (Quick test: the Look button in the
//  Locks panel, key L.) The look changes how things LOOK, never
//  how hard a blaster hits or how rivals think.
//
//  Every line you can change (blocky look):
//    style        "realistic" or "blocky" (with the quotes)
//    sky          colour of the sky, like "#8fd3ff"
//    floor        colour of the ground
//    walls        colour of buildings and walls
//    crates       colour of most boxes
//    crates2      colour of the other kind of box
//    gun          the bright colour on your blaster
//    brightness   0.5 dim ... 1.6 very bright
//    clouds       0 to 30 boxy clouds
//    laserWidth   thickness of the beams, 0.03 to 0.2
//    studs        true / false: little bumps on floor and boxes
//    labels       true / false: words on the boxes
//    crateWords   up to 8 words, 10 letters each
//    face         true / false: a smiley on every head
//    hud          true / false: chunky blocky buttons and bars
//
//  Colours are a # and 6 letters or numbers. Numbers and
//  true/false have no quotes. Every line ends with a comma.
//  If something is wrong, the game keeps running and the Locks
//  panel tells you which line to fix.
// =============================================================

export const look = {
  style: "blocky", // "realistic" or "blocky"

  // Neon Storm theme: stormy purple night, orange and cyan neon
  sky: "#2b1a4a",
  floor: "#1e2433",
  walls: "#3a3f5c",
  crates: "#ff6a00",
  crates2: "#00e5ff",
  gun: "#ff6a00",
  brightness: 1.2,
  clouds: 20,
  laserWidth: 0.1,
  studs: true,
  labels: true,
  crateWords: ["NAH ID WIN", "NEON", "STORM", "GG", "LEGEND", "ZAP", "BOOM", "ARENA"],
  face: true,
  hud: true,
};
