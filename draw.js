// All the pixel art, drawn in code.
const INK = '#1c2233';
export const LOOKS = {
  dadi: { skin: '#c98d5e', hair: '#e6e1e4', top: '#8a5ea8', bun: 1, glasses: 1, saree: '#f0c04e' }, papa: { skin: '#a86f43', hair: '#3a2b2a', top: '#e8e2d2', stache: 1, glasses: 1, bald: 1 },
  chachu: { skin: '#b97b4a', hair: '#1d1a26', top: '#d9573f', stache: 2 }, didi: { skin: '#c08552', hair: '#2a1a22', top: '#2f8fa3', long: 1, glasses: 1 }, bunty: { skin: '#c98d5e', hair: '#231c28', top: '#f0a13a', small: 1, tuft: 1 },
  boss: { skin: '#a86f43', hair: '#4b4550', top: '#37405e', tie: '#d9573f', bald: 1, stache: 1 }, aunty: { skin: '#b97b4a', hair: '#2a1a22', top: '#c23b6b', bun: 1, bindi: 1, saree: '#f0c04e', glasses: 1 },
  mummy: { skin: '#c08552', hair: '#1d1a26', top: '#3b9b6d', long: 1, bindi: 1 }, cousin: { skin: '#a86f43', hair: '#1d1a26', top: '#7a5fd0', tuft: 1, shades: 1 }, landlord: { skin: '#b97b4a', hair: '#7b7480', top: '#e8e2d2', stache: 2, bald: 1 },
  warden: { skin: '#a86f43', hair: '#6b6470', top: '#8a7a4a', stache: 2, cap: '#5e5230' },
};
export const pen = (g) => (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
// A bust, 32 wide by 36 tall. mood: calm, talk, shock, happy, angry, sleep
export function bust(g, x, y, id, mood = 'calm', t = 0) {
  const L = LOOKS[id], P = pen(g), R = (a, b, w, h, c) => P(x + a, y + b, w, h, c), k = L.small ? 3 : 0;
  R(3, 27 + k, 26, 9 - k, INK); R(4, 28 + k, 24, 8 - k, L.top); if (L.saree) for (let i = 0; i < 5; i++) R(6 + i * 4, 28 + i * 2, 6, 2, L.saree); if (L.tie) { R(13, 27, 6, 3, '#fff'); R(15, 28, 2, 8, L.tie); }
  if (L.long) R(4, 9 + k, 24, 21, L.hair); if (L.bun) { R(11, 0, 10, 6, INK); R(12, 1, 8, 5, L.hair); }
  R(12, 24 + k, 8, 5, L.skin); R(6, 6 + k, 20, 20, INK); R(7, 7 + k, 18, 18, mood === 'angry' ? '#cf6a4c' : L.skin); R(4, 14 + k, 3, 5, L.skin); R(25, 14 + k, 3, 5, L.skin);
  R(6, 5 + k, 20, L.bald ? 3 : 5, L.hair); R(6, 8 + k, 2, 6, L.hair); R(24, 8 + k, 2, 6, L.hair); if (L.tuft) { R(13, 2 + k, 3, 4, L.hair); R(17, 1 + k, 3, 5, L.hair); } if (L.cap) { R(4, 2, 24, 6, INK); R(5, 3, 22, 4, L.cap); R(4, 7, 24, 2, INK); R(14, 3, 4, 3, '#ffd166'); }
  if (L.bindi) R(15, 11 + k, 2, 2, '#d9303f');
  for (const e of [10, 18]) {
    if (mood === 'sleep' || mood === 'happy') { R(e, 16 + k, 5, 1, INK); if (mood === 'happy') { R(e, 17 + k, 1, 1, INK); R(e + 4, 17 + k, 1, 1, INK); } }
    else { const big = mood === 'shock' ? 1 : 0; R(e, 14 + k - big, 5, 4 + big * 2, '#fff'); R(e + 2, 15 + k, 2, 2, INK); if (mood === 'angry') { R(e === 10 ? 9 : 20, 11 + k, 4, 2, L.hair); R(e === 10 ? 12 : 17, 12 + k, 3, 2, L.hair); } else R(e, 11 + k - big * 2, 5, 1, L.hair); }
    if (L.shades) R(e - 1, 13 + k, 7, 5, INK); if (L.glasses && mood !== 'shock') { R(e - 1, 12 + k, 7, 1, INK); R(e - 1, 18 + k, 7, 1, INK); R(e - 1, 12 + k, 1, 7, INK); R(e + 5, 12 + k, 1, 7, INK); }
  }
  R(15, 17 + k, 2, 3, '#0003');
  const open = mood === 'shock' || (mood === 'talk' && Math.floor(t / 110) % 2); R(12, 22 + k, 8, open ? 3 : 1, '#5b1f28'); if (L.stache) R(L.stache > 1 ? 9 : 11, 20 + k, L.stache > 1 ? 14 : 10, 2, L.hair);
}

export const SCENES = {
  rishta(g, w, h, t, o = {}) {
    const P = pen(g); P(0, 0, w, h, '#d98f7a'); for (let y = 0; y < h; y += 14) for (let x = (y / 14 % 2) * 8; x < w; x += 16) P(x, y, 3, 3, '#e6a893'); for (let i = 0; i * 9 < w; i++) P(i * 9, 3 + (i % 2) * 2, 5, 5, i % 2 ? '#f0a13a' : '#ffd166');
    P(0, h - 12, w, 12, '#7a3e48'); const n = Math.round(w / 2); P(n - 36, h - 34, 72, 26, '#3f7f6c'); P(n - 40, h - 26, 10, 18, '#356b5b'); P(n + 30, h - 26, 10, 18, '#356b5b');
    bust(g, n - 16, h - 46, o.who ?? 'aunty', o.mood ?? (Math.floor(t / 1200) % 2 ? 'talk' : 'happy'), t); P(n + 26, h - 12, 26, 3, '#b06c48'); P(n + 34, h - 18, 8, 6, '#fff'); if (Math.floor(t / 300) % 2) P(n + 37, h - 23, 1, 3, '#fff9');
  },
};
// Draw a scene again and again while it is on the page.
export function animate(canvas, id, w, h, get = () => ({})) {
  canvas.width = w; canvas.height = h; const g = canvas.getContext('2d'); let last = 0;
  const loop = (t) => { if (!canvas.isConnected) return; if (t - last > 60) { last = t; SCENES[id](g, w, h, t, get()); } requestAnimationFrame(loop); };
  SCENES[id](g, w, h, 0, get()); requestAnimationFrame(loop);
}
