module.exports = async (p, key, shot) => {
  const out = process.argv[2];
  const top = async (n) => p.locator('#top').screenshot({ path: out + '/' + n + '.png' });
  await p.evaluate(() => { Scenes.stack.length = 0; G = newGameState('Sol', 'p_pony'); Object.assign(G.flags, { intro: 1, starter: 1 }); G.party = [new Mon('garsawx', 50)]; WORLD = new World(); Scenes.push(WORLD); linkInteriors(); WORLD.load('ruta5', 7, 12, 'up'); Fade.a = 0; WORLD.lock++; startBattle({ wild: new Mon('garsawx', 50), bg: 'andes' }); });
  await p.waitForTimeout(3500); await top('g1-batalla');
  for (let i = 0; i < 6; i++) { if (await p.evaluate(() => Scenes.top() instanceof DialogScene)) await key('KeyZ', 1, 300); }
  await p.waitForTimeout(1500); await top('g2-mando');
  await p.evaluate(() => { Scenes.stack.length = 1; WORLD.lock = 0; G.dex.seen.garsawx = G.dex.caught.garsawx = true; partyMenu('view'); });
  await p.waitForTimeout(500); await top('g3-equipo');
};
