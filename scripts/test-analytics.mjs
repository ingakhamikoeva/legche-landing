// Проверка событий опубликованной сборки (happy-dom, без отправки данных в Яндекс).
import { readFileSync, readdirSync } from 'node:fs';
import { Window } from 'happy-dom';

const win = new Window({ url: 'https://legche.online/?utm_source=tracking_test' });
const doc = win.document;
globalThis.window = win;
globalThis.document = doc;
Object.defineProperty(globalThis, 'navigator', { value: win.navigator, configurable: true });
globalThis.localStorage = win.localStorage;
globalThis.location = win.location;
globalThis.HTMLElement = win.HTMLElement;
globalThis.HTMLAnchorElement = win.HTMLAnchorElement;
globalThis.Element = win.Element;
globalThis.Node = win.Node;
globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
globalThis.requestIdleCallback = (cb) => setTimeout(cb, 0);

// Запрещаем настоящую навигацию в тесте; обработчики React по-прежнему вызываются.
doc.addEventListener('click', (e) => {
  if (e.target.closest?.('a')) e.preventDefault();
}, true);

const errors = [];
win.addEventListener('error', (e) => errors.push(e.message));
const originalError = console.error;
console.error = (...args) => errors.push(args.join(' ').slice(0, 250));

doc.write(readFileSync('dist/index.html', 'utf8'));
const js = readdirSync('dist/assets').find((f) => /^main-.*\.js$/.test(f));
if (!js) throw new Error('В сборке отсутствует main-*.js');
await import('../dist/assets/' + js);
await new Promise((r) => setTimeout(r, 300));
console.error = originalError;

const click = (node, label) => {
  if (!node) throw new Error('Не найден элемент: ' + label);
  node.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true }));
};
const findButton = (text) => [...doc.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
const findAnchor = (sel) => doc.querySelector(sel);
const YM_ID = 111314472;

// До согласия на cookie счётчик вообще не должен инициализироваться.
if (win.ym) throw new Error('Метрика активировалась до согласия');
click(findButton('Хорошо'), 'согласие cookie');
await new Promise((r) => setTimeout(r, 50));
if (win.localStorage.getItem('legche_cookie_ok') !== '1') throw new Error('Согласие не сохранилось');
const queue = win.ym?.a ?? [];
const queuedGoals = queue.filter((a) => a[1] === 'reachGoal').map((a) => a[2]);
if (!queue.some((a) => a[1] === 'init') || !queuedGoals.includes('cookie_accept')) {
  throw new Error('Цель cookie_accept не поставлена в очередь после согласия');
}

const events = [];
win.ym = (...args) => { if (args[1] === 'reachGoal') events.push({ id: args[0], goal: args[2], params: args[3] ?? {} }); };
const assert = (goal, match = {}) => {
  if (!events.some((e) => e.id === YM_ID && e.goal === goal && Object.entries(match).every(([k, v]) => e.params[k] === v))) {
    throw new Error(`Нет события ${goal} ${JSON.stringify(match)}; получили ${JSON.stringify(events)}`);
  }
};

// Ключевые события поиска и конверсии.
click(findButton('пицца'), 'чипс пицца');
await new Promise((r) => setTimeout(r, 60));
if (doc.querySelector('input')?.value !== 'пицца') {
  throw new Error('Чипс не заполнил поле пицца');
}
click(findButton('Хочу легче'), 'запуск поиска');
await new Promise((r) => setTimeout(r, 140));
assert('chip_click', { chip: 'пицца' });
assert('search_submit', { method: 'button', status: 'processed', result: 'recipes' });
assert('result_recipe');
click(findAnchor('.legche-hero .legche-glass-card a[href*="/register"]'), 'CTA после результата');
assert('cta_trial_click', { place: 'result_recipe' });

// Все CTA, вход и логотип.
for (const place of ['header', 'showcase', 'pricing', 'final']) {
  const selector = ({
    header: '.legche-site-header a[href*="/register"]',
    showcase: '.legche-showcase a[href*="/register"]',
    pricing: '#pricing a[href*="/register"]',
    final: '.legche-last-cta a[href*="/register"]',
  })[place];
  click(findAnchor(selector), `CTA ${place}`);
  assert('cta_trial_click', { place });
}
click(findAnchor('.legche-login'), 'Войти');
assert('login_click', { place: 'header' });
click(findAnchor('.legche-site-logo'), 'логотип');
assert('navigation_click', { target: 'home' });

// Все четыре соцсети.
for (const [label, network] of [['ВКонтакте','vk'],['Telegram','telegram'],['YouTube','youtube'],['MAX','max']]) {
  click(findAnchor(`footer a[aria-label="${label}"]`), label);
  assert('social_click', { network });
}

// Пять юридических документов и контакты.
for (const [path, name] of [
  ['/oferta','offer'], ['/user-agreement.html','user_agreement'], ['/privacy','privacy'],
  ['/consent-personal-data.html','personal_data'], ['/consent-marketing','marketing'],
]) {
  click(findAnchor(`footer a[href="${path}"]`), path);
  assert('legal_click', { document: name, place: 'footer' });
}
click(findAnchor('footer a[href^="mailto:"]'), 'email');
assert('contact_click', { channel: 'email' });
click(findAnchor('footer a[href^="tel:"]'), 'телефон');
assert('contact_click', { channel: 'phone' });

if (errors.length) throw new Error('Ошибки при гидратации: ' + errors.join('; '));
console.log('АНАЛИТИКА: OK');
console.log('Согласие перед Метрикой: OK; cookie_accept: OK');
console.log('Поиск и результат: OK; CTA в 5 местах: OK');
console.log('Вход/логотип: OK; соцсети: 4/4; документы: 5/5; контакты: 2/2');
console.log('Всего проверенных событий reachGoal:', events.length + queuedGoals.length);
win.close();
