// A2 Building Blocks: Interactive Grammar/Word-Order/Tone Drills + Safe A2 Phrase Templates + DUO-Style Scoring Guide
window.SCHRIJVEN_DRILLS = [
  {
    id: "d01", cat: "Порядок слов (Inversie)", catEn: "Word order (Inversion)",
    promptRu: "Выберите правильный порядок слов в повествовательном предложении:",
    promptEn: "Choose the correct word order in a declarative main clause:",
    options: [
      "Morgen ik ga naar de tandarts.",
      "Morgen ga ik naar de tandarts.",
      "Morgen naar de tandarts ik ga."
    ],
    correct: 1,
    explainRu: "В повествовательном главном предложении личная форма глагола обычно занимает 2-ю позицию (1-я позиция может состоять из нескольких слов: Morgen, Volgende week, Op maandag), а подлежащее идёт сразу после глагола (инверсия): Morgen GA IK... Сравните с вопросом: Ga ik morgen?",
    explainEn: "In a declarative main clause, the finite verb normally takes 2nd position (the 1st position can be more than one word: Morgen, Volgende week, Op maandag), with the subject right after the verb (inversion): Morgen GA IK... Compare with a question: Ga ik morgen?"
  },
  {
    id: "d02", cat: "Союзы: want vs omdat", catEn: "Conjunctions: want vs omdat",
    promptRu: "Какое предложение с «omdat» грамматически правильно?",
    promptEn: "Which sentence with 'omdat' is grammatically correct?",
    options: [
      "Ik kan niet komen, omdat ik ben ziek.",
      "Ik kan niet komen, omdat ben ik ziek.",
      "Ik kan niet komen, omdat ik ziek ben."
    ],
    correct: 2,
    explainRu: "В простом придаточном предложении после «omdat» (а также «als», «dat», «of») глагол уходит в конец: ...omdat ik ziek BEN. С «want» порядок остаётся обычным: ...want ik ben ziek.",
    explainEn: "In a simple subordinate clause after 'omdat' (and 'als', 'dat', 'of'), the verb moves to the end: ...omdat ik ziek BEN. With 'want', word order stays normal: ...want ik ben ziek."
  },
  {
    id: "d03", cat: "Союзы: want vs omdat", catEn: "Conjunctions: want vs omdat",
    promptRu: "Выберите самый простой и правильный вариант с «want»:",
    promptEn: "Choose the simplest and most correct option with 'want':",
    options: [
      "Ik wil vrij vragen, want mijn moeder komt op bezoek.",
      "Ik wil vrij vragen, want komt mijn moeder op bezoek.",
      "Ik wil vrij vragen, want mijn moeder op bezoek komt."
    ],
    correct: 0,
    explainRu: "«Want» (потому что) — самый безопасный союз на экзамене A2! После него порядок слов НЕ меняется: want + подлежащее + глагол.",
    explainEn: "'Want' (because) is the safest conjunction on the A2 exam! Word order does NOT change after it: want + subject + verb."
  },
  {
    id: "d04", cat: "Тон письма (Формально / Неформально)", catEn: "Email tone (Formal / Informal)",
    promptRu: "Вы пишете e-mail начальнику (meneer Jansen) или врачу. Какое приветствие НЕЛЬЗЯ использовать?",
    promptEn: "You are writing an email to your boss (meneer Jansen) or a doctor. Which greeting should you NOT use?",
    options: [
      "Beste meneer Jansen,",
      "Geachte meneer Jansen,",
      "Hoi Jansen,"
    ],
    correct: 2,
    explainRu: "«Hoi» пишут только тем, к кому обращаются по имени (Hoi Sanne). Если обращаетесь по фамилии (meneer/mevrouw Jansen), нужны «Beste meneer Jansen,» (надёжный стандарт для A2) или «Geachte meneer Jansen,» (очень официально).",
    explainEn: "'Hoi' is only used with people you address by first name (Hoi Sanne). When addressing someone by surname (meneer/mevrouw Jansen), use 'Beste meneer Jansen,' (safe A2 standard) or 'Geachte meneer Jansen,' (very formal)."
  },
  {
    id: "d05", cat: "Тон письма (Прощание)", catEn: "Email tone (Sign-off)",
    promptRu: "Какая концовка подходит для делового письма (учителю, арендодателю, в магазин)?",
    promptEn: "Which closing is appropriate for a formal email (to a teacher, landlord, or store)?",
    options: [
      "Groetjes en een dikke kus, [je naam]",
      "Met vriendelijke groet, [uw naam]",
      "Veel liefs van mij, [je naam]"
    ],
    correct: 1,
    explainRu: "«Liefs» и «Kus» используют только для семьи и близких друзей. Для формальных и нейтрально-вежливых писем подходит «Met vriendelijke groet,» (или «Vriendelijke groet,»). На экзаменационном бланке концовка часто уже напечатана — тогда нужно дописать только имя с новой строки.",
    explainEn: "'Liefs' and 'Kus' are only for family and close friends. For formal and polite emails, 'Met vriendelijke groet,' (or 'Vriendelijke groet,') is a reliable choice. On the exam sheet the closing is often pre-printed — in that case, only write your name on a new line."
  },
  {
    id: "d06", cat: "Прошедшее время (Perfectum)", catEn: "Past tense (Perfectum)",
    promptRu: "Вы пишете в заявлении о краже / поломке. Какая фраза правильная?",
    promptEn: "You are writing a report about a theft / damage. Which sentence is correct?",
    options: [
      "Iemand heeft mijn tas gestolen.",
      "Iemand is mijn tas gestolen.",
      "Iemand heeft gestolen mijn tas."
    ],
    correct: 0,
    explainRu: "Здесь действует подлежащее «iemand», поэтому глагол «stelen» образует Perfectum с «hebben» (heeft), а причастие (gestolen) стоит в КОНЦЕ предложения. (Обратите внимание: пассив «Mijn tas is gestolen» без «iemand» тоже грамматически верен и часто используется!)",
    explainEn: "Here the subject 'iemand' performs the action, so 'stelen' forms the Perfectum with 'hebben' (heeft), and the past participle (gestolen) goes at the END. (Note: the passive 'Mijn tas is gestolen' without 'iemand' is also grammatically correct and very common!)"
  },
  {
    id: "d07", cat: "Модальные глаголы (kunnen / willen / moeten)", catEn: "Modal verbs (kunnen / willen / moeten)",
    promptRu: "Как правильно попросить перенести встречу?",
    promptEn: "How do you correctly ask to reschedule an appointment?",
    options: [
      "Ik wil verzetten onze afspraak.",
      "Ik wil graag verzetten onze afspraak.",
      "Ik wil graag onze afspraak verzetten."
    ],
    correct: 2,
    explainRu: "В простом главном предложении с модальным глаголом (wil / kan / moet) второй глагол ставится в конец в инфинитиве: Ik wil de afspraak verzetten. («Ik wil graag onze afspraak verzetten» и «Ik wil onze afspraak graag verzetten» оба верны.)",
    explainEn: "In a simple main clause with a modal verb (wil / kan / moet), the second verb goes at the end as an infinitive: Ik wil de afspraak verzetten. ('Ik wil graag onze afspraak verzetten' and 'Ik wil onze afspraak graag verzetten' are both correct.)"
  },
  {
    id: "d08", cat: "Порядок слов (Inversie)", catEn: "Word order (Inversion)",
    promptRu: "Как правильно написать «Поэтому я не могу прийти»?",
    promptEn: "How do you correctly write 'Therefore I cannot come'?",
    options: [
      "Daarom ik kan niet komen.",
      "Daarom kan ik niet komen.",
      "Daarom niet kan ik komen."
    ],
    correct: 1,
    explainRu: "«Daarom» (поэтому) стоит на 1-м месте → глагол «kan» обязан быть на 2-м месте: Daarom KAN IK niet komen! Для «Dus» в начале фразы на A2 безопаснее использовать ту же инверсию (Dus kan ik niet komen).",
    explainEn: "'Daarom' (therefore) is in 1st position → the verb 'kan' must be in 2nd position: Daarom KAN IK niet komen! For 'Dus' at the start of a sentence, using inversion at A2 is also the safest habit (Dus kan ik niet komen)."
  },
  {
    id: "d09", cat: "Вежливая просьба (Vragen of...)", catEn: "Polite request (Vragen of...)",
    promptRu: "Как правильно спросить коллегу, может ли она поменяться сменой?",
    promptEn: "How do you politely ask a colleague if they can swap shifts with you?",
    options: [
      "Kun je misschien met mij ruilen?",
      "Ik vraag of jij kunt met mij ruilen.",
      "Jij moet met mij ruilen."
    ],
    correct: 0,
    explainRu: "Короткий прямой вопрос («Kun je misschien met mij ruilen?») — вежливый и самый безопасный вариант на A2. Вариант 2 содержит грамматическую ошибку (после «of» глаголы уходят в конец), а вариант 3 грамматически верен, но невежлив по тону — звучит как приказ.",
    explainEn: "A short direct question ('Kun je misschien met mij ruilen?') is polite and the safest A2 choice. Option 2 has a grammar error (after 'of', verbs move to the end), while option 3 is grammatically correct but impolite in tone — it sounds like an order."
  },
  {
    id: "d10", cat: "Заглавные буквы и дни недели", catEn: "Capitalization & days of the week",
    promptRu: "Как в нидерландском правильно пишутся дни недели и месяцы внутри предложения?",
    promptEn: "How are days of the week and months written in the middle of a Dutch sentence?",
    options: [
      "Ik kan op Maandag 14 Mei komen.",
      "Ik kan op Maandag 14 mei komen.",
      "Ik kan op maandag 14 mei komen."
    ],
    correct: 2,
    explainRu: "В нидерландском языке дни недели (maandag, dinsdag...) и месяцы (mei, juni...) пишутся со строчной (маленькой) буквы, если они не стоят в самом начале предложения!",
    explainEn: "In Dutch, days of the week (maandag, dinsdag...) and months (mei, juni...) are written in lowercase unless they are at the very beginning of a sentence!"
  },
  {
    id: "d11", cat: "Индекс и формат в формуляре DUO", catEn: "Postal code & DUO form format",
    promptRu: "Как правильно записать нидерландский почтовый индекс в формуляре?",
    promptEn: "How do you correctly write a Dutch postal code on a form?",
    options: [
      "123456",
      "1234 AB",
      "AB 1234"
    ],
    correct: 1,
    explainRu: "Нидерландский postcode всегда состоит из 4 цифр и 2 заглавных букв: например, 1012 AB или 3511 CD.",
    explainEn: "A Dutch postcode always consists of 4 digits and 2 uppercase letters: for example, 1012 AB or 3511 CD."
  },
  {
    id: "d12", cat: "Извинения (Bied uw excuses aan)", catEn: "Apologies (Bied uw excuses aan)",
    promptRu: "В задании есть пункт «Bied uw excuses aan». Какая фраза является извинением?",
    promptEn: "A task includes the point 'Bied uw excuses aan'. Which sentence is an apology?",
    options: [
      "Het spijt me heel erg dat ik niet kan komen.",
      "Ik wens u morgen heel veel plezier bij de les.",
      "Ik zie u volgende week weer op het werk."
    ],
    correct: 0,
    explainRu: "Варианты 2 и 3 грамматически верны, но в них нет извинения. Чтобы закрыть пункт «Bied uw excuses aan», напишите «Het spijt me (erg)» / «Het spijt mij» или «Mijn excuses voor het ongemak» — иначе потеряете баллы за Adequaatheid.",
    explainEn: "Options 2 and 3 are grammatically fine, but neither is an apology. To cover 'Bied uw excuses aan', write 'Het spijt me (erg)' / 'Het spijt mij' or 'Mijn excuses voor het ongemak' — otherwise you lose Adequaatheid points."
  },
  {
    id: "d13", cat: "Предлоги времени: op vs om", catEn: "Time prepositions: op vs om",
    promptRu: "Как правильно указать день недели и точное время встречи?",
    promptEn: "How do you correctly write a day of the week and an exact clock time?",
    options: [
      "Ik kan in maandag om 14.00 uur komen.",
      "Ik kan op maandag op 14.00 uur komen.",
      "Ik kan op maandag om 14.00 uur komen."
    ],
    correct: 2,
    explainRu: "С днями и датами в нидерландском используют «op» (op maandag, op 14 mei), а с точным временем — «om» (om 14.00 uur; для «около» используется «rond»). С месяцами и годами — «in» (in mei, in 2026).",
    explainEn: "Use 'op' with days and dates (op maandag, op 14 mei), and 'om' with exact clock times (om 14.00 uur; use 'rond' for 'around'). Use 'in' for months and years (in mei, in 2026)."
  },
  {
    id: "d14", cat: "Отрицание: geen vs niet", catEn: "Negation: geen vs niet",
    promptRu: "Как правильно написать «У меня завтра нет времени»?",
    promptEn: "How do you correctly write 'I have no time tomorrow'?",
    options: [
      "Ik heb morgen niet tijd.",
      "Ik heb morgen geen tijd.",
      "Ik heb morgen niet een tijd."
    ],
    correct: 1,
    explainRu: "Перед существительным без артикля (tijd, geld, auto's) или с неопределённым артиклем «een» в отрицании всегда используется «geen», а не «niet»: geen tijd, geen geld, geen fiets.",
    explainEn: "Before a noun with no article (tijd, geld, auto's) or with the indefinite article 'een', always negate with 'geen', never 'niet': geen tijd, geen geld, geen fiets."
  },
  {
    id: "d15", cat: "Инверсия с je / jij (исчезает -t!)", catEn: "Inversion with je / jij (drop -t!)",
    promptRu: "Какой вопрос коллеге на «ты» написан без орфографической ошибки?",
    promptEn: "Which informal ('je') question to a colleague is spelled correctly?",
    options: [
      "Werk je morgen in het café?",
      "Werkt je morgen in het café?",
      "Morgen werk je in het café?"
    ],
    correct: 0,
    explainRu: "Когда «je / jij» стоит ПОСЛЕ глагола (в вопросе или инверсии), окончание -t у глагола исчезает: Werk je? / Kom je? / Heb je? Но с вежливым «u» окончание -t остаётся: Werkt u? / Komt u?",
    explainEn: "When 'je / jij' comes AFTER the verb (in questions or inversion), the verb drops its -t ending: Werk je? / Kom je? / Heb je? With formal 'u', however, -t stays: Werkt u? / Komt u?"
  },
  {
    id: "d16", cat: "Орфография d / t / dt (Spelling)", catEn: "d / t / dt verb spelling (Spelling)",
    promptRu: "В каком предложении нет ошибок в окончаниях глаголов «vinden» и «worden»?",
    promptEn: "Which sentence spells the verbs 'vinden' and 'worden' correctly?",
    options: [
      "Ik vindt deze buurt leuk en mijn buurvrouw word 40 jaar.",
      "Ik vind deze buurt leuk en mijn buurvrouw wordt 40 jaar.",
      "Ik vind deze buurt leuk en mijn buurvrouw word 40 jaar."
    ],
    correct: 1,
    explainRu: "С «ik» никогда не ставится -t на конце основы: ik vind, ik word. С «hij / zij / het / mijn buurvrouw» добавляется +t к основе на -d: zij wordt, hij vindt. Эти ошибки напрямую снижают баллы за Spelling.",
    explainEn: "With 'ik', never add -t to the stem: ik vind, ik word. With 'hij / zij / het / mijn buurvrouw', add +t to the -d stem: zij wordt, hij vindt. These mistakes directly lower your Spelling score."
  },
  {
    id: "d17", cat: "Прошедшее время с zijn (Perfectum)", catEn: "Past tense with zijn (Perfectum)",
    promptRu: "Как правильно написать в Wijkkrant «В прошлом году я ездил(а) в Испанию»?",
    promptEn: "How do you correctly write 'Last year I went to Spain' in a Wijkkrant text?",
    options: [
      "Vorig jaar heb ik naar Spanje gegaan.",
      "Vorig jaar ik ben naar Spanje gegaan.",
      "Vorig jaar ben ik naar Spanje gegaan."
    ],
    correct: 2,
    explainRu: "Глаголы движения с направлением (gaan, komen, reizen naar) и глагол «zijn» (geweest) в Perfectum образуются с «zijn» (ben), а не «hebben»! Плюс после «Vorig jaar» нужна инверсия: ben ik.",
    explainEn: "Verbs of motion with a destination (gaan, komen, reizen naar) and 'zijn' (geweest) take 'zijn' (ben) in the Perfectum, not 'hebben'! Plus 'Vorig jaar' triggers inversion: ben ik."
  },
  {
    id: "d18", cat: "Разделяемые глаголы (opzeggen / terugbellen)", catEn: "Separable verbs (opzeggen / terugbellen)",
    promptRu: "Как правильно сказать в настоящем времени «Я отменяю свой абонемент с 1 мая»?",
    promptEn: "How do you correctly say 'I am canceling my membership as of May 1' in present tense?",
    options: [
      "Ik opzeg mijn abonnement per 1 mei.",
      "Ik zeg mijn abonnement per 1 mei op.",
      "Ik zeg op mijn abonnement per 1 mei."
    ],
    correct: 1,
    explainRu: "У разделяемых глаголов (opzeggen, terugbellen, meenemen, afwassen) в настоящем времени корень стоит на 2-м месте, а приставка уходит в самый КОНЕЦ фразы: Ik zeg ... op / Ik bel u morgen terug.",
    explainEn: "With separable verbs (opzeggen, terugbellen, meenemen, afwassen) in the present tense, the verb stem goes in 2nd position and the prefix moves to the very END: Ik zeg ... op / Ik bel u morgen terug."
  },
  {
    id: "d19", cat: "Единый стиль: u vs je в одном письме", catEn: "Consistent register: u vs je in one email",
    promptRu: "Вы пишете врачу (mevrouw De Vries). Какой вариант выдерживает единый стиль обращения?",
    promptEn: "You are writing to a doctor (mevrouw De Vries). Which version keeps a consistent register?",
    options: [
      "Beste mevrouw De Vries, ik kan morgen niet komen. Kun je een nieuwe afspraak maken?",
      "Beste mevrouw De Vries, ik kan morgen niet komen. Kunt u een nieuwe afspraak maken?",
      "Hoi mevrouw De Vries, ik kan morgen niet komen. Kunt u een nieuwe afspraak maken?"
    ],
    correct: 1,
    explainRu: "Не смешивайте «u» и «je» в одном письме! Если вы начали официально («Beste mevrouw De Vries,»), продолжайте на «u / uw» («Kunt u…») и закрывайте «Met vriendelijke groet,».",
    explainEn: "Never mix 'u' and 'je' in the same email! If you start formally ('Beste mevrouw De Vries,'), continue with 'u / uw' ('Kunt u…') and close with 'Met vriendelijke groet,'."
  },
  {
    id: "d20", cat: "Критерий Adequaatheid (все пункты задания)", catEn: "Adequaatheid criterion (all prompt bullets)",
    promptRu: "Задание требует 3 пункта: 1) перенести приём, 2) указать причину, 3) предложить новую дату и время. Какой ответ закрывает ВСЕ 3 пункта?",
    promptEn: "A task requires 3 points: 1) reschedule, 2) give a reason, 3) propose a new date and time. Which answer covers ALL 3?",
    options: [
      "Ik wil onze afspraak verzetten, want ik moet morgen werken. Ik hoor graag van u.",
      "Ik wil onze afspraak verzetten. Kan ik volgende week dinsdag om 14.00 uur komen?",
      "Ik wil onze afspraak verzetten, want ik moet werken. Kan ik dinsdag om 14.00 uur komen?"
    ],
    correct: 2,
    explainRu: "Adequaatheid — самый весомый критерий DUO (0–3 балла, а при 0 обнуляется всё задание!). Вариант 1 пропустил новую дату/время, вариант 2 пропустил причину. Всегда сверяйте свой текст с каждым буллитом задания!",
    explainEn: "Adequaatheid is DUO's heaviest criterion (0–3 points, and a 0 zeroes the whole task!). Option 1 missed the new date/time, option 2 missed the reason. Always check off every single bullet in the prompt!"
  }
];

window.SCHRIJVEN_PHRASES = [
  {
    id: "opening",
    group: "1. Начало письма, цель и контакты",
    groupEn: "1. Opening, purpose & contact details",
    items: [
      {
        id: "p01",
        nl: "Ik schrijf u deze e-mail, want ik heb een vraag.",
        speakNl: "Ik schrijf u deze e-mail, want ik heb een vraag.",
        ru: "Я пишу Вам это письмо, потому что у меня есть вопрос.",
        en: "I am writing you this email because I have a question.",
        noteRu: "Формальное начало; далее сразу переходите к сути задания.",
        noteEn: "Formal opener; follow immediately with the main point of the task.",
        tone: "u",
        formats: ["email"],
        tasks: ["1.1", "6.1", "13.1"]
      },
      {
        id: "p02",
        nl: "Ik heb twee vragen over de cursus.",
        speakNl: "Ik heb twee vragen over de cursus.",
        ru: "У меня есть два вопроса о курсе.",
        en: "I have two questions about the course.",
        noteRu: "Вводная фраза не заменяет сами вопросы (для одного вопроса: Ik heb een vraag over de rekening.).",
        noteEn: "An opener does not replace the questions themselves (singular: Ik heb een vraag over de rekening.).",
        tone: "u",
        formats: ["email"],
        tasks: ["8.1"]
      },
      {
        id: "p03",
        nl: "Ik hoor graag van u.",
        speakNl: "Ik hoor graag van u.",
        ru: "Буду рад(а) Вашему ответу.",
        en: "I look forward to hearing from you.",
        noteRu: "Естественная концовка основной части письма; не заменяет обязательный вопрос или просьбу подтвердить.",
        noteEn: "Natural closing line for the body; does not replace a required question or confirmation request.",
        tone: "u",
        formats: ["email"],
        tasks: ["1.1", "6.1", "13.1"]
      },
      {
        id: "p04",
        nl: "U kunt mij bellen op 06-12345678.",
        speakNl: "U kunt mij bellen op nul zes, een twee drie vier vijf zes zeven acht.",
        ru: "Вы можете позвонить мне по номеру 06-12345678.",
        en: "You can call me on 06-12345678.",
        noteRu: "В тренировке используйте вымышленный номер телефона; вариант с почтой: U kunt mij ook een e-mail sturen.",
        noteEn: "Use a fictional phone number while practicing; email option: U kunt mij ook een e-mail sturen.",
        tone: "u",
        formats: ["email", "note", "advert"],
        tasks: ["10.4", "11.4"]
      }
    ]
  },
  {
    id: "appointments",
    group: "2. Встречи, врач, болезнь и учёба",
    groupEn: "2. Appointments, doctor, illness & school",
    items: [
      {
        id: "p05",
        nl: "Ik wil graag een afspraak maken bij de huisarts.",
        speakNl: "Ik wil graag een afspraak maken bij de huisarts.",
        ru: "Я хотел(а) бы записаться на приём к домашнему врачу.",
        en: "I would like to make an appointment with the family doctor.",
        noteRu: "Базовая просьба для первой записи к врачу; симптомы и доступный день укажите отдельно.",
        noteEn: "Core request for booking a GP visit; state your symptoms and available day separately.",
        tone: "u",
        formats: ["email"],
        tasks: ["10.4"]
      },
      {
        id: "p06",
        nl: "Ik heb sinds maandag buikpijn.",
        speakNl: "Ik heb sinds maandag buikpijn.",
        ru: "У меня с понедельника болит живот.",
        en: "I have had a stomachache since Monday.",
        noteRu: "Соединяет симптом и длительность (sinds maandag); день, когда можете прийти, назовите отдельной фразой.",
        noteEn: "Combines symptom and duration (sinds maandag); state the day you can come in a separate sentence.",
        tone: "neutral",
        formats: ["email"],
        tasks: ["10.4"]
      },
      {
        id: "p07",
        nl: "Ik wil onze afspraak graag verzetten.",
        speakNl: "Ik wil onze afspraak graag verzetten.",
        ru: "Я хотел(а) бы перенести нашу встречу.",
        en: "I would like to reschedule our appointment.",
        noteRu: "Следом предложите конкретный новый день и время.",
        noteEn: "Follow up by proposing a specific new day and time.",
        tone: "u",
        formats: ["email"],
        tasks: ["1.1"]
      },
      {
        id: "p08",
        nl: "Kan ik dinsdag om 14.00 uur komen?",
        speakNl: "Kan ik dinsdag om twee uur komen?",
        ru: "Могу я прийти во вторник в 14:00?",
        en: "Can I come on Tuesday at 14:00?",
        noteRu: "Конкретное предложение дня и точного времени (om 14.00 uur).",
        noteEn: "Specific proposal of a day and exact time (om 14.00 uur).",
        tone: "u",
        formats: ["email"],
        tasks: ["1.1", "10.4"]
      },
      {
        id: "p09",
        nl: "Ik kan maandag na 14.00 uur.",
        speakNl: "Ik kan maandag na twee uur.",
        ru: "Я могу в понедельник после 14:00.",
        en: "I am free on Monday after 14:00.",
        noteRu: "Подходит, когда нужно указать примерную доступность, а не конкретный час записи.",
        noteEn: "Useful when stating approximate availability rather than proposing an exact slot.",
        tone: "neutral",
        formats: ["email"],
        tasks: ["1.1", "10.4"]
      },
      {
        id: "p10",
        nl: "Ik kan morgen helaas niet komen, want ik ben ziek.",
        speakNl: "Ik kan morgen helaas niet komen, want ik ben ziek.",
        ru: "Я, к сожалению, не могу завтра прийти, потому что я болен(на).",
        en: "Unfortunately, I cannot come tomorrow because I am sick.",
        noteRu: "Используйте, когда причину разрешено придумать; если причина задана в условии, берите её.",
        noteEn: "Use when you may invent the reason; if the prompt gives a specific reason, use that one.",
        tone: "neutral",
        formats: ["email"],
        tasks: ["5.1", "11.3"]
      },
      {
        id: "p11",
        nl: "Mijn zoon is ziek. Hij kan vandaag niet naar school komen.",
        speakNl: "Mijn zoon is ziek. Hij kan vandaag niet naar school komen.",
        ru: "Мой сын болен. Он сегодня не может прийти в школу.",
        en: "My son is sick. He cannot come to school today.",
        noteRu: "Для дочери: Mijn dochter is ziek. Zij kan vandaag niet naar school komen. В 2.1 добавьте симптом.",
        noteEn: "For a daughter: Mijn dochter is ziek. Zij kan vandaag niet naar school komen. In 2.1, add a symptom.",
        tone: "u",
        formats: ["email"],
        tasks: ["2.1"]
      },
      {
        id: "p12",
        nl: "Ik denk dat hij vrijdag weer naar school kan.",
        speakNl: "Ik denk dat hij vrijdag weer naar school kan.",
        ru: "Я думаю, что в пятницу он снова сможет пойти в школу.",
        en: "I think he can go back to school on Friday.",
        noteRu: "Указывает ожидаемый день возвращения ребёнка в школу.",
        noteEn: "Gives the expected day your child can return to school.",
        tone: "u",
        formats: ["email"],
        tasks: ["2.1"]
      },
      {
        id: "p13",
        nl: "Mijn dochter kan twee weken niet meedoen met de gymles.",
        speakNl: "Mijn dochter kan twee weken niet meedoen met de gymles.",
        ru: "Моя дочь две недели не сможет участвовать в уроке физкультуры.",
        en: "My daughter cannot take part in PE class for two weeks.",
        noteRu: "Называет и срок освобождения (twee weken), и предмет; причину и телефон добавьте рядом.",
        noteEn: "States both the exemption duration (twee weken) and PE class; add the reason and phone number.",
        tone: "u",
        formats: ["note"],
        tasks: ["11.4"]
      },
      {
        id: "p14",
        nl: "Wanneer kan ik de toets inhalen?",
        speakNl: "Wanneer kan ik de toets inhalen?",
        ru: "Когда я могу сдать пропущенный тест?",
        en: "When can I make up the missed test?",
        noteRu: "Так можно спросить преподавателя, когда сдать пропущенный тест.",
        noteEn: "Direct question to the teacher about making up a missed test.",
        tone: "u",
        formats: ["email"],
        tasks: ["11.3"]
      },
      {
        id: "p14b",
        nl: "Kan ik de eerste les inhalen? Op de andere maandagen kan ik wel komen.",
        speakNl: "Kan ik de eerste les inhalen? Op de andere maandagen kan ik wel komen.",
        ru: "Могу я наверстать первый урок? В остальные понедельники я смогу приходить.",
        en: "Can I make up the first lesson? On the other Mondays I can attend.",
        noteRu: "Вопрос об отработке первого занятия в следующий понедельник; причину пропуска укажите отдельно.",
        noteEn: "Asks about making up the missed first lesson next Monday; state your reason separately.",
        tone: "u",
        formats: ["email"],
        tasks: ["8.4"]
      },
      {
        id: "p15",
        nl: "Kunt u mij vertellen wat u hebt besproken?",
        speakNl: "Kunt u mij vertellen wat u hebt besproken?",
        ru: "Не могли бы Вы рассказать, что Вы обсудили?",
        en: "Could you tell me what you discussed?",
        noteRu: "Вопрос об итогах пропущенного собрания.",
        noteEn: "Asks for the outcomes of a missed meeting.",
        tone: "u",
        formats: ["email"],
        tasks: ["5.1"]
      }
    ]
  },
  {
    id: "leave",
    group: "3. Отпуск, выходной и подмена на работе",
    groupEn: "3. Time off, vacation & shift cover",
    items: [
      {
        id: "p16",
        nl: "Ik wil graag op vrijdag 15 mei vrij.",
        speakNl: "Ik wil graag op vrijdag vijftien mei vrij.",
        ru: "Я хотел(а) бы взять выходной в пятницу 15 мая.",
        en: "I would like a day off on Friday, May 15.",
        noteRu: "Указаны сразу день недели и дата — это важно в 13.4; причину и имя замены напишите отдельно.",
        noteEn: "Includes both weekday and date (required in 13.4); add your reason and colleague's name separately.",
        tone: "u",
        formats: ["email"],
        tasks: ["13.4"]
      },
      {
        id: "p17",
        nl: "Mijn collega Nadia kan mijn werk overnemen.",
        speakNl: "Mijn collega Nadia kan mijn werk overnemen.",
        ru: "Моя коллега Надя может взять на себя мою работу.",
        en: "My colleague Nadia can take over my work.",
        noteRu: "Называйте конкретного коллегу по имени, не просите руководителя искать замену за вас.",
        noteEn: "Name a specific colleague who can cover rather than asking your manager to find someone.",
        tone: "u",
        formats: ["email"],
        tasks: ["13.4"]
      },
      {
        id: "p18",
        nl: "Ik wil graag vrij van 10 tot en met 16 augustus.",
        speakNl: "Ik wil graag vrij van tien tot en met zestien augustus.",
        ru: "Я хотел(а) бы взять отпуск с 10 по 16 августа включительно.",
        en: "I would like time off from August 10 through August 16.",
        noteRu: "Чётко задаёт период отпуска (начало и конец) в отличие от одного выходного дня.",
        noteEn: "Clearly states the full vacation period (start and end) rather than a single day.",
        tone: "u",
        formats: ["email"],
        tasks: ["11.1"]
      },
      {
        id: "p19",
        nl: "Hoeveel vakantie-uren heb ik nog?",
        speakNl: "Hoeveel vakantie-uren heb ik nog?",
        ru: "Сколько часов отпуска у меня ещё осталось?",
        en: "How many vacation hours do I still have?",
        noteRu: "Прямой вопрос про остаток отпускных часов.",
        noteEn: "Direct question about remaining vacation hours.",
        tone: "u",
        formats: ["email"],
        tasks: ["11.1"]
      },
      {
        id: "p20",
        nl: "Kun jij donderdag voor mij werken? Dan werk ik zaterdag voor jou.",
        speakNl: "Kun jij donderdag voor mij werken? Dan werk ik zaterdag voor jou.",
        ru: "Ты можешь поработать за меня в четверг? Тогда я отработаю за тебя в субботу.",
        en: "Can you work for me on Thursday? Then I will work for you on Saturday.",
        noteRu: "Просьба коллеге о подмене и встречное предложение; «jou» выделено по смыслу.",
        noteEn: "Asking a colleague to cover plus a counter-favor; 'jou' is stressed for contrast.",
        tone: "je",
        formats: ["email"],
        tasks: ["2.4"]
      }
    ]
  },
  {
    id: "complaints",
    group: "4. Извинения, жалобы и счета",
    groupEn: "4. Apologies, complaints & bills",
    items: [
      {
        id: "p22",
        nl: "Het spijt mij erg dat ik niet kan komen.",
        speakNl: "Het spijt mij erg dat ik niet kan komen.",
        ru: "Мне очень жаль, что я не смогу прийти.",
        en: "I am very sorry that I cannot come.",
        noteRu: "Так можно вежливо извиниться за отсутствие.",
        noteEn: "A polite way to apologize for being absent.",
        tone: "neutral",
        formats: ["email", "note"],
        tasks: ["5.1", "8.4", "11.3"]
      },
      {
        id: "p23",
        nl: "Mijn excuses voor het ongemak.",
        speakNl: "Mijn excuses voor het ongemak.",
        ru: "Приношу извинения за неудобства.",
        en: "My apologies for the inconvenience.",
        noteRu: "Короткая формальная формула; причину отсутствия сообщите отдельным предложением.",
        noteEn: "Short formal apology; state the reason for your absence separately.",
        tone: "u",
        formats: ["email"],
        tasks: ["5.1", "8.4"]
      },
      {
        id: "p24",
        nl: "Ik heb vorige week een stoel bij u gekocht.",
        speakNl: "Ik heb vorige week een stoel bij u gekocht.",
        ru: "На прошлой неделе я купил(а) у Вас стул.",
        en: "Last week I bought a chair from you.",
        noteRu: "Называет и предмет, и дату покупки; следом опишите дефект.",
        noteEn: "States both the item and purchase date; describe the defect next.",
        tone: "u",
        formats: ["email"],
        tasks: ["4.1"]
      },
      {
        id: "p25",
        nl: "Ik wil graag een nieuwe stoel.",
        speakNl: "Ik wil graag een nieuwe stoel.",
        ru: "Я хотел(а) бы получить новый стул.",
        en: "I would like a new chair.",
        noteRu: "Называйте конкретный предмет и действие; общий вариант: Ik wil het product graag ruilen of mijn geld terugkrijgen.",
        noteEn: "Name the specific item and action; general option: Ik wil het product graag ruilen of mijn geld terugkrijgen.",
        tone: "u",
        formats: ["email"],
        tasks: ["4.1"]
      },
      {
        id: "p26",
        nl: "De dozen staan in de weg. Kunt u de gang vrij laten maken?",
        speakNl: "De dozen staan in de weg. Kunt u de gang vrij laten maken?",
        ru: "Коробки стоят на проходе. Вы можете распорядиться освободить проход?",
        en: "The boxes are in the way. Could you have the aisle cleared?",
        noteRu: "Жалоба руководителю: описывает, что мешает работе, и просит исправить ситуацию.",
        noteEn: "Workplace complaint to a manager: states the obstacle and requests a fix.",
        tone: "u",
        formats: ["email"],
        tasks: ["9.2"]
      },
      {
        id: "p27",
        nl: "De les kost 10 euro, maar op de rekening staat 20 euro.",
        speakNl: "De les kost tien euro, maar op de rekening staat twintig euro.",
        ru: "Занятие стоит 10 евро, но в счёте указано 20 евро.",
        en: "The lesson costs 10 euros, but the bill says 20 euros.",
        noteRu: "Чёткое сравнение ожидаемой и выставленной суммы.",
        noteEn: "Clear comparison of the expected amount and the billed amount.",
        tone: "u",
        formats: ["email"],
        tasks: ["13.1"]
      },
      {
        id: "p28",
        nl: "Kunt u de rekening controleren?",
        speakNl: "Kunt u de rekening controleren?",
        ru: "Вы можете проверить счёт?",
        en: "Could you check the bill?",
        noteRu: "Короткий вариант вопроса: Klopt dat?",
        noteEn: "Short question alternative: Klopt dat?",
        tone: "u",
        formats: ["email"],
        tasks: ["13.1"]
      }
    ]
  },
  {
    id: "notes",
    group: "5. Записки, поручения и соседи",
    groupEn: "5. Notes, chores & neighbors",
    items: [
      {
        id: "p29",
        nl: "Kun je eerst de planten water geven?",
        speakNl: "Kun je eerst de planten water geven?",
        ru: "Можешь сначала полить растения?",
        en: "Could you first water the plants?",
        noteRu: "Модель просьбы по картинке; для кота и почты в 1.4: Wil je de kat eten geven? Kun je de post pakken?",
        noteEn: "Request pattern from a picture; for cat and mail in 1.4: Wil je de kat eten geven? Kun je de post pakken?",
        tone: "je",
        formats: ["note"],
        tasks: ["1.4"]
      },
      {
        id: "p31",
        nl: "Daarna kun je de tafels schoonmaken.",
        speakNl: "Daarna kun je de tafels schoonmaken.",
        ru: "Потом можешь протереть столы.",
        en: "After that you can clean the tables.",
        noteRu: "Пример инверсии после «Daarna» (kun je).",
        noteEn: "Example of inversion after 'Daarna' (kun je).",
        tone: "je",
        formats: ["note"],
        tasks: ["3.4"]
      },
      {
        id: "p32",
        nl: "Wil je ook de deur op slot doen?",
        speakNl: "Wil je ook de deur op slot doen?",
        ru: "Можешь также закрыть дверь на ключ?",
        en: "Would you also lock the door?",
        noteRu: "Короче: Doe je de deur op slot? Для кафе (3.4): Kun je ook koffie zetten?",
        noteEn: "Shorter: Doe je de deur op slot? For the café note (3.4): Kun je ook koffie zetten?",
        tone: "je",
        formats: ["note"],
        tasks: ["3.4"]
      },
      {
        id: "p33",
        nl: "Kun je de afwas doen?",
        speakNl: "Kun je de afwas doen?",
        ru: "Можешь помыть посуду?",
        en: "Could you do the dishes?",
        noteRu: "Повседневное поручение для соседа по квартире.",
        noteEn: "Everyday household request for a housemate.",
        tone: "je",
        formats: ["note"],
        tasks: ["5.4"]
      },
      {
        id: "p34",
        nl: "Wil je mijn kind om acht uur naar bed brengen?",
        speakNl: "Wil je mijn kind om acht uur naar bed brengen?",
        ru: "Можешь уложить моего ребёнка спать в восемь часов?",
        en: "Could you put my child to bed at eight o'clock?",
        noteRu: "Конкретная инструкция по картинке в записке няне.",
        noteEn: "Concrete instruction from a picture in a babysitter note.",
        tone: "je",
        formats: ["note"],
        tasks: ["7.4"]
      },
      {
        id: "p35",
        nl: "Ik ben om 22.00 uur weer thuis.",
        speakNl: "Ik ben om tien uur ’s avonds weer thuis.",
        ru: "Я вернусь домой в 22:00.",
        en: "I will be back home at 22:00.",
        noteRu: "«om» означает точное время; если хотите сказать «около», используйте «rond» (rond 22.00 uur).",
        noteEn: "'om' gives an exact time; use 'rond' if you mean 'around' (rond 22.00 uur).",
        tone: "je",
        formats: ["note"],
        tasks: ["7.4"]
      },
      {
        id: "p36",
        nl: "Wilt u de fietsen buiten zetten?",
        speakNl: "Wilt u de fietsen buiten zetten?",
        ru: "Не могли бы Вы ставить велосипеды на улице?",
        en: "Could you please park the bicycles outside?",
        noteRu: "Вежливая просьба сразу нескольким соседям (в 9.4 на бланке напечатано Beste buren,).",
        noteEn: "Polite request addressed to multiple neighbors (9.4 has 'Beste buren,' printed on the sheet).",
        tone: "u",
        formats: ["note"],
        tasks: ["9.4"]
      },
      {
        id: "p37",
        nl: "Alvast bedankt voor je hulp!",
        speakNl: "Alvast bedankt voor je hulp!",
        ru: "Заранее спасибо за помощь!",
        en: "Thank you in advance for your help!",
        noteRu: "В заданиях 1.4, 3.4 и 7.4 благодарность уже напечатана внизу бланка — там повторять её не обязательно.",
        noteEn: "In tasks 1.4, 3.4, and 7.4 a thank-you line is already printed on the sheet, so you do not need to repeat it.",
        tone: "je",
        formats: ["note", "email"],
        tasks: ["1.4", "5.4", "12.1"]
      }
    ]
  },
  {
    id: "social",
    group: "6. Приглашения, поздравления, отказы и советы",
    groupEn: "6. Invitations, congratulations, refusals & advice",
    items: [
      {
        id: "p38",
        nl: "Ik wil je graag uitnodigen voor mijn verjaardag op zaterdag.",
        speakNl: "Ik wil je graag uitnodigen voor mijn verjaardag op zaterdag.",
        ru: "Я хочу пригласить тебя на свой день рождения в субботу.",
        en: "I would like to invite you to my birthday on Saturday.",
        noteRu: "Короткая альтернатива: Kom je zaterdag op mijn feest?",
        noteEn: "Short alternative: Kom je zaterdag op mijn feest?",
        tone: "je",
        formats: ["email"],
        tasks: ["4.4"]
      },
      {
        id: "p39",
        nl: "Het feest is zaterdag om 15.00 uur op de Kerkstraat 8.",
        speakNl: "Het feest is zaterdag om drie uur op de Kerkstraat acht.",
        ru: "Праздник в субботу в 15:00 по адресу Kerkstraat 8.",
        en: "The party is on Saturday at 15:00 at Kerkstraat 8.",
        noteRu: "Учебный адрес: в 4.4 недостаточно написать «bij mij thuis», нужно указать улицу и номер дома.",
        noteEn: "Sample address: in 4.4 'bij mij thuis' is not enough — include a street name and house number.",
        tone: "je",
        formats: ["email"],
        tasks: ["4.4"]
      },
      {
        id: "p40",
        nl: "Laat je even weten of je kunt komen?",
        speakNl: "Laat je even weten of je kunt komen?",
        ru: "Дашь знать, сможешь ли прийти?",
        en: "Will you let me know if you can come?",
        noteRu: "Неформальный вопрос другу или подруге.",
        noteEn: "Informal question to a friend.",
        tone: "je",
        formats: ["email", "note"],
        tasks: ["4.4", "9.1"]
      },
      {
        id: "p41",
        nl: "Gefeliciteerd met je nieuwe baan!",
        speakNl: "Gefeliciteerd met je nieuwe baan!",
        ru: "Поздравляю с новой работой!",
        en: "Congratulations on your new job!",
        noteRu: "Поздравление другу с новой должностью; встречу и занятие предложите следом.",
        noteEn: "Congratulating a friend on a new job; propose how and when to celebrate next.",
        tone: "je",
        formats: ["email"],
        tasks: ["9.1"]
      },
      {
        id: "p43",
        nl: "Bedankt voor je uitnodiging, maar ik kan helaas niet komen.",
        speakNl: "Bedankt voor je uitnodiging, maar ik kan helaas niet komen.",
        ru: "Спасибо за твоё приглашение, но я, к сожалению, не смогу прийти.",
        en: "Thank you for your invitation, but unfortunately I cannot come.",
        noteRu: "Неформальный полный отказ (Hoi Nadia,); начните с поздравления «Gefeliciteerd met je verjaardag!».",
        noteEn: "Informal full refusal (Hoi Nadia,); start with 'Gefeliciteerd met je verjaardag!'.",
        tone: "je",
        formats: ["email"],
        tasks: ["9.3"]
      },
      {
        id: "p43b",
        nl: "Ik kan zaterdag niet komen, want mijn ouders komen op bezoek.",
        speakNl: "Ik kan zaterdag niet komen, want mijn ouders komen op bezoek.",
        ru: "Я не смогу прийти в субботу, потому что ко мне приезжают родители.",
        en: "I cannot come on Saturday because my parents are visiting.",
        noteRu: "Причина из условия 9.3; добавьте поздравление и благодарность за приглашение.",
        noteEn: "Reason from prompt 9.3; add birthday wishes and thanks for the invitation.",
        tone: "je",
        formats: ["email"],
        tasks: ["9.3"]
      },
      {
        id: "p44",
        nl: "Bedankt voor uw uitnodiging, maar ik kan helaas niet komen.",
        speakNl: "Bedankt voor uw uitnodiging, maar ik kan helaas niet komen.",
        ru: "Спасибо за Ваше приглашение, но я, к сожалению, не смогу прийти.",
        en: "Thank you for your invitation, but unfortunately I cannot come.",
        noteRu: "Формальный вариант полного отказа для писем на «u»; не смешивайте «uw» с «je» в одном письме.",
        noteEn: "Formal full refusal for 'u' emails; do not mix 'uw' and 'je' in the same message.",
        tone: "u",
        formats: ["email"],
        tasks: []
      },
      {
        id: "p45",
        nl: "Ik ga graag met je wandelen. Ik kan niet blijven eten, want ik moet werken.",
        speakNl: "Ik ga graag met je wandelen. Ik kan niet blijven eten, want ik moet werken.",
        ru: "Я с удовольствием пойду с тобой погулять. Я не смогу остаться на ужин, потому что мне нужно работать.",
        en: "I would love to go for a walk with you. I cannot stay for dinner because I have to work.",
        noteRu: "Частичное согласие: принимаем прогулку и вежливо отказываемся от ужина с причиной (полный отказ меняет смысл задания).",
        noteEn: "Partial acceptance: accept the walk and decline dinner with a reason (a full refusal misses the task).",
        tone: "je",
        formats: ["note"],
        tasks: ["13.2"]
      },
      {
        id: "p47",
        nl: "Heel erg bedankt voor het gezellige etentje gisteren!",
        speakNl: "Heel erg bedankt voor het gezellige etentje gisteren!",
        ru: "Спасибо за приятный вечер и ужин вчера!",
        en: "Thank you so much for the lovely dinner yesterday!",
        noteRu: "Ответное приглашение (6.4): Wil je volgende week bij mij komen eten?",
        noteEn: "Return invitation (6.4): Wil je volgende week bij mij komen eten?",
        tone: "je",
        formats: ["email"],
        tasks: ["6.4"]
      },
      {
        id: "p48",
        nl: "Je kunt online naar werk zoeken.",
        speakNl: "Je kunt online naar werk zoeken.",
        ru: "Ты можешь поискать работу онлайн.",
        en: "You can look for work online.",
        noteRu: "Второй вариант совета: Misschien kun je een cursus volgen. В 7.1 добавьте короткую причину, почему это поможет.",
        noteEn: "Second advice option: Misschien kun je een cursus volgen. In 7.1, add a brief reason why it helps.",
        tone: "je",
        formats: ["email"],
        tasks: ["7.1"]
      },
      {
        id: "p93",
        nl: "Heb je het al gehoord? De baby is geboren!",
        speakNl: "Heb je het al gehoord? De baby is geboren!",
        ru: "Ты уже слышал(а)? Ребёнок родился!",
        en: "Have you heard yet? The baby has been born!",
        noteRu: "Сообщить новость знакомому; можно и так: Sara heeft een zoon / een dochter gekregen.",
        noteEn: "Sharing news with someone you know; also possible: Sara heeft een zoon / een dochter gekregen.",
        tone: "je",
        formats: ["email"],
        tasks: ["15.1"]
      },
      {
        id: "p94",
        nl: "Zullen we samen een cadeau kopen? Wanneer kun je mee?",
        speakNl: "Zullen we samen een cadeau kopen? Wanneer kun je mee?",
        ru: "Давай вместе купим подарок? Когда ты можешь пойти со мной?",
        en: "Shall we buy a gift together? When can you come along?",
        noteRu: "Предложение сделать что-то вместе: Zullen we + samen + инфинитив в конце. Добавьте, что именно и за сколько: Een deken kost 30 euro.",
        noteEn: "Suggesting something together: Zullen we + samen + infinitive at the end. Add what exactly and the price: Een deken kost 30 euro.",
        tone: "je",
        formats: ["email"],
        tasks: ["15.1"]
      }
    ]
  },
  {
    id: "everyday",
    group: "7. Одолжить вещь, подвезти и экскурсия",
    groupEn: "7. Borrowing, carpooling & school trips",
    items: [
      {
        id: "p49",
        nl: "Mag ik zaterdag je ladder lenen? Ik breng de ladder zondag terug.",
        speakNl: "Mag ik zaterdag je ladder lenen? Ik breng de ladder zondag terug.",
        ru: "Можно мне одолжить твою стремянку в субботу? Я верну стремянку в воскресенье.",
        en: "May I borrow your ladder on Saturday? I will bring the ladder back on Sunday.",
        noteRu: "Различает день, когда берёте вещь, и день возврата; отдельно напишите, зачем она нужна.",
        noteEn: "Distinguishes the borrowing day from the return day; add a short sentence explaining what you need it for.",
        tone: "je",
        formats: ["email"],
        tasks: ["12.1"]
      },
      {
        id: "p51",
        nl: "Mag Sara zaterdag met ons meerijden? Ik haal haar om half tien op.",
        speakNl: "Mag Sara zaterdag met ons meerijden? Ik haal haar om half tien op.",
        ru: "Можно ли Саре поехать с нами в субботу? Я заберу её в полдесятого.",
        en: "May Sara ride with us on Saturday? I will pick her up at 9:30.",
        noteRu: "Явный вопрос разрешения у родителя и точное время забора (в бланке 12.3 обращение Hoi Kim, — неформальное).",
        noteEn: "Explicit permission question to a parent plus exact pickup time (12.3 uses informal 'Hoi Kim,').",
        tone: "neutral",
        formats: ["note"],
        tasks: ["12.3"]
      },
      {
        id: "p53",
        nl: "Hoe laat vertrekt de klas? Hoe laat komen de kinderen terug?",
        speakNl: "Hoe laat vertrekt de klas? Hoe laat komen de kinderen terug?",
        ru: "Во сколько отправляется класс? Во сколько дети вернутся?",
        en: "What time does the class leave? What time will the children come back?",
        noteRu: "Два отдельных вопроса про выезд и возвращение; про одежду: Welke kleren moet mijn zoon aan?",
        noteEn: "Two separate questions for departure and return; for clothes: Welke kleren moet mijn zoon aan?",
        tone: "u",
        formats: ["email"],
        tasks: ["10.1"]
      },
      {
        id: "p54",
        nl: "Mijn zoon is allergisch voor melk.",
        speakNl: "Mijn zoon is allergisch voor melk.",
        ru: "У моего сына аллергия на молоко.",
        en: "My son is allergic to milk.",
        noteRu: "Короткое сообщение об аллергии для школьной поездки.",
        noteEn: "Short allergy note for a school excursion.",
        tone: "u",
        formats: ["email"],
        tasks: ["10.1"]
      }
    ]
  },
  {
    id: "work_study",
    group: "8. Работа, курсы, волонтёрство и абонемент",
    groupEn: "8. Jobs, courses, volunteering & memberships",
    items: [
      {
        id: "p55",
        nl: "Ik wil graag in uw bakkerij werken.",
        speakNl: "Ik wil graag in uw bakkerij werken.",
        ru: "Я хотел(а) бы работать в Вашей пекарне.",
        en: "I would like to work in your bakery.",
        noteRu: "Более официальный вариант: Ik wil graag solliciteren op de vacature voor verkoper.",
        noteEn: "More formal option: Ik wil graag solliciteren op de vacature voor verkoper.",
        tone: "u",
        formats: ["email"],
        tasks: ["3.1"]
      },
      {
        id: "p56",
        nl: "Ik heb twee jaar in een winkel gewerkt.",
        speakNl: "Ik heb twee jaar in een winkel gewerkt.",
        ru: "Я два года работал(а) в магазине.",
        en: "I worked in a shop for two years.",
        noteRu: "Конкретный опыт и срок; также подходит: Ik heb ervaring met dit werk en ik leer snel.",
        noteEn: "Concrete experience and duration; also useful: Ik heb ervaring met dit werk en ik leer snel.",
        tone: "neutral",
        formats: ["email", "form"],
        tasks: ["8.3", "3.1"]
      },
      {
        id: "p57",
        nl: "Ik ben beschikbaar op maandag, dinsdag en woensdag.",
        speakNl: "Ik ben beschikbaar op maandag, dinsdag en woensdag.",
        ru: "Я свободен / свободна в понедельник, вторник и среду.",
        en: "I am available on Monday, Tuesday, and Wednesday.",
        noteRu: "«beschikbaar» значит «свободен / могу» в общем смысле — подходит для работы, волонтёрства и курсов.",
        noteEn: "'beschikbaar' means 'free / available' in general — works for jobs, volunteering, and courses.",
        tone: "neutral",
        formats: ["email", "form"],
        tasks: ["3.1", "13.3"]
      },
      {
        id: "p58",
        nl: "Ik wil mijn lidmaatschap opzeggen vanaf 1 mei.",
        speakNl: "Ik wil mijn lidmaatschap opzeggen vanaf één mei.",
        ru: "Я хочу отменить свой абонемент с 1 мая.",
        en: "I want to cancel my membership starting May 1.",
        noteRu: "Укажите дату прекращения и причину (например, переезд).",
        noteEn: "State the end date and a short reason (such as moving).",
        tone: "u",
        formats: ["email"],
        tasks: ["6.1"]
      },
      {
        id: "p59",
        nl: "Ik ga volgende maand verhuizen.",
        speakNl: "Ik ga volgende maand verhuizen.",
        ru: "В следующем месяце я переезжаю.",
        en: "Next month I am moving.",
        noteRu: "Простая причина для отмены абонемента в 6.1.",
        noteEn: "Simple reason for canceling a membership in 6.1.",
        tone: "u",
        formats: ["email"],
        tasks: ["6.1"]
      },
      {
        id: "p60",
        nl: "Kunt u dit per e-mail bevestigen?",
        speakNl: "Kunt u dit per e-mail bevestigen?",
        ru: "Вы можете подтвердить это по электронной почте?",
        en: "Could you confirm this by email?",
        noteRu: "Явная просьба о письменном подтверждении (одного «Ik hoor graag van u.» для 6.1 недостаточно).",
        noteEn: "Explicit confirmation request ('Ik hoor graag van u.' alone is not enough for 6.1).",
        tone: "u",
        formats: ["email"],
        tasks: ["6.1"]
      },
      {
        id: "p61",
        nl: "Hoeveel kost de cursus? Wanneer begint de les?",
        speakNl: "Hoeveel kost de cursus? Wanneer begint de les?",
        ru: "Сколько стоит курс? Когда начинается занятие?",
        en: "How much does the course cost? When does the class start?",
        noteRu: "Два отдельных вопроса проще пересчитать перед сдачей, чем один сложный.",
        noteEn: "Two separate sentences are easier to double-check before finishing than one combined sentence.",
        tone: "u",
        formats: ["email"],
        tasks: ["8.1"]
      },
      {
        id: "p62",
        nl: "Ik wil beter Nederlands spreken.",
        speakNl: "Ik wil beter Nederlands spreken.",
        ru: "Я хочу лучше говорить по-нидерландски.",
        en: "I want to speak Dutch better.",
        noteRu: "Цель для анкеты языкового кафе (4.3) или курса (10.2).",
        noteEn: "Goal for a language café (4.3) or Dutch course form (10.2).",
        tone: "neutral",
        formats: ["form"],
        tasks: ["4.3", "10.2"]
      },
      {
        id: "p63",
        nl: "Ik heb een cursus gevolgd. Nu oefen ik thuis.",
        speakNl: "Ik heb een cursus gevolgd. Nu oefen ik thuis.",
        ru: "Я прошёл(прошла) курс. Сейчас я тренируюсь дома.",
        en: "I took a course. Now I practice at home.",
        noteRu: "Две простые фразы для поля об опыте изучения языка в анкете 10.2.",
        noteEn: "Two simple sentences for the language-learning field in form 10.2.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["10.2"]
      },
      {
        id: "p64",
        nl: "Ik heb nog geen ervaring met deze sport.",
        speakNl: "Ik heb nog geen ervaring met deze sport.",
        ru: "У меня пока нет опыта в этом виде спорта.",
        en: "I do not have any experience with this sport yet.",
        noteRu: "Ответ для поля спортивного опыта в анкете 6.3.",
        noteEn: "Answer for the sports-experience field in form 6.3.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["6.3"]
      },
      {
        id: "p65",
        nl: "Ik help graag mensen. Wanneer kan ik beginnen?",
        speakNl: "Ik help graag mensen. Wanneer kan ik beginnen?",
        ru: "Я люблю помогать людям. Когда я могу начать?",
        en: "I like helping people. When can I start?",
        noteRu: "В анкете 13.3 мотивацию впишите в поле «Waarom», а вопрос — в последнее поле формы.",
        noteEn: "In form 13.3, put your motivation in 'Waarom' and your own question in the final field.",
        tone: "u",
        formats: ["form"],
        tasks: ["13.3"]
      },
      {
        id: "p65b",
        nl: "Ik wil graag makkelijke Nederlandse boeken lenen.",
        speakNl: "Ik wil graag makkelijke Nederlandse boeken lenen.",
        ru: "Я хотел(а) бы брать простые книги на нидерландском.",
        en: "I would like to borrow easy Dutch books.",
        noteRu: "Ответ для поля о выборе книг в анкете библиотеки; можно также назвать жанр (romans, detectives, kookboeken).",
        noteEn: "Answer for the book-choice field on a library form; you can also name a genre (romans, detectives, kookboeken).",
        tone: "neutral",
        formats: ["form"],
        tasks: ["14.3"]
      },
      {
        id: "p65c",
        nl: "Ik wil op zaterdag komen. Ik wil lid worden, want ik lees graag.",
        speakNl: "Ik wil op zaterdag komen. Ik wil lid worden, want ik lees graag.",
        ru: "Я хочу приходить по субботам. Я хочу стать читателем, потому что люблю читать.",
        en: "I want to come on Saturday. I want to become a member because I enjoy reading.",
        noteRu: "Закрывает оба вопроса последнего поля анкеты библиотеки: конкретный день (zaterdag) и причину записи.",
        noteEn: "Answers both questions in the final field of the library form: the specific day (zaterdag) and your reason for joining.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["14.3"]
      }
    ]
  },
  {
    id: "forms",
    group: "9. Формуляры: поломки, потеря, кража и ущерб",
    groupEn: "9. Forms: repairs, lost items, theft & damage",
    items: [
      {
        id: "p66",
        nl: "De kraan lekt. Het raam is kapot.",
        speakNl: "De kraan lekt. Het raam is kapot.",
        ru: "Кран течёт. Окно сломано.",
        en: "The tap is leaking. The window is broken.",
        noteRu: "В анкете ремонта 1.3 сначала опишите обе поломки с картинок; просьба: Kunt u de kraan repareren?",
        noteEn: "In repair form 1.3, describe both picture problems first; request: Kunt u de kraan repareren?",
        tone: "neutral",
        formats: ["form"],
        tasks: ["1.3"]
      },
      {
        id: "p67",
        nl: "De lantaarnpaal is kapot. Er liggen vuilniszakken naast de bak.",
        speakNl: "De lantaarnpaal is kapot. Er liggen vuilniszakken naast de bak.",
        ru: "Уличный фонарь не работает. Рядом с контейнером лежат мешки с мусором.",
        en: "The streetlamp is broken. There are garbage bags next to the bin.",
        noteRu: "Описание двух уличных проблем по картинкам для муниципальной анкеты 3.3.",
        noteEn: "Describing two street issues from pictures in municipal form 3.3.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["3.3"]
      },
      {
        id: "p68",
        nl: "De schappen waren leeg. De vloer was nat. Er stond een lange rij.",
        speakNl: "De schappen waren leeg. De vloer was nat. Er stond een lange rij.",
        ru: "Полки были пустые. Пол был мокрый. Стояла длинная очередь.",
        en: "The shelves were empty. The floor was wet. There was a long line.",
        noteRu: "Три коротких предложения по трём картинкам в одном поле жалобы (11.2).",
        noteEn: "Three short sentences covering three picture problems in one complaint field (11.2).",
        tone: "neutral",
        formats: ["form"],
        tasks: ["11.2"]
      },
      {
        id: "p69",
        nl: "Ik ben mijn rugzak en mijn telefoon in de trein vergeten.",
        speakNl: "Ik ben mijn rugzak en mijn telefoon in de trein vergeten.",
        ru: "Я забыл(а) свой рюкзак и свой телефон в поезде.",
        en: "I left my backpack and my phone on the train.",
        noteRu: "В 2.3 потеряны два предмета; их цвета впишите в отдельное поле внешнего вида.",
        noteEn: "In 2.3 two items were lost; put their colors in the separate appearance field.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["2.3"]
      },
      {
        id: "p70",
        nl: "Mijn rugzak is rood. Mijn telefoon is zwart.",
        speakNl: "Mijn rugzak is rood. Mijn telefoon is zwart.",
        ru: "Мой рюкзак красный. Мой телефон чёрный.",
        en: "My backpack is red. My phone is black.",
        noteRu: "Отдельное описание каждого предмета для поля внешнего вида.",
        noteEn: "Separate description of each item for the appearance field.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["2.3"]
      },
      {
        id: "p71",
        nl: "De voorband van mijn fiets is lek.",
        speakNl: "De voorband van mijn fiets is lek.",
        ru: "У меня спустила передняя шина велосипеда.",
        en: "My front tyre is flat.",
        noteRu: "«voorband» — передняя шина (колесо — «voorwiel»); для 5.3 добавьте вторую поломку с картинки.",
        noteEn: "'voorband' means front tyre (wheel is 'voorwiel'); in 5.3 include the second picture issue too.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["5.3"]
      },
      {
        id: "p72",
        nl: "Een klasgenoot heeft de telefoon laten vallen.",
        speakNl: "Een klasgenoot heeft de telefoon laten vallen.",
        ru: "Одноклассник уронил телефон.",
        en: "A classmate dropped the phone.",
        noteRu: "Для поля «Wat is er gebeurd?» в 7.3; в поле повреждения напишите: Het scherm is kapot.",
        noteEn: "For 'Wat is er gebeurd?' in 7.3; in the damage field write: Het scherm is kapot.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["7.3"]
      },
      {
        id: "p73",
        nl: "De schade is ongeveer 50 euro.",
        speakNl: "De schade is ongeveer vijftig euro.",
        ru: "Ущерб составляет примерно 50 евро.",
        en: "The damage is about 50 euros.",
        noteRu: "Если поле формы ждёт только число (как в 7.3), введите сумму в формате бланка (например, 180).",
        noteEn: "If a form field expects a number (as in 7.3), enter the amount in the form's format (e.g. 180).",
        tone: "neutral",
        formats: ["form"],
        tasks: ["7.3"]
      },
      {
        id: "p74",
        nl: "Mijn rugzak en mijn jas zijn weg. Het slot is kapot.",
        speakNl: "Mijn rugzak en mijn jas zijn weg. Het slot is kapot.",
        ru: "Мой рюкзак и моя куртка пропали. Замок сломан.",
        en: "My backpack and my jacket are gone. The lock is broken.",
        noteRu: "Различайте кражу (weg / gestolen) и поломку (kapot); в поле внешнего вида опишите обе вещи.",
        noteEn: "Distinguish theft (weg / gestolen) from damage (kapot); describe both items in the appearance field.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["12.2"]
      },
      {
        id: "p95",
        nl: "De trui past niet, want hij is te klein.",
        speakNl: "De trui past niet, want hij is te klein.",
        ru: "Свитер не подходит, потому что он слишком маленький.",
        en: "The sweater does not fit because it is too small.",
        noteRu: "Глагол «passen» о размере; тот же шаблон для других вещей: De broek is te groot. / De schoenen zijn te klein.",
        noteEn: "The verb passen for size; same pattern for other items: De broek is te groot. / De schoenen zijn te klein.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["15.2"]
      },
      {
        id: "p96",
        nl: "Ik stuur het pakket morgen terug.",
        speakNl: "Ik stuur het pakket morgen terug.",
        ru: "Я отправлю посылку обратно завтра.",
        en: "I will send the parcel back tomorrow.",
        noteRu: "Разделяемый глагол terugsturen: «terug» уходит в конец. С модальным: Ik wil het pakket terugsturen.",
        noteEn: "Separable verb terugsturen: terug goes to the end. With a modal: Ik wil het pakket terugsturen.",
        tone: "neutral",
        formats: ["form"],
        tasks: ["15.2"]
      }
    ]
  },
  {
    id: "wijkkrant",
    group: "10. Заметка в районную газету (Wijkkrant)",
    groupEn: "10. Neighborhood paper (Wijkkrant)",
    items: [
      {
        id: "p75",
        nl: "Mijn favoriete sport is voetbal.",
        speakNl: "Mijn favoriete sport is voetbal.",
        ru: "Мой любимый вид спорта — футбол.",
        en: "My favorite sport is football.",
        noteRu: "Добавьте, когда и с кем занимаетесь: Ik fiets op zondag met mijn zus, want sporten is gezond.",
        noteEn: "Add when and with whom you exercise: Ik fiets op zondag met mijn zus, want sporten is gezond.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["2.2"]
      },
      {
        id: "p75b",
        nl: "Mijn favoriete eten is pasta.",
        speakNl: "Mijn favoriete eten is pasta.",
        ru: "Моя любимая еда — паста.",
        en: "My favorite food is pasta.",
        noteRu: "Добавьте, с кем едите и почему это вкусно: Ik eet vaak met mijn familie.",
        noteEn: "Add who you eat it with and why you enjoy it: Ik eet vaak met mijn familie.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["1.2"]
      },
      {
        id: "p76",
        nl: "Ik lees graag, want ik vind verhalen leuk.",
        speakNl: "Ik lees graag, want ik vind verhalen leuk.",
        ru: "Я люблю читать, потому что мне нравятся истории.",
        en: "I like to read because I enjoy stories.",
        noteRu: "Подбирайте причину по смыслу к выбранному хобби.",
        noteEn: "Match the reason naturally to the hobby you choose.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["5.2"]
      },
      {
        id: "p77",
        nl: "Ik woon al twee jaar in deze buurt. Ik vind de buurt rustig.",
        speakNl: "Ik woon al twee jaar in deze buurt. Ik vind de buurt rustig.",
        ru: "Я живу в этом районе уже два года. Мне кажется, район спокойный.",
        en: "I have lived in this neighborhood for two years. I find the neighborhood quiet.",
        noteRu: "Подходит для 4.2; не переносите «два года» в 8.2, где вы только что переехали.",
        noteEn: "Fits 4.2; do not copy 'two years' into 8.2, where you have just moved in.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["4.2"]
      },
      {
        id: "p78",
        nl: "Ik kom uit Polen en ik woon nu in Utrecht.",
        speakNl: "Ik kom uit Polen en ik woon nu in Utrecht.",
        ru: "Я из Польши, а сейчас живу в Утрехте.",
        en: "I am from Poland and I now live in Utrecht.",
        noteRu: "Знакомство с соседями: откуда вы и где живёте сейчас.",
        noteEn: "Introducing yourself to neighbors: where you are from and where you live now.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["8.2"]
      },
      {
        id: "p79",
        nl: "Vorig jaar ben ik naar Spanje geweest. We hebben daar veel gewandeld.",
        speakNl: "Vorig jaar ben ik naar Spanje geweest. We hebben daar veel gewandeld.",
        ru: "В прошлом году я ездил(а) в Испанию. Мы там много гуляли.",
        en: "Last year I went to Spain. We walked a lot there.",
        noteRu: "Прошедшее время для рассказа об отпуске (3.2).",
        noteEn: "Past tense for a holiday story (3.2).",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["3.2"]
      },
      {
        id: "p80",
        nl: "Als kind speelde ik vaak buiten.",
        speakNl: "Als kind speelde ik vaak buiten.",
        ru: "В детстве я часто играл(а) на улице.",
        en: "As a child I often played outside.",
        noteRu: "Простая конструкция для воспоминаний о детстве (10.3).",
        noteEn: "Simple past-tense starter for childhood memories (10.3).",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["10.3"]
      },
      {
        id: "p81",
        nl: "We hebben samen gedanst. Ik vond het leuk.",
        speakNl: "We hebben samen gedanst. Ik vond het leuk.",
        ru: "Мы вместе танцевали. Мне понравилось.",
        en: "We danced together. I enjoyed it.",
        noteRu: "Прошлое действие и впечатление для рассказа о первом занятии (12.4).",
        noteEn: "Past activity and impression for writing about a first lesson (12.4).",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["12.4"]
      },
      {
        id: "p82",
        nl: "Ik vind de zomer het fijnst.",
        speakNl: "Ik vind de zomer het fijnst.",
        ru: "Больше всего мне нравится лето.",
        en: "I like summer the best.",
        noteRu: "Выбор любимого времени года; добавьте, что вы обычно делаете в эту погоду.",
        noteEn: "Choosing a favorite season; add what you usually do in that weather.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["6.2"]
      },
      {
        id: "p82b",
        nl: "Ik wil graag een kappersopleiding volgen.",
        speakNl: "Ik wil graag een kappersopleiding volgen.",
        ru: "Я хотел(а) бы пройти обучение на парикмахера.",
        en: "I would like to take a hairdressing course.",
        noteRu: "Общий вариант: Ik wil graag een opleiding volgen. Добавьте, почему это интересно и где найдёте информацию.",
        noteEn: "General option: Ik wil graag een opleiding volgen. Add why it interests you and where you will look for info.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["7.2"]
      },
      {
        id: "p82c",
        nl: "Als kind las ik graag boeken en zwom ik vaak.",
        speakNl: "Als kind las ik graag boeken en zwom ik vaak.",
        ru: "В детстве я любил(а) читать книги и часто плавал(а).",
        en: "As a child, I enjoyed reading and often went swimming.",
        noteRu: "Прошедшее время для заметки о книгах и спорте; отрицательный ответ тоже верен: Ik las niet graag boeken en ik deed vroeger niet aan sport.",
        noteEn: "Past tense for writing about childhood books and sport; negative answers are also valid: Ik las niet graag boeken en ik deed vroeger niet aan sport.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["14.2"]
      },
      {
        id: "p97",
        nl: "Mijn buurman heeft een hond. De hond is lief en vrolijk.",
        speakNl: "Mijn buurman heeft een hond. De hond is lief en vrolijk.",
        ru: "У моего соседа есть собака. Собака ласковая и весёлая.",
        en: "My neighbor has a dog. The dog is sweet and cheerful.",
        noteRu: "Описание животного: чьё оно и какой у него характер (aardig, grappig, rustig). Перед существительным нужно -e: een vrolijke hond.",
        noteEn: "Describing an animal: whose it is and its character (aardig, grappig, rustig). Before a noun add -e: een vrolijke hond.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["15.3"]
      },
      {
        id: "p98",
        nl: "Hij laat de hond elke dag uit.",
        speakNl: "Hij laat de hond elke dag uit.",
        ru: "Он выгуливает собаку каждый день.",
        en: "He walks the dog every day.",
        noteRu: "Разделяемый глагол uitlaten: «uit» в конце. О себе: Ik laat mijn hond elke dag uit.",
        noteEn: "Separable verb uitlaten: uit goes to the end. About yourself: Ik laat mijn hond elke dag uit.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["15.3"]
      }
    ]
  },
  {
    id: "adverts",
    group: "11. Объявления (Advertenties) и отклик на объявление",
    groupEn: "11. Advertisements (Advertenties) & replying to an ad",
    items: [
      {
        id: "p88",
        nl: "Ik zoek iemand die mijn huis schoonmaakt.",
        speakNl: "Ik zoek iemand die mijn huis schoonmaakt.",
        ru: "Я ищу человека, который будет убирать мой дом.",
        en: "I am looking for someone who cleans my house.",
        noteRu: "В объявлении на доске приветствие и подпись не нужны; вариант: Ik zoek een schoonmaakhulp voor mijn huis. U maakt de keuken schoon.",
        noteEn: "A bulletin-board ad needs no greeting or signature; alternative: Ik zoek een schoonmaakhulp voor mijn huis. U maakt de keuken schoon.",
        tone: "neutral",
        formats: ["advert"],
        tasks: ["14.1"]
      },
      {
        id: "p88b",
        nl: "Ik heb elke vrijdag om tien uur hulp nodig.",
        speakNl: "Ik heb elke vrijdag om tien uur hulp nodig.",
        ru: "Мне нужна помощь каждую пятницу в десять часов.",
        en: "I need help every Friday at ten o'clock.",
        noteRu: "Указывает и день недели, и время начала (om tien uur / om 10.00 uur); просто «drie uur» — это длительность, а не время начала.",
        noteEn: "States both the day and start time (om tien uur / om 10.00 uur); plain 'drie uur' is a duration rather than a start time.",
        tone: "neutral",
        formats: ["advert"],
        tasks: ["14.1"]
      },
      {
        id: "p89",
        nl: "Ik bied een goede damesfiets aan.",
        speakNl: "Ik bied een goede damesfiets aan.",
        ru: "Я предлагаю (продаю) хороший женский велосипед.",
        en: "I am offering a good women's bicycle.",
        noteRu: "Разделяемый глагол «aanbieden» для объявлений о продаже или услуге (также: Te koop: een goede fiets. / Ik verkoop mijn fiets.).",
        noteEn: "Separable verb 'aanbieden' for selling or offering a service (also: Te koop: een goede fiets. / Ik verkoop mijn fiets.).",
        tone: "neutral",
        formats: ["advert"],
        tasks: []
      },
      {
        id: "p90",
        nl: "Heeft u interesse? U kunt mij bellen op 06-12345678.",
        speakNl: "Heeft u interesse? U kunt mij bellen op nul zes, een twee drie vier vijf zes zeven acht.",
        ru: "Вас это интересует? Вы можете позвонить мне по номеру 06-12345678.",
        en: "Are you interested? You can call me on 06-12345678.",
        noteRu: "Концовка объявления с вымышленным номером; вариант с почтой: U kunt mij mailen op anna@voorbeeld.nl.",
        noteEn: "Ad closing with a fictional phone number; email option: U kunt mij mailen op anna@voorbeeld.nl.",
        tone: "u",
        formats: ["advert"],
        tasks: ["14.1", "15.4"]
      },
      {
        id: "p91",
        nl: "Ik heb uw advertentie gezien en ik heb interesse in de fiets.",
        speakNl: "Ik heb uw advertentie gezien en ik heb interesse in de fiets.",
        ru: "Я видел(а) Ваше объявление, и меня интересует этот велосипед.",
        en: "I saw your advertisement and I am interested in the bicycle.",
        noteRu: "Начало письма в ответ на объявление; короче: Ik wil uw fiets graag kopen.",
        noteEn: "Opener when replying to an ad; shorter: Ik wil uw fiets graag kopen.",
        tone: "u",
        formats: ["email"],
        tasks: ["14.4"]
      },
      {
        id: "p92",
        nl: "Hoeveel kost de fiets? Wanneer kan ik komen kijken?",
        speakNl: "Hoeveel kost de fiets? Wanneer kan ik komen kijken?",
        ru: "Сколько стоит велосипед? Когда я могу прийти посмотреть?",
        en: "How much does the bicycle cost? When can I come have a look?",
        noteRu: "Два отдельных вопроса о цене и времени просмотра; вариант про цену: Wat is de prijs van de fiets?",
        noteEn: "Two separate questions for price and viewing time; price option: Wat is de prijs van de fiets?",
        tone: "u",
        formats: ["email"],
        tasks: ["14.4"]
      },
      {
        id: "p99",
        nl: "Ik verkoop mijn kast, want ik heb een nieuwe kast.",
        speakNl: "Ik verkoop mijn kast, want ik heb een nieuwe kast.",
        ru: "Я продаю свой шкаф, потому что у меня новый шкаф.",
        en: "I am selling my wardrobe because I have a new one.",
        noteRu: "Что продаётся и почему. Другая причина: Ik ga verhuizen. / Ik heb geen plaats meer.",
        noteEn: "What is for sale and why. Another reason: Ik ga verhuizen. / Ik heb geen plaats meer.",
        tone: "neutral",
        formats: ["advert"],
        tasks: ["15.4"]
      },
      {
        id: "p100",
        nl: "De kast is van hout en kost 60 euro.",
        speakNl: "De kast is van hout en kost zestig euro.",
        ru: "Шкаф деревянный и стоит 60 евро.",
        en: "The wardrobe is made of wood and costs 60 euros.",
        noteRu: "Материал и цена в одном предложении. Размер: De kast is 120 cm breed en 200 cm hoog.",
        noteEn: "Material and price in one sentence. Size: De kast is 120 cm breed en 200 cm hoog.",
        tone: "neutral",
        formats: ["advert"],
        tasks: ["15.4"]
      }
    ]
  },
  {
    id: "linking",
    group: "12. Как связать предложения",
    groupEn: "12. Linking sentences",
    items: [
      {
        id: "p83",
        nl: "Ik blijf thuis, want ik ben ziek.",
        speakNl: "Ik blijf thuis, want ik ben ziek.",
        ru: "Я остаюсь дома, потому что болею.",
        en: "I am staying home because I am sick.",
        noteRu: "После «want» порядок слов не меняется.",
        noteEn: "After 'want', normal word order does not change.",
        tone: "neutral",
        formats: ["email", "note", "wijkkrant"],
        tasks: ["5.1"]
      },
      {
        id: "p84",
        nl: "Het regent, maar ik ga toch fietsen.",
        speakNl: "Het regent, maar ik ga toch fietsen.",
        ru: "Идёт дождь, но я всё равно поеду на велосипеде.",
        en: "It is raining, but I am still going cycling.",
        noteRu: "После «maar» порядок слов не меняется; повторение подлежащего (ik) делает фразу яснее.",
        noteEn: "After 'maar', word order stays normal; repeating the subject (ik) keeps the sentence clear.",
        tone: "neutral",
        formats: ["wijkkrant"],
        tasks: ["6.2"]
      },
      {
        id: "p85",
        nl: "Ik ben ziek. Daarom kan ik morgen niet komen.",
        speakNl: "Ik ben ziek. Daarom kan ik morgen niet komen.",
        ru: "Я болен(на). Поэтому я не могу завтра прийти.",
        en: "I am sick. Therefore I cannot come tomorrow.",
        noteRu: "Сначала назовите причину, затем следствие с «Daarom» (после него идёт инверсия: kan ik).",
        noteEn: "Give the cause first, then the result with 'Daarom' (followed by inversion: kan ik).",
        tone: "neutral",
        formats: ["email", "note"],
        tasks: ["5.1"]
      },
      {
        id: "p86",
        nl: "Ik kan niet komen, omdat ik ziek ben.",
        speakNl: "Ik kan niet komen, omdat ik ziek ben.",
        ru: "Я не могу прийти, потому что я болен(на).",
        en: "I cannot come because I am sick.",
        noteRu: "В простом придаточном после «omdat» глагол уходит в конец (сравните: want ik ben ziek).",
        noteEn: "In a simple subordinate clause after 'omdat', the verb moves to the end (compare: want ik ben ziek).",
        tone: "neutral",
        formats: ["email", "note"],
        tasks: ["5.1"]
      },
      {
        id: "p87",
        nl: "Mijn buurvrouw helpt mij. Zij geeft de planten water.",
        speakNl: "Mijn buurvrouw helpt mij. Zij geeft de planten water.",
        ru: "Моя соседка помогает мне. Она поливает растения.",
        en: "My neighbor helps me. She waters the plants.",
        noteRu: "«Zij» отсылает к «mijn buurvrouw» — пример связности текста без союза.",
        noteEn: "'Zij' refers back to 'mijn buurvrouw' — an example of cohesion without a conjunction.",
        tone: "neutral",
        formats: ["wijkkrant", "email"],
        tasks: []
      }
    ]
  }
];
