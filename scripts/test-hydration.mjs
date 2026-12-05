// Функциональный тест боевой сборки: гидратация пререндеренного HTML
// настоящим клиентским бандлом + клики, как у пользователя.
import { readFileSync, readdirSync } from 'node:fs';
import { Window } from 'happy-dom';

const html = readFileSync('dist/index.html', 'utf8');
const win = new Window({ url: 'https://legche.online/' });
const doc = win.document;

// глобали браузера для бандла
globalThis.window = win;
globalThis.document = doc;
Object.defineProperty(globalThis, "navigator", { value: win.navigator, configurable: true });
globalThis.localStorage = win.localStorage;
globalThis.location = win.location;
globalThis.HTMLElement = win.HTMLElement;
globalThis.HTMLAnchorElement = win.HTMLAnchorElement;
globalThis.Element = win.Element;
globalThis.Node = win.Node;
globalThis.requestIdleCallback = (cb) => setTimeout(cb, 0);
globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);

doc.write(html);

const errors = [];
win.addEventListener('error', (e) => errors.push('window.error: ' + e.message));
const origError = console.error;
console.error = (...args) => { errors.push('console.error: ' + args.join(' ').slice(0, 200)); };

// импортирую боевой клиентский бандл
const mainJs = readdirSync('dist/assets').find((f) => f.startsWith('main-') && f.endsWith('.js'));
await import('../dist/assets/' + mainJs);
await new Promise((r) => setTimeout(r, 300));

console.error = origError;

const q = (sel) => doc.querySelector(sel);
const qa = (sel) => [...doc.querySelectorAll(sel)];

console.log('=== после гидратации ===');
console.log('ошибок React/окна:', errors.length, errors.slice(0, 3));
console.log('h1:', q('h1')?.textContent?.slice(0, 50));
console.log('карточек витрины:', qa('img').length, 'картинок всего');

// сценарий пользователя: чипс «шарлотка» → кнопка «Хочу легче»
const chip = qa('button').find((b) => b.textContent.trim() === 'шарлотка');
chip.click();
await new Promise((r) => setTimeout(r, 50));
const input = q('input');
console.log('после чипса поле =', JSON.stringify(input.value));

const btn = qa('button').find((b) => b.textContent.trim() === 'Хочу легче');
btn.click();
await new Promise((r) => setTimeout(r, 200));

const bodyText = doc.body.textContent;
console.log('=== после «Хочу легче» ===');
console.log('карточка результата (Классическая/Лёгкая):', bodyText.includes('Классическая') && bodyText.includes('Лёгкая'));
console.log('цифры шарлотки (~230 → 122):', bodyText.includes('~230') && bodyText.includes('122'));
console.log('«в 1,9 раза легче»:', bodyText.includes('в 1,9 раза легче'));
console.log('счётчик «осталось 2 подбора»:', bodyText.includes('осталось 2 подбора'));

// вторая попытка: ввод текстом
input.value = 'жареная картошка';
input.dispatchEvent(new win.Event('input', { bubbles: true }));
await new Promise((r) => setTimeout(r, 50));
btn.click();
await new Promise((r) => setTimeout(r, 200));
const t2 = doc.body.textContent;
console.log('=== вторая попытка: картошка ===');
console.log('цифры картошки (~190 → 60):', t2.includes('~190') && t2.includes('60'));
console.log('«остался 1 подбор»:', t2.includes('остался 1 подбор'));
console.log('итого ошибок за весь прогон:', errors.length);


// TEST: зарегистрированная лёгкая пицца должна отвечать как рецепт, а не как AI-заглушка.
const lastInput = doc.querySelector('input');
const pizzaChip = [...doc.querySelectorAll('button')].find((b) => b.textContent.trim() === 'пицца');
if (!pizzaChip) throw new Error('В подсказках нет пиццы');
pizzaChip.click();
await new Promise(r=>setTimeout(r,50));
if (lastInput.value !== 'пицца') throw new Error('Клик по пицце не заполнил поле');
const pizzaBtn = [...doc.querySelectorAll('button')].find(b=>b.textContent.trim()==='Хочу легче');
pizzaBtn.click();
await new Promise(r=>setTimeout(r,200));
const pizzaText = doc.body.textContent;
if (!pizzaText.includes('~265') || !pizzaText.includes('118.3')) {
  throw new Error('Пицца не показала правильную пару 265 → 118,3');
}
console.log('Пицца: 265 → 118.3, карточка результата:', true);

// V5 regression: two-level hero, glass icons, common section grid and non-breaking words.
const title = q('h1');
if (!title?.querySelector('.legche-hero-title-main') || !title.querySelector('.legche-hero-title-sub')) {
  throw new Error('В первом экране не найдены два уровня заголовка');
}
if (title.querySelector('.legche-hero-title-sub').textContent.trim() !==
    'Даже если любите блины, пирожки и\u00a0сладкое') {
  throw new Error('Текст второго предложения заголовка изменился');
}
const featureIcons = qa('.legche-3d-icon');
if (featureIcons.length !== 4 || featureIcons.some((node) => !node.querySelector('svg'))) {
  throw new Error('Четыре стеклянные иконки в блоке возможностей не найдены');
}
const dietHeading = qa('h2').find((h) => h.textContent.includes('Сколько раз вы уже начинали'));
const founderHeading = qa('h2').find((h) => h.textContent.includes('Я знаю, каково это'));
if (!dietHeading?.textContent.includes('с\u00a0понедельника') ||
    !founderHeading?.textContent.includes('и\u00a0при\u00a0этом')) {
  throw new Error('Висячие предлоги не исправлены');
}
const widthElements = [dietHeading.closest('section'), q('#pricing'), qa('section').find((section) => section.querySelector('.legche-last-cta'))];
if (widthElements.some((section) => !section?.classList.contains('max-w-6xl'))) {
  throw new Error('Большие блоки не выровнены по общей сетке');
}
if (qa('footer a[href="/oferta"]').length !== 1 ||
    qa('footer a[href="/privacy"]').length !== 1) {
  throw new Error('Проверка ссылок юридического подвала не пройдена');
}
console.log('V5: два уровня заголовка, 4 стеклянные иконки, неразрывные предлоги, общая сетка и юридические ссылки: OK');
