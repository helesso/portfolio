'use strict';

// Запуск примера: node web-2.2.js
const course = {
  title: 'Веб-разработка',
  topics: [
    { name: 'HTML', done: 8, total: 8 },
    { name: 'CSS', done: 6, total: 8 },
    { name: 'JavaScript', done: 2, total: 4 }
  ],

  completeTask(name) {
    const topic = this.topics.find(item => item.name === name);
    if (!topic || topic.done === topic.total) return false;
    topic.done++;
    return true;
  },

  getProgress() {
    const done = this.topics.reduce((sum, item) => sum + item.done, 0);
    const total = this.topics.reduce((sum, item) => sum + item.total, 0);
    return total ? Math.round(done / total * 100) : 0;
  },

  unfinished() {
    return this.topics.filter(item => item.done < item.total).map(item => item.name);
  }
};

// Копируем каждый объект, чтобы сохранить исходные результаты.
const before = course.topics.map(topic => ({ ...topic }));
console.assert(course.getProgress() === 80);
course.completeTask('JavaScript');
console.assert(before[2].done === 2 && course.topics[2].done === 3);
console.assert(!course.completeTask('HTML'));
console.assert(course.getProgress() === 85);
console.log(`${course.title} — ${course.getProgress()}%`);
console.log('Остались темы:', course.unfinished().join(', '));
