module.exports = async (p, key, shot) => {
  const { ev, drive } = require(require('path').resolve('tools/lib.cjs'))(p, key, shot);
  console.log(await ev(() => JSON.stringify({
    'Eléctrico vs Medubass (Agua/Eléc)': effMon('electric', SPECIES.medubass),
    'Hielo vs Fosilord (Roca/Dragón)': effMon('ice', SPECIES.fosilord),
    'Tierra vs Chiunki (Nor/Vol)': effMon('ground', SPECIES.chiunki),
    'Lucha vs Espectrón (Fan/Sin)': effMon('fighting', SPECIES.espectron),
    'Agua vs Volcarnero (Fue/Roca)': effMon('water', SPECIES.volcarnero),
    'Planta vs Arrecifa (Agua/Roca)': effMon('plant', SPECIES.arrecifa),
  })));
  await ev(() => { Scenes.stack.length = 0; G = newGameState('Sol', 'p_pony'); Object.assign(G.flags, { intro: 1, starter: 1 }); G.party = [new Mon('sapotoxico', 40, { moves: ['toxico', 'bombalodo', 'surf', 'refugio'] })]; WORLD = new World(); Scenes.push(WORLD); linkInteriors(); WORLD.load('ruta5', 7, 12, 'up'); Fade.a = 0; WORLD.lock++; doBattle({ wild: new Mon('alpacon', 34), bg: 'andes' }).then(() => WORLD.lock--); });
  let n = 0, envenenado = false, capt = false;
  await drive(async (s) => {
    if (s.inBattle && s.mode === 'cmd') { n++; if (n === 1) { await p.waitForTimeout(300); await shot('tipos-batalla'); } return 'KeyZ'; }
    if (s.inBattle && s.mode === 'moves') return 'KeyZ'; // primer movimiento: Tóxico
    if (/envenenado|veneno/.test(s.text)) envenenado = true;
    if (s.t === 'World' && s.lock === 0) return null;
    if (s.t === 'DialogScene') return s.choices && /apodo/.test(s.text) ? 'KeyX' : 'KeyZ';
    return 'wait';
  }, 500);
  console.log('veneno aplicado:', envenenado, '| turnos:', n, '| enemigo:', await ev(() => 'ok'));
};
