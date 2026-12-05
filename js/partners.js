// Coprotagonistas: personajes con los que Lucy dialoga en el teatro y en los cuentos.
// Mismo sistema de coordenadas que Lucy (0..120 x 0..220, pies en y≈212).
import { starPath } from './items.js';

const eye = (x, y, r = 6, p = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y + 0.5}" r="${p}" fill="#1d1426"/><circle cx="${x + 1}" cy="${y - 1}" r="1" fill="#fff"/>`;

export const PARTNERS = {
  pajaro: {
    call: 'Pajarito', name: 'Señor Pájaro', emoji: '🐦', voice: { pitch: 1.9, rate: 1.15 },
    draw: () => `
      <path d="M52 192 L50 210 M68 192 L70 210" stroke="#f39c12" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 211 h12 M64 211 h12" stroke="#f39c12" stroke-width="3" stroke-linecap="round"/>
      <path d="M60 190 Q40 200 34 214 Q50 206 60 200 Z" fill="#0288d1"/>
      <ellipse cx="60" cy="158" rx="34" ry="38" fill="#4fc3f7"/>
      <ellipse cx="60" cy="168" rx="22" ry="26" fill="#e1f5fe"/>
      <ellipse cx="28" cy="158" rx="10" ry="23" fill="#0288d1" transform="rotate(18 28 158)"/>
      <ellipse cx="92" cy="158" rx="10" ry="23" fill="#0288d1" transform="rotate(-18 92 158)"/>
      <circle cx="60" cy="110" r="25" fill="#4fc3f7"/>
      <path d="M56 86 Q54 74 60 70 Q60 80 62 86 M64 87 Q68 76 74 76 Q68 84 66 89" fill="#0288d1"/>
      <path d="M44 92 L42 78 L51 86 L60 74 L69 86 L78 78 L76 92 Z" fill="#ffcf4a" stroke="#c99a1a" stroke-width="1.2"/>
      <g class="p-eyes">${eye(50, 106, 7, 3.5)}${eye(70, 106, 7, 3.5)}</g>
      <g class="mouth"><path d="M53 116 L67 116 L60 129 Z" fill="#ff9800" stroke="#e67e22" stroke-width="1"/></g>
      <ellipse cx="44" cy="118" rx="4" ry="2.5" fill="#ff8fb1" opacity=".6"/><ellipse cx="76" cy="118" rx="4" ry="2.5" fill="#ff8fb1" opacity=".6"/>`,
  },
  mapache: {
    call: 'Señor Mapache', name: 'Señor Mapache', emoji: '🦝', voice: { pitch: 1.45, rate: 1.2 },
    draw: () => `
      <g transform="rotate(-25 92 182)">
        <ellipse cx="96" cy="176" rx="11" ry="30" fill="#8d8d8d"/>
        <path d="M86 160 h20 M85 172 h22 M85 184 h22 M87 196 h18" stroke="#3a3a3a" stroke-width="5"/>
      </g>
      <rect x="46" y="196" width="11" height="14" rx="5" fill="#3a3a3a"/><rect x="63" y="196" width="11" height="14" rx="5" fill="#3a3a3a"/>
      <ellipse cx="60" cy="166" rx="28" ry="36" fill="#9e9e9e"/>
      <ellipse cx="60" cy="172" rx="17" ry="24" fill="#d6d6d6"/>
      <path d="M36 150 Q44 164 58 160" stroke="#9e9e9e" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="74" cy="158" r="9" fill="#c58b4a"/><circle cx="71" cy="155" r="1.5" fill="#4a2f1f"/><circle cx="76" cy="160" r="1.5" fill="#4a2f1f"/><circle cx="76" cy="154" r="1.2" fill="#4a2f1f"/>
      <path d="M84 150 Q78 164 68 160" stroke="#9e9e9e" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M36 98 L32 76 L50 90 Z M84 98 L88 76 L70 90 Z" fill="#9e9e9e"/>
      <path d="M38 92 L36 82 L46 90 Z M82 92 L84 82 L74 90 Z" fill="#3a3a3a"/>
      <ellipse cx="60" cy="110" rx="29" ry="24" fill="#9e9e9e"/>
      <path d="M33 106 Q60 94 87 106 Q88 119 73 117 Q60 110 47 117 Q32 119 33 106 Z" fill="#2e2e2e"/>
      <g class="p-eyes">${eye(48, 108, 5, 2.6)}${eye(72, 108, 5, 2.6)}</g>
      <ellipse cx="60" cy="123" rx="11" ry="8" fill="#eee"/><ellipse cx="60" cy="119" rx="3.5" ry="2.5" fill="#222"/>
      <g class="mouth"><path d="M55 125 Q60 130 65 125" stroke="#222" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
      <circle cx="50" cy="126" r="1" fill="#c58b4a"/><circle cx="70" cy="127" r="1.2" fill="#c58b4a"/><circle cx="67" cy="131" r=".9" fill="#c58b4a"/>`,
  },
  alien: {
    call: 'Zib', name: 'Zib', emoji: '👽', voice: { pitch: 0.6, rate: 0.85 },
    draw: () => `
      <path d="M50 196 L48 210 M70 196 L72 210" stroke="#4fb89a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="60" cy="170" rx="20" ry="30" fill="#7ee0c3"/>
      <path d="M42 160 Q30 170 32 184 M78 160 Q90 170 88 184" stroke="#7ee0c3" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="${starPath(60, 168, 7, 3)}" fill="#ffcf4a"/>
      <path d="M48 90 L38 62 M72 90 L82 62" stroke="#4fb89a" stroke-width="3"/>
      <circle cx="38" cy="60" r="5" fill="#ffcf4a"/><circle cx="82" cy="60" r="5" fill="#ffcf4a"/>
      <ellipse cx="60" cy="114" rx="35" ry="29" fill="#7ee0c3"/>
      <circle cx="42" cy="96" r="3" fill="#4fb89a"/><circle cx="80" cy="128" r="2.5" fill="#4fb89a"/><circle cx="78" cy="96" r="2" fill="#4fb89a"/>
      <g class="p-eyes"><ellipse cx="46" cy="112" rx="8" ry="11" fill="#1d1426"/><ellipse cx="74" cy="112" rx="8" ry="11" fill="#1d1426"/>
        <circle cx="48" cy="107" r="2.5" fill="#fff"/><circle cx="76" cy="107" r="2.5" fill="#fff"/></g>
      <g class="mouth"><path d="M52 130 Q60 137 68 130" stroke="#1d1426" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
  },
  cocinero: {
    call: 'Cocinero', name: 'Cocinero Real', emoji: '👨‍🍳', voice: { pitch: 0.7, rate: 0.95 },
    draw: () => `
      <rect x="47" y="168" width="11" height="40" fill="#3a3a46"/><rect x="62" y="168" width="11" height="40" fill="#3a3a46"/>
      <ellipse cx="52" cy="209" rx="8" ry="4" fill="#222"/><ellipse cx="68" cy="209" rx="8" ry="4" fill="#222"/>
      <path d="M38 126 Q60 118 82 126 L86 172 Q60 180 34 172 Z" fill="#fff" stroke="#d0d0d8" stroke-width="1.2"/>
      ${[138, 150, 162].map((y) => `<circle cx="54" cy="${y}" r="1.8" fill="#333"/><circle cx="66" cy="${y}" r="1.8" fill="#333"/>`).join('')}
      <path d="M50 124 L70 124 L60 136 Z" fill="#d63384"/>
      <path d="M40 132 Q30 150 34 166 M80 132 Q90 146 92 158" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/>
      <circle cx="34" cy="168" r="5" fill="#e8b48f"/><circle cx="92" cy="160" r="5" fill="#e8b48f"/>
      <path d="M92 160 L100 128" stroke="#9aa3b5" stroke-width="3" stroke-linecap="round"/><ellipse cx="101" cy="124" rx="6" ry="4" fill="#9aa3b5"/>
      <rect x="54" y="108" width="12" height="14" fill="#e8b48f"/>
      <circle cx="60" cy="96" r="24" fill="#e8b48f"/>
      <circle cx="47" cy="74" r="11" fill="#fff" stroke="#d0d0d8"/><circle cx="73" cy="74" r="11" fill="#fff" stroke="#d0d0d8"/><circle cx="60" cy="66" r="13" fill="#fff" stroke="#d0d0d8"/>
      <rect x="40" y="74" width="40" height="12" rx="3" fill="#fff" stroke="#d0d0d8"/>
      <g class="p-eyes"><circle cx="51" cy="95" r="2.6" fill="#2a1a12"/><circle cx="69" cy="95" r="2.6" fill="#2a1a12"/></g>
      <ellipse cx="45" cy="104" rx="4" ry="2.5" fill="#ff8fa3" opacity=".5"/><ellipse cx="75" cy="104" rx="4" ry="2.5" fill="#ff8fa3" opacity=".5"/>
      <g class="mouth"><ellipse cx="60" cy="111" rx="4" ry="2.5" fill="#7a2b3a"/></g>
      <path d="M60 104 Q52 100 44 104 Q40 108 36 103 Q40 112 50 108 Q56 107 60 106 Q64 107 70 108 Q80 112 84 103 Q80 108 76 104 Q68 100 60 104 Z" fill="#4a2f1f"/>
      <circle cx="60" cy="100" r="3" fill="#d99a76"/>`,
  },
  dragon: {
    call: 'Dragón', name: 'Dragón', emoji: '🐉', voice: { pitch: 0.4, rate: 0.8 },
    draw: ({ sleep = false } = {}) => `
      <path d="M90 196 Q120 196 116 170 Q114 156 104 160 Q112 168 106 180 Q100 188 88 186 Z" fill="#8e44ad"/>
      <path d="M116 170 l6 -8 l-1 10 Z" fill="#ffcf4a"/>
      <path d="M34 140 Q4 110 12 94 Q22 112 30 108 Q26 124 40 128 Z" fill="#c39bd3"/>
      <path d="M86 140 Q116 110 108 94 Q98 112 90 108 Q94 124 80 128 Z" fill="#c39bd3"/>
      <ellipse cx="44" cy="204" rx="12" ry="7" fill="#8e44ad"/><ellipse cx="76" cy="204" rx="12" ry="7" fill="#8e44ad"/>
      <ellipse cx="60" cy="164" rx="36" ry="40" fill="#9b59b6"/>
      <ellipse cx="60" cy="172" rx="22" ry="28" fill="#f3d1ff"/>
      <path d="M42 156 h36 M40 168 h40 M42 180 h36 M46 192 h28" stroke="#d7a6e8" stroke-width="2"/>
      <path d="M40 84 L34 64 L48 78 Z M80 84 L86 64 L72 78 Z" fill="#ffcf4a"/>
      <ellipse cx="60" cy="102" rx="30" ry="24" fill="#9b59b6"/>
      <ellipse cx="60" cy="116" rx="19" ry="12" fill="#b07cc6"/>
      <circle cx="53" cy="113" r="2" fill="#5b2380"/><circle cx="67" cy="113" r="2" fill="#5b2380"/>
      ${sleep
        ? `<path d="M42 98 Q48 103 54 98 M66 98 Q72 103 78 98" stroke="#2b0f40" stroke-width="2.2" fill="none" stroke-linecap="round"/>
           <text x="88" y="78" font-size="14" font-weight="900" fill="#fff" class="zzz">Z</text><text x="98" y="64" font-size="10" font-weight="900" fill="#fff" class="zzz" style="animation-delay:.5s">z</text>`
        : `<g class="p-eyes">${eye(48, 97, 6.5, 3.2)}${eye(72, 97, 6.5, 3.2)}</g>`}
      <g class="mouth"><path d="M50 122 Q60 129 70 122" stroke="#5b2380" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
  },
  osito: {
    call: 'Osito', name: 'Osito de peluche', emoji: '🧸', voice: null,
    draw: () => `
      <ellipse cx="46" cy="204" rx="13" ry="8" fill="#a8743f"/><ellipse cx="74" cy="204" rx="13" ry="8" fill="#a8743f"/>
      <ellipse cx="46" cy="205" rx="7" ry="4.5" fill="#f1d3a8"/><ellipse cx="74" cy="205" rx="7" ry="4.5" fill="#f1d3a8"/>
      <ellipse cx="60" cy="170" rx="30" ry="34" fill="#b9834a"/>
      <ellipse cx="60" cy="176" rx="18" ry="22" fill="#f1d3a8"/>
      <path d="M34 152 Q24 168 30 180 M86 152 Q96 168 90 180" stroke="#b9834a" stroke-width="13" stroke-linecap="round" fill="none"/>
      <circle cx="38" cy="96" r="11" fill="#b9834a"/><circle cx="82" cy="96" r="11" fill="#b9834a"/>
      <circle cx="38" cy="96" r="6" fill="#f1d3a8"/><circle cx="82" cy="96" r="6" fill="#f1d3a8"/>
      <circle cx="60" cy="116" r="27" fill="#b9834a"/>
      <ellipse cx="60" cy="126" rx="12" ry="9" fill="#f1d3a8"/>
      <ellipse cx="60" cy="121" rx="4.5" ry="3.2" fill="#3b251a"/>
      <g class="p-eyes"><circle cx="49" cy="110" r="3.2" fill="#1d1426"/><circle cx="71" cy="110" r="3.2" fill="#1d1426"/>
        <circle cx="50" cy="109" r="1" fill="#fff"/><circle cx="72" cy="109" r="1" fill="#fff"/></g>
      <g class="mouth"><path d="M55 128 Q60 132 65 128" stroke="#3b251a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
      <path d="M60 143 L49 136 L49 150 Z M60 143 L71 136 L71 150 Z" fill="#8e44ad"/><circle cx="60" cy="143" r="3" fill="#5b2380"/>
      <path d="M70 180 l6 4 M44 166 l-4 5" stroke="#8a5a2b" stroke-width="1.5" stroke-dasharray="2 2"/>`,
  },
};

export function partnerMarkup(id, opts) {
  const p = PARTNERS[id];
  return p ? `<g class="partner">${p.draw(opts || {})}</g>` : '';
}
