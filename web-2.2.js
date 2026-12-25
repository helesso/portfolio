'use strict';

// Запуск примера: node web-2.2.js
const course = {
  title: 'Веб-разработка',
  topics: [
    { name: 'HTML', done: 8, total: 8 },
    { name: 'CSS', done: 6, total: 8 },
    { name: 'JavaScript', done: 2, total: 4 }
  ],

  copy() {
    return { ...this, topics: this.topics.map(topic => ({ ...topic })) };
  },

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

if (typeof module !== 'undefined') module.exports = course;

if (typeof module === 'undefined' || require.main === module) {
  const before = course.copy();
  course.completeTask('JavaScript');
  console.log(`${course.title} — ${before.getProgress()}% → ${course.getProgress()}%`);
  console.log('Остались темы:', course.unfinished().join(', '));
}
