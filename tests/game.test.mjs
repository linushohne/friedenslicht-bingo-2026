import test from 'node:test';
import assert from 'node:assert/strict';
import { fields, shuffle, wins, isGame } from '../game.mjs';

test('shuffles all 16 fields without duplicates or mutating input', () => {
  const ids = fields.map((_, i) => i);
  assert.equal(new Set(fields).size, 16);
  const card = shuffle(() => 0);
  assert.notDeepEqual(card, ids);
  assert.deepEqual(card.sort((a,b) => a-b), ids);
});
test('recognizes rows, columns, both diagonals, not incomplete lines', () => {
  for (const cells of [[0,1,2,3], [0,4,8,12], [0,5,10,15], [3,6,9,12]]) {
    assert.deepEqual(wins(new Set(cells)), [cells]);
    assert.deepEqual(wins(new Set(cells.slice(0,3))), []);
  }
  assert.equal(wins(new Set(fields.map((_, i) => i))).length, 10);
});
test('validates saved cards and marks', () => {
  const card = shuffle();
  assert.equal(isGame({card, marks:[3,7]}), true);
  assert.equal(isGame({card:card.map(() => 0), marks:[]}), false);
  assert.equal(isGame({card, marks:[16]}), false);
  assert.equal(isGame(null), false);
});
