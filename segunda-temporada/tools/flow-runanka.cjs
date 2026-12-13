// Misión de los Runanka: Paulo → Alessandro → secuestro → Sendero → Tsurusulas → Ginsorula Alfa → Tamara
module.exports = async (p, key, shot) => {
  const L = require(require('path').resolve('tools/lib.cjs'))(p, key, shot);
  const { ev, untilFree } = L;
  const run = async (code, name) => { await ev(code); await untilFree(); if (name) await shot(name); };
  await ev(() => { Scenes.stack.length = 0; G = newGameState('Sol', 'p_pony'); WORLD = new World(); Scenes.push(WORLD);
    for (const f of ['intro', 'starter', 'gabLeft', 'tamaraMet']) setFlag(f);
    G.party.push(new Mon('flameye', 40), new Mon('ajolotin', 40), new Mon('gorilan', 40));
    WORLD.load('sb_studio', 5, 4, 'up'); Fade.a = 0; });
  await run(() => { WORLD.lock++; S.tamara().then(() => WORLD.lock--); }, 'r1-tamara-cansada');
  console.log('obj', await ev(() => currentObjective()));
  await ev(() => WORLD.load('storyboard', 20, 9, 'up'));
  await run(() => { WORLD.lock++; S.paulo().then(() => WORLD.lock--); }, 'r2-paulo');
  await ev(() => WORLD.load('pitch_ale', 3, 2, 'up'));
  await run(() => { WORLD.lock++; S.alessandroHouse().then(() => WORLD.lock--); });
  console.log('flags1', await ev(() => JSON.stringify([flag('paulo_pide'), flag('ale_alerta')])));
  await ev(() => WORLD.load('ruta1', 10, 0, 'up'));
  await ev(() => { WORLD.tryMove('up'); });
  await p.waitForTimeout(600); await shot('r3-llegada');
  await untilFree(); await shot('r4-rapto');
  // intentar entrar al sendero caminando al este
  await ev(() => WORLD.load('storyboard', 22, 14, 'right'));
  await ev(() => WORLD.tryMove('right')); await p.waitForTimeout(400); await ev(() => WORLD.tryMove('right'));
  await p.waitForTimeout(900); await untilFree(); await shot('r5-senda');
  console.log('map', await ev(() => WORLD.map.id + ' ' + P().x + ',' + P().y));
  await ev(() => WORLD.load('senda', 11, 11, 'up'));
  await run(() => { WORLD.lock++; S.aleSenda().then(() => WORLD.lock--); }, 'r6-ale');
  for (const d of ['down', 'down', 'right']) { await ev((d) => WORLD.tryMove(d), d); await p.waitForTimeout(500); }
  await shot('r7-sigue');
  await ev(() => { G.party[0].hp = 5; WORLD.lock++; WORLD.encounter([['mturila', 10, 10, 1]]).then(() => WORLD.lock--); });
  await untilFree(); await shot('r8-curado');
  await ev(() => WORLD.load('senda', 20, 6, 'up'));
  await ev(() => WORLD.tryMove('up'));
  let n = 0;
  await L.drive(async (s) => { if (s.inBattle && s.mode === 'cmd' && /Alfa/.test(await ev(() => (Scenes.stack.find((x) => x instanceof Battle) || {}).foe?.name || '')) && n++ === 0) await shot('r9-alfa'); return L.untilFree === null ? null : (s.t === 'World' && s.lock === 0 ? null : s.t === 'DialogScene' || (s.inBattle && s.mode) ? 'KeyZ' : 'wait'); }, 900);
  await shot('r10-vuelta');
  console.log('fin', await ev(() => JSON.stringify({ map: WORLD.map.id, ok: flag('runanka_ok'), obj: currentObjective(), party: G.party.map((m) => [m.id, m.lv, m.hp]) })));
  await ev(() => WORLD.load('sb_studio', 5, 4, 'up'));
  await run(() => { WORLD.lock++; S.tamara().then(() => WORLD.lock--); });
  console.log('dip', await ev(() => flag('dip_foto')));
};
