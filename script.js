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
const skills = Array.from(list.querySelectorAll('dt'), term => ({
  term,
  bar: term.nextElementSibling,
  name: term.textContent,
  level: parseInt(term.nextElementSibling.textContent, 10)
}));

for (const button of buttons) {
  button.addEventListener('click', () => {
    skills.sort((a, b) => button.dataset.sort === 'name'
      ? a.name.localeCompare(b.name, 'en')
      : b.level - a.level);
    for (const skill of skills) list.append(skill.term, skill.bar);
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  });
}
