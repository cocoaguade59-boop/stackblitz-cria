module.exports = async (p, key) => {
  const out = process.argv[2];
  const top = async (n) => p.locator('#top').screenshot({ path: out + '/rp-' + n + '.png' });
  const setup = (host) => p.evaluate((host) => { Scenes.stack.length = 0; G = newGameState('Sol', 'p_pony'); G.host = host; Object.assign(G.flags, { intro: 1, starter: 1, gabLeft: 1 }); G.party = [new Mon('ajolotin', 8)]; WORLD = new World(); Scenes.push(WORLD); linkInteriors(); Fade.a = 0; }, host);
  const go = (m, x, y, d) => p.evaluate(([m, x, y, d]) => { WORLD.load(m, x, y, d); Banner.t = 0; Fade.a = 0; }, [m, x, y, d]);
  const talk = async (fn, n, presses = 1) => { await p.evaluate((fn) => { WORLD.lock++; S[fn]().then(() => WORLD.lock--); }, fn); await p.waitForTimeout(1300); for (let i = 0; i < presses; i++) await key('KeyZ', 1, 700); await top(n); for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => Scenes.top() instanceof DialogScene || Scenes.top() instanceof ListScene))) break; await key('KeyX', 1, 80); await key('KeyZ', 1, 80); } await p.evaluate(() => { Scenes.stack.length = 1; WORLD.lock = 0; }); };
  await setup('fabiana');
  await go('pitch', 9, 8, 'up'); await p.waitForTimeout(300); await top('1barril');
  await talk('nicole', '2nicole', 0);
  await go('pitch_nicole', 3, 4, 'up'); await talk('fabiana', '3fabiana', 0);
  await go('pitch', 6, 16, 'up'); await talk('luis', '4luis', 0);
  await go('sb_casa', 4, 4, 'up'); await talk('claudia', '5claudia', 0);
  await go('pitch_proa', 7, 3, 'up'); await p.evaluate(() => { WORLD.lock++; shopMenu(STOCK1, 'David').then(() => WORLD.lock--); }); await p.waitForTimeout(1300); await top('6david');
  await p.evaluate(() => { Scenes.stack.length = 1; WORLD.lock = 0; });
  await setup('luis'); await go('pitch_nicole', 3, 4, 'up'); await p.waitForTimeout(300); await top('7casaluis');
  console.log('nombre casa:', await p.evaluate(() => WORLD.map.name), '| nicole fuera:', await p.evaluate(() => MAPS.pitch.npcs.some((n) => n.id === 'nicole')));
  await p.evaluate(() => { G.flags.techo = true; WORLD.load('pitch', 9, 8, 'up'); Banner.t = 0; }); await p.waitForTimeout(300); await top('8barrilarreglado');
};
