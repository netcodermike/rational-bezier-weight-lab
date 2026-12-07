import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { rationalQuadratic } from './app.mjs';

test('endpoints are fixed and unit weights reproduce the ordinary quadratic', () => {
  const points = [[-2, 0, 1], [0, 2, 1], [2, 0, 1]];
  assert.deepEqual(rationalQuadratic(points, 0), [-2, 0]);
  assert.deepEqual(rationalQuadratic(points, 1), [2, 0]);
  assert.deepEqual(rationalQuadratic(points, .5), [0, 1]);
});
test('the quarter-circle preset stays on a circle at every parameter', () => {
  const points = [[6, -3, 1], [6, 3, Math.SQRT1_2], [0, 3, 1]];
  for (let index = 0; index <= 100; index++) {
    const [x, y] = rationalQuadratic(points, index / 100);
    assert.ok(Math.abs(Math.hypot(x, y + 3) - 6) < 1e-12);
  }
});
test('common weight scaling has no effect and zero weights are rejected', () => {
  const points = [[0, 0, 1], [0, 2, 3], [2, 0, 1]];
  const scaled = points.map(([x, y, w]) => [x, y, w * 4]);
  assert.deepEqual(rationalQuadratic(points, .5), rationalQuadratic(scaled, .5));
  assert.throws(() => rationalQuadratic([[0, 1, 0], ...points.slice(1)], .5), RangeError);
});
