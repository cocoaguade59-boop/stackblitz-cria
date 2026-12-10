'use strict';
// =====================================================================
//  EXPANSIÓN: 18 tipos, tipos dobles y 50 criaturas nuevas
//  (se carga después de data.js y completa MOVES, ITEMS, SPECIES y DEX_ORDER)
// =====================================================================

// ---------- MOVIMIENTOS DE LOS TIPOS NUEVOS ----------
Object.assign(MOVES, {
  // ELÉCTRICO
  impactrueno: { n: 'Impactrueno', t: 'electric', p: 40, a: 100, pp: 30, e: { st: ['par', 10] }, d: 'Chispazo que puede paralizar.' },
  chispa: { n: 'Chispa', t: 'electric', p: 65, a: 100, pp: 20, e: { st: ['par', 30] }, d: 'Embestida eléctrica.' },
  rayo: { n: 'Rayo', t: 'electric', p: 90, a: 100, pp: 15, e: { st: ['par', 10] }, d: 'Descarga potente.' },
  trueno: { n: 'Trueno', t: 'electric', p: 110, a: 70, pp: 10, e: { st: ['par', 30] }, d: 'Rayo enorme. Poco preciso.' },
  ondatrueno: { n: 'Onda Trueno', t: 'electric', p: 0, a: 90, pp: 20, e: { st: ['par', 100] }, d: 'Paraliza al rival.' },
  // HIELO
  nievepolvo: { n: 'Nieve Polvo', t: 'ice', p: 40, a: 100, pp: 25, d: 'Ráfaga de nieve.' },
  colmillohielo: { n: 'Colmillo Hielo', t: 'ice', p: 65, a: 95, pp: 15, d: 'Mordisco helado.' },
  rayohielo: { n: 'Rayo Hielo', t: 'ice', p: 90, a: 100, pp: 10, d: 'Rayo congelante.' },
  ventisca: { n: 'Ventisca', t: 'ice', p: 110, a: 70, pp: 5, d: 'Tormenta de nieve. Poco precisa.' },
  velohelado: { n: 'Velo Helado', t: 'ice', p: 0, a: 0, pp: 20, e: { me: [['def', 2]] }, d: 'Capa de hielo: sube mucho la defensa.' },
  // TIERRA
  disparolodo: { n: 'Disparo Lodo', t: 'ground', p: 55, a: 95, pp: 15, e: { foe: [['spe', -1], 100] }, d: 'Lodo que baja la velocidad.' },
  excavar: { n: 'Excavar', t: 'ground', p: 80, a: 100, pp: 10, d: 'Ataca desde abajo.' },
  tierraviva: { n: 'Tierra Viva', t: 'ground', p: 90, a: 100, pp: 10, d: 'El suelo estalla.' },
  terremoto: { n: 'Terremoto', t: 'ground', p: 100, a: 100, pp: 10, d: 'Sacude todo el set.' },
  ataquearena: { n: 'Ataque Arena', t: 'ground', p: 0, a: 100, pp: 15, e: { foe: [['acc', -1], 100] }, d: 'Arena a los ojos.' },
  // ROCA
  lanzarrocas: { n: 'Lanzarrocas', t: 'rock', p: 50, a: 90, pp: 15, d: 'Tira piedras.' },
  avalancha: { n: 'Avalancha', t: 'rock', p: 75, a: 90, pp: 10, d: 'Rocas desde arriba.' },
  rocaafilada: { n: 'Roca Afilada', t: 'rock', p: 100, a: 80, pp: 5, e: { crit: true }, d: 'Crítico frecuente.' },
  pulimento: { n: 'Pulimento', t: 'rock', p: 0, a: 0, pp: 20, e: { me: [['spe', 2]] }, d: 'Se pule: sube mucho la velocidad.' },
  // VOLADOR
  picotazo: { n: 'Picotazo', t: 'flying', p: 35, a: 100, pp: 35, d: 'Picotea.' },
  alaataque: { n: 'Ataque Ala', t: 'flying', p: 60, a: 100, pp: 35, d: 'Golpe de alas.' },
  tajoaereo: { n: 'Tajo Aéreo', t: 'flying', p: 75, a: 95, pp: 15, d: 'Corte de viento.' },
  pajaroosado: { n: 'Pájaro Osado', t: 'flying', p: 120, a: 100, pp: 15, e: { recoil: 33 }, d: 'Embestida temeraria.' },
  vientoafin: { n: 'Viento Afín', t: 'flying', p: 0, a: 0, pp: 15, e: { me: [['spe', 2]] }, d: 'Sube mucho la velocidad.' },
  // BICHO
  picadura: { n: 'Picadura', t: 'bug', p: 60, a: 100, pp: 20, d: 'Pica fuerte.' },
  tijerax: { n: 'Tijera X', t: 'bug', p: 80, a: 100, pp: 15, d: 'Corte en cruz.' },
  zumbido: { n: 'Zumbido', t: 'bug', p: 90, a: 100, pp: 10, d: 'Ruido insoportable.' },
  megacuerno: { n: 'Megacuerno', t: 'bug', p: 120, a: 85, pp: 10, d: 'Cornada brutal.' },
  disparodemora: { n: 'Disparo Demora', t: 'bug', p: 0, a: 95, pp: 40, e: { foe: [['spe', -2], 100] }, d: 'Hilo que baja mucho la velocidad.' },
  // VENENO
  acido: { n: 'Ácido', t: 'poison', p: 40, a: 100, pp: 30, e: { st: ['psn', 10] }, d: 'Puede envenenar.' },
  puyanociva: { n: 'Puya Nociva', t: 'poison', p: 80, a: 100, pp: 20, e: { st: ['psn', 30] }, d: 'Pinchazo venenoso.' },
  bombalodo: { n: 'Bomba Lodo', t: 'poison', p: 90, a: 100, pp: 10, e: { st: ['psn', 30] }, d: 'Lodo tóxico.' },
  lanzamugre: { n: 'Lanzamugre', t: 'poison', p: 120, a: 80, pp: 5, e: { st: ['psn', 30] }, d: 'Basura tóxica. Asqueroso.' },
  toxico: { n: 'Tóxico', t: 'poison', p: 0, a: 90, pp: 10, e: { st: ['psn', 100] }, d: 'Envenena al rival.' },
  // PSÍQUICO
  confusion: { n: 'Confusión', t: 'psychic', p: 50, a: 100, pp: 25, d: 'Onda mental.' },
  psicorrayo: { n: 'Psicorrayo', t: 'psychic', p: 65, a: 100, pp: 20, d: 'Rayo psíquico.' },
  psiquico: { n: 'Psíquico', t: 'psychic', p: 90, a: 100, pp: 10, e: { foe: [['def', -1], 10] }, d: 'Poder mental puro.' },
  premonicion: { n: 'Premonición', t: 'psychic', p: 120, a: 90, pp: 5, d: 'Lo vio venir. Tú no.' },
  hipnosis: { n: 'Hipnosis', t: 'psychic', p: 0, a: 60, pp: 20, e: { st: ['slp', 100] }, d: 'Duerme al rival.' },
  // FANTASMA
  lenguetazo: { n: 'Lengüetazo', t: 'ghost', p: 30, a: 100, pp: 30, e: { st: ['par', 30] }, d: 'Lamida fantasmal. Qué asco.' },
  sombravil: { n: 'Sombra Vil', t: 'ghost', p: 40, a: 100, pp: 30, e: { prio: 1 }, d: 'Golpea primero desde la sombra.' },
  infortunio: { n: 'Infortunio', t: 'ghost', p: 65, a: 100, pp: 10, d: 'Mala suerte en forma de golpe.' },
  bolasombra: { n: 'Bola Sombra', t: 'ghost', p: 80, a: 100, pp: 15, e: { foe: [['def', -1], 20] }, d: 'Esfera de sombras.' },
  miradalugubre: { n: 'Mirada Lúgubre', t: 'ghost', p: 0, a: 100, pp: 20, e: { foe: [['atk', -2], 100] }, d: 'Da miedo: baja mucho el ataque.' },
  // SINIESTRO
  mordisco: { n: 'Mordisco', t: 'dark', p: 60, a: 100, pp: 25, d: 'Muerde con malicia.' },
  golpebajo: { n: 'Golpe Bajo', t: 'dark', p: 70, a: 100, pp: 5, e: { prio: 1 }, d: 'Ataque traicionero y veloz.' },
  triturar: { n: 'Triturar', t: 'dark', p: 80, a: 100, pp: 15, e: { foe: [['def', -1], 20] }, d: 'Mordida trituradora.' },
  pulsoumbrio: { n: 'Pulso Umbrío', t: 'dark', p: 85, a: 100, pp: 15, d: 'Onda de pura maldad.' },
  maquinacion: { n: 'Maquinación', t: 'dark', p: 0, a: 0, pp: 20, e: { me: [['atk', 2]] }, d: 'Planea algo: sube mucho el ataque.' },
});

// ---------- INCIENSOS DE LOS TIPOS NUEVOS ----------
Object.assign(ITEMS, {
  inc_electric: { n: 'Incienso Chispa', k: 'incense', t: 'electric', price: 500, d: 'Atrae criaturas Eléctricas por 120 pasos.' },
  inc_ice: { n: 'Incienso Gélido', k: 'incense', t: 'ice', price: 500, d: 'Atrae criaturas de Hielo por 120 pasos.' },
  inc_ground: { n: 'Incienso Terroso', k: 'incense', t: 'ground', price: 500, d: 'Atrae criaturas de Tierra por 120 pasos.' },
  inc_rock: { n: 'Incienso Pétreo', k: 'incense', t: 'rock', price: 500, d: 'Atrae criaturas de Roca por 120 pasos.' },
  inc_flying: { n: 'Incienso Brisa', k: 'incense', t: 'flying', price: 500, d: 'Atrae criaturas Voladoras por 120 pasos.' },
  inc_bug: { n: 'Incienso Silvestre', k: 'incense', t: 'bug', price: 500, d: 'Atrae criaturas Bicho por 120 pasos.' },
  inc_poison: { n: 'Incienso Tóxico', k: 'incense', t: 'poison', price: 500, d: 'Atrae criaturas de Veneno por 120 pasos. Huele feo.' },
  inc_psychic: { n: 'Incienso Místico', k: 'incense', t: 'psychic', price: 500, d: 'Atrae criaturas Psíquicas por 120 pasos.' },
  inc_ghost: { n: 'Incienso Lúgubre', k: 'incense', t: 'ghost', price: 500, d: 'Atrae criaturas Fantasma por 120 pasos.' },
  inc_dark: { n: 'Incienso Nocturno', k: 'incense', t: 'dark', price: 500, d: 'Atrae criaturas Siniestras por 120 pasos.' },
});
ITEMS.tecito.d = 'Té de manzanilla. Cura quemaduras, parálisis, sueño y veneno.';

// ---------- MOVIMIENTOS POR TIPO (para armar aprendizajes) ----------
// [débil, medio, fuerte, muy fuerte, de estado]
const TYPE_POOL = {
  normal: ['placaje', 'rapido', 'golpecuerpo', 'derribo', 'ensayo'],
  fire: ['ascuas', 'ruedafuego', 'lanzallamas', 'llamarada', 'fuegofatuo'],
  water: ['pistolagua', 'hidropulso', 'surf', 'hidrobomba', 'refugio'],
  plant: ['latigo', 'hojaafilada', 'energibola', 'gigadrenado', 'somnifero'],
  fairy: ['vientofeerico', 'besodrenaje', 'brillomagico', 'fuerzalunar', 'encanto'],
  steel: ['garrametal', 'claquetazo', 'cabezahierro', 'cabezahierro', 'defensaferrea'],
  fighting: ['golpekarate', 'patadabaja', 'punodrenaje', 'bocajarro', 'corpulencia'],
  dragon: ['dragoaliento', 'garradragon', 'pulsodragon', 'cometadraco', 'danzadragon'],
  electric: ['impactrueno', 'chispa', 'rayo', 'trueno', 'ondatrueno'],
  ice: ['nievepolvo', 'colmillohielo', 'rayohielo', 'ventisca', 'velohelado'],
  ground: ['disparolodo', 'excavar', 'tierraviva', 'terremoto', 'ataquearena'],
  rock: ['lanzarrocas', 'avalancha', 'rocaafilada', 'rocaafilada', 'pulimento'],
  flying: ['picotazo', 'alaataque', 'tajoaereo', 'pajaroosado', 'vientoafin'],
  bug: ['picadura', 'tijerax', 'zumbido', 'megacuerno', 'disparodemora'],
  poison: ['acido', 'puyanociva', 'bombalodo', 'lanzamugre', 'toxico'],
  psychic: ['confusion', 'psicorrayo', 'psiquico', 'premonicion', 'hipnosis'],
  ghost: ['lenguetazo', 'sombravil', 'bolasombra', 'infortunio', 'miradalugubre'],
  dark: ['mordisco', 'golpebajo', 'triturar', 'pulsoumbrio', 'maquinacion'],
};
// Aprendizaje automático: movimientos de su primer tipo, del segundo y alguno de estado, escalonados por nivel
function autoLearnset(t1, t2) {
  const A = TYPE_POOL[t1], B = t2 ? TYPE_POOL[t2] : null;
  const ls = [[1, t1 === 'normal' ? 'placaje' : 'aranazo'], [1, 'grunido'], [5, A[0]], [10, B ? B[0] : 'rapido'], [15, A[4]], [20, A[1]], [26, B ? B[1] : 'golpecuerpo'], [32, A[2]], [38, B ? B[2] : A[4]], [46, A[3]]];
  return ls;
}

// ---------- SEGUNDO TIPO PARA EVOLUCIONES QUE YA EXISTÍAN ----------
const RETIPO = {
  inferpavo: 'flying', glaciolote: 'ice', gorilegend: 'fighting', palomiton: 'flying', palomaiz: 'flying',
  medubass: 'electric', zumbaccino: 'flying', lucilente: 'bug', lucierlaga: 'bug', alquimero: 'poison',
  pinguichef: 'ice', espinardo: 'dark', crisalmanza: 'plant', gusarix: 'plant', duendecillo: 'dark',
  wyvernax: 'flying', longbao: 'fire', flamigaro: 'flying', boomguru: 'electric', serafox: 'fairy',
  taquillon: 'psychic', dobleriesgo: 'dark', tripodin: 'bug', hedroble: 'ground', claqueton: 'rock', rollazo: 'steel',
};
for (const [id, t2] of Object.entries(RETIPO)) {
  const sp = SPECIES[id]; sp.t2 = t2;
  const B = TYPE_POOL[t2], base = sp.ls.length ? sp.ls[sp.ls.length - 1][0] : 20;
  // aprenden también ataques de su tipo nuevo
  sp.ls.push([Math.max(8, base - 6), B[1]], [base + 6, B[2]]);
  sp.ls.sort((a, b) => a[0] - b[0]);
}

// ---------- 50 CRIATURAS NUEVAS ----------
// [id, nombre, tipo1, tipo2, arquetipo, colores, rasgos, escala, perfil, evoluciona a, nivel, descripción]
const PERFIL = { r: [1, 1, 1, 1], a: [0.9, 1.3, 0.8, 1.0], d: [1.1, 0.8, 1.35, 0.75], s: [0.85, 1.0, 0.8, 1.35], t: [1.35, 0.95, 1.05, 0.65] };
const NUEVAS = [
  ['enchufin', 'Enchufín', 'electric', null, 'hamster', ['#f8d040', '#fff4c0', '#303040'], ['plug'], 0.55, 's', 'voltazo', 24, 'Hámster enchufado a todo. Se carga de noche y en la mañana no lo para nadie.'],
  ['voltazo', 'Voltazo', 'electric', 'steel', 'hamster', ['#e8b820', '#fff0b0', '#606878'], ['plug', 'big'], 0.8, 'a', null, 0, 'Generador portátil de los rodajes. Si se va la luz, él sigue. Él siempre sigue.'],
  ['bombillin', 'Bombillín', 'electric', 'bug', 'bug', ['#f8f080', '#404858', '#ffffff'], ['glow'], 0.55, 's', 'reflecton', 26, 'Bicho foquito. Se prende cuando tiene una idea, o sea, casi nunca.'],
  ['reflecton', 'Reflectón', 'electric', 'bug', 'bug', ['#f8e040', '#303848', '#ffffff'], ['glow', 'camera'], 0.85, 'a', null, 0, 'Reflector de set con patas. Te ilumina justo cuando sale tu peor ángulo.'],
  ['chispero', 'Chispero', 'electric', null, 'dog', ['#f0c040', '#fff0c0', '#3858c8'], ['band'], 0.6, 's', 'relampagon', 26, 'Perro chispa. Mueve la cola tan rápido que se carga de electricidad estática.'],
  ['relampagon', 'Relampagón', 'electric', 'fighting', 'dog', ['#e8a820', '#fff0b0', '#c83838'], ['band', 'jacket'], 0.9, 'a', null, 0, 'Perro relámpago de las escenas de persecución. Ladra en cámara lenta.'],
  ['nevulpi', 'Nevulpi', 'ice', null, 'fox', ['#e0f4ff', '#a8d8f8', '#58a8e8'], [], 0.6, 's', 'aurorix', 30, 'Zorrito de nieve. Deja huellas que se derriten en forma de corazón. Puro floro.'],
  ['aurorix', 'Aurorix', 'ice', 'fairy', 'fox', ['#d8f0ff', '#f8c8f0', '#80d8f8'], ['halo'], 0.9, 's', null, 0, 'Su cola refleja auroras. Los fotógrafos lloran cuando la ven. Los editores también.'],
  ['copito', 'Copito', 'ice', null, 'jelly', ['#f0f8ff', '#ffffff', '#a8d8f8'], [], 0.55, 'd', 'ventiscon', 28, 'Copo de nieve que flota. Si lo abrazas, se derrite de emoción y de temperatura.'],
  ['ventiscon', 'Ventiscón', 'ice', 'flying', 'jelly', ['#d0ecff', '#ffffff', '#6ab0f0'], ['headphones'], 0.9, 'a', null, 0, 'Tormenta con cara. Pone música a todo volumen y todo se congela. Literal.'],
  ['topacho', 'Topacho', 'ground', null, 'dog', ['#a07850', '#e8d0b0', '#f0c040'], [], 0.55, 't', 'excavon', 26, 'Topo que cava túneles para el cableado del set. Nunca sabe por dónde va a salir.'],
  ['excavon', 'Excavón', 'ground', 'steel', 'dog', ['#8a6440', '#e0c8a0', '#a8b0c0'], ['jacket'], 0.9, 'a', null, 0, 'Topo con taladro en la nariz. Trabaja ocho horas y ni un minuto más.'],
  ['arenaguro', 'Arenagurú', 'ground', null, 'roo', ['#e0c088', '#f8e8c8', '#806040'], [], 0.6, 's', 'dunaguru', 30, 'Canguro del desierto. Guarda arena en la bolsa para sentirse en la playa.'],
  ['dunaguru', 'Dunagurú', 'ground', 'fighting', 'roo', ['#c8a068', '#f0dcb8', '#704828'], ['boom'], 0.85, 'a', null, 0, 'Patea tan fuerte que levanta dunas. Con el micro boom escucha a la arena.'],
  ['pedrusco', 'Pedrusco', 'rock', null, 'crab', ['#8a8a90', '#c8c0b0', '#6a6a70'], [], 0.55, 't', 'monolito', 30, 'Cangrejo con caparazón de piedra. Se queda tan quieto que lo usan de utilería.'],
  ['monolito', 'Monolito', 'rock', 'steel', 'crab', ['#707078', '#d0c8b8', '#a8b0c0'], ['big'], 0.9, 'd', null, 0, 'Una roca enorme que, de repente, camina. Los turistas le toman fotos sin saberlo.'],
  ['fosilin', 'Fosilín', 'rock', 'dragon', 'dragon', ['#c8b088', '#f0e0c0', '#8a7050'], [], 0.6, 'a', 'fosilord', 34, 'Dragoncito fósil que revivieron en un documental. Ahora pide regalías.'],
  ['fosilord', 'Fosilord', 'rock', 'dragon', 'dragon', ['#a89068', '#e8d4b0', '#6a5438'], ['wings', 'spikes'], 1, 'a', null, 0, 'Rey prehistórico. Ruge en mono porque en su época no existía el estéreo.'],
  ['grajin', 'Grajín', 'dark', 'flying', 'bird', ['#383848', '#686878', '#e8c040'], [], 0.5, 's', 'grajeador', 28, 'Cuervo que roba cosas brillantes del set: lentes, anillos, la dignidad del director.'],
  ['grajeador', 'Grajeador', 'dark', 'flying', 'bird', ['#282838', '#585868', '#e83838'], ['crest'], 0.8, 'a', null, 0, 'Jefe de una banda de cuervos. Cobra cupo a todos los rodajes del barrio.'],
  ['dronin', 'Dronín', 'steel', 'flying', 'bug', ['#a8b0c0', '#404858', '#58c8f8'], ['camera'], 0.5, 's', 'dronazo', 28, 'Drón bebé. Graba planos aéreos de dos metros de altura. Es lo que hay.'],
  ['dronazo', 'Dronazo', 'steel', 'flying', 'bug', ['#8890a8', '#303848', '#58c8f8'], ['camera', 'glow'], 0.85, 's', null, 0, 'Drón profesional. Se va de largo si no le das batería. Se ofende fácil.'],
  ['polillux', 'Polillux', 'bug', 'psychic', 'bug', ['#d8b8f0', '#604870', '#f8f0a0'], ['glow'], 0.55, 's', 'proyectora', 30, 'Polilla atraída por la luz del proyector. Se sabe todas las películas de memoria.'],
  ['proyectora', 'Proyectora', 'bug', 'psychic', 'bug', ['#c098e8', '#503860', '#ffffff'], ['glow', 'camera'], 0.9, 'a', null, 0, 'Sus alas proyectan los sueños ajenos. Mejor no ver los de Dan.'],
  ['grillito', 'Grillito', 'bug', null, 'hamster', ['#78b040', '#d8f0a8', '#305020'], [], 0.5, 's', 'grillazo', 24, 'Grillo que canta de noche. Los sonidistas lo odian. Él los ama.'],
  ['grillazo', 'Grillazo', 'bug', 'fighting', 'roo', ['#5a9830', '#c8e898', '#284018'], [], 0.8, 'a', null, 0, 'Grillo boxeador. Salta, golpea y canta. En ese orden.'],
  ['sapotox', 'Sapotóx', 'poison', 'water', 'axolotl', ['#9868c8', '#e0d0f0', '#58d058'], [], 0.55, 't', 'sapotoxico', 28, 'Sapito morado que suda veneno cuando se pone nervioso. O sea, siempre.'],
  ['sapotoxico', 'Sapotóxico', 'poison', 'water', 'axolotl', ['#7848b0', '#d0c0e8', '#48c048'], ['crown'], 0.9, 'a', null, 0, 'Rey de la ciénaga. Su corona es de hongos. Huele a domingo de lluvia.'],
  ['hongucho', 'Hongucho', 'poison', 'plant', 'apple', ['#d84868', '#f8f0e0', '#f8f8f8'], [], 0.55, 't', 'hongolor', 26, 'Hongo con lunares que habla bajito. Dice que no es tóxico, que es incomprendido.'],
  ['hongolor', 'Hongolor', 'poison', 'plant', 'apple', ['#b83058', '#f0e8d8', '#f8f8f8'], ['knight'], 0.85, 'd', null, 0, 'Hongo caballero. Defiende el bosque con esporas y con mucho drama.'],
  ['hipnotin', 'Hipnotín', 'psychic', null, 'imp', ['#f080c0', '#f8d0e8', '#8040c0'], ['hat'], 0.55, 's', 'mentalon', 30, 'Duende que te hipnotiza con un péndulo. Solo funciona si tienes sueño. Siempre funciona.'],
  ['mentalon', 'Mentalón', 'psychic', null, 'imp', ['#d060a8', '#f0c0e0', '#6030a0'], ['hat'], 0.85, 'a', null, 0, 'Lee mentes. Casi siempre se arrepiente.'],
  ['buhoscar', 'Búhoscar', 'psychic', 'flying', 'bird', ['#a08860', '#f0e0c0', '#e8c040'], [], 0.55, 'd', 'buhonirico', 32, 'Búho crítico de cine. Le pone una estrella a todo. Por principio.'],
  ['buhonirico', 'Búhonírico', 'psychic', 'flying', 'bird', ['#806848', '#e8d4b0', '#c058e0'], ['crest'], 0.9, 'a', null, 0, 'Duerme de día y sueña películas de noche. Algunas son mejores que las de verdad.'],
  ['sabanita', 'Sabanita', 'ghost', null, 'jelly', ['#f0f0f8', '#ffffff', '#9088c0'], [], 0.55, 's', 'espectron', 30, 'Fantasma de sábana. Asusta, pero después pide perdón.'],
  ['espectron', 'Espectrón', 'ghost', 'dark', 'jelly', ['#8878c0', '#d8d0f0', '#302848'], ['headphones'], 0.9, 'a', null, 0, 'Fantasma que vive en las salas de edición. Por eso se pierden los archivos.'],
  ['velita', 'Velita', 'ghost', 'fire', 'jelly', ['#f8f0d8', '#fff8e8', '#f8a020'], [], 0.5, 's', 'candelon', 28, 'Vela con alma. Se apaga cuando la ignoras. Es un poquito intensa.'],
  ['candelon', 'Candelón', 'ghost', 'fire', 'jelly', ['#e8d8f8', '#fff0f8', '#a050f0'], ['crown'], 0.85, 'a', null, 0, 'Candelabro embrujado. Prende el ambiente. Y las cortinas, si te descuidas.'],
  ['felinoir', 'Felinoir', 'dark', null, 'fox', ['#282830', '#505060', '#e8d040'], [], 0.6, 's', 'detectivoir', 30, 'Gato de película noir. Narra su propia vida en voz en off.'],
  ['detectivoir', 'Detectivoir', 'dark', 'psychic', 'fox', ['#202028', '#484858', '#e8d040'], [], 0.9, 'a', null, 0, 'Detective felino. Resuelve casos que nadie le pidió. Cobra en atún.'],
  ['murcielon', 'Murcielón', 'dark', 'flying', 'dragon', ['#403850', '#706080', '#e83858'], ['wings'], 0.55, 's', 'vampirola', 30, 'Murciélago que solo sale en rodajes nocturnos. Su horario es peor que el tuyo.'],
  ['vampirola', 'Vampirola', 'dark', 'flying', 'dragon', ['#302840', '#605070', '#e82848'], ['wings', 'horns'], 0.9, 'a', null, 0, 'Diva de la noche. Duerme de cabeza y se despierta de malas.'],
  ['volcarnero', 'Volcarnero', 'fire', 'rock', 'goat', ['#a05040', '#f8a040', '#504040'], ['horns'], 0.6, 't', 'magmuflon', 32, 'Carnero con lava en la lana. No lo esquiles. En serio.'],
  ['magmuflon', 'Magmuflón', 'fire', 'rock', 'goat', ['#803828', '#f88030', '#403030'], ['horns', 'mohawk'], 0.9, 'a', null, 0, 'Volcán con cuernos. Cuando se enoja, el ambiente se pone caliente.'],
  ['coralina', 'Coralina', 'water', 'rock', 'crab', ['#f888a8', '#ffd8e0', '#58a8e8'], [], 0.55, 'd', 'arrecifa', 30, 'Coral rosado que camina de lado. Le encanta posar para documentales marinos.'],
  ['arrecifa', 'Arrecifa', 'water', 'rock', 'crab', ['#e86890', '#ffd0dc', '#3888d8'], ['big'], 0.9, 'd', null, 0, 'Un arrecife entero con patas. Varias criaturas viven en ella sin pagar alquiler.'],
  ['llamita', 'Llamita', 'normal', null, 'goat', ['#f8f0e0', '#c86048', '#e8c040'], [], 0.6, 't', 'alpacon', 30, 'Llama del Qhapaq Ñan. Escupe a quien no la saluda. Así son las reglas.'],
  ['alpacon', 'Alpacón', 'normal', 'fairy', 'goat', ['#fff8f0', '#e870a0', '#f0c040'], [], 0.9, 't', null, 0, 'Alpaca esponjosa. Su lana es tan suave que el Rey la usa de almohada.'],
  ['gargolon', 'Gárgolon', 'rock', 'flying', 'dragon', ['#8a8a98', '#b8b8c8', '#e83838'], ['wings', 'horns'], 0.85, 'd', null, 0, 'Gárgola del castillo. Vigila día y noche. Bueno, más que nada duerme con los ojos abiertos.'],
  ['pulpirata', 'Pulpirata', 'water', 'dark', 'jelly', ['#c85060', '#f8c8d0', '#303038'], [], 0.8, 'a', null, 0, 'Pulpo pirata. Copia películas y las vende en el mercado. No lo denuncies: tiene ocho brazos.'],
  ['yetino', 'Yetiño', 'ice', 'fighting', 'ape', ['#e8f0f8', '#a8c8e8', '#58a8e8'], ['scarf'], 0.9, 't', null, 0, 'Yeti de las montañas. Entrena descalzo en la nieve. Por eso siempre está de malas.'],
  ['nebulon', 'Nebulón', 'psychic', 'ghost', 'jelly', ['#5838a0', '#b8a8f0', '#f8e070'], ['crown'], 1, 'r', null, 0, 'Criatura de las estrellas. Dicen que ya vio todas las películas que todavía no se filman.'],
];
const RARAS = new Set(['nebulon']);
const tienePrevia = new Set(NUEVAS.filter((n) => n[9]).map((n) => n[9]));
for (const [id, n, t, t2, a, c, f, s, perf, evo, evoLv, d] of NUEVAS) {
  const total = RARAS.has(id) ? 360 : evo ? 205 : tienePrevia.has(id) ? 300 : 290;
  const w = PERFIL[perf];
  SPECIES[id] = {
    n, t, t2: t2 || undefined, b: w.map((x) => Math.round((total / 4) * x)),
    xp: RARAS.has(id) ? 260 : evo ? 62 : 155, cr: RARAS.has(id) ? 10 : evo ? 160 : tienePrevia.has(id) ? 70 : 60,
    evo: evo ? [evo, evoLv] : undefined, ls: autoLearnset(t, t2), d, art: { a, c, f, s },
  };
}
// el criaturario: primero las de antes, después las nuevas en su orden
for (const [id] of NUEVAS) if (!DEX_ORDER.includes(id)) DEX_ORDER.push(id);
