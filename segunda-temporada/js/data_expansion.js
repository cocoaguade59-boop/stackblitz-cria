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
  ['vicunita', 'Vicuñita', 'ice', null, 'fox', ['#d8a868', '#fff4e0', '#80c8f0'], [], 0.6, 's', 'vicunieve', 30, 'Vicuñita de las alturas. Tiene la lana más fina del Reino y lo sabe. Posa en cada foto.'],
  ['vicunieve', 'Vicuñieve', 'ice', 'fairy', 'fox', ['#e8c090', '#ffffff', '#a8e0ff'], ['halo'], 0.9, 's', null, 0, 'Su lana atrapa la nieve de los apus. El Rey le pidió una chompa y ella le dijo que no.'],
  ['ukukito', 'Ukukito', 'ice', null, 'ape', ['#3a3030', '#f0e0c0', '#e8e8f8'], ['scarf'], 0.6, 't', 'ukukazo', 30, 'Osito de anteojos que sueña con bailar en la nieve como los ukukus. Practica con un pasamontañas.'],
  ['ukukazo', 'Ukukazo', 'ice', 'fighting', 'ape', ['#2a2424', '#f0e0c0', '#d8e8ff'], ['scarf', 'crown'], 0.95, 't', null, 0, 'Guardián de los nevados. Baila toda la noche en el Qoyllur Riti y al amanecer pelea como nadie.'],
  ['mukicito', 'Mukicito', 'ground', 'dark', 'imp', ['#a07040', '#e8c8a0', '#f0c040'], ['hat'], 0.55, 's', 'mukiron', 28, 'Duende de las minas. Si le invitas hojas de coca, te dice dónde está el oro. Si no, te esconde las herramientas.'],
  ['mukiron', 'Mukirón', 'ground', 'steel', 'imp', ['#806040', '#e0c098', '#a8b0c0'], ['hat'], 0.85, 'a', null, 0, 'Patrón de los socavones. Su casco brilla en la oscuridad y su risa se oye a tres túneles de distancia.'],
  ['cuyin', 'Cuyín', 'normal', null, 'hamster', ['#e8a060', '#fff4e0', '#704020'], [], 0.55, 't', 'cuyazo', 26, 'Cuy de la casa. Chilla cuando tiene hambre, o sea, todo el día. Es la mascota más querida del set.'],
  ['cuyazo', 'Cuyazo', 'normal', 'fighting', 'hamster', ['#c87838', '#fff0d8', '#502810'], [], 0.85, 'a', null, 0, 'Cuy fortachón que entrena en la chacra. Dice que nadie lo va a meter a la olla. Nadie se atreve.'],
  ['huaquito', 'Huaquito', 'rock', 'ground', 'penguin', ['#c86838', '#f0c890', '#6a2818'], [], 0.55, 'd', 'huacorretrato', 30, 'Huaco de barro que cobró vida. Se esconde en los museos y se ríe de los turistas.'],
  ['huacorretrato', 'Huacorretrato', 'rock', 'psychic', 'penguin', ['#b05830', '#f0c080', '#5a2010'], ['crown'], 0.9, 'd', null, 0, 'Huaco retrato moche. Hace las mismas caras que los de verdad: serio, sonriente y de "ni me hables".'],
  ['fosilin', 'Fosilín', 'rock', 'dragon', 'dragon', ['#c8b088', '#f0e0c0', '#8a7050'], [], 0.6, 'a', 'fosilord', 34, 'Dragoncito fósil que revivieron en un documental. Ahora pide regalías.'],
  ['fosilord', 'Fosilord', 'rock', 'dragon', 'dragon', ['#a89068', '#e8d4b0', '#6a5438'], ['wings', 'spikes'], 1, 'a', null, 0, 'Rey prehistórico. Ruge en mono porque en su época no existía el estéreo.'],
  ['dronin', 'Dronín', 'steel', 'flying', 'bug', ['#a8b0c0', '#404858', '#58c8f8'], ['camera'], 0.5, 's', 'dronazo', 28, 'Drón bebé. Graba planos aéreos de dos metros de altura. Es lo que hay.'],
  ['dronazo', 'Dronazo', 'steel', 'flying', 'bug', ['#8890a8', '#303848', '#58c8f8'], ['camera', 'glow'], 0.85, 's', null, 0, 'Drón profesional. Se va de largo si no le das batería. Se ofende fácil.'],
  ['polillux', 'Polillux', 'bug', 'psychic', 'bug', ['#d8b8f0', '#604870', '#f8f0a0'], ['glow'], 0.55, 's', 'proyectora', 30, 'Polilla atraída por la luz del proyector. Se sabe todas las películas de memoria.'],
  ['proyectora', 'Proyectora', 'bug', 'psychic', 'bug', ['#c098e8', '#503860', '#ffffff'], ['glow', 'camera'], 0.9, 'a', null, 0, 'Sus alas proyectan los sueños ajenos. Mejor no ver los de Dan.'],
  ['tijerito', 'Tijerito', 'bug', null, 'roo', ['#6aa040', '#e8f0c0', '#c83838'], ['scissors'], 0.55, 's', 'danzatijera', 26, 'Escarabajo que baila con tijeras. Hace clic-clic-clic al ritmo del violín. Los peluqueros lo respetan.'],
  ['danzatijera', 'Danzatijera', 'bug', 'fighting', 'roo', ['#4a8030', '#f0e8b0', '#c83838'], ['scissors'], 0.9, 'a', null, 0, 'Danzante de tijeras de los Andes. Sus saltos desafían la gravedad y su paciencia desafía a cualquiera.'],
  ['sapotox', 'Sapotóx', 'poison', 'water', 'axolotl', ['#9868c8', '#e0d0f0', '#58d058'], [], 0.55, 't', 'sapotoxico', 28, 'Sapito morado que suda veneno cuando se pone nervioso. O sea, siempre.'],
  ['sapotoxico', 'Sapotóxico', 'poison', 'water', 'axolotl', ['#7848b0', '#d0c0e8', '#48c048'], ['crown'], 0.9, 'a', null, 0, 'Rey de la ciénaga. Su corona es de hongos. Huele a domingo de lluvia.'],
  ['hongucho', 'Hongucho', 'poison', 'plant', 'apple', ['#d84868', '#f8f0e0', '#f8f8f8'], [], 0.55, 't', 'hongolor', 26, 'Hongo con lunares que habla bajito. Dice que no es tóxico, que es incomprendido.'],
  ['hongolor', 'Hongolor', 'poison', 'plant', 'apple', ['#b83058', '#f0e8d8', '#f8f8f8'], ['knight'], 0.85, 'd', null, 0, 'Hongo caballero. Defiende el bosque con esporas y con mucho drama.'],
  ['chullita', 'Chullita', 'psychic', null, 'imp', ['#58a050', '#f0d0a8', '#a05030'], ['hat'], 0.55, 's', 'chullachaqui', 30, 'Duendecito de la selva con un pie distinto al otro. Se disfraza de tus patas para que lo sigas. No lo sigas.'],
  ['chullachaqui', 'Chullachaqui', 'psychic', 'ghost', 'imp', ['#3a7a38', '#e8c8a0', '#7a3820'], ['hat'], 0.85, 'a', null, 0, 'Espíritu del monte amazónico. Toma la forma de quien extrañas y te pierde en el bosque. Respeta la selva y te deja en paz.'],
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
  ['lobito', 'Lobito', 'water', null, 'axolotl', ['#8a6440', '#d8c0a0', '#303030'], [], 0.6, 't', 'lobazo', 30, 'Lobito marino del Callao. Se echa en las boyas a tomar sol y le ladra a los pescadores por pura conchudez.'],
  ['lobazo', 'Lobazo', 'water', 'fighting', 'axolotl', ['#6a4a2c', '#c8b090', '#202020'], ['mustache'], 0.95, 't', null, 0, 'Lobo marino jefe del muelle. Defiende su boya como si fuera su jato. Porque es su jato.'],
  ['llamita', 'Llamita', 'normal', null, 'goat', ['#f8f0e0', '#c86048', '#e8c040'], [], 0.6, 't', 'alpacon', 30, 'Llama del Qhapaq Ñan. Escupe a quien no la saluda. Así son las reglas.'],
  ['alpacon', 'Alpacón', 'normal', 'fairy', 'goat', ['#fff8f0', '#e870a0', '#f0c040'], [], 0.9, 't', null, 0, 'Alpaca esponjosa. Su lana es tan suave que el Rey la usa de almohada.'],
  ['kuntur', 'Kúntur', 'flying', 'psychic', 'bird', ['#202028', '#f8f8f8', '#e85848'], ['crest'], 0.95, 'a', null, 0, 'Cóndor mensajero de los apus. Lleva los deseos de la gente hasta las montañas. Los tuyos también, si son sinceros.'],
  ['amaru', 'Amaru', 'dragon', 'water', 'serpent', ['#3aa078', '#f0d060', '#e84848'], ['whiskers'], 1, 'a', null, 0, 'Serpiente sagrada entre dos mundos. Cuando se mueve bajo tierra, los ríos cambian de rumbo. Respétala y te trae lluvia.'],
  ['anguilin', 'Anguilín', 'electric', 'water', 'serpent', ['#5a7090', '#f0e060', '#f8f8a0'], ['whiskers'], 0.6, 's', 'anguilazo', 30, 'Anguila del Amazonas. Da toquecitos de cariño. Los toquecitos son de trescientos voltios.'],
  ['anguilazo', 'Anguilazo', 'electric', 'water', 'serpent', ['#3a5070', '#f8e040', '#ffffff'], ['whiskers'], 0.95, 'a', null, 0, 'Cuando se enoja, se va la luz en toda la feria. Siempre le echan la culpa al generador.'],
  ['bufeito', 'Bufeíto', 'water', 'fairy', 'axolotl', ['#f8a8c8', '#fff0f6', '#e870a8'], [], 0.6, 's', 'bufeo', 32, 'Delfincito rosado del río. Le sonríe a todos. Dicen que de noche se pone sombrero y se va a las fiestas.'],
  ['bufeo', 'Bufeo Colorado', 'water', 'psychic', 'axolotl', ['#f088b0', '#ffe8f0', '#d05090'], ['mustache'], 0.95, 'a', null, 0, 'Delfín rosado de las leyendas amazónicas: se transforma en un galán de sombrero blanco y enamora a medio pueblo. Mejor no le aceptes un baile.'],
  ['garsin', 'Garsín', 'dragon', null, 'dragon', ['#4a4a58', '#d83850', '#f0c030'], [], 0.6, 'a', 'garsaw', 24, 'Dragoncito gris que se cree enorme. Abre las alas frente al espejo y ruge bajito para no despertar a nadie.'],
  ['garsaw', 'Garsaw', 'dragon', 'flying', 'dragon', ['#3c3c4a', '#d83850', '#f0c030'], ['wings', 'spikes'], 0.85, 'a', 'garsawx', 48, 'Ya le salieron púas en las alas. Vuela de noche sobre los sets y se lleva los reflectores que brillan mucho.'],
  ['garsawx', 'Garsawx', 'dragon', 'flying', 'dragon', ['#3c3c4a', '#d83850', '#f0c030'], ['wings', 'spikes', 'horns'], 1, 'a', null, 0, 'Dragón de las tormentas, con alas como sierras. Lo dibujó Alonso, y desde entonces nadie lo ha podido alcanzar en el cielo.'],
  ['inkolin', 'Runanka', 'plant', 'electric', 'jelly', ['#f0c020', '#2848c0', '#e8f0f0'], [], 0.6, 's', null, 0, 'Botellita de la bebida dorada del Perú. Sus burbujas dan toques eléctricos y su chorro riega las chacras. Combina con todo, sobre todo con un buen cebiche.'],
  ['chiunki', 'Chiunki', 'normal', 'flying', 'bird', ['#d06850', '#c0bcb8', '#f0a040'], [], 0.55, 'd', 'tunkinti', 21, 'Pichón de gallito de las rocas. Es asustadizo y llora cuando se separa de su mamá, pero su huevo de piedra lo protege hasta que madura.'],
  ['tunkinti', 'Tunkinti', 'fire', 'flying', 'bird', ['#d83828', '#282830', '#f0c020'], [], 1, 'a', null, 0, 'Gallito de las rocas macho, ya adulto. Su cresta arde como el sol del amanecer en la selva alta y baila en las peñas para impresionar. Nadie le dice que no.'],
  ['tunkintih', 'Tunkinti', 'rock', 'flying', 'bird', ['#c8a068', '#302c30', '#58c8d8'], [], 1, 'd', null, 0, 'Gallito de las rocas hembra. Sus plumas pardas la esconden entre las peñas, donde construye su nido de barro. Cuida a sus pichones con garras de piedra y una mirada que no perdona.'],
  ['chevipez', 'Chevipez', 'water', 'plant', 'jelly', ['#f090a8', '#90d040', '#e86830'], [], 0.6, 't', null, 0, 'Pececito de cebiche fresquito: cuerpo de pescado, rodajita de camote y su limón de compañero. Dicen que su jugo es leche de tigre y que levanta a cualquiera después de una noche larga.'],
  ['mturila', 'Mturila', 'bug', null, 'bug', ['#3a2c40', '#d850b8', '#a83868'], [], 0.55, 's', 'tsurusula', 12, 'Pasa sus días puliendo sus garras y acumulando azúcares en su gáster. Aprendió a detectar el aroma de los Runanka, y donde hay uno, aparece una fila entera de Mturila.'],
  ['tsurusula', 'Tsurusula', 'bug', 'poison', 'bug', ['#3a2c40', '#e050c0', '#f0a070'], [], 0.8, 's', 'ginsorula', 25, 'Ágil y territorial. El veneno de su gáster ya está activo, así que no necesita robar para crecer: ahora pelea contra otros bichos por el liderazgo de la colonia.'],
  ['ginsorula', 'Ginsorula', 'bug', 'poison', 'bug', ['#3a2848', '#e040b0', '#88c838'], [], 1, 'a', null, 0, 'Cazadora experta, considerada la matriarca de la Amazonía. Protege a los bichos bebé y no deja que los suyos acaben con la población de los Runanka.'],
  ['okukuma', 'Okukuma', 'fairy', 'dark', 'jelly', ['#2a2830', '#f0a0c8', '#90d050'], [], 1, 'd', null, 0, 'No es malvado: absorbe las energías negativas de la gente que lo rodea y las suelta bailando. Después de una buena danza, todo el barrio amanece de mejor humor.'],
  ['nebulon', 'Nebulón', 'psychic', 'ghost', 'jelly', ['#5838a0', '#b8a8f0', '#f8e070'], ['crown'], 1, 'r', null, 0, 'Criatura de las estrellas. Dicen que ya vio todas las películas que todavía no se filman.'],
];
const RARAS = new Set(['nebulon', 'amaru', 'garsawx']);
const tienePrevia = new Set([...NUEVAS.filter((n) => n[9]).map((n) => n[9]), 'tunkintih']);
for (const [id, n, t, t2, a, c, f, s, perf, evo, evoLv, d] of NUEVAS) {
  const total = RARAS.has(id) ? 360 : evo && tienePrevia.has(id) ? 285 : evo ? 205 : tienePrevia.has(id) ? 300 : 290;
  const w = PERFIL[perf];
  SPECIES[id] = {
    n, t, t2: t2 || undefined, b: w.map((x) => Math.round((total / 4) * x)),
    xp: RARAS.has(id) ? 270 : evo && tienePrevia.has(id) ? 145 : evo ? 62 : 155, cr: RARAS.has(id) ? 10 : id === 'garsin' ? 45 : evo ? 160 : tienePrevia.has(id) ? 70 : 60,
    evo: evo ? [evo, evoLv] : undefined, ls: autoLearnset(t, t2), d, art: { a, c, f, s },
  };
}
// estadísticas a mano [PS, Ataque, Defensa, Velocidad] (el juego tiene un solo Ataque y una sola Defensa)
SPECIES.tunkinti.b = [66, 92, 50, 104];   // macho: rapidísimo y pega fuerte con fuego, pero es frágil
SPECIES.tunkintih.b = [82, 58, 124, 38];  // hembra: lenta, pero una muralla de piedra
// línea de las hormigas: las primeras etapas son modestas para que la evolución final se sienta como premio
SPECIES.mturila.b = [44, 50, 42, 56];
SPECIES.tsurusula.b = [56, 62, 56, 70];
SPECIES.ginsorula.b = [70, 118, 60, 108];  // ataque sobresaliente, muy rápida, defensa casi igual a Tsurusula
// líneas que evolucionan distinto según sea macho o hembra
// Tsurusula: el macho no evoluciona; la hembra sí al Nv25, pero solo si sabe un ataque de tipo Lucha
SPECIES.tsurusula.evoSexo = { m: null, h: ['ginsorula', 25, 'fighting'] };
SPECIES.tsurusula.ls.push([20, 'patadabaja']); SPECIES.tsurusula.ls.sort((a, b) => a[0] - b[0]);
SPECIES.chiunki.evoSexo = { m: ['tunkinti', 21], h: ['tunkintih', 21] };
// Okukuma: lento pero muy resistente, y se sabe todos los bailes
Object.assign(MOVES, {
  marinera: { n: 'Marinera', t: 'normal', p: 0, a: 0, pp: 20, e: { me: [['def', 1], ['atk', 1]] }, d: 'Baile elegante con pañuelo: sube ataque y defensa.' },
  huaylas: { n: 'Huaylas', t: 'fighting', p: 65, a: 100, pp: 15, d: 'Zapateo fuerte de la sierra.' },
  danzafestiva: { n: 'Danza Festiva', t: 'fairy', p: 75, a: 100, pp: 15, e: { foe: [['atk', -1], 30] }, d: 'Baile tan alegre que al rival se le pasa la cólera.' },
  danzasombria: { n: 'Danza Sombría', t: 'dark', p: 80, a: 100, pp: 15, d: 'Suelta bailando la mala vibra que absorbió.' },
  danzatijeras: { n: 'Danza de Tijeras', t: 'steel', p: 85, a: 90, pp: 10, d: 'El baile andino de las tijeras, con mucho filo.' },
});
SPECIES.okukuma.b = [82, 62, 108, 38];  // lento, pero con muy buena defensa
SPECIES.okukuma.ls = [[1, 'placaje'], [1, 'encanto'], [6, 'marinera'], [12, 'huaylas'], [18, 'danzafestiva'], [25, 'danzasombria'], [32, 'danzatijeras'], [40, 'danzadragon'], [46, 'fuerzalunar']];
// el criaturario: primero las de antes, después las nuevas en su orden
for (const [id] of NUEVAS) if (!DEX_ORDER.includes(id)) DEX_ORDER.push(id);
