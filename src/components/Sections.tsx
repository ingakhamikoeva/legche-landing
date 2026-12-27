import { useEffect, useState, type ReactNode } from 'react';
import { LIGHT_RECIPES, timesLighter } from '../lib/landing-catalog';
import { APP_URL, registerUrl } from '../lib/guest';
import { reachGoal, GOALS, initMetrika } from '../lib/analytics';
import LightSearch from './LightSearch';
import ingaPhoto from '../assets/inga.webp';
import ButterflyMark from './ButterflyMark';
import { recipePhoto } from '../lib/photos';
import { IconVk, IconTelegram, IconYoutube, IconMax } from './Icons';
import GlassFeatureIcon, { type FeatureIconName } from './GlassFeatureIcon';

/* Переходы к регистрации оставляем прежними: UTM и цель Метрики фиксируются
   тем же способом, что в согласованном лендинге. */
function TrialLink({ place, children, className = '' }: {
  place: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={`${APP_URL}/register`}
      onClick={(event) => {
        event.currentTarget.href = registerUrl();
        reachGoal(GOALS.CTA_TRIAL, { place });
      }}
      className={`legche-btn-primary inline-flex items-center justify-center px-7 py-3.5 text-center font-semibold text-white ${className}`}
    >
      {children}
    </a>
  );
}

/* Шапка: только одна фирменная бабочка. Два изображения в hero больше не повторяются. */
export function Header() {
  return (
    <header className="legche-site-header mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-7">
      <a href="/" onClick={() => reachGoal(GOALS.NAV_CLICK, { place: 'header', target: 'home' })} className="legche-site-logo flex items-center gap-2">
        <ButterflyMark size="logo" />
        <span className="legche-site-logotype w-fit leading-none">
          <span className="hidden w-full justify-between text-[13px] font-medium leading-tight text-ink-soft sm:flex">
            <span>Снизить</span><span>вес</span>
          </span>
          <span className="block text-2xl font-bold uppercase leading-none tracking-wide text-bordeaux">Легче</span>
          <span className="hidden w-full justify-between text-[13px] font-medium leading-tight text-ink-soft sm:flex">
            <span>чем</span><span>кажется</span>
          </span>
        </span>
      </a>
      <div className="flex items-center gap-2">
        <a
          href={APP_URL}
          onClick={() => reachGoal(GOALS.LOGIN_CLICK, { place: 'header' })}
          className="legche-login rounded-xl px-3 py-2 font-medium text-ink-soft transition-colors hover:text-orange"
        >
          Войти
        </a>
        <TrialLink place="header" className="legche-header-cta px-4 py-2">
          Начать бесплатно
        </TrialLink>
      </div>
    </header>
  );
}

/* Первый экран: ценность метода -> доказательство прямо на любимом блюде. */
export function Hero() {
  return (
    <section className="legche-hero mx-auto w-full max-w-6xl px-5 pb-12 pt-9 sm:px-7 sm:pb-15 sm:pt-14">
      <div className="legche-hero-head">
        <h1 className="legche-hero-title font-display text-bordeaux">
          <span className="legche-hero-title-main">Худейте без отказа от любимой еды</span>
          <span className="legche-hero-title-sub">Даже если любите блины, пирожки и&nbsp;сладкое</span>
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          Хватит делить еду на «можно» и «нельзя». Метод «Лёгкая замена» помогает снижать
          калорийность привычного рациона, продолжая есть вкусно.
        </p>
      </div>
      <div className="legche-hero-search mt-8">
        <p className="mb-3 text-base font-semibold text-ink sm:text-lg">Проверим на вашем любимом блюде?</p>
        <LightSearch />
        <p className="mt-4 text-sm text-ink-soft">7 дней бесплатно. Без банковской карты.</p>
      </div>
    </section>
  );
}

/* Витрина: только действительно доступные в поисковой базе примеры. */
const SHOWCASE: { display: string; alias: string }[] = [
  { display: 'Шоколадный пирог с вишней', alias: 'шоколадный кекс' },
  { display: 'Жареная картошка', alias: 'жареная картошка' },
  { display: 'Шарлотка', alias: 'шарлотка' },
  { display: 'Блины', alias: 'блины' },
];

export function Showcase() {
  const cards = SHOWCASE
    .map(({ display, alias }) => {
      const recipe = LIGHT_RECIPES.find((entry) => entry.aliases.includes(alias));
      return recipe ? { display, recipe } : null;
    })
    .filter((card): card is NonNullable<typeof card> => card !== null);

  return (
    <section className="legche-showcase mx-auto w-full max-w-6xl px-5 py-12 sm:px-7">
      <h2 className="font-display text-3xl font-bold text-bordeaux sm:text-4xl">Любимое — в&nbsp;лёгкой версии</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map(({ display, recipe }) => (
          <div key={display} className="legche-glass-card rounded-3xl border border-line bg-card p-4">
            {recipePhoto(recipe.recipeId) ? (
              <img
                src={recipePhoto(recipe.recipeId)!}
                alt={display}
                width={900}
                height={600}
                loading="lazy"
                className="mb-3 h-28 w-full rounded-2xl object-cover sm:h-32"
              />
            ) : (
              <div className="mb-3 flex h-28 items-center justify-center rounded-2xl bg-orange-mist text-center text-sm text-orange-deep">
                фото скоро
              </div>
            )}
            <p className="font-display font-bold leading-snug text-bordeaux">{display}</p>
            <p className="mt-1 text-sm text-ink-soft">
              ~{recipe.classicKcal} → <span className="font-semibold text-leaf">{recipe.lightKcal} ккал</span>
            </p>
            <p className="mt-1 text-xs text-ink-soft">{timesLighter(recipe.classicKcal, recipe.lightKcal)}</p>
          </div>
        ))}
      </div>
      <div className="legche-glass-card legche-sales-card mt-7 rounded-3xl border border-line p-6 sm:p-8">
        <div className="legche-sales-copy">
          <h2 className="font-display text-2xl font-bold leading-tight text-bordeaux sm:text-3xl">
            Любимые блюда остаются. Лишние килограммы уходят.
          </h2>
          <p className="mt-4 leading-relaxed">
            Это только несколько примеров. А что, если так изменить не отдельные рецепты,
            а всё своё питание?
          </p>
          <p className="mt-3 leading-relaxed">
            Для этого я создала <strong>legche.online</strong> — веб-приложение для снижения веса
            по методу «Лёгкая замена».
          </p>
          <p className="mt-3 leading-relaxed">
            Внутри — вкусные рецепты, короткие уроки, дневник питания, анализ рациона
            и персональная поддержка ИИ-помощника. Всё, чтобы вам было проще двигаться
            к цели каждый день.
          </p>
        </div>
        <div className="mt-5 flex flex-col items-start gap-2">
          <TrialLink place="showcase" className="w-full sm:w-auto">Попробовать 7 дней бесплатно</TrialLink>
          <p className="text-sm text-ink-soft">7 дней бесплатно. Без банковской карты.</p>
        </div>
      </div>
    </section>
  );
}

/* Эмоциональное узнавание без стыда или обещаний чудес. */
export function WhyDietsFail() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-7">
      <h2 className="font-display text-3xl font-bold leading-tight text-bordeaux sm:text-4xl">
        Сколько раз вы уже начинали худеть с&nbsp;понедельника?
      </h2>
      <div className="legche-glass-card mt-6 rounded-3xl border border-line p-6 sm:p-8">
        <p className="leading-relaxed">
          Сначала всё отлично. Вы убираете мучное и сладкое, отказываетесь от любимых
          блюд, считаете калории.
        </p>
        <p className="mt-3 leading-relaxed">
          Потом день рождения. Отпуск. Стресс на работе. Или просто ужасно хочется пирожок.
        </p>
        <p className="mt-3 text-lg font-semibold leading-relaxed text-bordeaux">
          И — срыв. Нужно начинать заново. С понедельника, конечно.
        </p>
        <p className="mt-6 text-xl font-bold text-orange-deep">
          А что, если больше не придётся начинать заново?
        </p>
        <p className="mt-3 leading-relaxed">
          Метод «Лёгкая замена» не требует идеального питания. Он учит менять привычные
          блюда, выбирать подходящие порции и постепенно выстраивать рацион, с которым
          можно жить годами.
        </p>
        <p className="mt-4 font-semibold text-bordeaux">
          Потому что снижение веса не должно мешать нормальной жизни.
        </p>
      </div>
    </section>
  );
}

const METHOD = [
  {
    no: '01',
    title: 'Ешьте то, что любите.',
    text: 'Блины, домашняя выпечка, картошка, котлеты — не обязательно вычёркивать любимые блюда. Учитесь готовить и сочетать продукты так, чтобы снижать калорийность рациона.',
  },
  {
    no: '02',
    title: 'Понимайте, что происходит с вашим питанием.',
    text: 'Ведите дневник, получайте анализ рациона и рекомендации ИИ-помощника. Без необходимости разбираться во всех тонкостях нутрициологии.',
  },
  {
    no: '03',
    title: 'Не просто похудейте. Научитесь сохранять вес.',
    text: 'Метод включает три этапа: снижение, фиксацию и сохранение. Ведь какой смысл худеть, если потом всё начинается сначала?',
  },
];

export function Method() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-7">
      <h2 className="font-display text-3xl font-bold text-bordeaux sm:text-4xl">Не новая диета. Новый способ питаться.</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {METHOD.map((item) => (
          <article key={item.no} className="legche-glass-card rounded-3xl border border-line p-6">
            <span className="text-sm font-bold tracking-widest text-orange-deep">{item.no}</span>
            <h3 className="mt-3 text-xl font-bold leading-snug text-bordeaux">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const FEATURES: { icon: FeatureIconName; title: string; description: string }[] = [
  { icon: 'plate', title: 'Не знаете, что приготовить?', description: 'Выбирайте из рецептов.' },
  { icon: 'diary', title: 'Не уверены, правильно ли питаетесь?', description: 'Посмотрите анализ рациона.' },
  { icon: 'chat', title: 'Возник вопрос?', description: 'Спросите ИИ-помощника.' },
  { icon: 'headphones', title: 'Не хватает мотивации?', description: 'Откройте аудиопрактику или посмотрите, какой путь уже пройден.' },
];

export function WhatsInside() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-7">
      <h2 className="font-display text-3xl font-bold leading-tight text-bordeaux sm:text-4xl">
        Legche.online — ваш помощник в&nbsp;похудении. Каждый день, когда он нужен.
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {FEATURES.map(({ icon, title, description }) => (
          <article key={title} className="legche-glass-card flex gap-4 rounded-3xl border border-line p-6">
            <GlassFeatureIcon name={icon} />
            <div>
              <h3 className="font-semibold text-bordeaux">{title}</h3>
              <p className="mt-2 text-ink-soft">{description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-lg text-ink-soft">
        Всё в одном приложении — прямо в телефоне, без сложных программ питания и бесконечных таблиц.
      </p>
    </section>
  );
}

export function AboutFounder() {
  return (
    <section className="legche-story-section py-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-7 px-5 sm:grid-cols-[250px_1fr] sm:px-7 lg:gap-9">
        <img
          src={ingaPhoto}
          alt="Инга, нутрициолог и разработчик метода «Лёгкая замена»"
          width={600}
          height={720}
          loading="lazy"
          className="legche-portrait aspect-[5/6] w-full rounded-3xl object-cover object-top sm:aspect-auto sm:h-80"
        />
        <div className="legche-glass-card rounded-3xl border border-line p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold leading-tight text-bordeaux sm:text-3xl">
            Я знаю, каково это — хотеть похудеть и&nbsp;при&nbsp;этом любить вкусно поесть.
          </h2>
          <p className="mt-4 leading-relaxed">Меня зовут Инга. Я нутрициолог и специалист по снижению веса.</p>
          <p className="mt-3 leading-relaxed">
            Мой личный опыт — минус 17 кг. И я прекрасно знаю, что похудение — это не только про цифры на весах.
          </p>
          <p className="mt-3 leading-relaxed">
            Это про привычки, удовольствие от еды и возможность жить обычной жизнью,
            не думая постоянно о диете.
          </p>
          <p className="mt-3 leading-relaxed">
            Поэтому я разработала метод «Лёгкая замена», а затем создала приложение,
            которое помогает применять его каждый день.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl scroll-mt-12 px-5 py-12 sm:px-7">
      <h2 className="font-display text-3xl font-bold text-bordeaux sm:text-4xl">7 дней бесплатно. А дальше — решать вам!</h2>
      <p className="mt-4 leading-relaxed">
        Попробуйте legche.online в деле: ведите дневник питания, получайте рекомендации
        ИИ-помощника, изучайте рецепты и полезные материалы.
      </p>
      <p className="mt-3 font-semibold text-orange-deep">7 дней бесплатно. Без банковской карты.</p>
      <p className="mt-3 leading-relaxed">Если вам понравится, продлите доступ на удобный срок.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <article className="legche-glass-card legche-featured-plan rounded-3xl border-2 border-orange p-6 sm:p-7">
          <p className="text-sm font-semibold text-orange-deep">Выгоднее на год</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-bordeaux">Год — 6 990 ₽</h3>
          <p className="mt-2 text-lg font-semibold text-bordeaux">Всего ≈ 583 ₽ в месяц</p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Экономия 10 890 ₽ по сравнению с ежемесячной оплатой. Целый год, чтобы изменить
            пищевые привычки, снизить вес и научиться сохранять результат.
          </p>
        </article>
        <article className="legche-glass-card rounded-3xl border border-line p-6 sm:p-7">
          <p className="text-sm font-semibold text-ink-soft">Оплата помесячно</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-bordeaux">Месяц — 1 490 ₽</h3>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Все возможности приложения на 30 дней. Продлевайте, когда захотите.
          </p>
        </article>
      </div>
      <div className="legche-glass-card legche-offer-note mt-5 rounded-3xl border border-line p-6">
        <p className="font-semibold text-bordeaux">Специальное предложение для первых 100 подписчиков</p>
        <p className="mt-2 text-xl font-bold text-orange-deep">990 ₽/мес. или 4 990 ₽/год.</p>
        <p className="mt-2 leading-relaxed text-ink-soft">
          Закрепите за собой стартовую цену и пользуйтесь приложением на особых условиях!
        </p>
      </div>
      <div className="mt-6 flex flex-col items-start gap-2">
        <TrialLink place="pricing" className="w-full text-lg sm:w-auto">Начать 7 дней бесплатно</TrialLink>
        <p className="text-sm text-ink-soft">7 дней бесплатно. Без банковской карты.</p>
      </div>
    </section>
  );
}

export function FinalAsk() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-7">
      <div className="legche-glass-card legche-last-cta rounded-3xl border border-line p-7 sm:p-10">
        <h2 className="font-display text-3xl font-bold leading-tight text-bordeaux sm:text-4xl">
          Дайте себе 7 дней. Не для очередной диеты — для нового подхода к&nbsp;еде.
        </h2>
        <p className="mt-4 leading-relaxed">
          За это время вы сможете познакомиться с методом, попробовать вести дневник,
          изучить рецепты, задать вопросы ИИ-помощнику и понять, подходит ли вам такой формат.
        </p>
        <p className="mt-4 text-lg font-bold text-bordeaux">0 ₽ за первые 7 дней</p>
        <div className="mt-5 flex flex-col items-start gap-2">
          <TrialLink place="final" className="w-full text-lg sm:w-auto">Начать бесплатно</TrialLink>
          <p className="text-sm text-ink-soft">7 дней бесплатно. Без банковской карты.</p>
        </div>
        <p className="mt-5 text-ink-soft">Попробуйте. Возможно, худеть действительно легче, чем вам казалось.</p>
      </div>
    </section>
  );
}

/* ---------- Подвал ---------- */
export function Footer() {
  return (
    <footer className="legche-footer mt-8 border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-5 py-8 text-sm text-ink-soft">
        <p className="text-base font-semibold text-bordeaux">Снизить вес — легче, чем кажется.</p>
        {/* Соцсети Инги (правка 05.07) — тихой строкой, чтобы не спорить с CTA */}
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="https://vk.com/club239899185" target="_blank" rel="noopener noreferrer"
             aria-label="ВКонтакте"
             onClick={() => reachGoal(GOALS.SOCIAL_CLICK, { network: 'vk', place: 'footer' })}
             className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-mist text-orange-deep transition-colors hover:bg-orange hover:text-white">
            <IconVk className="h-5 w-5" />
          </a>
          <a href="https://t.me/hudeemsvarenjem" target="_blank" rel="noopener noreferrer"
             aria-label="Telegram"
             onClick={() => reachGoal(GOALS.SOCIAL_CLICK, { network: 'telegram', place: 'footer' })}
             className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-mist text-orange-deep transition-colors hover:bg-orange hover:text-white">
            <IconTelegram className="h-5 w-5" />
          </a>
          <a href="https://www.youtube.com/@legche_online" target="_blank" rel="noopener noreferrer"
             aria-label="YouTube"
             onClick={() => reachGoal(GOALS.SOCIAL_CLICK, { network: 'youtube', place: 'footer' })}
             className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-mist text-orange-deep transition-colors hover:bg-orange hover:text-white">
            <IconYoutube className="h-5 w-5" />
          </a>
          <a href="https://max.ru/se13278182_biz" target="_blank" rel="noopener noreferrer"
             aria-label="MAX"
             onClick={() => reachGoal(GOALS.SOCIAL_CLICK, { network: 'max', place: 'footer' })}
             className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-mist text-orange-deep transition-colors hover:bg-orange hover:text-white">
            <IconMax className="h-5 w-5" />
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <a href="/oferta" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'offer', place: 'footer' })} className="hover:text-orange">Публичная оферта</a>
          <a href="/user-agreement.html" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'user_agreement', place: 'footer' })} className="hover:text-orange">Пользовательское соглашение</a>
          <a href="/privacy" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'privacy', place: 'footer' })} className="hover:text-orange">Политика обработки персональных данных</a>
          <a href="/consent-personal-data.html" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'personal_data', place: 'footer' })} className="hover:text-orange">Согласие на обработку персональных данных</a>
          <a href="/consent-marketing" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'marketing', place: 'footer' })} className="hover:text-orange">Согласие на рекламную рассылку</a>
        </div>

        {/* Реквизиты и условия оплаты — требование Робокассы к подвалу сайта.
            Все формулировки взяты из оферты (разделы 4, 5, 6, 7), редакция
            от 1 сентября 2026. Менять здесь — только вместе с офертой. */}
        <div className="mt-8 border-t border-line pt-6">
          <p className="font-semibold text-ink">Реквизиты</p>
          <p className="mt-2">Самозанятый Хамикоева Инга Сергеевна · ИНН 143304020228</p>
          <p>г. Берёзовский, Свердловская область</p>
          <p className="mt-1">
            <a href="mailto:support@legche.online" onClick={() => reachGoal(GOALS.CONTACT_CLICK, { channel: 'email', place: 'footer' })} className="hover:text-orange">support@legche.online</a>
            {" · "}
            <a href="tel:+79933492106" onClick={() => reachGoal(GOALS.CONTACT_CLICK, { channel: 'phone', place: 'footer' })} className="hover:text-orange">+7 993 349-21-06</a>
          </p>
        </div>

        <div className="mt-6">
          <p className="font-semibold text-ink">Оплата и подписка</p>
          <p className="mt-2">
            Подписка — 990 ₽ в месяц или 4 990 ₽ в год для первых 100 подписчиц,
            далее 1 490 ₽ в месяц и 6 990 ₽ в год. Индивидуальная консультация — 7 000 ₽.
            НДС не облагается: применяется налог на профессиональный доход.
          </p>
          <p className="mt-2">
            Пробный период — 7 дней бесплатно. Данные карты не требуются,
            автосписаний в пробном периоде нет.
          </p>
          <p className="mt-2">
            После первой оплаты подписка продлевается автоматически: раз в месяц
            или раз в год в зависимости от тарифа, на сумму выбранного тарифа.
            Согласие на автосписание даётся отдельно при первой оплате, до её
            подтверждения. О предстоящем списании приходит письмо за 3 дня.
          </p>
          <p className="mt-2">
            Отменить автопродление можно в любой момент в личном кабинете,
            раздел «Профиль». Доступ сохраняется до конца оплаченного периода.
          </p>
          <p className="mt-2">
            Доступ к приложению открывается сразу после оплаты и действует
            в течение оплаченного периода. Возврат — за неиспользованные полные
            дни, по заявлению на support@legche.online; рассмотрение до 10 рабочих
            дней. Чек направляется на почту в соответствии с 422-ФЗ.
          </p>
          <p className="mt-2">
            Оплата принимается через платёжный сервис «Робокасса». Данные карты
            вводятся на стороне платёжного сервиса и нам не передаются.
          </p>
        </div>

        <p className="mt-8">© {new Date().getFullYear()} Легче · legche.online</p>
      </div>
    </footer>
  );
}

/* ---------- Кука-баннер (Метрика) ---------- */
const CONSENT_KEY = 'legche_cookie_ok';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ok = false;
    try { ok = localStorage.getItem(CONSENT_KEY) === '1'; } catch { /* ignore */ }
    if (ok) initMetrika();
    else setVisible(true);
  }, []);

  if (!visible) return null;
  return (
    <div className="legche-cookie fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card p-4 shadow-lg">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-soft">
          Мы используем cookie для работы сайта и Яндекс.Метрики.{' '}
          <a href="/privacy" onClick={() => reachGoal(GOALS.LEGAL_CLICK, { document: 'privacy', place: 'cookie_banner' })} className="underline hover:text-orange">Подробнее</a>
        </p>
        <button
          onClick={() => {
            try { localStorage.setItem(CONSENT_KEY, '1'); } catch { /* ignore */ }
            initMetrika();
            reachGoal(GOALS.COOKIE_ACCEPT, { place: 'cookie_banner' });
            setVisible(false);
          }}
          className="shrink-0 rounded-xl bg-orange px-5 py-2 font-medium text-white hover:bg-orange-deep"
        >
          Хорошо
        </button>
      </div>
    </div>
  );
}
