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
      { nl: "Het regent, maar ik ga toch fietsen.", ru: "«maar» (но) — порядок слов НЕ меняется (обязательно ставьте подлежащее!).", en: "'maar' (but) — word order does NOT change (always keep the subject!)." },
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
      { nl: "Groetjes, [uw naam]", ru: "Привет / Пока (коллеге, соседу, другу).", en: "Best / Cheers (to a colleague, neighbor, or friend)." }
    ]
  }
];
