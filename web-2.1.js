'use strict';

// Запуск примера: node web-2.1.js
// Переводим количество пройденных заданий в проценты.
function progress(done, total) {
  if (!Number.isInteger(done) || !Number.isInteger(total) ||
      total <= 0 || done < 0 || done > total) {
    throw new RangeError('Проверьте количество заданий');
  }
  return Math.round(done / total * 100);
}

function describeProgress(percent) {
  if (percent === 100) return 'все задания выполнены';
  if (percent === 0) return 'можно начинать';
  return 'работа продолжается';
}

if (typeof module !== 'undefined') {
  module.exports = { progress, describeProgress };
}

if (typeof module === 'undefined' || require.main === module) {
  const totalTasks = 8;
  for (let done = 0; done <= totalTasks; done += 2) {
    const percent = progress(done, totalTasks);
    console.log(`${done} из ${totalTasks} — ${percent}% (${describeProgress(percent)})`);
  }
}
