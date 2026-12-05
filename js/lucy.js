// Lucy: personaje SVG por capas (viewBox 0 0 120 220, pies en y≈210).
// BASE se ajustará cuando tengamos la foto de referencia de su personaje de teatro.
import { findItem, shade } from './items.js';

export const BASE = {
  skin: '#efc29c',
  hair: '#3b251a',
  hairShine: '#5a3a28',
  eyes: '#2a1a12',
  shoes: '#5b2380',
  blush: '#ff8fa3',
  clip: '#a46bd1',
  gold: '#e6b93c',
};

// Trencitas delgadas (como en su personaje de teatro)
function braid(x0, y0, x1, y1, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = x0 + (x1 - x0) * t + (i % 2 ? 0.8 : -0.8);
    const y = y0 + (y1 - y0) * t;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="1.7" ry="2.9" fill="${BASE.hair}" stroke="${BASE.hairShine}" stroke-width=".6" transform="rotate(${i % 2 ? 20 : -20} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return s + `<rect x="${x1 - 2}" y="${y1 + 2}" width="4" height="2.5" rx="1" fill="#111"/>`;
}

function goldBow(x, y) {
  return `<path d="M${x} ${y} l-4 -3 v6 Z M${x} ${y} l4 -3 v6 Z" fill="${BASE.gold}" stroke="#b08a24" stroke-width=".5"/><path d="M${x - 1} ${y + 1} l-1.5 4 M${x + 1} ${y + 1} l1.5 4" stroke="${BASE.gold}" stroke-width="1.2"/>`;
}

export const EMOTIONS = {
  feliz: { label: 'Feliz', emoji: '😄' },
  triste: { label: 'Triste', emoji: '😢' },
  sorprendida: { label: 'Sorprendida', emoji: '😮' },
  enojada: { label: 'Enojada', emoji: '😠' },
  pensativa: { label: 'Pensativa', emoji: '🤔' },
};

function eyes(rx = 3.6, ry = 4.6, dx = 0, dy = 0) {
  const e = BASE.eyes;
  return `<g class="eyes">
    <ellipse cx="${49 + dx}" cy="${58 + dy}" rx="${rx}" ry="${ry}" fill="${e}"/>
    <ellipse cx="${71 + dx}" cy="${58 + dy}" rx="${rx}" ry="${ry}" fill="${e}"/>
    <circle cx="${50.3 + dx}" cy="${56.2 + dy}" r="1.3" fill="#fff"/>
    <circle cx="${72.3 + dx}" cy="${56.2 + dy}" r="1.3" fill="#fff"/>
    <path d="M44 ${53.5 + dy} l-2.5 -2 M76 ${53.5 + dy} l2.5 -2" stroke="${e}" stroke-width="1.2" stroke-linecap="round"/>
  </g>`;
}

const blush = (o = 0.45) =>
  `<ellipse cx="41" cy="67" rx="5" ry="3" fill="${BASE.blush}" opacity="${o}"/><ellipse cx="79" cy="67" rx="5" ry="3" fill="${BASE.blush}" opacity="${o}"/>`;

const brow = (d) => `<path d="${d}" stroke="${BASE.hair}" stroke-width="2" stroke-linecap="round" fill="none"/>`;

function faceMarkup(expr) {
  const m = BASE.eyes;
  switch (expr) {
    case 'triste':
      return (
        brow('M43 50 L54 46 M66 46 L77 50') + eyes(3.4, 4.2, 0, 1) + blush(0.3) +
        `<g class="mouth"><path d="M53 75 Q60 68 67 75" stroke="${m}" stroke-width="2" fill="none" stroke-linecap="round"/></g>` +
        `<path d="M45 64 q-2 4 0 6 q2 -2 0 -6 Z" fill="#7cc6ff"/>`
      );
    case 'sorprendida':
      return (
        brow('M43 45 Q48 41 54 45 M66 45 Q72 41 77 45') + eyes(4.2, 6) + blush(0.35) +
        `<g class="mouth"><ellipse cx="60" cy="74" rx="4" ry="5" fill="${m}"/><ellipse cx="60" cy="76" rx="2.5" ry="2" fill="#ff7a9a"/></g>`
      );
    case 'enojada':
      return (
        brow('M43 47 L54 52 M66 52 L77 47') + eyes(3.6, 4) + blush(0.65) +
        `<g class="mouth"><path d="M53 74 Q60 70 67 74" stroke="${m}" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`
      );
    case 'pensativa':
      return (
        brow('M43 49 Q48 47 54 49 M66 45 Q72 42 77 46') + eyes(3.4, 4.4, 1.5, -1.5) + blush(0.35) +
        `<g class="mouth"><path d="M55 73 Q62 71 67 74" stroke="${m}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
      );
    case 'feliz':
    default:
      return (
        brow('M43 48 Q48 45 54 48 M66 48 Q72 45 77 48') + eyes() + blush() +
        `<g class="mouth"><path d="M49 69 Q60 83 71 69 Q60 72 49 69 Z" fill="#7a2b3a" stroke="#c4566a" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M51.5 70 Q60 72.5 68.5 70 L67.5 73 Q60 75 52.5 73 Z" fill="#fff"/></g>`
      );
  }
}

function part(look, cat) {
  const sel = look && look[cat];
  if (!sel) return {};
  const it = findItem(cat, sel.id);
  return it ? it.draw(sel.color, shade(sel.color, -0.32), shade(sel.color, 0.4)) : {};
}

/** Devuelve el markup SVG de Lucy (sin <svg>), en coordenadas 0..120 x 0..220. */
export function lucyMarkup(look, expr = 'feliz') {
  const { skin, hair, shoes } = BASE;
  const o = part(look, 'outfit');
  const h = part(look, 'head');
  const f = part(look, 'face');
  const n = part(look, 'neck');
  const ha = part(look, 'hand');
  return `<g class="lucy"><g class="lucy-breathe">
    ${o.back || ''}${h.back || ''}
    <path d="M29 50 Q26 13 60 12 Q94 13 91 50 Q96 80 95 110 Q99 140 93 170 Q87 177 81 169 Q76 176 70 166 L50 166 Q44 176 39 169 Q33 177 27 170 Q21 140 25 110 Q24 80 29 50 Z" fill="${hair}"/>
    <path d="M30 90 Q26 120 30 150 M90 90 Q94 120 90 150" stroke="${BASE.hairShine}" stroke-width="1.5" fill="none" opacity=".7"/>
    <path d="M54 146 L54 204 M66 146 L66 204" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="52" cy="208" rx="8" ry="4.5" fill="${shoes}"/><ellipse cx="68" cy="208" rx="8" ry="4.5" fill="${shoes}"/>
    <rect x="55" y="78" width="10" height="22" rx="4" fill="${skin}"/>
    ${o.body || ''}
    <path d="M45 99 Q37 124 36 146 M75 99 Q83 124 84 146" stroke="${skin}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="36" cy="148" r="5" fill="${skin}"/><circle cx="84" cy="148" r="5" fill="${skin}"/>
    ${o.sleeves || ''}
    <path d="M33 62 Q26 92 32 120 Q37 142 33 162 Q43 152 42 128 Q38 100 41 74 Z" fill="${hair}"/>
    ${braid(87, 64, 90, 146, 22)}${braid(92, 62, 95, 134, 19)}
    ${n.front || ''}
    <g class="head">
      <circle cx="33" cy="58" r="5" fill="${skin}"/><circle cx="87" cy="58" r="5" fill="${skin}"/>
      ${goldBow(33, 66)}${goldBow(87, 66)}
      <ellipse cx="60" cy="55" rx="27" ry="29" fill="${skin}"/>
      ${faceMarkup(expr)}
      <path d="M88 50 Q87 21 62 20 Q34 19 30 52 Q31 62 35 67 Q37 50 49 41 Q65 33 79 39 Q86 43 88 50 Z" fill="${hair}"/>
      <path d="M44 30 Q56 24 70 26" stroke="${BASE.hairShine}" stroke-width="1.5" fill="none" opacity=".8"/>
      <rect x="70" y="22" width="5" height="3.5" rx="1.2" fill="${BASE.clip}" transform="rotate(20 72 24)"/>
      <rect x="77" y="26" width="5" height="3.5" rx="1.2" fill="#d63384" transform="rotate(35 79 28)"/>
      ${f.front || ''}${h.front || ''}
    </g>
    ${ha.front || ''}
  </g></g>`;
}

/** SVG completo para miniaturas y el espejo. */
export function lucySvg(look, expr = 'feliz', viewBox = '-6 -4 132 222') {
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-label="Lucy">${lucyMarkup(look, expr)}</svg>`;
}
