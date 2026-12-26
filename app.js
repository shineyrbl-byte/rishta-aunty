import { animate } from './draw.js';
import * as R from './rishta.js';

const app = document.getElementById('app');
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); for (const [k, v] of Object.entries(props)) if (k.includes('-')) e.setAttribute(k, v); e.append(...kids.filter((x) => x != null)); return e; };
const seed = () => Math.floor(Math.random() * 1e9);
const best = { get: (k) => { try { return Number(localStorage.getItem('masti:' + k)) || 0; } catch { return 0; } }, set: (k, v) => { try { if (v > best.get(k)) localStorage.setItem('masti:' + k, v); } catch { /* private mode */ } } };

let ctx;
const beep = (f, len = 0.08, type = 'square', to = f, at = 0) => { try { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len); } catch { /* no sound */ } };
const good = () => [523, 659, 784].forEach((f, i) => beep(f, 0.1, 'square', f, i * 0.07)), bad = () => beep(220, 0.3, 'sawtooth', 80), tap = () => beep(600, 0.04);

let stop = () => {};
function screen(id, status) {
  const right = el('span', { className: 'px' }, status ?? ''), body = el('section', { className: 'game' }, el('div', { className: 'bar' }, el('h1', {}, 'Rishta Aunty'), right));
  app.replaceChildren(body); scrollTo(0, 0); return { body, right };
}
const phone = () => innerWidth < 560;
function scene(id, get, w = phone() ? 160 : 240, h = 84) { const c = el('canvas', { className: 'scene', 'aria-hidden': 'true' }); requestAnimationFrame(() => animate(c, id, w, h, get)); return c; }
const speech = () => { const who = el('b'), text = el('span'), box = el('div', { className: 'say', role: 'status' }, who, text); return { box, say(n, t) { who.textContent = n; text.textContent = t; } }; };
async function share(btn, text) { try { await navigator.clipboard.writeText(`${text} ${location.href}`); btn.textContent = 'Copied!'; } catch { btn.textContent = 'Copy blocked'; } }
function ending(body, { title, lines, again, result }) {
  const s = el('button', { onclick: () => share(s, result) }, 'Copy result'), a = el('button', { className: 'go', onclick: again }, 'Play again');
  body.append(el('div', { className: 'end' }, el('h2', {}, title), ...lines.map((x) => el('p', {}, x)), el('div', { className: 'row' }, a, s))); a.focus({ preventScroll: true }); body.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function rishta() {
  let s = R.newMatch(seed()), mood = 'talk', who = 'aunty', busy = false; const { body, right } = screen('rishta'), sp = speech(), opts = el('div', { className: 'opts two' });
  const NAMES = { aunty: 'Rishta Aunty', mummy: 'Mummy', papa: 'Papa', cousin: 'Cousin Monty', landlord: 'Landlord' }, bars = {}, four = el('div', { className: 'four' });
  for (const [k, n] of Object.entries(R.METERS)) { const i = el('i'), m = el('div', { className: 'meter' }, i); bars[k] = { i, m }; four.append(el('div', {}, n, m)); }
  const show = () => { for (const k in bars) { const v = s.meters[k]; bars[k].i.style.width = v + '%'; bars[k].m.classList.toggle('hot', v < 22 || v > 78); bars[k].m.setAttribute('aria-label', `${R.METERS[k]} ${v} of 100`); } };
  const hint = (e) => { for (const k in bars) bars[k].m.classList.toggle('hint', !!e && Math.abs(e[k]) >= 10); };
  const next = () => {
    busy = false; hint(null); if (s.end) return finish(); const [w, q, no, yes] = R.CARDS[s.deck[s.at]]; who = w; mood = 'talk'; right.textContent = `Question ${s.at + 1} of ${R.GOAL}`; sp.say(NAMES[w], q);
    opts.replaceChildren(...[[no, false], [yes, true]].map(([o, y]) => el('button', { onpointerenter: () => hint(o[1]), onpointerleave: () => !busy && hint(null), onfocus: () => hint(o[1]), onclick: () => { if (busy) return; busy = true; const r = R.choose(s, y); s = r.state; show(); hint(o[1]); s.end && !s.end.win ? bad() : tap(); mood = 'happy'; sp.say(NAMES[w], r.reply); opts.replaceChildren(el('button', { className: 'go', onclick: next }, s.end ? 'Oh no. Or oh yes?' : 'Next')); opts.firstChild.focus({ preventScroll: true }); } }, o[0])));
  };
  const finish = () => { const win = !!s.end.win, t = R.title(s.meters); best.set('rishta', s.at); who = 'aunty'; mood = win ? 'happy' : 'shock'; win && good(); opts.remove(); right.textContent = `${s.at} answered`; sp.say('Rishta Aunty', win ? 'I have found your match! They also said "I need to focus on my career".' : 'This never happened. I will tell everyone.');
    ending(body, { title: win ? 'Biodata approved!' : 'Rishta cancelled', lines: win ? [`Your type: ${t}.`] : [R.ENDINGS[s.end.meter][s.end.high ? 1 : 0], `${R.METERS[s.end.meter]} went too ${s.end.high ? 'high' : 'low'}. Too much of a good thing also counts.`], again: rishta, result: win ? `Rishta Aunty approved my biodata: ${t}.` : `Rishta Aunty cancelled me after ${s.at} questions.` }); };
  sp.say('How to play', `Survive ${R.GOAL} questions. If any meter is empty or completely full, it is over.`); opts.append(el('button', { className: 'go', onclick: () => { tap(); next(); } }, 'Aunty is at the door')); body.append(scene('rishta', () => ({ who, mood })), sp.box, four, opts); show();
}

rishta();
