const test = require('node:test');
const assert = require('node:assert/strict');
const course = require('./web-2.2.js');

test('Изменение копии не затрагивает исходные объекты', () => {
  const copy = course.copy();
  assert.ok(copy.completeTask('JavaScript'));
  assert.equal(copy.getProgress(), 85);
  assert.equal(course.getProgress(), 80);
  copy.completeTask('JavaScript');
  assert.deepEqual(copy.unfinished(), ['CSS']);
});

test('Завершённая или неизвестная тема не меняет прогресс', () => {
  const copy = course.copy();
  assert.equal(copy.completeTask('HTML'), false);
  assert.equal(copy.completeTask('PHP'), false);
  assert.equal(copy.getProgress(), 80);
  copy.topics = [];
  assert.equal(copy.getProgress(), 0);
});
