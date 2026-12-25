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
  },
  sortKey: null,

  sortList(key) {
    if (key === this.sortKey) {
      this.data.reverse();
    } else {
      const compare = key === 'name'
        ? (a, b) => a.name.localeCompare(b.name, 'en')
        : (a, b) => b.level - a.level;
      this.data.sort(compare);
      this.sortKey = key;
    }
    this.generateList(skillList);
  }
};

const actions = document.querySelector('.actions');
actions.addEventListener('click', event => {
  const button = event.target.closest('button[data-sort]');
  if (!button || button.disabled) return;
  skills.sortList(button.dataset.sort);
  for (const item of actions.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
});

const menu = {
  nav: document.querySelector('.main-nav'),
  toggle: document.querySelector('.nav-btn'),

  setOpen(open) {
    this.nav.classList.toggle('main-nav_closed', !open);
    this.toggle.setAttribute('aria-expanded', String(open));
    this.toggle.querySelector('span').textContent = open ? 'Закрыть меню' : 'Открыть меню';
  },

  open() {
    this.setOpen(true);
  },

  close() {
    this.setOpen(false);
  }
};

menu.close();
menu.toggle.addEventListener('click', () => {
  if (menu.nav.classList.contains('main-nav_closed')) {
    menu.open();
  } else {
    menu.close();
  }
});
menu.nav.addEventListener('click', event => {
  if (event.target.closest('a')) menu.close();
});

skills.generateList(skillList);

const themeSwitch = document.querySelector('.switch-checkbox');

function applyTheme(light) {
  document.body.classList.toggle('dark-theme', !light);
  themeSwitch.checked = light;
}

try {
  applyTheme(localStorage.getItem('theme') !== 'dark');
} catch {
  applyTheme(true);
}

themeSwitch.addEventListener('change', () => {
  applyTheme(themeSwitch.checked);
  try {
    localStorage.setItem('theme', themeSwitch.checked ? 'light' : 'dark');
  } catch {
    // Если браузер запретил хранилище, тема действует до перезагрузки.
  }
});
