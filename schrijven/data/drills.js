// A2 Building Blocks: Interactive Grammar/Word-Order/Tone Drills + Safe A2 Phrase Templates + DUO-Style Scoring Guide
window.SCHRIJVEN_DRILLS = [
  {
    id: "d01", cat: "Порядок слов (Inversie)", catEn: "Word order (Inversion)",
    promptRu: "Выберите правильный порядок слов (глагол всегда на 2-м месте!):",
    promptEn: "Choose the correct word order (the verb is always in 2nd position!):",
    options: [
      "Morgen ik ga naar de tandarts.",
      "Morgen ga ik naar de tandarts.",
      "Morgen naar de tandarts ik ga."
    ],
    correct: 1,
    explainRu: "Если предложение начинается со слова времени или места (Morgen, Volgende week, Op maandag), глагол всегда стоит на 2-м месте, а подлежащее сразу после него (инверсия): Morgen GA IK...",
    explainEn: "When a sentence starts with a time or place expression (Morgen, Volgende week, Op maandag), the verb always stays in 2nd position with the subject right after it (inversion): Morgen GA IK..."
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
    explainRu: "После «omdat» (а также «als», «dat», «of») глагол ВСЕГДА уходит в самый конец придаточного предложения: ...omdat ik ziek BEN. С «want» порядок обычный: ...want ik ben ziek.",
    explainEn: "After 'omdat' (and also 'als', 'dat', 'of'), the verb ALWAYS moves to the very end of the subordinate clause: ...omdat ik ziek BEN. With 'want', word order stays normal: ...want ik ben ziek."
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
    explainRu: "«Liefs» и «Kus» используют только для семьи и близких друзей. Для всех формальных и полуформальных писем беспроигрышно подходит «Met vriendelijke groet,» (или «Vriendelijke groet,»).",
    explainEn: "'Liefs' and 'Kus' are only for family and close friends. For all formal and semi-formal emails, 'Met vriendelijke groet,' (or 'Vriendelijke groet,') is always a safe choice."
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
    explainRu: "При модальном глаголе (wil / kan / moet) второй глагол (инфинитив — verzetten, ruilen, komen) ВСЕГДА уходит в самый конец предложения. («Ik wil onze afspraak graag verzetten» тоже допустимо — главное, что «verzetten» стоит в конце.)",
    explainEn: "With a modal verb (wil / kan / moet), the second verb (infinitive — verzetten, ruilen, komen) ALWAYS goes to the very end. ('Ik wil onze afspraak graag verzetten' is also acceptable — the key rule is putting 'verzetten' at the end.)"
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
    explainRu: "С днями и датами в нидерландском всегда используют «op» (op maandag, op 14 mei), а с часами — строго «om» (om 14.00 uur). С месяцами и годами — «in» (in mei, in 2026).",
    explainEn: "Always use 'op' with days and dates (op maandag, op 14 mei), and strictly 'om' with clock times (om 14.00 uur). Use 'in' for months and years (in mei, in 2026)."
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
    group: "1. Открытие и тон: u или je (Opening)",
    groupEn: "1. Opening & tone: u vs je (Opening)",
    items: [
      { nl: "Beste mevrouw [De Vries],", ru: "Официально (врачу, боссу, учителю, в компанию): дальше везде «u / uw», в конце «Met vriendelijke groet,».", en: "Formal (doctor, boss, teacher, company): keep 'u / uw' throughout and close with 'Met vriendelijke groet,'." },
      { nl: "Hoi [Sanne],", ru: "Неформально (коллеге, соседу, другу): дальше везде «je / jouw», в конце «Groetjes,».", en: "Informal (colleague, neighbor, friend): keep 'je / jouw' throughout and close with 'Groetjes,'." },
      { nl: "Ik schrijf u deze e-mail, want ...", ru: "Я пишу Вам это письмо, потому что ... (после «want» порядок слов не меняется!).", en: "I am writing you this email because ... (after 'want', word order stays normal!)." },
      { nl: "Ik wil graag ...", ru: "Я хотел(а) бы ... (универсальное начало почти любой просьбы).", en: "I would like to ... (universal starter for almost any request)." },
      { nl: "Ik heb een vraag over [de cursus].", ru: "У меня есть вопрос по поводу [курса].", en: "I have a question about [the course]." }
    ]
  },
  {
    group: "2. Перенос встречи, болезнь, школа и отгул",
    groupEn: "2. Rescheduling, illness, school & time off",
    items: [
      { nl: "Ik kan morgen helaas niet komen, want ik ben ziek.", ru: "Я, к сожалению, не могу завтра прийти, потому что я болен.", en: "Unfortunately, I cannot come tomorrow because I am sick." },
      { nl: "Mijn zoon is ziek. Hij kan vandaag niet naar school komen.", ru: "Мой сын болен. Он сегодня не может прийти в школу.", en: "My son is sick. He cannot come to school today." },
      { nl: "Ik wil onze afspraak graag verzetten.", ru: "Я хотел(а) бы перенести нашу встречу.", en: "I would like to reschedule our appointment." },
      { nl: "Ik kan op [maandag] of [dinsdag] na [14.00] uur.", ru: "Я могу в [понедельник] или [вторник] после [14:00].", en: "I am available on [Monday] or [Tuesday] after [14:00]." },
      { nl: "Ik wil graag op [vrijdag] een vrije dag vragen.", ru: "Я хотел(а) бы попросить выходной в [пятницу].", en: "I would like to request a day off on [Friday]." },
      { nl: "Mijn collega [naam] kan mijn werk overnemen.", ru: "Мой коллега [имя] может взять на себя мою работу.", en: "My colleague [name] can take over my work." }
    ]
  },
  {
    group: "3. Извинения и жалобы (Excuses & klachten)",
    groupEn: "3. Apologies & complaints (Excuses & klachten)",
    items: [
      { nl: "Het spijt mij erg dat ik niet kan komen.", ru: "Мне очень жаль, что я не могу прийти (закрывает «Bied uw excuses aan»!).", en: "I am very sorry that I cannot come (covers 'Bied uw excuses aan'!)." },
      { nl: "Mijn excuses voor het ongemak.", ru: "Прошу прощения за неудобства.", en: "My apologies for the inconvenience." },
      { nl: "Ik heb een probleem met [de bestelling].", ru: "У меня проблема с [заказом].", en: "I have a problem with [the order]." },
      { nl: "Kunt u [de kraan] snel maken?", ru: "Не могли бы Вы быстро починить [кран]?", en: "Could you repair [the tap] soon?" },
      { nl: "Ik wil het product graag ruilen of mijn geld terugkrijgen.", ru: "Я хотел(а) бы обменять товар или вернуть деньги.", en: "I would like to exchange the product or get my money back." }
    ]
  },
  {
    group: "4. Записка с поручениями (Briefje / 3 картинки)",
    groupEn: "4. Note with tasks (Briefje / 3 pictures)",
    items: [
      { nl: "Kun je eerst [de planten water geven]?", ru: "Можешь сначала [полить растения]?", en: "Could you first [water the plants]?" },
      { nl: "Daarna kun je [de tafels schoonmaken].", ru: "Потом можешь [протереть столы] (инверсия после «Daarna»!).", en: "After that you can [clean the tables] (inversion after 'Daarna'!)." },
      { nl: "Wil je ook [de deur op slot doen]?", ru: "Не мог(ла) бы ты также [закрыть дверь на ключ]?", en: "Would you also [lock the door]?" },
      { nl: "Ik ben rond [18.00] uur weer thuis.", ru: "Я буду дома около [18:00].", en: "I will be back home around [18:00]." },
      { nl: "Alvast heel erg bedankt voor je hulp!", ru: "Заранее огромное спасибо за помощь!", en: "Thank you so much in advance for your help!" }
    ]
  },
  {
    group: "5. Колонка Wijkkrant (рамки под любую тему)",
    groupEn: "5. Wijkkrant column (frames for any topic)",
    items: [
      { nl: "Mijn favoriete [eten / sport / hobby] is ...", ru: "Моя любимая [еда / спорт / хобби] — это ...", en: "My favorite [food / sport / hobby] is ..." },
      { nl: "Ik [sport / kook / lees] graag, want het is gezond en leuk.", ru: "Я люблю [заниматься спортом / готовить / читать], потому что это полезно и интересно.", en: "I like to [exercise / cook / read] because it is healthy and fun." },
      { nl: "Ik woon al [twee] jaar in [deze buurt].", ru: "Я живу в [этом районе] уже [два] года.", en: "I have lived in [this neighborhood] for [two] years." },
      { nl: "Vorig jaar ben ik naar [Spanje] geweest.", ru: "В прошлом году я ездил(а) в [Испанию].", en: "Last year I went to [Spain]." },
      { nl: "Ik vind het heel gezellig, want ik doe het samen met mijn familie.", ru: "Мне это очень нравится, потому что я делаю это вместе с семьёй.", en: "I really enjoy it because I do it together with my family." }
    ]
  },
  {
    group: "6. Работа, абонемент и вопросы о курсе",
    groupEn: "6. Jobs, cancellations & course questions",
    items: [
      { nl: "Ik wil graag solliciteren op de vacature voor [verkoper].", ru: "Я хотел(а) бы откликнуться на вакансию [продавца].", en: "I would like to apply for the [salesperson] vacancy." },
      { nl: "Ik heb ervaring met [dit werk] en ik leer snel.", ru: "У меня есть опыт в [этой работе], и я быстро учусь.", en: "I have experience with [this work] and I learn quickly." },
      { nl: "Ik ben beschikbaar op [maandag, dinsdag en woensdag].", ru: "Я могу работать в [понедельник, вторник и среду].", en: "I am available on [Monday, Tuesday, and Wednesday]." },
      { nl: "Ik wil mijn lidmaatschap opzeggen vanaf [1 mei].", ru: "Я хочу отменить свой абонемент с [1 мая].", en: "I want to cancel my membership starting [May 1]." },
      { nl: "Hoeveel kost de cursus en wanneer begint de les?", ru: "Сколько стоит курс и когда начинается занятие?", en: "How much does the course cost and when does class start?" }
    ]
  },
  {
    group: "7. Приглашение, благодарность и совет другу",
    groupEn: "7. Inviting, thanking & giving advice",
    items: [
      { nl: "Ik wil je graag uitnodigen voor mijn verjaardag op [zaterdag].", ru: "Я хочу пригласить тебя на мой день рождения в [субботу].", en: "I would like to invite you to my birthday on [Saturday]." },
      { nl: "Het feest begint om [15.00] uur bij mij thuis.", ru: "Праздник начинается в [15:00] у меня дома.", en: "The party starts at [15:00] at my place." },
      { nl: "Heel erg bedankt voor het gezellige etentje gisteren!", ru: "Большое спасибо за уютный ужин вчера!", en: "Thank you so much for the lovely dinner yesterday!" },
      { nl: "Bedankt voor uw uitnodiging, maar ik kan helaas niet komen.", ru: "Спасибо за Ваше приглашение, но я, к сожалению, не смогу прийти.", en: "Thank you for your invitation, but unfortunately I cannot come." },
      { nl: "Misschien kun je [een cursus volgen]. Je kunt het beste [online kijken].", ru: "Может быть, ты можешь [пройти курс]. Лучше всего [посмотреть онлайн].", en: "Maybe you can [take a course]. Your best option is to [look online]." }
    ]
  },
  {
    group: "8. Формуляры: потеря, поломка и ущерб",
    groupEn: "8. Forms: lost items, repairs & damage",
    items: [
      { nl: "Ik ben mijn [zwarte tas] vergeten in de trein.", ru: "Я забыл(а) свою [чёрную сумку] в поезде.", en: "I left my [black bag] on the train." },
      { nl: "De [voorband] van mijn fiets is kapot.", ru: "[Переднее колесо] моего велосипеда сломано.", en: "The [front tire] of my bicycle is broken." },
      { nl: "Mijn zoon heeft per ongeluk [een raam] kapotgemaakt.", ru: "Мой сын случайно сломал [окно].", en: "My son accidentally broke [a window]." },
      { nl: "De schade is ongeveer [50] euro.", ru: "Ущерб составляет примерно [50] евро.", en: "The damage is about [50] euros." },
      { nl: "Ik ga volgende maand verhuizen naar [een nieuw adres].", ru: "В следующем месяце я переезжаю на [новый адрес].", en: "Next month I am moving to [a new address]." }
    ]
  },
  {
    group: "9. Связки под критерий Coherentie (+1 балл DUO)",
    groupEn: "9. Connectors for Coherentie (+1 DUO point)",
    items: [
      { nl: "Ik blijf thuis, want ik ben ziek.", ru: "«want» (потому что) — порядок слов НЕ меняется.", en: "'want' (because) — word order does NOT change." },
      { nl: "Het regent, maar ik ga toch fietsen.", ru: "«maar» (но) — порядок слов НЕ меняется (совет для A2: проще повторять подлежащее, чтобы не запутаться).", en: "'maar' (but) — word order does NOT change (A2 tip: repeating the subject keeps sentences clear and safe)." },
      { nl: "Daarom kan ik morgen niet komen.", ru: "«Daarom» (поэтому) — инверсия: глагол («kan») сразу на 2-м месте!", en: "'Daarom' (therefore) — inversion: verb ('kan') goes straight to 2nd position!" },
      { nl: "Ik kan niet komen, omdat ik ziek ben.", ru: "«omdat» (потому что) — глагол («ben») уходит в самый конец!", en: "'omdat' (because) — verb ('ben') moves to the very end!" },
      { nl: "Mijn buurvrouw helpt mij. Zij geeft de planten water.", ru: "Местоимения (hij / zij / die / dat) дают связность без повтора одних и тех же слов.", en: "Pronouns (hij / zij / die / dat) create cohesion without repeating the same noun." }
    ]
  },
  {
    group: "10. Закрытие письма и контакты (Afsluiting)",
    groupEn: "10. Closing & contact details (Afsluiting)",
    items: [
      { nl: "Ik hoor graag van u.", ru: "Буду рад(а) Вашему ответу (формально).", en: "I look forward to hearing from you (formal)." },
      { nl: "Kunt u mij bellen op [06-12345678] of een e-mail sturen?", ru: "Не могли бы Вы позвонить мне на [06-12345678] или написать на почту?", en: "Could you call me at [06-12345678] or send an email?" },
      { nl: "Laat je even weten of je kunt komen?", ru: "Дашь знать, сможешь ли прийти? (другу/коллеге).", en: "Will you let me know if you can come? (friend/colleague)." },
      { nl: "Met vriendelijke groet, [uw naam]", ru: "С уважением (врачу, боссу, учителю, в компанию).", en: "Kind regards (to a doctor, boss, teacher, or company)." },
      { nl: "Groetjes, [je naam]", ru: "Привет / Пока (коллеге, соседу, другу).", en: "Best / Cheers (to a colleague, neighbor, or friend)." }
    ]
  }
];
