// Guiones prediseñados: Lucy actúa y le habla a su compañero de escena (que no habla).
// {amigo} se reemplaza por el nombre del compañero del escenario elegido.
export const SCRIPTS = [
  {
    id: 'corona', emoji: '👑', title: 'La corona perdida', backdrop: 'castillo', role: 'Princesa',
    lines: [
      { who: 'lucy', emotion: 'triste', text: '¡Oh no, {amigo}! ¡Mi corona mágica desapareció!' },
      { who: 'lucy', emotion: 'pensativa', text: 'Mmm... ayer la dejé junto a la ventana de la torre. ¿Tú la viste?' },
      { who: 'lucy', emotion: 'sorprendida', text: '¿Qué? ¿Me estás diciendo que un pájaro se la llevó a su nido?' },
      { who: 'lucy', emotion: 'enojada', text: '¡Esa corona no es un juguete! ¡Vamos a buscarla ahora mismo!' },
      { who: 'lucy', emotion: 'feliz', text: '¡Aquí está! Gracias, {amigo}. Eres el mejor ayudante del reino.' },
    ],
  },
  {
    id: 'detective', emoji: '🔍', title: 'Detective Lucy y la galleta', backdrop: 'ciudad', role: 'Detective',
    lines: [
      { who: 'lucy', emotion: 'pensativa', text: '{amigo}, mira bien: migas en el piso, migas en la alfombra...' },
      { who: 'lucy', emotion: 'sorprendida', text: '¡Y un rastro de migas que llega hasta aquí!' },
      { who: 'lucy', emotion: 'enojada', text: '¡Caso cerrado! Alguien se comió la última galleta.' },
      { who: 'lucy', emotion: 'pensativa', text: 'Aunque... ¿por qué tienes chocolate en la nariz, {amigo}?' },
      { who: 'lucy', emotion: 'feliz', text: '¡Ja! Está bien, te perdono. Mañana horneamos galletas juntos.' },
    ],
  },
  {
    id: 'planeta', emoji: '🚀', title: 'Viaje al Planeta Morado', backdrop: 'espacio', role: 'Astronauta',
    lines: [
      { who: 'lucy', emotion: 'feliz', text: '¡Tres, dos, uno... aterrizamos, {amigo}!' },
      { who: 'lucy', emotion: 'sorprendida', text: '¡Mira! Aquí todo es morado: los árboles, las rocas... ¡hasta las nubes!' },
      { who: 'lucy', emotion: 'pensativa', text: '¿Crees que en este planeta viva alguien más?' },
      { who: 'lucy', emotion: 'sorprendida', text: '¡Shhh! Escuché un ruido detrás de esa roca...' },
      { who: 'lucy', emotion: 'feliz', text: '¡Era el eco de mi propia voz! Ven, {amigo}, sigamos explorando.' },
    ],
  },
  {
    id: 'drama', emoji: '🎭', title: 'La Reina del Drama', backdrop: 'castillo', role: 'Reina',
    lines: [
      { who: 'lucy', emotion: 'feliz', text: '¡Qué día tan maravilloso para ser reina! ¿Verdad, {amigo}?' },
      { who: 'lucy', emotion: 'sorprendida', text: '¿Cómo que se acabó el helado de mora?' },
      { who: 'lucy', emotion: 'triste', text: 'Es la tragedia más grande en la historia del reino...' },
      { who: 'lucy', emotion: 'enojada', text: '¡Que traigan al cocinero real ahora mismo!' },
      { who: 'lucy', emotion: 'pensativa', text: 'Aunque... el helado de chocolate tampoco está mal.' },
      { who: 'lucy', emotion: 'feliz', text: '¡Fin! Gracias, querido público. Y gracias a ti, {amigo}.' },
    ],
  },
];

/** Adapta guiones viejos (con nombres de personaje libres) al formato Lucy + compañero. */
export function normalizeScript(s) {
  if (!s) return s;
  if (s.lines.every((l) => l.who === 'lucy')) return s;
  const role = s.role || (s.lines[0] && !['lucy', 'partner'].includes(s.lines[0].who) ? s.lines[0].who : 'Lucy');
  return { ...s, role, partner: null, lines: s.lines.map((l) => ({ ...l, who: 'lucy' })) };
}

export const ACTING_TIPS = {
  feliz: 'Sonríe mientras hablas: ¡la sonrisa se escucha!',
  triste: 'Habla más despacio y suave, como si suspiraras.',
  sorprendida: 'Abre mucho los ojos y sube la voz al final.',
  enojada: 'Habla firme y fuerte... ¡pero sin gritar!',
  pensativa: 'Haz pausas... como si estuvieras buscando la idea.',
};
