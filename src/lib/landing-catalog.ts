// Публичные карточки из каталога приложения. Обновляются командой синхронизации.
export interface LightRecipeEntry {
  recipeId:string; name:string; subtitle:string; aliases:string[]; lightKcal:number;
  classicKcal?:number; portionMl?:number; cover?:string;
}
export const CATALOG: LightRecipeEntry[] = [
  {
    "recipeId": "mimosa-surprise",
    "name": "Мимоза с сюрпризом",
    "subtitle": "Новогодний маскарад",
    "aliases": [
      "мимоза",
      "мимозу",
      "мимозы",
      "салат мимоза",
      "мимоза с сюрпризом",
      "новогодний маскарад",
      "Мимоза с сюрпризом"
    ],
    "lightKcal": 74.3,
    "cover": "/recipe-covers/mimosa-surprise-85b703dff2743e49.jpg"
  },
  {
    "recipeId": "oatmeal-plain",
    "name": "Запаренная овсянка",
    "subtitle": "Как снизить калорийность каши в 2 раза?",
    "aliases": [
      "овсянка",
      "каша",
      "геркулес",
      "овсяная каша",
      "запаренная овсянка",
      "Запаренная овсянка"
    ],
    "lightKcal": 58.7,
    "classicKcal": 130,
    "cover": "/recipe-covers/oatmeal-plain-a54a7092848c725a.jpg"
  },
  {
    "recipeId": "oatmeal",
    "name": "Овсянка с творогом и яблоками",
    "subtitle": "Нежное утро",
    "aliases": [
      "нежное утро",
      "овсянка с творогом",
      "овсянка с творогом и яблоками",
      "овсянка с вареньем",
      "Овсянка с творогом и яблоками",
      "Овсянка с творогом и яблоками «Нежное утро»"
    ],
    "lightKcal": 50.8,
    "classicKcal": 130,
    "cover": "/recipe-covers/oatmeal-3033fd15e70f3c21.jpg"
  },
  {
    "recipeId": "pate",
    "name": "Печёночный паштет",
    "subtitle": "Железная леди",
    "aliases": [
      "паштет",
      "печёночный паштет",
      "печеночный паштет",
      "намазка",
      "печень",
      "железная леди",
      "Печёночный паштет"
    ],
    "lightKcal": 109.7,
    "classicKcal": 300,
    "cover": "/recipe-covers/pate-c3120373ed0591b0.jpg"
  },
  {
    "recipeId": "zucchini",
    "name": "Оладьи из кабачков",
    "subtitle": "Золотые зайчики",
    "aliases": [
      "оладьи из кабачков",
      "кабачковые оладьи",
      "кабачки",
      "оладьи",
      "золотые зайчики",
      "Оладьи из кабачков"
    ],
    "lightKcal": 83.2,
    "classicKcal": 140,
    "cover": "/recipe-covers/zucchini-c204b6d3c72ebf67.jpg"
  },
  {
    "recipeId": "bliny",
    "name": "Блины",
    "subtitle": "Солнце на тарелке",
    "aliases": [
      "блины",
      "блинчики",
      "блин",
      "солнце на тарелке",
      "Блины"
    ],
    "lightKcal": 99,
    "classicKcal": 230
  },
  {
    "recipeId": "varenie",
    "name": "Пектиновое варенье",
    "subtitle": "Вкусное — из любых фруктов и ягод",
    "aliases": [
      "варенье",
      "джем",
      "повидло",
      "конфитюр",
      "Пектиновое варенье"
    ],
    "lightKcal": 40,
    "classicKcal": 250,
    "cover": "/recipe-covers/varenie-13064e3377da505b.jpg"
  },
  {
    "recipeId": "shaurma",
    "name": "Шаурма",
    "subtitle": "Заверните две",
    "aliases": [
      "шаурма",
      "шаверма",
      "ролл",
      "лаваш",
      "заверните две",
      "Шаурма"
    ],
    "lightKcal": 104.2,
    "classicKcal": 250,
    "cover": "/recipe-covers/shaurma-4f3c7eef561506c0.jpg"
  },
  {
    "recipeId": "taco",
    "name": "Тако",
    "subtitle": "Такого я не ожидала",
    "aliases": [
      "тако",
      "такос",
      "мексиканское",
      "Тако"
    ],
    "lightKcal": 80,
    "classicKcal": 220,
    "cover": "/recipe-covers/taco-9aa7a0c60500c56e.jpg"
  },
  {
    "recipeId": "pirozhki",
    "name": "Пирожки",
    "subtitle": "Как настоящие",
    "aliases": [
      "пирожки",
      "пирожок",
      "как настоящие",
      "Пирожки",
      "пирожки с мясом"
    ],
    "lightKcal": 113.2,
    "classicKcal": 290,
    "cover": "/recipe-covers/pirozhki-658800e32ff34f46.jpg"
  },
  {
    "recipeId": "nezhnost",
    "name": "Шоколадный пирог",
    "subtitle": "Нежность",
    "aliases": [
      "шоколад",
      "какао",
      "шоколадный пирог",
      "шоколадный кекс",
      "брауни",
      "торт",
      "кекс",
      "шоколадка",
      "конфеты",
      "нежность",
      "Шоколадный пирог"
    ],
    "lightKcal": 95,
    "classicKcal": 370
  },
  {
    "recipeId": "nevesimost",
    "name": "Меренговый рулет",
    "subtitle": "Невесомость",
    "aliases": [
      "безе",
      "меренга",
      "меренговый рулет",
      "невесомость",
      "Меренговый рулет"
    ],
    "lightKcal": 56,
    "classicKcal": 300,
    "cover": "/recipe-covers/nevesimost-bbe01d3054e9afe4.jpg"
  },
  {
    "recipeId": "oblaka",
    "name": "Яблочное суфле",
    "subtitle": "Яблочные облака",
    "aliases": [
      "суфле",
      "зефир",
      "яблочные облака",
      "яблочное суфле",
      "Яблочное суфле"
    ],
    "lightKcal": 40.2,
    "classicKcal": 300,
    "cover": "/recipe-covers/oblaka-1dbe7bbd74423790.jpg"
  },
  {
    "recipeId": "slivovoe",
    "name": "Сливовое варенье",
    "subtitle": "Пектиновое — из любых ягод",
    "aliases": [
      "сливовое варенье",
      "сливы",
      "варенье",
      "Сливовое варенье"
    ],
    "lightKcal": 40,
    "classicKcal": 250,
    "cover": "/recipe-covers/slivovoe-4d1b6ba819251fc1.jpg"
  },
  {
    "recipeId": "grusha",
    "name": "Грушевый пирог",
    "subtitle": "за 10 минут в микроволновке",
    "aliases": [
      "грушевый пирог",
      "пирог с грушей",
      "пирог",
      "фруктовый пирог",
      "Грушевый пирог"
    ],
    "lightKcal": 117,
    "classicKcal": 300,
    "cover": "/recipe-covers/grusha-77383932b2987efb.jpg"
  },
  {
    "recipeId": "milfey",
    "name": "Яблочный мильфей",
    "subtitle": "Слоёный яблочный пирог",
    "aliases": [
      "мильфей",
      "наполеон",
      "слоёный десерт",
      "слоеный десерт",
      "Яблочный мильфей"
    ],
    "lightKcal": 68,
    "classicKcal": 230,
    "cover": "/recipe-covers/milfey-e98a26548ec3d0fc.jpg"
  },
  {
    "recipeId": "morozhenoe",
    "name": "Ягодное мороженое",
    "subtitle": "Ягодный бриз",
    "aliases": [
      "мороженое",
      "пломбир",
      "сорбет",
      "эскимо",
      "ягодный бриз",
      "Ягодное мороженое"
    ],
    "lightKcal": 60,
    "classicKcal": 230,
    "cover": "/recipe-covers/morozhenoe-8671574bf03a3bef.jpg"
  },
  {
    "recipeId": "maffiny",
    "name": "Маффины",
    "subtitle": "Мягкая посадка",
    "aliases": [
      "маффины",
      "маффин",
      "кексы",
      "капкейки",
      "мягкая посадка",
      "Маффины"
    ],
    "lightKcal": 124.6,
    "classicKcal": 380,
    "cover": "/recipe-covers/maffiny-16e27c77d3a23fc8.jpg"
  },
  {
    "recipeId": "sharlotka",
    "name": "Шарлотка",
    "subtitle": "Бабушкина тайна",
    "aliases": [
      "шарлотка",
      "яблочный пирог",
      "пирог с яблоками",
      "бабушкина тайна",
      "Шарлотка"
    ],
    "lightKcal": 122,
    "classicKcal": 230
  },
  {
    "recipeId": "okroshka",
    "name": "Окрошка",
    "subtitle": "Лёгкая версия холодного супа",
    "aliases": [
      "окрошка",
      "Окрошка"
    ],
    "lightKcal": 42,
    "classicKcal": 100,
    "cover": "/recipe-covers/okroshka-49b1d4f4a7853a4c.jpg"
  },
  {
    "recipeId": "curd-galette",
    "name": "Творожная галета с фруктами и ягодами",
    "subtitle": "Идеальный перекус",
    "aliases": [
      "галета",
      "творожная галета",
      "галета с фруктами",
      "галета с ягодами",
      "идеальный перекус",
      "Творожная галета с фруктами и ягодами",
      "Творожная галета с фруктами и ягодами «Идеальный перекус»"
    ],
    "lightKcal": 122,
    "classicKcal": 300,
    "cover": "/recipe-covers/curd-galette-0aa8b8c673b503bc.jpg"
  },
  {
    "recipeId": "apple-roll",
    "name": "Яблочный рулет",
    "subtitle": "Ароматный",
    "aliases": [
      "яблочный рулет",
      "рулет с яблоками",
      "ароматный",
      "Яблочный рулет",
      "Яблочный рулет «Ароматный»"
    ],
    "lightKcal": 83,
    "classicKcal": 240,
    "cover": "/recipe-covers/apple-roll-4e76b6d42eedba7a.jpg"
  },
  {
    "recipeId": "pumpkin-soup",
    "name": "Тыквенный суп",
    "subtitle": "Осенний",
    "aliases": [
      "тыквенный суп",
      "суп из тыквы",
      "тыквенный суп пюре",
      "осенний",
      "Тыквенный суп",
      "Тыквенный суп «Осенний»"
    ],
    "lightKcal": 43,
    "classicKcal": 90,
    "cover": "/recipe-covers/pumpkin-soup-615b2f3654e99f7c.jpg"
  },
  {
    "recipeId": "kefir-chicken",
    "name": "Куриная грудка в кефире",
    "subtitle": "По-быстрому",
    "aliases": [
      "куриная грудка в кефире",
      "курица в кефире",
      "грудка в кефире",
      "свиная отбивная",
      "по быстрому",
      "Куриная грудка в кефире",
      "Куриная грудка в кефире «По-быстрому»"
    ],
    "lightKcal": 132,
    "classicKcal": 230,
    "cover": "/recipe-covers/kefir-chicken-d4d8681580e78dfa.png"
  },
  {
    "recipeId": "turkey-cutlets",
    "name": "Котлеты из индейки",
    "subtitle": "Для стройной талии",
    "aliases": [
      "котлеты",
      "котлета",
      "биточки",
      "Котлеты из индейки"
    ],
    "lightKcal": 136,
    "classicKcal": 250
  },
  {
    "recipeId": "fried-potatoes-mushrooms",
    "name": "Жареная картошка с грибами",
    "subtitle": "Для снижения веса",
    "aliases": [
      "жареная картошка",
      "картошка жареная",
      "картошка с грибами",
      "Жареная картошка с грибами"
    ],
    "lightKcal": 60,
    "classicKcal": 190
  },
  {
    "recipeId": "pizza",
    "name": "Пицца «Я худею»",
    "subtitle": "Лёгкая версия для красивой фигуры",
    "aliases": [
      "пицца",
      "Пицца «Я худею»",
      "пиццу",
      "пиццей"
    ],
    "lightKcal": 118.3,
    "classicKcal": 265
  },
  {
    "recipeId": "cabbage-pie",
    "name": "Заливной пирог с капустой",
    "subtitle": "По-домашнему",
    "aliases": [
      "заливной пирог с капустой",
      "пирог с капустой",
      "капустный пирог",
      "Заливной пирог с капустой",
      "Заливной пирог с капустой «По-домашнему»"
    ],
    "lightKcal": 114,
    "classicKcal": 215,
    "cover": "/recipe-covers/cabbage-pie-8fc350ab13e76d07.png"
  },
  {
    "recipeId": "cappuccino",
    "name": "Протеиновый капучино",
    "subtitle": "12 г белка в порции — сытость, а не пустые калории",
    "aliases": [
      "капучино",
      "латте",
      "кофе с молоком",
      "раф",
      "Протеиновый капучино"
    ],
    "lightKcal": 54,
    "classicKcal": 120,
    "portionMl": 250,
    "cover": "/recipe-covers/cappuccino-563010ea0c9efa28.jpg"
  },
  {
    "recipeId": "birds-milk",
    "name": "Торт «Птичье молоко»",
    "subtitle": "Лёгкость бытия",
    "aliases": [
      "птичье молоко",
      "торт птичье молоко",
      "лёгкость бытия",
      "Торт «Птичье молоко»"
    ],
    "lightKcal": 63.2,
    "classicKcal": 400,
    "cover": "/recipe-covers/birds-milk-e0e41a6452be52bf.webp"
  },
  {
    "recipeId": "trifle-mango",
    "name": "Шоколадный трайфл с манго",
    "subtitle": "Сладкая роскошь",
    "aliases": [
      "трайфл",
      "шоколадный трайфл",
      "трайфл с манго",
      "сладкая роскошь",
      "Шоколадный трайфл с манго"
    ],
    "lightKcal": 82,
    "classicKcal": 300,
    "cover": "/recipe-covers/trifle-mango-c23738d7631312c2.webp"
  },
  {
    "recipeId": "julienne",
    "name": "Жюльен из курицы",
    "subtitle": "Сливочная нежность",
    "aliases": [
      "жюльен",
      "жульен",
      "жюльен из курицы",
      "сливочная нежность",
      "Жюльен из курицы"
    ],
    "lightKcal": 118,
    "classicKcal": 200,
    "cover": "/recipe-covers/julienne-1d72570ebfcf7e4e.webp"
  },
  {
    "recipeId": "draniki",
    "name": "Драники картофельные",
    "subtitle": "Хрустящее удовольствие",
    "aliases": [
      "драники",
      "картофельные драники",
      "картофельные оладьи",
      "хрустящее удовольствие",
      "Драники картофельные"
    ],
    "lightKcal": 109,
    "classicKcal": 190,
    "cover": "/recipe-covers/draniki-22da634df2eabfb1.webp"
  },
  {
    "recipeId": "olivier",
    "name": "Оливье «Лёгкий»",
    "subtitle": "Праздник без тяжести",
    "aliases": [
      "оливье",
      "салат оливье",
      "праздник без тяжести",
      "Оливье «Лёгкий»",
      "оливье с курицей"
    ],
    "lightKcal": 76,
    "classicKcal": 190,
    "cover": "/recipe-covers/olivier-8b8b1fcc9424f3ec.webp"
  },
  {
    "recipeId": "borsch",
    "name": "Борщ с индейкой",
    "subtitle": "Вечная классика",
    "aliases": [
      "борщ",
      "борщ с индейкой",
      "вечная классика",
      "Борщ с индейкой",
      "борш"
    ],
    "lightKcal": 35.6,
    "classicKcal": 65,
    "cover": "/recipe-covers/borsch-c79751444029c90e.webp"
  },
  {
    "recipeId": "raffaello",
    "name": "Торт «Рафаэлло» без выпечки",
    "subtitle": "Вместо тысячи слов",
    "aliases": [
      "рафаэлло",
      "рафаелло",
      "рафаэло",
      "рафаело",
      "торт рафаэлло",
      "торт рафаелло",
      "рафаэлло без выпечки",
      "торт рафаэлло без выпечки",
      "торт без выпечки",
      "вместо тысячи слов",
      "raffaello",
      "Торт «Рафаэлло» без выпечки"
    ],
    "lightKcal": 141.8,
    "classicKcal": 360,
    "cover": "/recipe-covers/raffaello-2957f9556ce5823b.jpg"
  },
  {
    "recipeId": "pancho",
    "name": "Торт «Стройный Панчо»",
    "subtitle": "Сладкий соблазн",
    "aliases": [
      "панчо",
      "торт панчо",
      "стройный панчо",
      "сладкий соблазн",
      "Торт «Стройный Панчо»"
    ],
    "lightKcal": 122,
    "classicKcal": 240,
    "cover": "/recipe-covers/pancho-16556bd81c428715.webp"
  },
  {
    "recipeId": "crab-salad",
    "name": "Салат «Крабовый»",
    "subtitle": "Морской бриз",
    "aliases": [
      "крабовый салат",
      "салат крабовый",
      "крабовый",
      "салат с крабовыми палочками",
      "морской бриз",
      "Салат «Крабовый»",
      "крабовый салат с палочками"
    ],
    "lightKcal": 84,
    "classicKcal": 200,
    "cover": "/recipe-covers/crab-salad-699936ba02f59d82.webp"
  },
  {
    "recipeId": "syrniki",
    "name": "Сырники",
    "subtitle": "Ромашковое настроение",
    "aliases": [
      "сырники",
      "сырник",
      "сырника",
      "сырников",
      "сырниками",
      "сырники из творога",
      "творожные сырники",
      "ромашковое настроение",
      "Сырники",
      "сырнички",
      "сырничек",
      "сырники творожные"
    ],
    "lightKcal": 172,
    "cover": "/recipe-covers/syrniki-931a2da179b0931b.jpg"
  },
  {
    "recipeId": "seledka-pod-shuboy",
    "name": "Селёдка под шубой",
    "subtitle": "Шуба на размер меньше",
    "aliases": [
      "селёдка под шубой",
      "сельдь под шубой",
      "шуба",
      "под шубой",
      "селёдка",
      "сельдь",
      "шуба на размер меньше",
      "салат селёдка под шубой",
      "Селёдка под шубой",
      "салат шуба",
      "селедка под шубою",
      "селедку под шубой",
      "сельдь под шубою"
    ],
    "lightKcal": 79.8,
    "cover": "/recipe-covers/seledka-pod-shuboy-f5becb2874e48c9b.jpg"
  },
  {
    "recipeId": "kotlety-sochnye",
    "name": "Котлеты «Сочные»",
    "subtitle": "Секрет нежности",
    "aliases": [
      "сочные котлеты",
      "котлеты сочные",
      "куриные котлеты",
      "котлеты из куриной грудки",
      "рубленые котлеты",
      "рубленые куриные котлеты",
      "секрет нежности",
      "котлеты «сочные»",
      "Котлеты «Сочные»"
    ],
    "lightKcal": 122.7,
    "cover": "/recipe-covers/kotlety-sochnye-a2e98a2b555a7b5d.jpg"
  }
];
export const LIGHT_RECIPES = CATALOG.filter(
  (r): r is LightRecipeEntry & {classicKcal:number} => r.classicKcal !== undefined
);
export interface KnownQueryEntry { aliases:string[]; label:string; classicKcal:number }
export const KNOWN_QUERIES: KnownQueryEntry[] = [
  {
    "aliases": [
      "пельмени",
      "пельмешки",
      "пельмень",
      "пельменей",
      "пельмени с мясом"
    ],
    "label": "пельмени",
    "classicKcal": 275
  },
  {
    "aliases": [
      "картофель фри",
      "фри"
    ],
    "label": "картофель фри",
    "classicKcal": 312
  },
  {
    "aliases": [
      "пюре",
      "картофельное пюре"
    ],
    "label": "пюре с маслом",
    "classicKcal": 110
  },
  {
    "aliases": [
      "макароны",
      "паста",
      "макароны с сыром",
      "спагетти"
    ],
    "label": "паста с сыром",
    "classicKcal": 220
  },
  {
    "aliases": [
      "плов"
    ],
    "label": "плов",
    "classicKcal": 190
  },
  {
    "aliases": [
      "солянка"
    ],
    "label": "солянка",
    "classicKcal": 100
  },
  {
    "aliases": [
      "сырный суп"
    ],
    "label": "сырный суп",
    "classicKcal": 90
  },
  {
    "aliases": [
      "хачапури"
    ],
    "label": "хачапури",
    "classicKcal": 290
  },
  {
    "aliases": [
      "чебуреки",
      "чебурек"
    ],
    "label": "чебуреки",
    "classicKcal": 320
  },
  {
    "aliases": [
      "бургер",
      "гамбургер",
      "чизбургер"
    ],
    "label": "бургер",
    "classicKcal": 260
  },
  {
    "aliases": [
      "чизкейк"
    ],
    "label": "чизкейк",
    "classicKcal": 320
  },
  {
    "aliases": [
      "медовик"
    ],
    "label": "медовик",
    "classicKcal": 400
  },
  {
    "aliases": [
      "тирамису"
    ],
    "label": "тирамису",
    "classicKcal": 300
  },
  {
    "aliases": [
      "печенье"
    ],
    "label": "печенье",
    "classicKcal": 420
  },
  {
    "aliases": [
      "холодец",
      "студень",
      "заливное"
    ],
    "label": "свиной холодец",
    "classicKcal": 250
  },
  {
    "aliases": [
      "вареники"
    ],
    "label": "вареники",
    "classicKcal": 275
  }
];

export interface HopelessEntry {
  aliases: string[];
  answer: string;
}

export const HOPELESS_QUERIES: HopelessEntry[] = [
  { aliases: ['сало'],
    answer: 'Есть вещи, которые легче не становятся — их лучше просто любить издалека 🙂 А если хочется солёного и сытного — попробуйте слабосолёную нежирную рыбу с чёрным хлебом.' },
  { aliases: ['чипсы'],
    answer: 'Чипсы легче не сделать — их лучше просто любить издалека 🙂 А если хочется похрустеть — запечённые пластинки лаваша со специями или хрустящие овощи с творожным соусом.' },
  { aliases: ['майонез'],
    answer: 'Майонез ложками — это любовь, которую лучше не облегчать, а заменить 🙂 Попробуйте густой йогурт с горчицей и лимоном: та же кремовость, в разы легче.' },
];

// --- Поиск ---

export type LightSearchResult =
  | { kind: 'recipes'; entries: LightRecipeEntry[] }
  | { kind: 'known'; entry: KnownQueryEntry }
  | { kind: 'hopeless'; entry: HopelessEntry }
  | { kind: 'unknown' };


function normalize(s:string) {
  return s.normalize('NFC').toLowerCase().replace(/ё/g,'е').replace(/[\u0301'’]/g,'')
    .replace(/[^a-zа-я0-9]+/g,' ').trim();
}

// Ограниченное расстояние редактирования с перестановкой двух соседних букв.
function edits(a:string, b:string, limit:number):number {
  if (Math.abs(a.length-b.length)>limit) return limit+1;
  let previous=Array.from({length:b.length+1},(_,i)=>i);
  let older=previous;
  for(let i=1;i<=a.length;i++) {
    const row=[i];
    let best=i;
    for(let j=1;j<=b.length;j++) {
      let cost=Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+Number(a[i-1]!==b[j-1]));
      if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) cost=Math.min(cost,older[j-2]+1);
      row.push(cost);
      best=Math.min(cost,best);
    }
    if(best>limit) return limit+1;
    older=previous;
    previous=row;
  }
  return previous[b.length];
}

function rank(alias:string, query:string, compact:string) {
  if(!alias) return 0;
  if(alias===query) return 10000;
  const key=alias.replace(/ /g,'');
  if(key.length>=4 && compact===key) return 9500;
  // Короткое слово внутри другого слова не считается совпадением.
  if(alias.length>=3 && (' '+query+' ').includes(' '+alias+' ')) return 5000+alias.length;
  if(key.length===4 && compact.length===4 && key.split('').sort().join('')===compact.split('').sort().join('')
       && edits(key,compact,1)===1) return 7500;
  if(key.length>=5 && compact.length>=4) {
    const limit=key.length>=10 && compact.length>=9 ? 2 : 1;
    const d=edits(key,compact,limit);
    if(d<=limit) return 8000-500*d;
  }
  if(query.length>=4 && (' '+alias+' ').includes(' '+query+' ')) return 3000;
  if(query.length>=4 && (' '+alias).includes(' '+query)) return 2000;
  return 0;
}

type Candidate = {
  result: LightSearchResult;
  names: string[];
  exact?: string[];
};
const index:Candidate[]=[];
for(const r of CATALOG) {
  const subtitle=normalize(r.subtitle);
  const aliases=[...new Set([r.name,...r.aliases].map(normalize))];
  const exact=subtitle ? [subtitle,...aliases.filter(a=>a.endsWith(' '+subtitle))] : [];
  const names=aliases.filter(a=>!exact.includes(a));
  index.push({result:{kind:'recipes',entries:[r]},names,exact});
}
for(const entry of KNOWN_QUERIES) index.push({result:{kind:'known',entry},names:entry.aliases.map(normalize)});
for(const entry of HOPELESS_QUERIES) index.push({result:{kind:'hopeless',entry},names:entry.aliases.map(normalize)});

export function searchLightVersion(raw:string):LightSearchResult {
  const q=normalize(raw).replace(/(^| )оливэ(?= |$)/g,'$1оливье');
  if(q.length<2 || q.length>120) return {kind:'unknown'};
  const compact=q.replace(/ /g,'');
  let best=0;
  let results:LightSearchResult[]=[];
  for(const candidate of index) {
    // Подзаголовки работают только при полном совпадении.
    const score=Math.max(candidate.exact?.includes(q) ? 9000 : 0,
      ...candidate.names.map(a=>rank(a,q,compact)));
    if(!score || score<best) continue;
    if(score>best) { best=score; results=[]; }
    results.push(candidate.result);
  }
  if(!results.length) return {kind:'unknown'};
  // Не угадываем между разными блюдами при одинаково близком написании.
  if(results.length>1 && best<9000) return {kind:'unknown'};
  const recipes=results.flatMap(r=>r.kind==='recipes'?r.entries:[]);
  return recipes.length ? {kind:'recipes',entries:recipes} : results[0];
}
export function timesLighter(classicKcal: number, lightKcal: number): string {
  const ratio = classicKcal / lightKcal;
  const rounded = Math.round(ratio * 10) / 10;
  const str = String(rounded).replace('.', ',');
  return `в ${str} раза легче`;
}

// Подсказки-чипсы на пустом экране
export const SUGGESTED_QUERIES = ['шарлотка', 'шоколад', 'блины', 'мороженое'];
