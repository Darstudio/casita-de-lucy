// Yoda: el gato atigrado de la casa (sentado, mirando al frente).
// Coordenadas locales: (0,0) = entre las patas, el gato mide ~70 de alto.
export const CAT_NAME = 'Yoda';

const FUR = '#8b7660';
const DARK = '#3e3126';
const LIGHT = '#c4b096';
const MUZZLE = '#f1e8dc';

export function yodaMarkup({ happy = false } = {}) {
  return `<g class="cat-body">
    <path class="cat-tail" d="M14 -3 Q34 -2 32 -20 Q31 -30 24 -30" stroke="${FUR}" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M24 -8 l4 -2 M29 -16 l4 0" stroke="${DARK}" stroke-width="2" stroke-linecap="round"/>
    <path d="M-18 0 Q-23 -26 -10 -35 L10 -35 Q23 -26 18 0 Z" fill="${FUR}"/>
    <path d="M-18 -8 q6 -3 9 2 M-19 -16 q6 -3 9 2 M-16 -24 q5 -3 8 1 M18 -8 q-6 -3 -9 2 M19 -16 q-6 -3 -9 2 M16 -24 q-5 -3 -8 1" stroke="${DARK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-17" rx="8" ry="12" fill="${LIGHT}"/>
    <ellipse cx="-6" cy="-1.5" rx="5.5" ry="3" fill="${LIGHT}"/><ellipse cx="6" cy="-1.5" rx="5.5" ry="3" fill="${LIGHT}"/>
    <rect x="-11" y="-38" width="22" height="4.5" rx="2" fill="#d5d8da"/>
    <path d="M-10 -35.8 l3 -1.5 3 1.5 3 -1.5 M2 -35.8 l3 -1.5 3 1.5" stroke="#2b2b2b" stroke-width="1" fill="none"/>
    <path d="M-1 -37 l3 0 0 3.5 -3 0 Z" fill="#b5835a"/>
    <rect x="-5" y="-38.6" width="4.5" height="5.8" rx="1" fill="none" stroke="#c0c0c0" stroke-width="1"/>
    <circle cx="8" cy="-31.5" r="2.2" fill="#4f8fe0"/>
    <path d="M-14 -52 L-17 -71 L-4 -58 Z M14 -52 L17 -71 L4 -58 Z" fill="${FUR}"/>
    <path d="M-12 -55 L-14.5 -66 L-7 -58 Z M12 -55 L14.5 -66 L7 -58 Z" fill="#d9b9a0"/>
    <path d="M-16 -70 l-1 -4 M16 -70 l1 -4" stroke="${FUR}" stroke-width="1.2"/>
    <ellipse cx="0" cy="-47" rx="16" ry="13.5" fill="${FUR}"/>
    <path d="M-7 -58 l2.5 6 l4.5 -4.5 l4.5 4.5 l2.5 -6" stroke="${DARK}" stroke-width="1.8" fill="none" stroke-linejoin="round"/>
    <path d="M-1.5 -60 v4 M1.5 -60 v4" stroke="${DARK}" stroke-width="1.4"/>
    <path d="M-15 -46 q4 1 6 -1 M-15 -42 q4 1 6 -1 M15 -46 q-4 1 -6 -1 M15 -42 q-4 1 -6 -1" stroke="${DARK}" stroke-width="1.2" fill="none"/>
    ${happy ? `<path d="M-9.5 -46 Q-6 -50 -2.5 -46 M2.5 -46 Q6 -50 9.5 -46" stroke="${DARK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : `<g class="p-eyes">
      <ellipse cx="-6" cy="-47" rx="3.6" ry="2.9" fill="#c9c27a" stroke="${DARK}" stroke-width=".8"/>
      <ellipse cx="6" cy="-47" rx="3.6" ry="2.9" fill="#c9c27a" stroke="${DARK}" stroke-width=".8"/>
      <ellipse cx="-6" cy="-47" rx="1" ry="2.3" fill="#1a140f"/><ellipse cx="6" cy="-47" rx="1" ry="2.3" fill="#1a140f"/>
      <path d="M-10 -48 Q-6 -50.5 -2 -48 L-2 -49.6 Q-6 -52 -10 -49.6 Z M2 -48 Q6 -50.5 10 -48 L10 -49.6 Q6 -52 2 -49.6 Z" fill="${FUR}"/>
    </g>`}
    <ellipse cx="0" cy="-40" rx="6.5" ry="4" fill="${MUZZLE}"/>
    <ellipse cx="0" cy="-36" rx="5" ry="2.6" fill="${MUZZLE}"/>
    <path d="M-2.2 -43.5 L2.2 -43.5 L0 -41 Z" fill="#e0957a"/>
    <path d="M0 -41 q-2 2.4 -3.4 1 M0 -41 q2 2.4 3.4 1" stroke="${DARK}" stroke-width=".7" fill="none"/>
    <path d="M-5 -40 L-20 -42 M-5 -39 L-19 -37 M5 -40 L20 -42 M5 -39 L19 -37" stroke="#f7f3ea" stroke-width=".6"/>
  </g>`;
}
