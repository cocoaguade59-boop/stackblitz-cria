# Criaturas del Reino — guía para continuar el proyecto

## Cómo hablar con el usuario (importante)
- **Siempre en español** (el usuario no domina el inglés), también en los avisos cortos mientras trabajas.
- El proyecto es **peruano**: usar **tuteo peruano** ("puedes", "mira", "tú"), nunca voseo argentino.
- Explicar los cambios en lenguaje simple, sin jerga técnica.

## Reglas sobre el material del usuario
- **Nunca borrar ni modificar los dibujos originales del usuario.** Trabajar siempre sobre copias.
  Los originales están en `segunda-temporada/assets/personajes/originales/` y
  `segunda-temporada/assets/criaturas/originales/`.
- Garsawx lo dibujó **Alonso** (amigo del usuario); mencionarlo con respeto.

## Qué hay en el repo
- Juego original (referencia, no tocar): raíz del repo (`game.js`, `src/`).
- **Juego nuevo: `segunda-temporada/`** ("Criaturas del Reino: Segunda Temporada").
  - RPG de criaturas estilo DS (dos pantallas, 256x192 cada una), en JavaScript puro con
    scripts clásicos (sin módulos ni build) para que `index.html` abra con doble clic.
  - Ver `segunda-temporada/README.md` para controles, recorrido y estructura de archivos.
  - Estilo visual: Pokémon HeartGold/SoulSilver (contornos oscuros, cabezas grandes, placas de PS claras).
  - 18 tipos con tabla clásica, tipos dobles, estado veneno, 96 especies
    (`js/data.js` + `js/data_expansion.js`).

## Mundo y reparto (decisiones ya tomadas por el usuario)
- Regiones con estética de época: **Aldea Pitch** feudal de clase trabajadora;
  **Villa Storyboard, Cantera Rodaje y Feria Última Toma** vikingas; **Prados Montaje** con pueblos
  nativos y soldados de la colonia inglesa conviviendo en armonía; **Ruta 5 y Castillo Difusión** incas.
- Personajes basados en personas reales del entorno del usuario, de **20 a 27 años**
  (salvo los Proas y el Rey Navarrete). Juego para adultos jóvenes, sano pero con humor pícaro.
- **Alejandro** es nativo en la vida real: tratarlo con respeto (está en Prados Montaje; su hermano Nahuel en la Feria).
- **Nicole**: habla con muchísimas muletillas e insultos peruanos; vive en un **barril** con un techito de una tabla.
- **Alessandro**: español neutro; al jugador le dice "mi {P}" y "Eres el mejor, mi {P}, ¡eres el mejor!"; a Gabriela le dice "Bri" y "mi amor" (y luego lo disimula). **Gabriela** le dice "Ale" o "Miguel". Nicole no dice "manyas".
- **Claudia** (español neutro, sin frases en japonés): productora de Entretres (cuentas y planes de rodaje), le gusta el anime, corta el pelo (peluquería en Storyboard).
- **Luis**: chambeador, rapero, habla siempre en rima. **Fabiana**: reservada, duda de la carrera,
  mano derecha de Gabriela en dirección de arte. El jugador vive en casa de Luis (personaje chico) o
  de Fabiana (personaje chica).
- **David**: vendedor de todas las tiendas. Muletillas: "cierto {jugador}" antes de una noticia,
  "pero {jugador}" antes de corregir, "vava" en vez de "sí", "¿coooomo?", "goty" ante una buena
  elección y "diavlo" ante un rechazo.
- **Luaz** (Saúl, le dicen Zaul; es el propio usuario): curandero de todos los Centros Proa.
- **Paulo**: herrero, amigo de Entretres que se ha alejado buscando su identidad; sabe tanto como un
  Proa sin serlo; es la segunda persona que le habla al jugador de **Hernán**. Pendiente: sus
  aditamentos para enseñar ataques, que se desbloquean con misiones secundarias (por definir).
- **Chiunki** (normal/volador) evoluciona al Nv21 según sexo: macho → Tunkinti (fuego/volador,
  rápido y de ataque especial), hembra → Tunkilla (roca/volador, lenta y muy defensiva).
- Retiradas por repetir concepto: Rollín, Wyvernito, Duendecillo, Sapotóx, Lobito, Bufeíto (y sus evoluciones), Ukukito. En partidas viejas se convierten en otra criatura (SPECIES_RENOMBRADAS en js/data.js).
- **Vizcachilla** (eléctrico) → Nv15 **Vizkallpa** (eléctrico/hielo, dormilona) → Nv36 **Vizkallapu** (eléctrico/hielo). Vizcachilla sale en la Ruta 2.
- Criaturas nuevas: inspiradas en cine y audiovisual, cultura peruana, mitología andina y amazónica,
  y fauna peruana, marina, de ciudad y rara. Primeras etapas tiernas, evoluciones imponentes.

## Modo prueba (solo para el usuario)
- Opciones > Código (teclado numérico). El código lo tiene el usuario; en el juego solo se guarda
  su huella (`Debug.ok` en `js/ui.js`), no el número. Se recuerda en el dispositivo (localStorage).
- Activado: criaturario completo con estadísticas, y sin eventos, entrenadores ni criaturas salvajes.

## Sprites dibujados por el usuario
- Personajes (hojas 4x4: abajo, izquierda, derecha, arriba): copiar a
  `segunda-temporada/assets/personajes/originales/<nombre>.png` y correr `python3 tools/importar_sprites.py`.
- Criaturas (frente y espalda, aceptan PNG con fondo transparente, JPG con fondo negro o gris, y ampliadas): copiar a
  `segunda-temporada/assets/criaturas/originales/<id>_frente.*` / `<id>_espalda.*` y correr
  `python3 tools/importar_criaturas.py`.
- Pendiente: el usuario quiere que se usen sus **tilesets y autotiles de RPG Maker XP**. Todavía no
  los subió (están en su PC; no hay acceso remoto). Pedirle que los suba al chat o a
  `segunda-temporada/assets/`, explicar qué hay y cómo se usarán **antes** de cambiar nada.

## Flujo de trabajo (desde `segunda-temporada/`)
1. Pruebas con Playwright (ya instalado; usar `NODE_PATH=$(npm root -g)`):
   - `node tools/play.cjs /tmp tools/flow-bfs.cjs` → mapas conectados (lo del Rey "inalcanzable" es intencional: está tras la puerta con llave).
   - `node tools/play.cjs /tmp tools/flow-start.cjs` → comienzo, primer combate y captura.
   - `node tools/play.cjs /tmp tools/flow-freeze.cjs` → que el juego no se trabe.
2. Versión de un archivo: `node tools/bundle.cjs dist/CriaturasSegundaTemporada.html`
   y `node tools/bundle.cjs <scratchpad>/segunda-temporada.html --fragment` para publicar.
3. Publicar en el mismo enlace del usuario: artifact https://claude.ai/artifact/4a3Lyg1jZuLpxkC9Hz3K2w
   (actualizarlo con `url`, no crear uno nuevo).
4. Commit y push a la rama `claude/gallant-thompson-4t35ro`.

## Misión de los Runanka (hecha)
- Paulo (herrero, Villa Storyboard x20 y8) → avisar a Alessandro (su casa en Pitch) → secuestro de Gabriela
  al volver a Storyboard → **Sendero de los Runanka** (laberinto, mapa `senda`, salida este de Storyboard) →
  Alessandro te sigue y cura tras cada pelea (frases tiernas + "cariño de amigos") → 3 Tsurusula sin curar
  y sin huir → Ginsorula Alfa (no capturable) → Gabriela explica → regreso a Storyboard.
- Sin la misión Tamara no pelea (flag `runanka_ok`). Equipo de Tamara subido a Nv13-15. Los alfa nunca más fuertes que el Proa: Tsurusula Nv10-12, Alfa Nv13 (+30% PS).
- Flags: paulo_pide, ale_alerta, rapto, ale_unido, runanka_ok. Prueba: `tools/flow-runanka.cjs`.

## Dificultad
- Tabla DIF al final de js/maps.js: sube niveles de salvajes y entrenadores por ruta y da una 3ra criatura a entrenadores de 2 (salvo Ruta 1). Salvajes atacan con cabeza 60% de las veces; experiencia dividida entre 7.
