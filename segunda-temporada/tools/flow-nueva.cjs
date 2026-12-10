module.exports = async (p, key, shot) => {
  const { drive, ev } = require(require('path').resolve('tools/lib.cjs'))(p, key, shot);
  await ev(() => { Scenes.stack.length = 0; newGame(); });
  let pregunta = false;
  await drive(async (s) => {
    if (s.t === 'DialogScene' && s.choices && /chico o chica/.test(s.text)) { pregunta = true; return 'KeyZ'; }
    if (s.t === 'IntroBg') return 'KeyZ';
    if (s.t === 'NameScene') return 'Enter';
    if (s.t === 'World' && s.lock === 0) return null;
    if (s.t === 'DialogScene') return 'KeyZ';
    return 'wait';
  }, 300);
  await p.waitForTimeout(1500);
  await drive(async (s) => (s.t === 'World' && s.lock === 0 ? null : s.t === 'DialogScene' ? 'KeyZ' : 'wait'), 300);
  console.log('preguntó género:', pregunta, '| host:', await ev(() => G.host), '| mapa:', await ev(() => WORLD.map.id), '| intro:', await ev(() => !!G.flags.intro));
};
