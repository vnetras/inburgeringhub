// A2 Building Blocks: Interactive Grammar/Word-Order/Tone Drills + Safe A2 Phrase Templates + DUO Official Scoring Guide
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
    explainRu: "Если предложение начинается со слова времени или места (Morgen, Volgende week, Op maandag), подлежащее и глагол меняются местами (инверсия): Morgen GA IK...",
    explainEn: "When a sentence starts with a time or place expression (Morgen, Volgende week, Op maandag), the subject and verb swap places (inversion): Morgen GA IK..."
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
    explainRu: "Как указано в TaalCompleet A2 и правилах DUO: «Hoi» никогда не используют в письмах врачу, начальнику, учителю или в госорганы. Безопасный универсальный вариант — «Beste meneer/mevrouw ...».",
    explainEn: "As taught in TaalCompleet A2 and DUO guidelines: 'Hoi' is never used in emails to a doctor, boss, teacher, or government office. A safe universal choice is 'Beste meneer/mevrouw ...'."
  },
  {
    id: "d05", cat: "Тон письма (Прощание)", catEn: "Email tone (Sign-off)",
    promptRu: "Какая концовка подходит для делового письма (учителю, арендодателю, в магазин)?",
    promptEn: "Which closing is appropriate for a formal email (to a teacher, landlord, or store)?",
    options: [
      "Groetjes en een dikke kus, [Имя]",
      "Met vriendelijke groet, [Имя Фамилия]",
      "Veel liefs van mij, [Имя]"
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
    explainRu: "Глагол «stelen» образует Perfectum с «hebben» (heeft), а не с «zijn» (is). Вспомогательный глагол (heeft) стоит на 2-м месте, а причастие (gestolen / gekocht / gewerkt) — в КОНЦЕ предложения.",
    explainEn: "The verb 'stelen' forms the Perfectum with 'hebben' (heeft), not 'zijn' (is). The auxiliary verb (heeft) goes in 2nd position, and the past participle (gestolen / gekocht / gewerkt) goes at the END of the sentence."
  },
  {
    id: "d07", cat: "Модальные глаголы (kunnen / willen / moeten)", catEn: "Modal verbs (kunnen / willen / moeten)",
    promptRu: "Как правильно попросить перенести встречу?",
    promptEn: "How do you correctly ask to reschedule an appointment?",
    options: [
      "Ik wil verzetten onze afspraak.",
      "Ik wil graag verzetten onze afspraak.",
      "Ik wil onze afspraak graag verzetten."
    ],
    correct: 2,
    explainRu: "При модальном глаголе (wil / kan / moet) второй глагол (инфинитив — verzetten, ruilen, komen) ВСЕГДА уходит в самый конец предложения.",
    explainEn: "With a modal verb (wil / kan / moet), the second verb (infinitive — verzetten, ruilen, komen) ALWAYS goes to the very end of the sentence."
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
    explainRu: "«Daarom» (поэтому) стоит на 1-м месте → глагол «kan» обязан быть на 2-м месте: Daarom KAN IK niet komen! (А после «dus» можно и обычный порядок: Dus ik kan niet komen / Dus kan ik niet komen).",
    explainEn: "'Daarom' (therefore) is in 1st position → the verb 'kan' must be in 2nd position: Daarom KAN IK niet komen! (After 'dus', normal word order is also allowed: Dus ik kan niet komen / Dus kan ik niet komen)."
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
    explainRu: "Короткий прямой вопрос («Kun je misschien met mij ruilen?») — вежливый и самый безопасный вариант на A2. Второй вариант ошибочен грамматически (после «of» глаголы уходят в конец: «...of je met mij kunt ruilen», а «Ik vraag of...» звучит неестественно), а «Jij moet...» — слишком грубый приказ.",
    explainEn: "A short direct question ('Kun je misschien met mij ruilen?') is polite and the safest A2 choice. The second option is grammatically incorrect (after 'of', the verbs move to the end: '...of je met mij kunt ruilen', and 'Ik vraag of...' sounds unnatural), while 'Jij moet...' is too rude."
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
    promptRu: "В задании DUO есть буллит «Bied uw excuses aan». Какая фраза гарантированно закроет этот пункт?",
    promptEn: "A DUO task includes the bullet 'Bied uw excuses aan'. Which sentence is guaranteed to satisfy this requirement?",
    options: [
      "Het spijt mij heel erg dat ik niet kan komen.",
      "Ik wens u morgen heel veel plezier bij de les.",
      "Ik zie u volgende week weer op het werk."
    ],
    correct: 0,
    explainRu: "Если в задании есть буллит «Bied uw excuses aan», обязательно напишите «Het spijt mij (erg)» или «Mijn excuses voor het ongemak» — иначе потеряете баллы за Adequaatheid!",
    explainEn: "When a task includes the bullet 'Bied uw excuses aan', be sure to write 'Het spijt mij (erg)' or 'Mijn excuses voor het ongemak' — otherwise you will lose Adequaatheid points!"
  }
];

window.SCHRIJVEN_PHRASES = [
  {
    group: "Открытие письма (Opening)",
    groupEn: "Opening an email (Opening)",
    items: [
      { nl: "Ik schrijf u deze e-mail, omdat ...", ru: "Я пишу Вам это письмо, потому что ... (формально)", en: "I am writing you this email because ... (formal)" },
      { nl: "Ik stuur je een bericht, want ...", ru: "Я пишу тебе сообщение, потому что ... (коллеге/другу)", en: "I am sending you a message because ... (colleague/friend)" },
      { nl: "Ik heb een vraag over ...", ru: "У меня есть вопрос по поводу ...", en: "I have a question about ..." },
      { nl: "Bedankt voor uw uitnodiging / bericht.", ru: "Спасибо за Ваше приглашение / сообщение.", en: "Thank you for your invitation / message." }
    ]
  },
  {
    group: "Перенос встречи, болезнь, отгул",
    groupEn: "Rescheduling, illness & time off",
    items: [
      { nl: "Ik kan morgen helaas niet komen, want ik ben ziek.", ru: "Я, к сожалению, не могу завтра прийти, потому что я болен.", en: "Unfortunately, I cannot come tomorrow because I am sick." },
      { nl: "Ik wil onze afspraak graag verzetten.", ru: "Я хотел(а) бы перенести нашу встречу.", en: "I would like to reschedule our appointment." },
      { nl: "Kunnen wij een nieuwe afspraak maken op donderdag 14 mei?", ru: "Можем ли мы назначить новую встречу на четверг 14 мая?", en: "Can we make a new appointment for Thursday, May 14?" },
      { nl: "Ik wil graag op vrijdag een vrije dag vragen.", ru: "Я хотел(а) бы попросить выходной в пятницу.", en: "I would like to request a day off on Friday." },
      { nl: "Mijn collega Lisa kan mijn werk overnemen.", ru: "Моя коллега Лиза может взять на себя мою работу.", en: "My colleague Lisa can take over my work." },
      { nl: "Bedankt voor de uitnodiging, maar ik kan helaas niet komen.", ru: "Спасибо за приглашение, но я, к сожалению, не смогу прийти.", en: "Thank you for the invitation, but unfortunately I cannot come." },
      { nl: "Ik ga volgende maand verhuizen naar een nieuw adres.", ru: "В следующем месяце я переезжаю на новый адрес.", en: "Next month I am moving to a new address." }
    ]
  },
  {
    group: "Извинения, просьбы и жалобы",
    groupEn: "Apologies, requests & complaints",
    items: [
      { nl: "Het spijt mij erg dat ik niet kan komen.", ru: "Мне очень жаль, что я не могу прийти (закрывает «Bied uw excuses aan»!).", en: "I am very sorry that I cannot come (covers 'Bied uw excuses aan'!)." },
      { nl: "Mijn excuses voor het ongemak.", ru: "Прошу прощения за неудобства.", en: "My apologies for the inconvenience." },
      { nl: "De kraan in mijn keuken is kapot en lekt veel water.", ru: "Кран на моей кухне сломан и сильно течёт.", en: "The tap in my kitchen is broken and leaking a lot of water." },
      { nl: "Kunt u iemand sturen om dit te repareren?", ru: "Не могли бы Вы прислать кого-нибудь починить это?", en: "Could you send someone to repair this?" },
      { nl: "Ik wil het product graag ruilen of mijn geld terugkrijgen.", ru: "Я хотел(а) бы обменять товар или вернуть деньги.", en: "I would like to exchange the product or get my money back." }
    ]
  },
  {
    group: "Записка с поручениями (Bericht collega / buren)",
    groupEn: "Note with tasks (Colleague / neighbor)",
    items: [
      { nl: "Kun je alsjeblieft de planten water geven?", ru: "Можешь, пожалуйста, полить растения?", en: "Could you please water the plants?" },
      { nl: "Wil je de tafels schoonmaken en koffie zetten?", ru: "Не мог(ла) бы ты протереть столы и сделать кофе?", en: "Would you clean the tables and make coffee?" },
      { nl: "Vergeet niet om de deur op slot te doen.", ru: "Не забудь закрыть дверь на ключ.", en: "Don't forget to lock the door." },
      { nl: "Alvast heel erg bedankt voor je hulp!", ru: "Заранее огромное спасибо за помощь!", en: "Thank you so much in advance for your help!" }
    ]
  },
  {
    group: "Колонка Wijkkrant (простой рассказ 3–5 предложений)",
    groupEn: "Wijkkrant column (short 3–5 sentence story)",
    items: [
      { nl: "In het weekend ga ik graag naar het park.", ru: "На выходных я люблю ходить в парк.", en: "On the weekend I like to go to the park." },
      { nl: "Ik doe dat meestal samen met mijn gezin en vrienden.", ru: "Я обычно делаю это вместе с семьёй и друзьями.", en: "I usually do that together with my family and friends." },
      { nl: "Wij eten dan lekker samen en praten veel.", ru: "Мы тогда вкусно едим вместе и много разговариваем.", en: "We eat nicely together and talk a lot." },
      { nl: "Ik vind dat heel gezellig en ontspannend.", ru: "Я нахожу это очень уютным и расслабляющим.", en: "I find that very cozy and relaxing." }
    ]
  },
  {
    group: "Закрытие письма (Afsluiting)",
    groupEn: "Closing an email (Afsluiting)",
    items: [
      { nl: "Ik hoor graag van u.", ru: "Буду рад(а) Вашему ответу (формально).", en: "I look forward to hearing from you (formal)." },
      { nl: "Kunt u mij laten weten of dat lukt?", ru: "Не могли бы Вы сообщить, подойдёт ли это?", en: "Could you let me know if that works?" },
      { nl: "Met vriendelijke groet, [Имя Фамилия]", ru: "С уважением (врачу, боссу, учителю, в компанию).", en: "Kind regards (to a doctor, boss, teacher, or company)." },
      { nl: "Groetjes, [Имя]", ru: "Привет / Пока (коллеге, соседу, другу).", en: "Best / Cheers (to a colleague, neighbor, or friend)." }
    ]
  }
];
