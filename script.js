'use strict';

const skillList = document.querySelector('.skill-list');
const skills = {
  data: [],

  async getData(path) {
    retry.hidden = true;
    statusText.textContent = 'Загружаем навыки…';
    statusText.hidden = false;
    const buttons = actions.querySelectorAll('button');
    for (const button of buttons) button.disabled = true;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(path, { signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const items = await response.json();
      if (!Array.isArray(items) || !items.length || !items.every(item =>
        typeof item?.name === 'string' && item.name.trim() &&
        Number.isFinite(item.level) && item.level >= 0 && item.level <= 100 &&
        typeof item.icon === 'string' && /^[a-z0-9_-]+[.]svg$/i.test(item.icon)
      )) {
        throw new Error('Неверный формат данных');
      }
      this.data = items;
      this.sortMode = null;
      this.generateList(skillList);
      statusText.hidden = true;
      for (const button of buttons) button.disabled = false;
    } catch (error) {
      statusText.textContent = error.name === 'AbortError'
        ? 'Сервер долго не отвечает. Повторите попытку.'
        : 'Не удалось загрузить навыки. Проверьте подключение и повторите попытку.';
      retry.hidden = false;
    } finally {
      clearTimeout(timer);
    }
  },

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
  sortMode: null,
  ascending: true,

  sortList(key) {
    if (key === this.sortMode) {
      this.data.reverse();
      this.ascending = !this.ascending;
      console.debug('Инвертировали порядок сортировки');
    } else {
      const compare = key === 'name'
        ? (a, b) => a.name.localeCompare(b.name, 'en')
        : (a, b) => b.level - a.level;
      this.data.sort(compare);
      this.sortMode = key;
      this.ascending = key === 'name';
      console.debug(key === 'name' ? 'Сортировка по названию' : 'Сортировка по уровню');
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
    const active = item === button;
    item.setAttribute('aria-pressed', String(active));
    const direction = skills.ascending ? 'по возрастанию' : 'по убыванию';
    item.setAttribute('aria-label', active ? `${item.textContent}, ${direction}` : item.textContent);
    if (active) item.dataset.direction = skills.ascending ? 'up' : 'down';
    else delete item.dataset.direction;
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

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !matchMedia('(max-width: 650px)').matches) return;
  if (menu.toggle.getAttribute('aria-expanded') === 'true') {
    menu.close();
    menu.toggle.focus();
  }
});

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

// Событие storage приходит в остальные вкладки с тем же сайтом.
window.addEventListener('storage', event => {
  if (event.key === 'theme' || event.key === null) {
    applyTheme(event.newValue !== 'dark');
  }
});

const retry = document.querySelector('.retry');
const statusText = document.querySelector('.load-status');
retry.addEventListener('click', () => skills.getData('skills.json'));
skills.getData('skills.json');
