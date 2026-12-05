// Catálogo de vestuarios y accesorios.
// Todo se dibuja en el sistema de coordenadas de Lucy (viewBox 0 0 120 220):
// cabeza centrada en (60,55), hombros ~y94, cintura ~y128, mano derecha (84,148), pies y~208.

export const PALETTE = [
  '#8e44ad', '#b57edc', '#6a1b9a', '#e0b0ff', '#d63384', '#ff8fb1',
  '#ffcf4a', '#4fc3f7', '#3ecf8e', '#ff7f50', '#ffffff', '#2e2e3a',
];

export function shade(hex, amt) {
  let c = String(hex).replace('#', '');
  if (c.length === 3) c = c.split('').map((x) => x + x).join('');
  const n = parseInt(c, 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)))
  );
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function starPath(cx, cy, R, r, points = 5) {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1) + ' ';
  }
  return d + 'Z';
}

export function heartPath(cx, cy, s) {
  return `M${cx} ${cy + 6 * s} C ${cx - 10 * s} ${cy - 1 * s}, ${cx - 6 * s} ${cy - 9 * s}, ${cx} ${cy - 3 * s} C ${cx + 6 * s} ${cy - 9 * s}, ${cx + 10 * s} ${cy - 1 * s}, ${cx} ${cy + 6 * s} Z`;
}

const GOLD = '#ffcf4a';

export const CATEGORIES = [
  { id: 'outfit', label: 'Vestuario', emoji: '👗', optional: false, thumb: '18 84 84 128' },
  { id: 'head', label: 'Cabeza', emoji: '👑', optional: true, thumb: '20 -6 80 76' },
  { id: 'face', label: 'Cara', emoji: '🕶️', optional: true, thumb: '28 40 64 32' },
  { id: 'neck', label: 'Cuello', emoji: '📿', optional: true, thumb: '28 82 64 52' },
  { id: 'hand', label: 'Mano', emoji: '🪄', optional: true, thumb: '62 106 46 76' },
];

export const ITEMS = {
  outfit: [
    {
      id: 'teatro', name: 'Mi traje de teatro', defaultColor: '#3fae8c',
      draw: (c, d, l) => {
        const cream = '#f6e6d0', flor = '#b0714a';
        const dots = [[56, 100], [63, 106], [57, 114], [64, 120], [58, 130], [44, 156], [52, 162], [62, 158], [70, 164], [76, 154], [48, 170], [66, 172], [58, 146]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="${flor}"/>`).join('');
        const herring = [100, 108, 116, 124, 132, 140]
          .map((y) => `<path d="M44 ${y} l4 3 l4 -3 M68 ${y} l4 3 l4 -3" stroke="${d}" stroke-width=".7" fill="none" opacity=".35"/>`).join('');
        return {
          body: `<path d="M44 136 L76 136 L86 172 Q60 180 34 172 Z" fill="${cream}"/>
            <path d="M34 170 Q40 178 46 171 Q53 179 60 172 Q67 179 74 171 Q80 178 86 170 L88 177 Q60 188 32 177 Z" fill="${cream}" stroke="#dcc3a3" stroke-width="1"/>
            <path d="M51 93 L69 93 L68 146 L52 146 Z" fill="${cream}"/>
            ${dots}
            <path d="M44 92 Q50 92 54 96 L53 152 L41 154 Q39 120 44 92 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
            <path d="M76 92 Q70 92 66 96 L67 152 L79 154 Q81 120 76 92 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
            ${herring}
            <circle cx="50" cy="132" r="2.2" fill="#d9b44a" stroke="#a8862c" stroke-width=".6"/><circle cx="70" cy="132" r="2.2" fill="#d9b44a" stroke="#a8862c" stroke-width=".6"/>
            <path d="M37 95 Q60 108 83 95 L85 104 Q80 113 73 106 Q67 117 60 109 Q53 117 47 106 Q40 113 35 104 Z" fill="${l}" stroke="${d}" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M47 106 Q49 111 47 116 M73 106 Q71 111 73 116" stroke="${d}" stroke-width="1" fill="none" opacity=".6"/>`,
          sleeves: `<path d="M44 101 Q37 122 36 140 M76 101 Q83 122 84 140" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>
            <ellipse cx="42" cy="101" rx="9" ry="8" fill="${c}" stroke="${d}" stroke-width="1"/><ellipse cx="78" cy="101" rx="9" ry="8" fill="${c}" stroke="${d}" stroke-width="1"/>
            <path d="M31 141 Q36 145 41 141 M79 141 Q84 145 89 141" stroke="${d}" stroke-width="1.2" fill="none"/>`,
        };
      },
    },
    {
      id: 'vestido', name: 'Vestido de fiesta', defaultColor: '#8e44ad',
      draw: (c, d, l) => ({
        body: `<path d="M45 92 Q60 99 75 92 L77 128 L94 176 Q60 186 26 176 L43 128 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>
          <path d="M52 134 L44 178 M60 134 L60 181 M68 134 L76 178" stroke="${d}" stroke-width="1" fill="none" opacity=".45"/>
          <rect x="43" y="123" width="34" height="6" rx="3" fill="${d}"/>
          <path d="${heartPath(60, 125.5, 0.45)}" fill="${l}"/>`,
        sleeves: `<circle cx="44" cy="99" r="7" fill="${c}" stroke="${d}" stroke-width="1.5"/><circle cx="76" cy="99" r="7" fill="${c}" stroke="${d}" stroke-width="1.5"/>`,
      }),
    },
    {
      id: 'princesa', name: 'Traje de princesa', defaultColor: '#b57edc',
      draw: (c, d, l) => ({
        body: `<path d="M45 124 L75 124 Q100 170 104 206 Q60 214 16 206 Q20 170 45 124 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>
          <path d="M18 196 Q29 205 40 196 Q51 205 62 196 Q73 205 84 196 Q95 205 103 196" stroke="${l}" stroke-width="3" fill="none"/>
          <path d="M28 170 Q38 177 48 170 Q60 177 72 170 Q82 177 92 170" stroke="${l}" stroke-width="2" fill="none" opacity=".8"/>
          <path d="M46 92 Q60 100 74 92 L75 126 L45 126 Z" fill="${d}"/>
          <rect x="44" y="121" width="32" height="5" rx="2" fill="${GOLD}"/>
          <path d="${starPath(60, 108, 5, 2.2)}" fill="${GOLD}"/>`,
        sleeves: `<ellipse cx="43" cy="99" rx="8.5" ry="7" fill="${l}" stroke="${d}" stroke-width="1.2"/><ellipse cx="77" cy="99" rx="8.5" ry="7" fill="${l}" stroke="${d}" stroke-width="1.2"/>`,
      }),
    },
    {
      id: 'capa', name: 'Superheroína', defaultColor: '#d63384',
      draw: (c, d, l) => ({
        back: `<path d="M44 94 L76 94 L102 198 Q60 210 18 198 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>`,
        body: `<path d="M45 92 Q60 97 75 92 L76 140 L44 140 Z" fill="#4a2370"/>
          <path d="M44 138 L76 138 L80 154 L40 154 Z" fill="${c}"/>
          <rect x="44" y="126" width="32" height="5" fill="${GOLD}"/>
          <path d="${starPath(60, 110, 8, 3.5)}" fill="${GOLD}" stroke="${shade(GOLD, -0.3)}" stroke-width="1"/>
          <rect x="49" y="184" width="10" height="22" rx="3" fill="${c}"/><rect x="61" y="184" width="10" height="22" rx="3" fill="${c}"/>`,
        sleeves: `<path d="M41 94 L76 94 L79 99 L41 99 Z" fill="${d}"/>`,
      }),
    },
    {
      id: 'bailarina', name: 'Bailarina', defaultColor: '#ff8fb1',
      draw: (c, d, l) => ({
        body: `<path d="M46 92 Q60 98 74 92 L74 132 L46 132 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
          <ellipse cx="60" cy="136" rx="32" ry="9" fill="${l}" stroke="${d}" stroke-width="1"/>
          <ellipse cx="60" cy="133" rx="27" ry="7" fill="${c}"/>
          <path d="M34 138 Q40 142 46 139 Q53 143 60 140 Q67 143 74 139 Q80 142 86 138" stroke="${d}" stroke-width="1" fill="none" opacity=".5"/>
          <circle cx="60" cy="104" r="2.5" fill="${l}"/>`,
        sleeves: '',
      }),
    },
    {
      id: 'overol', name: 'Overol', defaultColor: '#6a1b9a',
      draw: (c, d, l) => ({
        body: `<path d="M45 92 Q60 97 75 92 L76 132 L44 132 Z" fill="#ffffff" stroke="#ddd" stroke-width="1"/>
          <path d="M44 128 L76 128 L75 198 L62 198 L60 152 L58 198 L45 198 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
          <rect x="49" y="104" width="22" height="28" rx="3" fill="${c}" stroke="${d}" stroke-width="1.2"/>
          <path d="M50 105 L46 93 M70 105 L74 93" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
          <rect x="54" y="112" width="12" height="9" rx="2" fill="${d}" opacity=".5"/>
          <circle cx="51" cy="107" r="2" fill="${GOLD}"/><circle cx="69" cy="107" r="2" fill="${GOLD}"/>`,
        sleeves: `<circle cx="44" cy="99" r="6.5" fill="#ffffff" stroke="#ddd"/><circle cx="76" cy="99" r="6.5" fill="#ffffff" stroke="#ddd"/>`,
      }),
    },
    {
      id: 'pirata', name: 'Pirata', defaultColor: '#d63384',
      draw: (c, d, l) => ({
        body: `<path d="M45 92 Q60 97 75 92 L76 134 L44 134 Z" fill="#ffffff"/>
          <path d="M45 102 H75 M45 110 H75 M45 118 H76 M44 126 H76" stroke="${c}" stroke-width="3.5"/>
          <path d="M45 92 L54 96 L52 134 L44 134 Z M75 92 L66 96 L68 134 L76 134 Z" fill="#3a2a2a"/>
          <path d="M44 132 L76 132 L75 184 L62 184 L60 152 L58 184 L45 184 Z" fill="#2e2e3a"/>
          <rect x="43" y="128" width="34" height="6" fill="#7a4a24"/><rect x="56" y="127" width="8" height="8" rx="1" fill="${GOLD}"/>
          <rect x="48" y="182" width="12" height="25" rx="3" fill="#1d1d24"/><rect x="60" y="182" width="12" height="25" rx="3" fill="#1d1d24"/>`,
        sleeves: `<circle cx="44" cy="99" r="7" fill="#ffffff"/><circle cx="76" cy="99" r="7" fill="#ffffff"/>
          <path d="M38 99 H50 M70 99 H82" stroke="${c}" stroke-width="3"/>`,
      }),
    },
    {
      id: 'astronauta', name: 'Astronauta', defaultColor: '#8e44ad',
      draw: (c, d, l) => ({
        body: `<path d="M43 92 Q60 96 77 92 L78 140 L42 140 Z" fill="#eef0f7" stroke="#9aa3b5" stroke-width="1.2"/>
          <path d="M42 136 L78 136 L76 200 L62 200 L60 152 L58 200 L44 200 Z" fill="#eef0f7" stroke="#9aa3b5" stroke-width="1.2"/>
          <rect x="50" y="104" width="20" height="14" rx="2" fill="${d}"/>
          <circle cx="55" cy="111" r="2.2" fill="#ff5a5a"/><circle cx="60" cy="111" r="2.2" fill="${GOLD}"/><circle cx="65" cy="111" r="2.2" fill="#3ecf8e"/>
          <rect x="42" y="128" width="36" height="6" fill="${c}"/>
          <rect x="46" y="168" width="11" height="8" rx="2" fill="${c}"/><rect x="63" y="168" width="11" height="8" rx="2" fill="${c}"/>`,
        sleeves: `<path d="M44 100 Q36 125 36 146 M76 100 Q84 125 84 146" stroke="#eef0f7" stroke-width="11" stroke-linecap="round" fill="none"/>
          <circle cx="36" cy="148" r="6" fill="${c}"/><circle cx="84" cy="148" r="6" fill="${c}"/>`,
      }),
    },
  ],

  head: [
    {
      id: 'mono', name: 'Moño', defaultColor: '#b57edc',
      draw: (c, d) => ({
        front: `<path d="M80 27 L67 18 L68 36 Z M80 27 L93 18 L92 36 Z" fill="${c}" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="80" cy="27" r="4" fill="${d}"/>`,
      }),
    },
    {
      id: 'corona', name: 'Corona', defaultColor: GOLD,
      draw: (c, d) => ({
        front: `<path d="M42 30 L40 11 L50 21 L60 7 L70 21 L80 11 L78 30 Z" fill="${c}" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="60" cy="22" r="3" fill="#ff4fa3"/><circle cx="48" cy="26" r="2" fill="#8e44ad"/><circle cx="72" cy="26" r="2" fill="#8e44ad"/>`,
      }),
    },
    {
      id: 'tiara', name: 'Tiara', defaultColor: '#e0b0ff',
      draw: (c, d) => ({
        front: `<path d="M36 36 Q60 16 84 36" stroke="${c}" stroke-width="3" fill="none"/>
          <path d="M60 12 L65 21 L60 27 L55 21 Z" fill="${c}" stroke="${d}" stroke-width="1"/>
          <circle cx="47" cy="25" r="2.3" fill="${c}"/><circle cx="73" cy="25" r="2.3" fill="${c}"/>`,
      }),
    },
    {
      id: 'copa', name: 'Sombrero de copa', defaultColor: '#2e2e3a',
      draw: (c, d, l) => ({
        front: `<rect x="44" y="0" width="32" height="25" rx="3" fill="${c}" stroke="${d}" stroke-width="1.2"/>
          <rect x="44" y="16" width="32" height="5" fill="#d63384"/>
          <ellipse cx="60" cy="25" rx="32" ry="6" fill="${c}" stroke="${d}" stroke-width="1.2"/>`,
      }),
    },
    {
      id: 'bruja', name: 'Sombrero mágico', defaultColor: '#6a1b9a',
      draw: (c, d) => ({
        front: `<path d="M40 27 L68 0 L80 27 Z" fill="${c}" stroke="${d}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="${starPath(62, 15, 4, 1.8)}" fill="${GOLD}"/>
          <ellipse cx="60" cy="27" rx="38" ry="7" fill="${c}" stroke="${d}" stroke-width="1.2"/>`,
      }),
    },
    {
      id: 'gato', name: 'Orejitas de gato', defaultColor: '#2e2e3a',
      draw: (c) => ({
        front: `<path d="M34 42 Q60 8 86 42" stroke="${c}" stroke-width="4" fill="none"/>
          <path d="M38 31 L35 11 L51 22 Z M82 31 L85 11 L69 22 Z" fill="${c}"/>
          <path d="M40 27 L38.5 16 L47 22 Z M80 27 L81.5 16 L73 22 Z" fill="#ff8fb1"/>`,
      }),
    },
    {
      id: 'flor', name: 'Flor', defaultColor: '#ff8fb1',
      draw: (c, d) => {
        let p = '';
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * Math.PI) / 5;
          p += `<circle cx="${(84 + 6 * Math.cos(a)).toFixed(1)}" cy="${(30 + 6 * Math.sin(a)).toFixed(1)}" r="5" fill="${c}" stroke="${d}" stroke-width="1"/>`;
        }
        return { front: p + `<circle cx="84" cy="30" r="3.6" fill="${GOLD}"/>` };
      },
    },
  ],

  face: [
    {
      id: 'rosadas', name: 'Mis gafas rosadas', defaultColor: '#f2a7cf',
      draw: (c, d) => ({
        front: `<rect x="39.5" y="51" width="19" height="14" rx="5" stroke="${c}" stroke-width="2.2" fill="#ffffff" fill-opacity=".22"/>
          <rect x="61.5" y="51" width="19" height="14" rx="5" stroke="${c}" stroke-width="2.2" fill="#ffffff" fill-opacity=".22"/>
          <path d="M58.5 56 Q60 54 61.5 56" stroke="${c}" stroke-width="2" fill="none"/>
          <path d="M39.5 55 L33 54 M80.5 55 L87 54" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M42 53.5 L45 52.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/><path d="M64 53.5 L67 52.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>`,
      }),
    },
    {
      id: 'redondas', name: 'Gafas redondas', defaultColor: '#6a1b9a',
      draw: (c) => ({
        front: `<circle cx="49" cy="58" r="8" stroke="${c}" stroke-width="2" fill="#ffffff" fill-opacity=".15"/>
          <circle cx="71" cy="58" r="8" stroke="${c}" stroke-width="2" fill="#ffffff" fill-opacity=".15"/>
          <path d="M57 58 Q60 55 63 58 M41 57 L33 55 M79 57 L87 55" stroke="${c}" stroke-width="2" fill="none"/>`,
      }),
    },
    {
      id: 'corazon', name: 'Gafas de corazón', defaultColor: '#d63384',
      draw: (c, d) => ({
        front: `<path d="${heartPath(49, 58, 1.05)}" fill="${c}" fill-opacity=".85" stroke="${d}" stroke-width="1.5"/>
          <path d="${heartPath(71, 58, 1.05)}" fill="${c}" fill-opacity=".85" stroke="${d}" stroke-width="1.5"/>
          <path d="M57 56 Q60 53 63 56 M39 55 L33 54 M81 55 L87 54" stroke="${d}" stroke-width="2" fill="none"/>`,
      }),
    },
    {
      id: 'estrella', name: 'Gafas de estrella', defaultColor: GOLD,
      draw: (c, d) => ({
        front: `<path d="${starPath(49, 58, 10, 5)}" fill="${c}" fill-opacity=".55" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="${starPath(71, 58, 10, 5)}" fill="${c}" fill-opacity=".55" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M57 58 L63 58" stroke="${d}" stroke-width="2"/>`,
      }),
    },
    {
      id: 'antifaz', name: 'Antifaz', defaultColor: '#8e44ad',
      draw: (c, d) => ({
        front: `<path fill-rule="evenodd" d="M34 54 Q46 46 60 54 Q74 46 86 54 Q88 65 76 67 Q66 67 60 61 Q54 67 44 67 Q32 65 34 54 Z M44 58 a5 4 0 1 0 10 0 a5 4 0 1 0 -10 0 Z M66 58 a5 4 0 1 0 10 0 a5 4 0 1 0 -10 0 Z" fill="${c}" stroke="${d}" stroke-width="1"/>
          <circle cx="36" cy="52" r="2" fill="${GOLD}"/><circle cx="84" cy="52" r="2" fill="${GOLD}"/>`,
      }),
    },
  ],

  neck: [
    {
      id: 'perlas', name: 'Collar de perlas', defaultColor: '#fff5fb',
      draw: (c, d) => {
        let p = '';
        for (let t = 0; t <= 8; t++) {
          const x = 48 + 3 * t, y = 94 + 6 * Math.sin((Math.PI * t) / 8);
          p += `<circle cx="${x}" cy="${y.toFixed(1)}" r="2.2" fill="${c}" stroke="${d}" stroke-width=".6"/>`;
        }
        return { front: p };
      },
    },
    {
      id: 'dije', name: 'Collar con corazón', defaultColor: '#d63384',
      draw: (c, d) => ({
        front: `<path d="M48 93 Q60 104 72 93" stroke="${GOLD}" stroke-width="1.2" fill="none"/>
          <path d="${heartPath(60, 102, 0.6)}" fill="${c}" stroke="${d}" stroke-width=".8"/>`,
      }),
    },
    {
      id: 'bufanda', name: 'Bufanda', defaultColor: '#b57edc',
      draw: (c, d) => ({
        front: `<path d="M44 89 Q60 99 76 89 L77 98 Q60 108 43 98 Z" fill="${c}" stroke="${d}" stroke-width="1"/>
          <path d="M63 99 L71 98 L73 124 L62 124 Z" fill="${c}" stroke="${d}" stroke-width="1"/>
          <path d="M63 124 v4 M66 124 v4 M69 124 v4 M72 124 v4" stroke="${d}" stroke-width="1.5"/>`,
      }),
    },
    {
      id: 'corbatin', name: 'Corbatín', defaultColor: '#6a1b9a',
      draw: (c, d) => ({
        front: `<path d="M60 96 L50 90 L50 102 Z M60 96 L70 90 L70 102 Z" fill="${c}" stroke="${d}" stroke-width="1" stroke-linejoin="round"/><circle cx="60" cy="96" r="2.6" fill="${d}"/>`,
      }),
    },
    {
      id: 'boa', name: 'Boa de plumas', defaultColor: '#e0b0ff',
      draw: (c, d, l) => {
        const pts = [[40, 98], [45, 101], [50, 103], [55, 105], [60, 106], [65, 105], [70, 103], [75, 101], [80, 98],
          [38, 105], [37, 112], [36, 119], [36, 126], [82, 105], [83, 112], [84, 119], [84, 126]];
        const p = pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 4.2 : 5}" fill="${i % 3 ? c : l}"/>`).join('');
        return { front: p };
      },
    },
  ],

  hand: [
    {
      id: 'varita', name: 'Varita mágica', defaultColor: GOLD,
      draw: (c, d) => ({
        front: `<line x1="84" y1="150" x2="100" y2="119" stroke="#3a2a4a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="${starPath(101, 116, 8, 3.5)}" fill="${c}" stroke="${d}" stroke-width="1" stroke-linejoin="round"/>
          <circle cx="92" cy="110" r="1.3" fill="${c}"/><circle cx="108" cy="124" r="1.1" fill="${c}"/>`,
      }),
    },
    {
      id: 'bolso', name: 'Bolso', defaultColor: '#8e44ad',
      draw: (c, d) => ({
        front: `<path d="M77 162 Q84 140 91 162" stroke="${d}" stroke-width="2" fill="none"/>
          <rect x="73" y="160" width="22" height="17" rx="4" fill="${c}" stroke="${d}" stroke-width="1.2"/>
          <circle cx="84" cy="165" r="2" fill="${GOLD}"/>`,
      }),
    },
    {
      id: 'abanico', name: 'Abanico', defaultColor: '#d63384',
      draw: (c, d, l) => ({
        front: `<path d="M84 148 L68 125 A27 27 0 0 1 102 121 Z" fill="${c}" stroke="${d}" stroke-width="1" stroke-linejoin="round"/>
          <path d="M84 148 L74 122 M84 148 L82 120 M84 148 L90 119 M84 148 L97 120" stroke="${l}" stroke-width="1"/>`,
      }),
    },
    {
      id: 'microfono', name: 'Micrófono', defaultColor: '#8e44ad',
      draw: (c) => ({
        front: `<line x1="84" y1="152" x2="90" y2="136" stroke="#2e2e3a" stroke-width="4" stroke-linecap="round"/>
          <rect x="85.5" y="135" width="8" height="3" rx="1" fill="${c}" transform="rotate(20 89 136)"/>
          <circle cx="91.5" cy="131" r="5.5" fill="#9aa3b5" stroke="#6b7385" stroke-width="1"/>`,
      }),
    },
    {
      id: 'ramo', name: 'Ramo de flores', defaultColor: '#ff8fb1',
      draw: (c, d, l) => ({
        front: `<path d="M84 150 L79 131 M84 150 L86 128 M84 150 L93 132" stroke="#3ecf8e" stroke-width="2"/>
          <circle cx="79" cy="129" r="5" fill="${c}"/><circle cx="86" cy="125" r="5" fill="${l}"/><circle cx="93" cy="130" r="5" fill="${c}"/>
          <circle cx="79" cy="129" r="1.8" fill="${GOLD}"/><circle cx="86" cy="125" r="1.8" fill="${GOLD}"/><circle cx="93" cy="130" r="1.8" fill="${GOLD}"/>`,
      }),
    },
  ],
};

export function findItem(cat, id) {
  return (ITEMS[cat] || []).find((i) => i.id === id);
}

export const DEFAULT_LOOK = {
  outfit: { id: 'teatro', color: '#3fae8c' },
  head: null,
  face: { id: 'rosadas', color: '#f2a7cf' },
  neck: null,
  hand: null,
};

// ---------- Más ropa: oficios, deportes y ropa cómoda ----------
const PANTS = (fill, stroke, bottom = 200) =>
  `<path d="M44 128 L76 128 L75 ${bottom} L62 ${bottom} L60 152 L58 ${bottom} L45 ${bottom} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const LONG_SLEEVES = (fill, outline) =>
  (outline ? `<path d="M44 100 Q37 122 36 141 M76 100 Q83 122 84 141" stroke="${outline}" stroke-width="13" stroke-linecap="round" fill="none"/>` : '') +
  `<path d="M44 100 Q37 122 36 141 M76 100 Q83 122 84 141" stroke="${fill}" stroke-width="11" stroke-linecap="round" fill="none"/>`;

ITEMS.outfit.push(
  {
    id: 'sudadera', name: 'Sudadera y jeans', defaultColor: '#8e44ad',
    draw: (c, d) => ({
      body: `${PANTS('#3f6fb5', '#2c4f86')}<path d="M60 152 V198" stroke="#2c4f86" stroke-width="1"/>
        <path d="M43 92 Q60 97 77 92 L79 140 Q60 144 41 140 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <path d="M47 93 Q60 103 73 93 Q72 86 60 86 Q48 86 47 93 Z" fill="${d}"/>
        <path d="M50 122 L70 122 L72 134 L48 134 Z" fill="${d}" opacity=".45"/>
        <path d="M56 99 L55 112 M64 99 L65 112" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>
        <rect x="41" y="136" width="38" height="5" rx="2" fill="${d}"/>`,
      sleeves: LONG_SLEEVES(c) + `<path d="M31 140 h10 M79 140 h10" stroke="${d}" stroke-width="3"/>`,
    }),
  },
  {
    id: 'futbol', name: 'Fútbol', defaultColor: '#d63384',
    draw: (c, d) => ({
      body: `<path d="M44 130 L76 130 L78 156 L62 156 L60 146 L58 156 L42 156 Z" fill="#2e2e3a"/>
        <path d="M44 92 Q60 97 76 92 L77 134 L43 134 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <path d="M53 93 L60 101 L67 93" stroke="#fff" stroke-width="2" fill="none"/>
        <path d="M45 100 V132 M75 100 V132" stroke="#fff" stroke-width="2" opacity=".8"/>
        <text x="60" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">10</text>
        <rect x="50" y="176" width="8" height="26" fill="#fff"/><rect x="62" y="176" width="8" height="26" fill="#fff"/>
        <rect x="50" y="180" width="8" height="3" fill="${c}"/><rect x="62" y="180" width="8" height="3" fill="${c}"/>`,
      sleeves: `<path d="M44 99 Q41 106 39 112 M76 99 Q79 106 81 112" stroke="${c}" stroke-width="11" stroke-linecap="round"/>
        <path d="M34 111 l9 3 M86 111 l-9 3" stroke="#fff" stroke-width="2"/>`,
    }),
  },
  {
    id: 'cientifica', name: 'Bata de laboratorio', defaultColor: '#4fc3f7',
    draw: (c) => ({
      body: `${PANTS('#4a4a5a', '#33333f')}
        <path d="M45 92 Q60 97 75 92 L76 132 L44 132 Z" fill="${c}"/>
        <path d="M43 92 L55 96 L54 178 L37 176 Q37 130 43 92 Z" fill="#fafafa" stroke="#c9ccd6" stroke-width="1.2"/>
        <path d="M77 92 L65 96 L66 178 L83 176 Q83 130 77 92 Z" fill="#fafafa" stroke="#c9ccd6" stroke-width="1.2"/>
        <path d="M55 96 L50 108 M65 96 L70 108" stroke="#c9ccd6" stroke-width="1.5"/>
        <rect x="69" y="114" width="9" height="9" rx="1" fill="none" stroke="#c9ccd6"/>
        <path d="M71 110 V116 M74 109 V116" stroke-width="1.6" stroke="#d63384"/><path d="M76.5 111 V116" stroke-width="1.6" stroke="#3f6fb5"/>`,
      sleeves: LONG_SLEEVES('#fafafa', '#c9ccd6'),
    }),
  },
  {
    id: 'exploradora', name: 'Exploración', defaultColor: '#3ecf8e',
    draw: (c, d) => ({
      body: `<path d="M44 128 L76 128 L77 160 L62 160 L60 148 L58 160 L43 160 Z" fill="#b89c5c"/>
        <path d="M45 92 Q60 97 75 92 L76 132 L44 132 Z" fill="#d8c38f"/>
        <path d="M44 94 L54 98 L53 132 L44 132 Z M76 94 L66 98 L67 132 L76 132 Z" fill="${c}" stroke="${d}" stroke-width="1"/>
        <rect x="45.5" y="110" width="6" height="7" rx="1" fill="${d}"/><rect x="68.5" y="110" width="6" height="7" rx="1" fill="${d}"/>
        <rect x="43" y="128" width="34" height="4" fill="#6b4a2b"/>
        <rect x="48" y="188" width="12" height="20" rx="3" fill="#6b4a2b"/><rect x="60" y="188" width="12" height="20" rx="3" fill="#6b4a2b"/>`,
      sleeves: `<circle cx="44" cy="100" r="7" fill="#d8c38f"/><circle cx="76" cy="100" r="7" fill="#d8c38f"/>
        <path d="M38 104 h12 M70 104 h12" stroke="#b89c5c" stroke-width="2"/>`,
    }),
  },
  {
    id: 'chef', name: 'Chef', defaultColor: '#d63384',
    draw: (c) => ({
      body: `${PANTS('#3a3a46', '#2a2a33')}
        <path d="M47 140 V196 M52 140 V196 M68 140 V196 M73 140 V196" stroke="#fff" stroke-width=".8" opacity=".35"/>
        <path d="M43 92 Q60 97 77 92 L78 140 L42 140 Z" fill="#fff" stroke="#d0d0d8" stroke-width="1.2"/>
        ${[108, 120, 132].map((y) => `<circle cx="55" cy="${y}" r="1.6" fill="#333"/><circle cx="65" cy="${y}" r="1.6" fill="#333"/>`).join('')}
        <path d="M50 93 L70 93 L60 104 Z" fill="${c}"/>`,
      sleeves: LONG_SLEEVES('#fff', '#d0d0d8'),
    }),
  },
  {
    id: 'karate', name: 'Karate', defaultColor: '#2e2e3a',
    draw: (c) => ({
      body: `${PANTS('#fff', '#d6d6de')}
        <path d="M42 92 Q60 96 78 92 L79 136 L41 136 Z" fill="#fff" stroke="#d6d6de" stroke-width="1.2"/>
        <path d="M47 92 L66 126 M73 92 L57 112" stroke="#d6d6de" stroke-width="2.5"/>
        <rect x="41" y="123" width="38" height="6" rx="1" fill="${c}"/>
        <path d="M58 128 l-4 13 M62 128 l4 13" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
      sleeves: `<path d="M44 100 Q38 116 37 127 M76 100 Q82 116 83 127" stroke="#d6d6de" stroke-width="15" stroke-linecap="round" fill="none"/>
        <path d="M44 100 Q38 116 37 127 M76 100 Q82 116 83 127" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none"/>`,
    }),
  },
);

ITEMS.head.push(
  {
    id: 'gorra', name: 'Gorra', defaultColor: '#4fc3f7',
    draw: (c, d) => ({
      front: `<path d="M33 36 Q33 12 60 12 Q87 12 87 36 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <path d="M60 12 V36" stroke="${d}" stroke-width="1" opacity=".5"/>
        <ellipse cx="60" cy="37" rx="31" ry="5.5" fill="${d}"/><circle cx="60" cy="12" r="2.5" fill="${d}"/>
        <path d="${starPath(60, 26, 5, 2.2)}" fill="#fff"/>`,
    }),
  },
  {
    id: 'gorrochef', name: 'Gorro de chef', defaultColor: '#ffffff',
    draw: (c) => ({
      front: `<circle cx="47" cy="14" r="10" fill="${c}" stroke="#d0d0d8"/><circle cx="73" cy="14" r="10" fill="${c}" stroke="#d0d0d8"/>
        <circle cx="60" cy="8" r="12" fill="${c}" stroke="#d0d0d8"/>
        <rect x="40" y="16" width="40" height="16" rx="3" fill="${c}" stroke="#d0d0d8"/>`,
    }),
  },
  {
    id: 'casco', name: 'Casco de exploración', defaultColor: '#c2a86b',
    draw: (c, d) => ({
      front: `<path d="M32 34 Q32 6 60 6 Q88 6 88 34 Z" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <rect x="32" y="27" width="56" height="5" fill="${d}"/>
        <ellipse cx="60" cy="34" rx="35" ry="6" fill="${c}" stroke="${d}" stroke-width="1.2"/>`,
    }),
  },
  {
    id: 'audifonos', name: 'Audífonos', defaultColor: '#8e44ad',
    draw: (c, d) => ({
      front: `<path d="M30 56 Q29 12 60 12 Q91 12 90 56" stroke="${c}" stroke-width="5" fill="none"/>
        <rect x="23" y="49" width="13" height="19" rx="5" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <rect x="84" y="49" width="13" height="19" rx="5" fill="${c}" stroke="${d}" stroke-width="1.2"/>`,
    }),
  },
  {
    id: 'gorrolana', name: 'Gorro de lana', defaultColor: '#d63384',
    draw: (c, d, l) => ({
      front: `<path d="M33 36 Q33 6 60 6 Q87 6 87 36 Z" fill="${c}"/>
        <path d="M45 10 V30 M60 6 V30 M75 10 V30" stroke="${d}" stroke-width="1.5" opacity=".5"/>
        <rect x="31" y="29" width="58" height="10" rx="4" fill="${d}"/><circle cx="60" cy="3" r="7" fill="${l}"/>`,
    }),
  },
);

ITEMS.face.push({
  id: 'bigote', name: 'Bigote de teatro', defaultColor: '#3b251a',
  draw: (c) => ({
    front: `<path d="M60 66 Q52 60 45 65 Q41 70 37 65 Q40 75 50 71 Q56 69 60 67.5 Q64 69 70 71 Q80 75 83 65 Q79 70 75 65 Q68 60 60 66 Z" fill="${c}"/>`,
  }),
});

ITEMS.hand.push(
  {
    id: 'balon', name: 'Balón', defaultColor: '#2e2e3a',
    draw: (c) => ({
      front: `<circle cx="89" cy="158" r="10" fill="#fff" stroke="#333" stroke-width="1"/>
        <path d="${starPath(89, 158, 4.5, 3.6)}" fill="${c}"/>
        <path d="M89 153.5 V148 M93.3 156.6 L98.5 154 M86.8 162 L83 166 M91.2 162 L95 166 M84.7 156.6 L79.5 154" stroke="#333" stroke-width=".9"/>`,
    }),
  },
  {
    id: 'lupa', name: 'Lupa', defaultColor: '#ffcf4a',
    draw: (c, d) => ({
      front: `<line x1="84" y1="150" x2="91" y2="137" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/>
        <circle cx="95" cy="129" r="9" fill="#e1f5fe" fill-opacity=".6" stroke="${c}" stroke-width="3"/>
        <path d="M90 126 Q92 122 96 122" stroke="#fff" stroke-width="1.5" fill="none"/>`,
    }),
  },
  {
    id: 'paleta', name: 'Paleta de pintura', defaultColor: '#d63384',
    draw: (c) => ({
      front: `<path d="M78 150 Q76 138 90 140 Q104 141 102 154 Q100 164 90 160 Q86 158 84 162 Q78 164 78 150 Z" fill="#e6c28f" stroke="#b08a5a" stroke-width="1"/>
        <circle cx="86" cy="145" r="2.4" fill="${c}"/><circle cx="93" cy="144" r="2.4" fill="#4fc3f7"/><circle cx="98" cy="149" r="2.4" fill="#ffcf4a"/><circle cx="96" cy="155" r="2.4" fill="#3ecf8e"/>
        <line x1="80" y1="164" x2="98" y2="130" stroke="#7a4a24" stroke-width="2"/><path d="M98 130 l2 -5 l1.5 6 Z" fill="${c}"/>`,
    }),
  },
  {
    id: 'libro', name: 'Libro', defaultColor: '#8e44ad',
    draw: (c, d) => ({
      front: `<rect x="75" y="134" width="23" height="29" rx="2" fill="${c}" stroke="${d}" stroke-width="1.2"/>
        <rect x="96" y="136" width="3" height="25" fill="#fff"/>
        <path d="${starPath(86.5, 146, 5, 2.2)}" fill="#ffcf4a"/><path d="M80 155 h13" stroke="#fff" stroke-width="1.5"/>`,
    }),
  },
  {
    id: 'matraz', name: 'Experimento', defaultColor: '#3ecf8e',
    draw: (c) => ({
      front: `<path d="M88 124 h7 v9 l8 18 q2 5 -3 5 h-17 q-5 0 -3 -5 l8 -18 Z" fill="#e1f5fe" fill-opacity=".7" stroke="#9aa3b5" stroke-width="1"/>
        <path d="M84.5 146 h16.5 l3 6 q1.5 4 -3 4 h-17 q-4.5 0 -3 -4 Z" fill="${c}"/>
        <circle cx="90" cy="118" r="2" fill="${c}" opacity=".7"/><circle cx="95" cy="112" r="1.5" fill="${c}" opacity=".5"/>`,
    }),
  },
);
