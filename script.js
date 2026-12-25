'use strict';

const skillList = document.querySelector('.skill-list');
const skills = {
  data: [
    {
      "name": "HTML",
      "level": 85,
      "icon": "html5.svg"
    },
    {
      "name": "CSS",
      "level": 75,
      "icon": "css3.svg"
    },
    {
      "name": "Python",
      "level": 65,
      "icon": "python.svg"
    },
    {
      "name": "C++",
      "level": 45,
      "icon": "cplusplus.svg"
    }
  ],

  generateList(list) {
    list.replaceChildren();
    this.data.forEach(({ name, level, icon }) => {
      const term = document.createElement('dt');
      term.classList.add('skill-item');
      term.textContent = name;
      term.style.backgroundImage = `url("img/${icon}")`;

      const bar = document.createElement('dd');
      bar.classList.add('skill-level');
      const fill = document.createElement('div');
      fill.textContent = `${level}%`;
      fill.style.width = fill.textContent;
      bar.append(fill);
      list.append(term, bar);
    });
  }
};

skills.generateList(skillList);

const toggle = document.querySelector('.nav-btn');
const menu = document.querySelector('.main-nav');

function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('span').textContent = open ? 'Закрыть меню' : 'Открыть меню';
}

toggle.addEventListener('click', () => showMenu(menu.hidden));
matchMedia('(max-width: 650px)').addEventListener('change', () => showMenu(true));

// При сортировке перемещаем название и шкалу навыка вместе.
const list = document.querySelector('.skill-list');
const buttons = document.querySelectorAll('[data-sort]');
const rows = Array.from(list.querySelectorAll('dt'), term => ({
  term,
  bar: term.nextElementSibling,
  name: term.textContent,
  level: parseInt(term.nextElementSibling.textContent, 10)
}));

for (const button of buttons) {
  button.addEventListener('click', () => {
    rows.sort((a, b) => button.dataset.sort === 'name'
      ? a.name.localeCompare(b.name, 'en')
      : b.level - a.level);
    for (const skill of rows) list.append(skill.term, skill.bar);
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  });
}
