import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../rishta.js';

test('rishta: careful play usually wins, one-sided play loses', () => {
  let good = 0, lazy = 0;
  const worst = (m) => Math.max(...Object.values(m).map((v) => Math.abs(v - 50)));
  for (let i = 1; i <= 300; i++) {
    let s = R.newMatch(i); while (!s.end) { const a = R.choose(s, true).state, b = R.choose(s, false).state; s = worst(a.meters) <= worst(b.meters) ? a : b; } if (s.end.win) good++;
    s = R.newMatch(i); while (!s.end) s = R.choose(s, i % 2 === 0).state; if (s.end.win) lazy++;
  }
  assert.ok(good > 210, 'careful ' + good); assert.ok(lazy < 90, 'lazy ' + lazy);
});
