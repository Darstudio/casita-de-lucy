// Cuentos interactivos: Lucy es la protagonista y decide qué pasa.
// Cada nodo: bg (escenografía), expr (cara de Lucy), partner (opcional), text, choices | ending.
export const STORIES = [
  {
    id: 'llave', title: 'La llave que canta', emoji: '🗝️', color: '#8e44ad',
    start: 'inicio',
    nodes: {
      inicio: {
        bg: 'ciudad', expr: 'sorprendida',
        text: 'Una noche, Lucy encontró bajo su almohada una llavecita dorada con una nota: «Abre la puerta que canta». De pronto escuchó una melodía que venía de dos lugares: del bosque detrás de la casa… y del viejo castillo de la colina.',
        choices: [{ label: '🌲 Seguir la música al bosque', to: 'bosque' }, { label: '🏰 Ir al castillo', to: 'castillo' }],
      },
      bosque: {
        bg: 'bosque', expr: 'pensativa',
        text: 'Las luciérnagas formaban un caminito de luz. Al final había un árbol enorme con una puertita redonda. ¡La puerta estaba cantando! Aunque… desafinaba un poquito.',
        choices: [{ label: '🎵 Cantar con la puerta para afinarla', to: 'cantar' }, { label: '🗝️ Probar la llave sin hacer ruido', to: 'biblioteca' }],
      },
      cantar: {
        bg: 'espacio', expr: 'feliz',
        text: 'Lucy cantó con todas sus ganas. La puerta, feliz de estar afinada, se abrió de par en par… ¡y detrás estaba el cielo entero! Las estrellas aplaudieron y le pidieron un concierto cada noche. Desde entonces, cuando ves una estrella titilar, es que está tarareando la canción de Lucy.',
        ending: { id: 'estrellas', title: 'La cantante de las estrellas', emoji: '🌟' },
      },
      biblioteca: {
        bg: 'bosque', expr: 'sorprendida',
        text: 'La llave giró con un clic. Detrás de la puerta había una biblioteca escondida, llena de libros que susurraban. «Te estábamos esperando», dijo el libro más viejo. «Necesitamos a alguien que invente finales nuevos». Y así Lucy se convirtió en la Guardiana de los Cuentos.',
        ending: { id: 'guardiana', title: 'La guardiana de los cuentos', emoji: '📚' },
      },
      castillo: {
        bg: 'castillo', expr: 'sorprendida', partner: 'dragon', sleep: true,
        text: 'En la entrada del castillo dormía un dragón morado, enorme, que roncaba como una tuba. La puerta que cantaba estaba justo detrás de su cola.',
        choices: [{ label: '🎶 Despertarlo con una canción', to: 'amiga' }, { label: '🤫 Pasar de puntitas', to: 'puntitas' }],
      },
      amiga: {
        bg: 'castillo', expr: 'feliz', partner: 'dragon',
        text: 'El dragón abrió un ojo… y luego el otro. «¡Nadie me había cantado nunca!», dijo, y se le escapó una lagrimita de humo. ¡Era él quien cantaba detrás de la puerta! Estaba practicando para un concurso. Lucy lo ayudó a ensayar y ganaron juntos el primer lugar.',
        ending: { id: 'dragon', title: 'Amiga del dragón', emoji: '🐉' },
      },
      puntitas: {
        bg: 'castillo', expr: 'pensativa', partner: 'dragon', sleep: true,
        text: 'Lucy caminó de puntitas, tan despacio que ni las piedras se dieron cuenta. Pero justo al lado de la cola del dragón… ¡le dieron ganas de estornudar!',
        choices: [{ label: '🤧 ¡Achís!', to: 'achis' }, { label: '✋ Taparse la nariz y aguantar', to: 'aguantar' }],
      },
      achis: {
        bg: 'castillo', expr: 'sorprendida', partner: 'dragon',
        text: '¡ACHÍS! El dragón despertó de un salto… y empezó a reírse a carcajadas. «¡Qué estornudo tan teatral!», dijo. «Necesito una actriz así para mi obra». Abrió la puerta que cantaba y detrás había un teatro lleno de criaturas mágicas esperando la función. Lucy fue la protagonista.',
        ending: { id: 'show', title: 'La estrella del show', emoji: '🎭' },
      },
      aguantar: {
        bg: 'ciudad', expr: 'feliz',
        text: 'Lucy aguantó el estornudo, giró la llave y entró. La puerta daba… ¡a su propio cuarto! Sobre la cama había otra llave y otra nota: «Mañana, otra aventura». Lucy sonrió: esa llave abría todas las puertas de su imaginación.',
        ending: { id: 'imaginacion', title: 'La llave de la imaginación', emoji: '🗝️' },
      },
    },
  },
  {
    id: 'mision', title: 'Misión: Planeta Morado', emoji: '🚀', color: '#3f6fb5',
    start: 'inicio',
    nodes: {
      inicio: {
        bg: 'espacio', expr: 'feliz',
        text: 'La capitana Lucy viajaba en su nave cuando la radio hizo «bip, bup, bip». Alguien pedía ayuda desde un planeta morado: «¡Se nos apagó el sol! ¡Socorro!»',
        choices: [{ label: '🚀 Aterrizar enseguida', to: 'aterrizar' }, { label: '📡 Responder por la radio', to: 'radio' }],
      },
      radio: {
        bg: 'espacio', expr: 'pensativa', partner: 'alien',
        text: 'En la pantalla apareció Zib, un extraterrestre con antenas. «Nuestro sol es una lámpara gigante», explicó. «Se le acabó la energía y aquí todos se ponen tristes sin luz».',
        choices: [{ label: '💡 ¡Tengo una idea!', to: 'idea' }, { label: '🚀 Voy para allá', to: 'aterrizar' }],
      },
      aterrizar: {
        bg: 'bosque', expr: 'sorprendida', partner: 'alien',
        text: 'La nave aterrizó en un bosque de árboles morados. Todo estaba oscuro; solo brillaban las luciérnagas. Zib corrió a saludarla: «¡Llegaste! ¿Cómo vamos a encender el sol?»',
        choices: [{ label: '✨ Juntar luciérnagas', to: 'luciernagas' }, { label: '🎭 Hacer un show para alegrar a todos', to: 'show' }],
      },
      idea: {
        bg: 'espacio', expr: 'feliz', partner: 'alien',
        text: '«¿Y si la energía viene de la alegría?», dijo Lucy. Zib abrió los ojos tan grandes como dos lunas. «¡Nunca lo habíamos intentado!»',
        choices: [{ label: '🎭 Hacer un show', to: 'show' }, { label: '😂 Contar chistes por la radio', to: 'chistes' }],
      },
      luciernagas: {
        bg: 'bosque', expr: 'feliz', partner: 'alien',
        text: 'Lucy les pidió ayuda a las luciérnagas y llegaron miles. Volaron juntas hasta la lámpara gigante y la llenaron de luz. ¡El sol se encendió! Desde ese día, el sol del Planeta Morado brilla con un parpadeo suavecito, como si guiñara el ojo.',
        ending: { id: 'luciernagas', title: 'El sol de luciérnagas', emoji: '✨' },
      },
      show: {
        bg: 'espacio', expr: 'feliz', partner: 'alien',
        text: 'Lucy se subió a una roca y actuó la historia más divertida que se sabía. Los extraterrestres se rieron tanto que sus antenas se encendieron como bombillos… ¡y la risa llegó hasta el sol, que se prendió de golpe! Ahora Lucy es la actriz más famosa de la galaxia.',
        ending: { id: 'galaxia', title: 'Función intergaláctica', emoji: '🎤' },
      },
      chistes: {
        bg: 'espacio', expr: 'feliz', partner: 'alien',
        text: '—¿Qué le dijo un planeta a otro? —¡Qué anillo tan bonito tienes! Zib se rió tanto que se cayó de la silla. Todo el planeta escuchaba la radio y, con cada carcajada, el sol se encendía un poquito más. Al llegar al chiste número cien, ¡brillaba como nunca!',
        ending: { id: 'chistes', title: 'La reina de los chistes', emoji: '😂' },
      },
    },
  },
  {
    id: 'yoda', title: 'Yoda y el puntito rojo', emoji: '🐾', color: '#8b6a4a',
    start: 'inicio',
    nodes: {
      inicio: {
        bg: 'casa', yoda: true, lucy: false, dot: [300, 120],
        text: 'Era medianoche en la Casita de Lucy. Todos dormían, menos Yoda, que vigilaba la sala con su cara de «aquí mando yo». De pronto, en la pared, apareció un puntito rojo. Se movía. Brillaba. Y, sobre todo… se burlaba de él.',
        choices: [{ label: '🐾 ¡Atraparlo!', to: 'perseguir' }, { label: '😼 Fingir que no le importa', to: 'fingir' }],
      },
      fingir: {
        bg: 'casa', yoda: true, lucy: false, dot: [204, 222],
        text: 'Yoda bostezó, se lamió una pata y miró para otro lado. Un gato elegante no persigue puntitos. El puntito, ofendido, se acercó más… y más… hasta pararse justo en su nariz.',
        choices: [{ label: '😾 ¡Ya basta! Atraparlo', to: 'perseguir' }, { label: '😴 Seguir ignorándolo y dormir', to: 'siesta' }],
      },
      siesta: {
        bg: 'casa', yoda: 'feliz', lucy: false,
        text: 'Yoda cerró los ojos con mucha dignidad. Durmió catorce horas seguidas, ronroneó como un motorcito y soñó con un plato infinito de atún. Al despertar, el puntito ya no estaba. «Se rindió», pensó Yoda. «Como todos».',
        ending: { id: 'siesta', title: 'La siesta legendaria', emoji: '😴' },
      },
      perseguir: {
        bg: 'casa', yoda: true, lucy: false, dot: [60, 200],
        text: '¡ZAS! Yoda saltó por encima del sofá, derrapó en la alfombra y tumbó un cojín. El puntito rojo huyó escaleras arriba y se metió por debajo de la puerta del Vestidor.',
        choices: [{ label: '🚪 Seguirlo al Vestidor', to: 'vestidor' }, { label: '🪟 Tomar un atajo por la ventana', to: 'tejado' }],
      },
      vestidor: {
        bg: 'casa', yoda: true, expr: 'sorprendida',
        text: 'Adentro estaba Lucy, en pijama, con su linterna de juguete en la mano. ¡Ella era la dueña del puntito! «Shhh, Yoda», susurró. «¿Jugamos sin despertar a nadie?»',
        choices: [{ label: '🎯 Jugar a atrapar la luz', to: 'cazador' }, { label: '🎭 Hacer una obra de teatro de medianoche', to: 'teatro' }],
      },
      cazador: {
        bg: 'casa', yoda: 'feliz', expr: 'feliz',
        text: 'Jugaron hasta que Yoda atrapó el puntito con las dos patas. Bueno… atrapó la mano de Lucy, pero igual cuenta. Desde esa noche, cada vez que Lucy enciende la linterna, Yoda aparece de la nada, listo para la cacería.',
        ending: { id: 'cazador', title: 'El cazador de luces', emoji: '🔦' },
      },
      teatro: {
        bg: 'castillo', yoda: true, expr: 'feliz',
        text: 'Subieron al ático de puntitas. Lucy dirigió la obra «El Gato Rey» y Yoda hizo el papel principal sin decir una sola línea, porque los grandes actores hablan con la mirada. El público (tres peluches y una almohada) aplaudió de pie.',
        ending: { id: 'estrella', title: 'Estrella felina', emoji: '🎭' },
      },
      tejado: {
        bg: 'ciudad', yoda: true, lucy: false,
        text: 'Yoda saltó por la ventana y trepó al tejado. La luna estaba enorme y desde ahí se veía todo el barrio. Pero abajo, en el jardín, algo se movía… ¡justo al lado de SU plato de comida!',
        choices: [{ label: '👑 Quedarse a admirar la noche', to: 'rey' }, { label: '🍽️ Bajar a defender su plato', to: 'plato' }],
      },
      rey: {
        bg: 'ciudad', yoda: 'feliz', lucy: false,
        text: 'Uno a uno, los gatos del vecindario fueron subiendo al tejado y se sentaron alrededor de Yoda. Nadie dijo miau. No hacía falta. Esa noche, bajo la luna, todos supieron quién era el rey del barrio.',
        ending: { id: 'rey', title: 'El rey del tejado', emoji: '👑' },
      },
      plato: {
        bg: 'bosque', yoda: true, lucy: false, partner: 'mapache',
        text: '¡Era el Señor Mapache, con la cara metida en el plato de Yoda! «Ah… buenas noches», dijo con la boca llena. «Solo estaba… revisando que la comida estuviera fresca».',
        choices: [{ label: '😾 Bufar como un león', to: 'bufido' }, { label: '🤝 Proponerle un trato', to: 'trato' }],
      },
      bufido: {
        bg: 'bosque', yoda: true, lucy: false,
        text: 'Yoda infló la cola como un plumero gigante y soltó el bufido más dramático de la historia. El Señor Mapache salió corriendo tan rápido que dejó una galleta olvidada. Yoda no come galletas, pero la guardó como trofeo.',
        ending: { id: 'guardian', title: 'El guardián del plato', emoji: '🛡️' },
      },
      trato: {
        bg: 'bosque', yoda: 'feliz', lucy: false, partner: 'mapache',
        text: 'Yoda lo miró un largo rato y luego empujó el plato con la pata: «Mitad y mitad. Pero me avisas si ves puntitos rojos». Desde entonces, el Señor Mapache vigila el jardín y Yoda vigila la casa. El mejor equipo del barrio.',
        ending: { id: 'socios', title: 'Socios de medianoche', emoji: '🤝' },
      },
    },
  },
];

export const endingsOf = (story) => Object.values(story.nodes).filter((n) => n.ending).map((n) => n.ending);
