const test = require('node:test');
const assert = require('node:assert/strict');
const { progress, describeProgress } = require('./web-2.1.js');

test('Границы и округление процентов', () => {
  assert.equal(progress(0, 5), 0);
  assert.equal(progress(2, 3), 67);
  assert.equal(progress(5, 5), 100);
  assert.equal(describeProgress(100), 'все задания выполнены');
});

test('Некорректное количество заданий', () => {
  for (const pair of [[0, 0], [-1, 5], [6, 5], [1.5, 3], ['1', 3]]) {
    assert.throws(() => progress(...pair), RangeError);
  }
});
