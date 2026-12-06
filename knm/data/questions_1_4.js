// KNM 2025/2026 Question Bank — Part 1: Themes 1 to 4 (80 realistic exam questions)
window.KNM_QUESTIONS_1_4 = [
  // ===================== THEMA 1: WERK EN INKOMEN (20 vragen) =====================
  {
    id: "t1_01", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Karim krijgt zijn eerste loonstrook. Hij ziet dat het bedrag op zijn bankrekening lager is dan het brutoloon in zijn contract.",
    contextRu: "Карим получает свой первый расчётный лист. Он видит, что сумма на его банковском счёте меньше, чем brutoloon в контракте.",
    contextEn: "Karim receives his first payslip. He sees that the amount in his bank account is lower than the brutoloon (gross salary) in his contract.",
    questionNl: "Waarom krijgt Karim minder geld op zijn rekening dan zijn brutoloon?",
    questionRu: "Почему Карим получает на счёт меньше денег, чем указано в brutoloon?",
    questionEn: "Why does Karim receive less money in his bank account than his gross salary?",
    options: [
      { nl: "De werkgever heeft een fout gemaakt bij het overmaken.", ru: "Работодатель допустил ошибку при переводе зарплаты.", en: "The employer made a mistake when transferring the salary." },
      { nl: "De werkgever houdt eerst belasting en premies in.", ru: "Работодатель сначала удерживает налоги и взносы.", en: "The employer first deducts taxes and social security contributions." },
      { nl: "De eerste maand houdt de werkgever 30 procent als borg in.", ru: "В первый месяц работодатель удерживает 30% в качестве залога.", en: "In the first month, the employer withholds 30 percent as a deposit." }
    ],
    correct: 1,
    explainNl: "De werkgever houdt loonheffing (belasting en sociale premies) in van het brutoloon. Het bedrag dat overblijft is het nettoloon.",
    explainRu: "Работодатель удерживает подоходный налог (loonheffing) и социальные/пенсионные взносы из brutoloon. Остаток — nettoloon — приходит на счёт.",
    explainEn: "The employer deducts loonheffing (payroll tax and social security contributions) from the brutoloon (gross salary). The remaining amount paid into your bank account is the nettoloon (net salary).",
    vocab: [{ nl: "brutoloon", ru: "зарплата до налогов", en: "gross salary" }, { nl: "nettoloon", ru: "зарплата на руки", en: "net salary" }, { nl: "loonheffing", ru: "налог с зарплаты", en: "payroll tax" }]
  },
  {
    id: "t1_02", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Amira tekent een tijdelijk arbeidscontract van 6 maanden bij een winkel. De werkgever wil een proeftijd van één maand in het contract zetten.",
    contextRu: "Амира подписывает временный трудовой договор на 6 месяцев в магазине. Работодатель хочет включить испытательный срок 1 месяц.",
    contextEn: "Amira signs a temporary employment contract for 6 months at a shop. The employer wants to include a one-month proeftijd (probation period) in the contract.",
    questionNl: "Mag de werkgever een proeftijd opnemen in een contract van 6 maanden?",
    questionRu: "Имеет ли работодатель право ставить испытательный срок в контракте на 6 месяцев?",
    questionEn: "Is the employer allowed to include a probation period in a 6-month contract?",
    options: [
      { nl: "Nee, bij een contract van 6 maanden of korter mag geen proeftijd.", ru: "Нет, при контракте на 6 месяцев или короче испытательный срок запрещён.", en: "No, a probation period is not allowed in a contract of 6 months or shorter." },
      { nl: "Ja, bij een contract van 6 maanden mag één maand proeftijd.", ru: "Да, при контракте на 6 месяцев разрешён один месяц испытательного срока.", en: "Yes, a 6-month contract allows a one-month probation period." },
      { nl: "Ja, als de werkgever en werknemer dat samen schriftelijk afspreken.", ru: "Да, если работодатель и работник письменно договорятся об этом.", en: "Yes, if the employer and employee agree on it in writing." }
    ],
    correct: 0,
    explainNl: "Volgens de Nederlandse wet mag er géén proeftijd staan in een tijdelijk contract van 6 maanden of korter.",
    explainRu: "По закону Нидерландов в срочном контракте длительностью 6 месяцев и меньше испытательный срок (proeftijd) ЗАПРЕЩЁН. Дольше 6 мес. и короче 2 лет — макс. 1 мес.; от 2 лет или бессрочный — макс. 2 мес.",
    explainEn: "Under Dutch law, a proeftijd (probation period) is NOT allowed in a fixed-term contract of 6 months or shorter. For contracts longer than 6 months and shorter than 2 years, the maximum is 1 month; for contracts of 2 years or longer, or permanent contracts, up to 2 months.",
    vocab: [{ nl: "de proeftijd", ru: "испытательный срок", en: "probation period" }, { nl: "tijdelijk contract", ru: "временный контракт", en: "temporary contract" }]
  },
  {
    id: "t1_03", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Piotr is 's ochtends erg ziek met hoge koorts en kan niet werken. Zijn manager vraagt via WhatsApp precies welke ziekte Piotr heeft.",
    contextRu: "Пётр утром сильно заболел с высокой температурой и не может работать. Менеджер спрашивает в WhatsApp, чем именно болеет Пётр.",
    contextEn: "Piotr is very sick in the morning with a high fever and cannot work. His manager asks via WhatsApp exactly what illness Piotr has.",
    questionNl: "Wat moet Piotr volgens de wet doen?",
    questionRu: "Что Пётр обязан сделать по закону?",
    questionEn: "What must Piotr do according to the law?",
    options: [
      { nl: "Hij moet een briefje van de huisarts sturen met zijn diagnose.", ru: "Он должен отправить справку от семейного врача с диагнозом.", en: "He must send a doctor's note from his huisarts (GP) with his diagnosis." },
      { nl: "Hij meldt zich direct ziek, maar hij hoeft niet te vertellen welke ziekte hij heeft.", ru: "Он сразу сообщает о болезни, но не обязан называть свой диагноз.", en: "He reports sick right away, but he does not have to say what illness he has." },
      { nl: "Hij moet zelf een vervanger regelen voordat hij thuis mag blijven.", ru: "Он должен сам найти себе замену, прежде чем остаться дома.", en: "He must arrange a replacement himself before he is allowed to stay home." }
    ],
    correct: 1,
    explainNl: "U moet zich direct ziek melden bij uw werkgever, maar wegens privacy hoeft u niet te zeggen wat uw medische klachten zijn. Alleen de bedrijfsarts mag medische vragen stellen.",
    explainRu: "Вы обязаны сообщить о болезни в первый день, но по закону о приватности НЕ обязаны называть диагноз работодателю (это обсуждают только с bedrijfsarts). Справок от huisarts в Нидерландах не выдают.",
    explainEn: "You must report sick to your employer immediately, but for privacy reasons you do not have to disclose your medical symptoms or diagnosis. Only the bedrijfsarts (company doctor) may ask medical questions, and Dutch GPs do not issue sick notes.",
    vocab: [{ nl: "zich ziek melden", ru: "сообщить о больничном", en: "to call in sick" }, { nl: "de bedrijfsarts", ru: "врач работодателя", en: "company doctor" }]
  },
  {
    id: "t1_04", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Nadia werkt al vier jaar in een hotel. Het hotel gaat failliet en Nadia wordt buiten haar schuld ontslagen.",
    contextRu: "Надя работает в отеле уже 4 года. Отель банкротится, и Надю увольняют не по её вине.",
    contextEn: "Nadia has worked at a hotel for four years. The hotel goes bankrupt and Nadia is dismissed through no fault of her own.",
    questionNl: "Waar moet Nadia een werkloosheidsuitkering aanvragen?",
    questionRu: "Куда Надя должна подать заявление на пособие по безработице?",
    questionEn: "Where must Nadia apply for unemployment benefit?",
    options: [
      { nl: "Bij de Belastingdienst.", ru: "В налоговую службу.", en: "At the Belastingdienst (Tax Administration)." },
      { nl: "Bij het UWV.", ru: "В ведомство UWV.", en: "At the UWV." },
      { nl: "Bij de Sociale Verzekeringsbank.", ru: "В банк соцстрахования SVB.", en: "At the Sociale Verzekeringsbank (SVB)." }
    ],
    correct: 1,
    explainNl: "Het UWV regelt de WW-uitkering als u buiten uw eigen schuld werkloos wordt en voldoende arbeidsverleden heeft.",
    explainRu: "Пособие по безработице WW оформляется через UWV (обычно онлайн с DigiD на werk.nl / uwv.nl).",
    explainEn: "The UWV handles the WW-uitkering (unemployment benefit) if you become unemployed through no fault of your own and have sufficient work history. You normally apply online with DigiD via werk.nl or uwv.nl.",
    vocab: [{ nl: "failliet gaan", ru: "обанкротиться", en: "to go bankrupt" }, { nl: "ontslagen worden", ru: "быть уволенным", en: "to be dismissed / fired" }, { nl: "WW-uitkering", ru: "пособие по безработице", en: "unemployment benefit (WW)" }]
  },
  {
    id: "t1_05", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Hassan heeft nog nooit in Nederland gewerkt. Hij heeft geen inkomen en bijna geen spaargeld meer om boodschappen en huur te betalen.",
    contextRu: "Хассан ещё никогда не работал в Нидерландах. У него нет дохода и почти не осталось сбережений на еду и аренду.",
    contextEn: "Hassan has never worked in the Netherlands. He has no income and almost no savings left to pay for groceries and rent.",
    questionNl: "Welke uitkering kan Hassan aanvragen en waar?",
    questionRu: "Какое пособие может запросить Хассан и где?",
    questionEn: "Which benefit can Hassan apply for, and where?",
    options: [
      { nl: "Een WW-uitkering bij het UWV.", ru: "Пособие WW в UWV.", en: "A WW-uitkering (unemployment benefit) at the UWV." },
      { nl: "Een bijstandsuitkering bij de gemeente.", ru: "Социальное пособие bijstand в муниципалитете.", en: "A bijstandsuitkering (social assistance benefit) at the gemeente (municipality)." },
      { nl: "Een AOW-uitkering bij de SVB.", ru: "Пенсию AOW в SVB.", en: "An AOW-uitkering (state pension) at the SVB." }
    ],
    correct: 1,
    explainNl: "Wie geen recht heeft op WW en te weinig inkomen en vermogen heeft om van te leven, kan een bijstandsuitkering aanvragen bij de gemeente.",
    explainRu: "Если нет права на WW (не работал раньше) и не хватает средств к существованию, обращаются за bijstandsuitkering в gemeente.",
    explainEn: "Anyone who is not entitled to WW benefit and has too little income and assets to live on can apply for a bijstandsuitkering (social assistance) at the gemeente (municipality).",
    vocab: [{ nl: "de bijstandsuitkering", ru: "социальное пособие", en: "social assistance benefit" }, { nl: "het vermogen", ru: "сбережения / активы", en: "assets / savings" }]
  },
  {
    id: "t1_06", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Elena werkt voltijd (fulltime) in een schoonmaakbedrijf. Een kennis biedt haar extra werk aan op zaterdag, waarbij ze contant betaald krijgt zonder belasting te betalen.",
    contextRu: "Елена работает полный день в клининговой фирме. Знакомый предлагает ей подработку по субботам с оплатой наличными без уплаты налогов.",
    contextEn: "Elena works full-time at a cleaning company. An acquaintance offers her extra work on Saturdays, paid in cash without paying taxes.",
    questionNl: "Wat is het grootste risico als Elena dit 'zwarte werk' aanneemt?",
    questionRu: "Каков главный риск, если Елена согласится на эту «чёрную» работу?",
    questionEn: "What is the biggest risk if Elena accepts this undeclared work ('zwart werken')?",
    options: [
      { nl: "Ze riskeert een boete en is niet verzekerd bij ziekte.", ru: "Ей грозит штраф, и она не застрахована при болезни.", en: "She risks a fine and is not insured in case of illness." },
      { nl: "Ze verliest direct haar verblijfsvergunning in Nederland.", ru: "Она сразу теряет вид на жительство в Нидерландах.", en: "She immediately loses her residence permit in the Netherlands." },
      { nl: "Haar werkgever meldt haar loon automatisch bij de Belastingdienst.", ru: "Её работодатель автоматически сообщает о зарплате в Belastingdienst.", en: "Her employer automatically reports her wages to the Belastingdienst." }
    ],
    correct: 0,
    explainNl: "Zwart werken is verboden. U betaalt geen belasting en premies, bouwt geen rechten op en kunt een hoge boete krijgen.",
    explainRu: "Zwart werken (работа без налогов) запрещено законом: грозит крупный штраф, нет защиты при травме, нет стажа для WW и пенсии.",
    explainEn: "Zwart werken (working off the books without paying taxes) is illegal. You pay no taxes or social contributions, build up no entitlement to sick pay, WW, or pension, and can receive a heavy fine.",
    vocab: [{ nl: "zwart werken", ru: "работать нелегально", en: "to work off the books / undeclared" }, { nl: "een boete", ru: "штраф", en: "a fine" }]
  },
  {
    id: "t1_07", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Samir werkt al een jaar in een fabriek. In mei krijgt hij een extra bedrag op zijn rekening van ongeveer 8% van zijn jaarloon.",
    contextRu: "Самир работает на заводе уже год. В мае он получает на счёт дополнительную сумму около 8% от годовой зарплаты.",
    contextEn: "Samir has worked in a factory for a year. In May, he receives an extra amount in his bank account equal to about 8% of his annual salary.",
    questionNl: "Hoe heet dit wettelijk verplichte extra bedrag?",
    questionRu: "Как называется эта обязательная по закону доплата?",
    questionEn: "What is this legally required extra payment called?",
    options: [
      { nl: "De zorgtoeslag.", ru: "Субсидия zorgtoeslag.", en: "Zorgtoeslag (healthcare allowance)." },
      { nl: "Het vakantiegeld.", ru: "Отпускные vakantiegeld.", en: "Vakantiegeld (holiday allowance)." },
      { nl: "De kinderbijslag.", ru: "Детское пособие kinderbijslag.", en: "Kinderbijslag (child benefit)." }
    ],
    correct: 1,
    explainNl: "Elke werknemer in Nederland heeft wettelijk recht op minimaal 8% vakantiegeld over het brutoloon, meestal uitbetaald in mei.",
    explainRu: "Каждый работник в Нидерландах по закону имеет право минимум на 8% отпускных (vakantiegeld) от годового брутто-дохода, обычно выплачиваются в мае.",
    explainEn: "Every employee in the Netherlands is legally entitled to at least 8% vakantiegeld (holiday allowance) on top of their gross annual salary, usually paid out in May.",
    vocab: [{ nl: "vakantiegeld", ru: "отпускные", en: "holiday allowance" }, { nl: "wettelijk verplicht", ru: "обязательный по закону", en: "legally required" }]
  },
  {
    id: "t1_08", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Leyla wil graag in de zorg werken, maar haar diploma komt uit het buitenland. Ze wil weten welk niveau haar diploma in Nederland heeft.",
    contextRu: "Лейла хочет работать в медицине/уходе, но её диплом получен за границей. Она хочет узнать, какому уровню он соответствует в Нидерландах.",
    contextEn: "Leyla wants to work in healthcare, but her diploma is from abroad. She wants to know what level her diploma corresponds to in the Netherlands.",
    questionNl: "Wat moet Leyla laten doen?",
    questionRu: "Что должна сделать Лейла?",
    questionEn: "What should Leyla have done?",
    options: [
      { nl: "Een diplomawaardering aanvragen via IDW.", ru: "Заказать оценку диплома через IDW.", en: "Request a diplomawaardering (credential evaluation) via IDW." },
      { nl: "Een nieuw diploma aanvragen bij de gemeente.", ru: "Запросить новый диплом в муниципалитете.", en: "Apply for a new diploma at the gemeente (municipality)." },
      { nl: "Haar diploma zelf laten vertalen door een vriend.", ru: "Попросить знакомого перевести диплом.", en: "Have a friend informally translate her diploma for her." }
    ],
    correct: 0,
    explainNl: "Via Internationale Diplomawaardering (IDW) kunt u uw buitenlandse diploma officieel laten vergelijken met het Nederlandse onderwijssysteem.",
    explainRu: "Официальную оценку иностранного диплома (diplomawaardering) делают через IDW (для проходящих inburgering часто один раз бесплатно!).",
    explainEn: "Through Internationale Diplomawaardering (IDW), you can have your foreign diploma officially evaluated against the Dutch education system (often free once for people required to complete inburgering).",
    vocab: [{ nl: "de diplomawaardering", ru: "оценка диплома", en: "credential / diploma evaluation" }]
  },
  {
    id: "t1_09", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Ahmed krijgt een WW-uitkering van het UWV. Hij wil twee weken op vakantie naar familie in het buitenland.",
    contextRu: "Ахмед получает пособие по безработице WW от UWV. Он хочет поехать в отпуск на две недели к семье за границу.",
    contextEn: "Ahmed receives a WW-uitkering (unemployment benefit) from the UWV. He wants to go on holiday for two weeks to visit family abroad.",
    questionNl: "Wat moet Ahmed doen voordat hij vertrekt?",
    questionRu: "Что Ахмед обязан сделать перед отъездом?",
    questionEn: "What must Ahmed do before he leaves?",
    options: [
      { nl: "Niets, want hij heeft geen werkgever meer.", ru: "Ничего, ведь у него больше нет работодателя.", en: "Nothing, because he no longer has an employer." },
      { nl: "Hij moet zijn vakantie vooraf doorgeven aan het UWV.", ru: "Он должен заранее сообщить об отпуске в UWV.", en: "He must report his holiday to the UWV in advance." },
      { nl: "Hij moet zijn uitkering eerst helemaal stopzetten.", ru: "Он должен сначала полностью закрыть пособие.", en: "He must cancel his benefit completely first." }
    ],
    correct: 1,
    explainNl: "Met een WW-uitkering heeft u recht op vakantiedagen (meestal 20 dagen per jaar), maar u bent verplicht uw vakantie vooraf te melden bij het UWV.",
    explainRu: "Получатель WW имеет право на отпуск (обычно 20 дней в год), но ОБЯЗАН заранее уведомить UWV, иначе грозит штраф и возврат денег.",
    explainEn: "With a WW-uitkering you are entitled to holiday days (usually 20 days per year), but you are legally required to report your holiday to the UWV in advance; otherwise you risk a fine and repayment.",
    vocab: [{ nl: "vooraf doorgeven", ru: "сообщить заранее", en: "to report in advance" }]
  },
  {
    id: "t1_10", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Mariam werkt al 6 maanden bij een bedrijf. Haar werkgever betaalt haar plotseling al twee maanden geen salaris meer en reageert niet op haar vragen.",
    contextRu: "Мариам работает в компании 6 месяцев. Работодатель внезапно не платит ей зарплату уже два месяца и игнорирует её вопросы.",
    contextEn: "Mariam has worked at a company for 6 months. Suddenly, her employer has stopped paying her salary for two months and does not respond to her questions.",
    questionNl: "Waar kan Mariam hulp of juridisch advies krijgen?",
    questionRu: "Где Мариам может получить помощь или юридический совет?",
    questionEn: "Where can Mariam get help or legal advice?",
    options: [
      { nl: "Bij de vakbond of bij Het Juridisch Loket.", ru: "В профсоюзе или в Het Juridisch Loket.", en: "At a vakbond (trade union) or Het Juridisch Loket." },
      { nl: "Bij het UWV of de Kamer van Koophandel in haar regio.", ru: "В UWV или в Торговой палате (KvK) в её регионе.", en: "At the UWV or the Chamber of Commerce (KvK) in her region." },
      { nl: "Bij de Sociale Verzekeringsbank of de Belastingdienst.", ru: "В Sociale Verzekeringsbank (SVB) или в Belastingdienst.", en: "At the Sociale Verzekeringsbank (SVB) or the Belastingdienst." }
    ],
    correct: 0,
    explainNl: "Bij een arbeidsconflict over loon kunt u hulp vragen aan uw vakbond of gratis juridisch advies inwinnen bij Het Juridisch Loket.",
    explainRu: "При трудовых спорах (невыплата зарплаты, незаконное увольнение) помогают профсоюз (vakbond) и бесплатная консультация Het Juridisch Loket.",
    explainEn: "In a labor dispute over unpaid wages or unfair dismissal, you can seek help from your vakbond (trade union) or get free legal advice from Het Juridisch Loket.",
    vocab: [{ nl: "de vakbond", ru: "профсоюз", en: "trade union" }, { nl: "Het Juridisch Loket", ru: "бесплатная юр. консультация", en: "free legal advice desk" }]
  },
  {
    id: "t1_11", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Yusuf wil zelf een kapperszaak beginnen als zelfstandige zonder personeel (zzp'er).",
    contextRu: "Юсуф хочет открыть собственную парикмахерскую как индивидуальный предприниматель (zzp'er).",
    contextEn: "Yusuf wants to start his own hair salon as a self-employed person without staff (zzp'er).",
    questionNl: "Waar moet Yusuf zijn nieuwe bedrijf eerst officieel inschrijven?",
    questionRu: "Где Юсуф должен сначала официально зарегистрировать свой бизнес?",
    questionEn: "Where must Yusuf officially register his new business first?",
    options: [
      { nl: "Bij het UWV.", ru: "В ведомстве UWV.", en: "At the UWV." },
      { nl: "Bij de Kamer van Koophandel.", ru: "В Торговой палате KvK.", en: "At the Kamer van Koophandel (KvK / Chamber of Commerce)." },
      { nl: "Bij de IND.", ru: "В иммиграционной службе IND.", en: "At the IND (Immigration and Naturalisation Service)." }
    ],
    correct: 1,
    explainNl: "Elke ondernemer of zzp'er in Nederland moet zijn bedrijf inschrijven in het Handelsregister van de Kamer van Koophandel (KvK).",
    explainRu: "Каждый предприниматель (zzp'er) обязан зарегистрировать бизнес в Kamer van Koophandel (KvK). Данные в налоговую передаются автоматически.",
    explainEn: "Every entrepreneur or zzp'er in the Netherlands must register their business in the Trade Register of the Kamer van Koophandel (KvK). The KvK automatically passes the details to the Belastingdienst.",
    vocab: [{ nl: "de zzp'er", ru: "самозанятый / ИП без персонала", en: "self-employed person / freelancer" }, { nl: "Kamer van Koophandel (KvK)", ru: "Торговая палата", en: "Chamber of Commerce (KvK)" }]
  },
  {
    id: "t1_12", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Fatima werkt in een grote supermarkt. Op haar contract staat dat de 'cao Supermarkten' geldt.",
    contextRu: "Фатима работает в крупном супермаркете. В её договоре указано, что действует «cao Supermarkten».",
    contextEn: "Fatima works at a large supermarket. Her contract states that the 'cao Supermarkten' applies.",
    questionNl: "Wat is een cao?",
    questionRu: "Что такое CAO?",
    questionEn: "What is a cao?",
    options: [
      { nl: "Een collectief contract met afspraken voor een hele beroepssector.", ru: "Коллективный договор с условиями труда для целой отрасли.", en: "A collective labor agreement setting employment terms for an entire sector." },
      { nl: "Een arbeidscontract dat de gemeente voor u registreert.", ru: "Трудовой договор, который регистрирует муниципалитет.", en: "An employment contract registered by the municipality." },
      { nl: "Een werkvergunning van het UWV voor nieuwe werknemers.", ru: "Разрешение на работу от UWV для новых сотрудников.", en: "A work permit from the UWV for new employees." }
    ],
    correct: 0,
    explainNl: "Een cao (collectieve arbeidsovereenkomst) wordt afgesproken tussen werkgeversorganisaties en vakbonden en regelt arbeidsvoorwaarden voor een hele bedrijfstak.",
    explainRu: "CAO — это коллективное отраслевое соглашение между работодателями и профсоюзами (зарплаты, надбавки, отпуска, переработки).",
    explainEn: "A cao (collectieve arbeidsovereenkomst) is a collective labor agreement negotiated between employer organizations and trade unions covering wages, bonuses, leave, and working conditions for an entire industry.",
    vocab: [{ nl: "de arbeidsvoorwaarden", ru: "условия труда", en: "terms of employment" }]
  },
  {
    id: "t1_13", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Tarik heeft een sollicitatiegesprek bij een logistiek bedrijf. De interviewer vraagt of hij het goed vindt om een VOG aan te leveren.",
    contextRu: "Тарик проходит собеседование в логистической компании. Рекрутер спрашивает, готов ли он предоставить VOG.",
    contextEn: "Tarik has a job interview at a logistics company. The interviewer asks if he is willing to provide a VOG.",
    questionNl: "Wat is een VOG?",
    questionRu: "Что такое VOG?",
    questionEn: "What is a VOG?",
    options: [
      { nl: "Een verklaring dat uw verleden geen bezwaar is voor deze baan.", ru: "Справка о том, что ваше прошлое не мешает работе на этой должности.", en: "A certificate confirming that your criminal record is not an obstacle for this job." },
      { nl: "Een medische verklaring van de huisarts dat u gezond bent.", ru: "Медицинская справка от семейного врача о состоянии здоровья.", en: "A medical certificate from your huisarts (GP) confirming you are healthy." },
      { nl: "Een officieel bewijs dat u uw inburgeringsexamen hebt gehaald.", ru: "Официальное подтверждение сдачи экзамена inburgering.", en: "Official proof that you have passed your inburgering (civic integration) exam." }
    ],
    correct: 0,
    explainNl: "Een VOG is een verklaring van Justis dat uw gedrag in het verleden geen bezwaar vormt voor het uitvoeren van een bepaalde functie (bijv. in onderwijs, zorg of transport).",
    explainRu: "VOG — справка об отсутствии препятствующих работе судимостей; её часто требуют в школах, медицине, транспорте и охране.",
    explainEn: "A VOG (Verklaring Omtrent het Gedrag / Certificate of Conduct) is issued by Justis and confirms that your past behavior poses no objection to performing a specific job (commonly required in education, healthcare, transport, and security).",
    vocab: [{ nl: "VOG", ru: "справка о несудимости для работы", en: "Certificate of Conduct (VOG)" }]
  },
  {
    id: "t1_14", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Sofia werkt via een uitzendbureau in een magazijn. Ze raakt gewond tijdens haar werk en kan een paar weken niet werken.",
    contextRu: "София работает через кадровое агентство (uitzendbureau) на складе. Она получает травму на работе и несколько недель не может работать.",
    contextEn: "Sofia works in a warehouse through an uitzendbureau (temp agency). She gets injured at work and cannot work for a few weeks.",
    questionNl: "Wie betaalt haar loon of uitkering tijdens ziekte als ze via een uitzendbureau werkt?",
    questionRu: "Кто оплачивает её больничный при работе через uitzendbureau?",
    questionEn: "Who pays her wages or benefit during illness when she works through a temp agency?",
    options: [
      { nl: "Het bedrijf waar zij tijdelijk werkt betaalt haar ziekteloon.", ru: "Компания, где она временно работает, платит ей больничный.", en: "The client company where she temporarily works pays her sick pay." },
      { nl: "Het uitzendbureau of het UWV, afhankelijk van haar contract.", ru: "Кадровое агентство или UWV — в зависимости от типа контракта.", en: "The uitzendbureau (temp agency) or the UWV, depending on her contract." },
      { nl: "De gemeente betaalt het loon via de bijstandsuitkering.", ru: "Муниципалитет выплачивает зарплату через пособие bijstand.", en: "The gemeente (municipality) pays her wages through bijstandsuitkering." }
    ],
    correct: 1,
    explainNl: "Ook uitzendkrachten zijn verzekerd bij ziekte: het uitzendbureau betaalt door of het UWV betaalt een Ziektewet-uitkering.",
    explainRu: "Работники через uitzendbureau тоже защищены при болезни: платит либо агентство, либо UWV по Ziektewet.",
    explainEn: "Temp agency workers are also insured during illness: depending on the contract, either the uitzendbureau continues paying wages or the UWV pays a Ziektewet (Sickness Benefits Act) benefit.",
    vocab: [{ nl: "het uitzendbureau", ru: "кадровое агентство", en: "temporary employment agency" }, { nl: "de Ziektewet", ru: "закон о выплатах по болезни", en: "Sickness Benefits Act" }]
  },
  {
    id: "t1_15", theme: 1, visual: "werk_contract", isNew2025: true,
    contextNl: "Hana heeft een baan gevonden bij een kantoor. Haar schoonvader vindt dat een getrouwde vrouw niet buitenshuis mag werken en wil dat ze ontslag neemt.",
    contextRu: "Хана нашла работу в офисе. Её свёкор считает, что замужняя женщина не должна работать вне дома, и требует, чтобы она уволилась.",
    contextEn: "Hana has found a job at an office. Her father-in-law believes that a married woman should not work outside the home and wants her to resign.",
    questionNl: "Wat zegt de Nederlandse wet over deze situatie?",
    questionRu: "Что говорит нидерландский закон о такой ситуации?",
    questionEn: "What does Dutch law say about this situation?",
    options: [
      { nl: "Hana moet toestemming vragen aan haar schoonvader.", ru: "Хана должна получить разрешение у свёкра.", en: "Hana must ask her father-in-law for permission." },
      { nl: "Hana beslist helemaal zelf of zij gaat werken.", ru: "Хана сама решает, выходить ли ей на работу.", en: "Hana decides completely for herself whether she will work." },
      { nl: "Haar echtgenoot moet vooraf akkoord geven aan de werkgever.", ru: "Её муж обязан заранее дать согласие работодателю.", en: "Her husband must give prior approval to the employer." }
    ],
    correct: 1,
    explainNl: "In Nederland hebben mannen en vrouwen gelijke rechten en zelfbeschikkingsrecht. Niemand mag een vrouw verbieden om te werken of eigen geld te verdienen.",
    explainRu: "Новое требование KNM 2025/2026: право женщин на самоопределение (zelfbeschikkingsrecht) и экономическую самостоятельность. Никто не вправе запрещать женщине работать.",
    explainEn: "In the Netherlands, men and women have equal rights and zelfbeschikkingsrecht (the right to self-determination), including financial independence. No one is allowed to forbid a woman from working or earning her own income.",
    vocab: [{ nl: "zelfbeschikkingsrecht", ru: "право на самоопределение", en: "right to self-determination" }, { nl: "financieel zelfstandig", ru: "финансово независимый", en: "financially independent" }]
  },
  {
    id: "t1_16", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Darius werkt 40 uur per week in de bouw. Zijn werkgever betaalt hem minder dan het wettelijk minimumloon omdat Darius nieuw is in Nederland.",
    contextRu: "Дариус работает 40 часов в неделю на стройке. Работодатель платит ему меньше минимальной зарплаты, потому что Дариус недавно в Нидерландах.",
    contextEn: "Darius works 40 hours a week in construction. His employer pays him less than the statutory minimum wage because Darius is new in the Netherlands.",
    questionNl: "Mag de werkgever minder dan het minimumloon betalen?",
    questionRu: "Имеет ли работодатель право платить меньше минимальной зарплаты?",
    questionEn: "Is the employer allowed to pay less than the minimum wage?",
    options: [
      { nl: "Ja, tijdens de eerste zes maanden voor buitenlandse werknemers.", ru: "Да, в первые шесть месяцев работы для иностранных сотрудников.", en: "Yes, during the first six months for foreign workers." },
      { nl: "Nee, elke werknemer heeft recht op minstens het minimumloon.", ru: "Нет, каждый работник имеет право минимум на законный МРОТ.", en: "No, every employee is entitled to at least the statutory minimum wage." },
      { nl: "Ja, als Darius daar mondeling mee akkoord gaat bij zijn baas.", ru: "Да, если Дариус устно согласится на это со своим начальником.", en: "Yes, if Darius agrees to it verbally with his boss." }
    ],
    correct: 1,
    explainNl: "Het wettelijk minimumloon geldt voor iedereen die legaal in Nederland werkt. Onderbetaling is verboden en kan gemeld worden bij de Nederlandse Arbeidsinspectie.",
    explainRu: "Законный минимум (wettelijk minimumloon) обязателен для всех без исключения. Нарушение можно сообщить в Arbeidsinspectie.",
    explainEn: "The wettelijk minimumloon (statutory minimum wage) applies to everyone working legally in the Netherlands without exception. Underpayment is illegal and can be reported to the Nederlandse Arbeidsinspectie (Labour Inspectorate).",
    vocab: [{ nl: "wettelijk minimumloon", ru: "законная минимальная зарплата", en: "statutory minimum wage" }, { nl: "Arbeidsinspectie", ru: "инспекция труда", en: "Labour Inspectorate" }]
  },
  {
    id: "t1_17", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Rashid solliciteert op een functie als administratief medewerker. Hij krijgt een afwijzing met de reden: 'Wij nemen liever geen mensen met uw achternaam aan.'",
    contextRu: "Рашид откликается на вакансию офисного сотрудника. Ему приходит отказ с причиной: «Мы предпочитаем не нанимать людей с вашей фамилией».",
    contextEn: "Rashid applies for a job as an administrative assistant. He receives a rejection stating: 'We prefer not to hire people with your surname.'",
    questionNl: "Wat is waar over deze afwijzing?",
    questionRu: "Что верно относительно такого отказа?",
    questionEn: "What is true about this rejection?",
    options: [
      { nl: "Dat is arbeidsmarktdiscriminatie en is verboden volgens artikel 1 van de Grondwet.", ru: "Это дискриминация на рынке труда, запрещённая статьёй 1 Конституции.", en: "That is labor market discrimination and is prohibited under Article 1 of the Constitution." },
      { nl: "Een particulier bedrijf mag kandidaten op uiterlijk of afkomst selecteren.", ru: "Частная компания имеет право отбирать кандидатов по внешности или происхождению.", en: "A private company is allowed to select candidates based on appearance or origin." },
      { nl: "De regels tegen discriminatie gelden bij de overheid, niet bij winkels.", ru: "Правила против дискриминации действуют в госорганах, но не в частных магазинах.", en: "Anti-discrimination rules apply to government bodies, not to private shops." }
    ],
    correct: 0,
    explainNl: "Discriminatie bij sollicitaties op basis van afkomst, naam, geloof, leeftijd of geslacht is streng verboden. U kunt dit melden bij het College voor de Rechten van de Mens of een antidiscriminatiebureau.",
    explainRu: "Дискриминация при найме по происхождению, фамилии, религии или полу запрещена для всех работодателей (и частных, и государственных). Жалоба подаётся в College voor de Rechten van de Mens или antidiscriminatiebureau.",
    explainEn: "Hiring discrimination based on origin, surname, religion, age, or gender is strictly prohibited for both private and public employers. You can report it to the College voor de Rechten van de Mens (Netherlands Institute for Human Rights) or an anti-discrimination office.",
    vocab: [{ nl: "arbeidsmarktdiscriminatie", ru: "дискриминация при найме", en: "labor market discrimination" }]
  },
  {
    id: "t1_18", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Eva is zwanger en werkt in loondienst bij een bakkerij. Ze vraagt zich af of ze betaald verlof krijgt rond de bevalling.",
    contextRu: "Ева беременна и работает по найму в пекарне. Она спрашивает, положен ли ей оплачиваемый отпуск по беременности и родам.",
    contextEn: "Eva is pregnant and employed at a bakery. She wonders whether she will get paid leave around childbirth.",
    questionNl: "Waar heeft Eva wettelijk recht op?",
    questionRu: "На что Ева имеет право по закону?",
    questionEn: "What is Eva legally entitled to?",
    options: [
      { nl: "Op minimaal 16 weken betaald zwangerschaps- en bevallingsverlof.", ru: "Минимум на 16 недель оплачиваемого декретного отпуска.", en: "At least 16 weeks of paid pregnancy and maternity leave." },
      { nl: "Op maximaal vier weken onbetaald verlof rond de bevalling.", ru: "Максимум на четыре недели неоплачиваемого отпуска.", en: "A maximum of four weeks of unpaid leave around childbirth." },
      { nl: "Op doorbetaling van de helft van haar loon gedurende acht weken.", ru: "На выплату половины зарплаты в течение восьми недель.", en: "Payment of half her salary for eight weeks." }
    ],
    correct: 0,
    explainNl: "Zwangere werknemers hebben wettelijk recht op minimaal 16 weken betaald zwangerschaps- en bevallingsverlof en zijn beschermd tegen ontslag wegens zwangerschap.",
    explainRu: "Беременная работница имеет право минимум на 16 недель оплачиваемого отпуска (4–6 недель до родов и минимум 10 после) и защищена от увольнения.",
    explainEn: "Pregnant employees are legally entitled to at least 16 weeks of paid pregnancy and maternity leave (4–6 weeks before delivery and at least 10 weeks after) and are protected against dismissal due to pregnancy.",
    vocab: [{ nl: "zwangerschapsverlof", ru: "отпуск по беременности", en: "pregnancy leave" }, { nl: "bevallingsverlof", ru: "отпуск после родов", en: "maternity leave (after birth)" }]
  },
  {
    id: "t1_19", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Omar neemt zelf ontslag omdat hij geen zin meer heeft in zijn baan, zonder dat hij al nieuw werk heeft.",
    contextRu: "Омар увольняется по собственному желанию, потому что ему надоела работа, не найдя предварительно новую.",
    contextEn: "Omar resigns on his own because he no longer feels like doing his job, without having found a new job yet.",
    questionNl: "Krijgt Omar een WW-uitkering van het UWV?",
    questionRu: "Получит ли Омар пособие по безработице WW от UWV?",
    questionEn: "Will Omar receive a WW-uitkering (unemployment benefit) from the UWV?",
    options: [
      { nl: "Ja, omdat hij langer dan zes maanden premie heeft betaald.", ru: "Да, потому что он платил взносы дольше шести месяцев.", en: "Yes, because he paid social security contributions for more than six months." },
      { nl: "Nee, hij is zelf gestopt met zijn werk.", ru: "Нет, он уволился по собственному желанию.", en: "No, he quit his job himself." },
      { nl: "Ja, maar hij moet eerst vier weken wachten.", ru: "Да, но сначала ему нужно подождать четыре недели.", en: "Yes, but he has to wait four weeks first." }
    ],
    correct: 1,
    explainNl: "Als u zelf ontslag neemt zonder dringende reden, bent u verwijtbaar werkloos en krijgt u géén WW-uitkering.",
    explainRu: "При увольнении по собственному желанию (zelf ontslag nemen) вы считаетесь безработным по своей вине и теряете право на пособие WW.",
    explainEn: "If you resign voluntarily without an urgent reason, you are considered verwijtbaar werkloos (culpably unemployed) and are NOT entitled to a WW-uitkering.",
    vocab: [{ nl: "zelf ontslag nemen", ru: "уволиться самому", en: "to resign voluntarily" }, { nl: "verwijtbaar werkloos", ru: "безработный по своей вине", en: "culpably unemployed" }]
  },
  {
    id: "t1_20", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "De heer De Vries wordt 67 jaar en stopt met werken. Hij heeft 40 jaar in Nederland gewoond en gewerkt.",
    contextRu: "Господину де Врису исполняется 67 лет, и он выходит на пенсию. Он 40 лет жил и работал в Нидерландах.",
    contextEn: "Mr. De Vries turns 67 and retires from work. He has lived and worked in the Netherlands for 40 years.",
    questionNl: "Welk basispensioen krijgt hij van de overheid?",
    questionRu: "Какую базовую государственную пенсию он получает?",
    questionEn: "Which basic state pension does he receive from the government?",
    options: [
      { nl: "De AOW-uitkering.", ru: "Пенсию AOW.", en: "The AOW-uitkering (state old-age pension)." },
      { nl: "De bijstandsuitkering.", ru: "Пособие bijstand.", en: "The bijstandsuitkering (social assistance benefit)." },
      { nl: "De WW-uitkering.", ru: "Пособие WW.", en: "The WW unemployment benefit." }
    ],
    correct: 0,
    explainNl: "Iedereen die in Nederland heeft gewoond of gewerkt bouwt AOW op (2% per jaar in de 50 jaar vóór de AOW-leeftijd). De SVB betaalt de AOW.",
    explainRu: "AOW (Algemene Ouderdomswet) — государственная базовая пенсия от SVB. За каждый год проживания/работы в Нидерландах начисляется 2% от полной AOW (50 лет = 100%).",
    explainEn: "Everyone who has lived or worked in the Netherlands builds up AOW (state old-age pension) at 2% per year over the 50 years before AOW age (50 years = 100%). The SVB pays the AOW.",
    vocab: [{ nl: "de AOW", ru: "государственная пенсия по старости", en: "Dutch state old-age pension (AOW)" }]
  },

  // ===================== THEMA 2: OMGANGSVORMEN, WAARDEN EN NORMEN (20 vragen) =====================
  {
    id: "t2_01", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Bilal heeft om 10.00 uur een afspraak bij zijn nieuwe collega. Door een vertraagde trein komt hij 20 minuten later.",
    contextRu: "У Билала назначена встреча с новым коллегой в 10:00. Из-за задержки поезда он опоздает на 20 минут.",
    contextEn: "Bilal has an appointment with his new colleague at 10:00. Because of a delayed train, he will arrive 20 minutes late.",
    questionNl: "Wat is in Nederland gebruikelijk en beleefd om te doen?",
    questionRu: "Что принято и вежливо сделать в Нидерландах?",
    questionEn: "What is customary and polite to do in the Netherlands?",
    options: [
      { nl: "Gewoon komen wanneer de trein aankomt, want 20 minuten is niet erg.", ru: "Просто прийти, когда приедет поезд, ведь 20 минут — не страшно.", en: "Just show up whenever the train arrives, because 20 minutes is not a big deal." },
      { nl: "Zo snel mogelijk bellen of een bericht sturen om te melden dat hij later is.", ru: "Как можно скорее позвонить или написать, чтобы предупредить об опоздании.", en: "Call or send a message as soon as possible to let them know he will be late." },
      { nl: "Na de afspraak per e-mail een nieuwe datum vragen.", ru: "После времени встречи попросить по e-mail новую дату.", en: "Email after the appointment time to ask for a new date." }
    ],
    correct: 1,
    explainNl: "Op tijd komen is erg belangrijk in Nederland. Als u toch te laat komt, laat u dat altijd zo vroeg mogelijk weten.",
    explainRu: "Пунктуальность в Нидерландах очень важна. Если вы опаздываете даже на 10–15 минут, обязательно предупредите заранее звонком или сообщением.",
    explainEn: "Being on time (op tijd komen) is very important in the Netherlands. If you are going to be late, even by 10–15 minutes, always call or text as early as possible.",
    vocab: [{ nl: "op tijd komen", ru: "приходить вовремя", en: "to arrive on time" }, { nl: "vertraagd", ru: "задержанный (о транспорте)", en: "delayed (transport)" }]
  },
  {
    id: "t2_02", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een vader wil dat zijn 19-jarige dochter trouwt met een neef uit het buitenland. De dochter wil dit niet en wil verder studeren.",
    contextRu: "Отец хочет, чтобы его 19-летняя дочь вышла замуж за двоюродного брата из-за границы. Дочь не хочет и хочет продолжить учёбу.",
    contextEn: "A father wants his 19-year-old daughter to marry a cousin from abroad. The daughter does not want this and wants to continue her studies.",
    questionNl: "Wat geldt volgens de Nederlandse wet en waarden?",
    questionRu: "Что действует согласно нидерландскому закону и ценностям?",
    questionEn: "What applies according to Dutch law and values?",
    options: [
      { nl: "Ouders mogen beslissen over het huwelijk van hun kinderen tot 21 jaar.", ru: "Родители могут решать вопрос брака детей до 21 года.", en: "Parents may decide on their children's marriage until age 21." },
      { nl: "De dochter kiest zelf of en met wie zij trouwt.", ru: "Дочь сама решает, выходить ли замуж и за кого.", en: "The daughter chooses for herself whether and whom she marries." },
      { nl: "De familie mag het huwelijk regelen volgens de eigen traditie.", ru: "Семья вправе устроить брак по собственным традициям.", en: "The family may arrange the marriage according to its own traditions." }
    ],
    correct: 1,
    explainNl: "Iedereen vanaf 18 jaar bepaalt zelf of en met wie hij of zij trouwt. Huwelijksdwang en achterlating zijn strafbaar in Nederland.",
    explainRu: "Ключевой принцип KNM 2025/2026: принудительный брак (huwelijksdwang) уголовно наказуем. Каждый совершеннолетний сам выбирает партнёра, и закон выше традиций.",
    explainEn: "Everyone aged 18 and over decides for themselves whether and whom to marry. Forced marriage (huwelijksdwang) and abandonment abroad (achterlating) are criminal offenses in the Netherlands, and Dutch law takes precedence over tradition.",
    vocab: [{ nl: "huwelijksdwang", ru: "принудительный брак", en: "forced marriage" }, { nl: "strafbaar", ru: "уголовно наказуемо", en: "punishable by law / criminal offense" }]
  },
  {
    id: "t2_03", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Tijdens een vergadering op het werk zegt een Nederlandse collega tegen Anna: 'Ik vind jouw plan niet zo goed, het kost te veel tijd.'",
    contextRu: "На рабочем совещании голландский коллега говорит Анне: «Мне не очень нравится твой план, он занимает слишком много времени».",
    contextEn: "During a meeting at work, a Dutch colleague tells Anna: 'I don't think your plan is very good; it takes too much time.'",
    questionNl: "Hoe is deze opmerking in Nederland meestal bedoeld?",
    questionRu: "Как обычно следует понимать такое замечание в Нидерландах?",
    questionEn: "How is this remark usually meant in the Netherlands?",
    options: [
      { nl: "De collega mag Anna persoonlijk niet en wil dat zij weggaat.", ru: "Коллега лично не любит Анну и хочет её ухода.", en: "The colleague dislikes Anna personally and wants her to leave." },
      { nl: "De collega geeft direct en eerlijk zijn mening over het werk.", ru: "Коллега прямо и честно высказывает мнение о работе.", en: "The colleague is giving a direct and honest opinion about the work." },
      { nl: "Anna mag tijdens de rest van de vergadering niets meer zeggen.", ru: "Анне больше нельзя высказываться на этом совещании.", en: "Anna is not allowed to say anything else during the rest of the meeting." }
    ],
    correct: 1,
    explainNl: "Nederlanders zijn vaak direct op het werk. Kritiek gaat meestal over het plan of het werk en is bedoeld om samen een betere oplossing te vinden.",
    explainRu: "Голландская прямолинейность (directheid) на работе относится к задаче, а не к личности; ожидается открытая дискуссия и конструктивный ответ.",
    explainEn: "Dutch people are often direct at work (directheid). Criticism usually targets the plan or task, not the person, and is meant to spark open discussion and find a better solution together.",
    vocab: [{ nl: "de directheid", ru: "прямолинейность", en: "directness" }, { nl: "kritiek", ru: "критика", en: "criticism" }]
  },
  {
    id: "t2_04", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Kees en zijn man Mark wonen naast Samir. Ze lopen hand in hand door de straat.",
    contextRu: "Кеес и его муж Марк живут по соседству с Самиром. Они идут по улице за руку.",
    contextEn: "Kees and his husband Mark live next door to Samir. They walk down the street holding hands.",
    questionNl: "Wat zegt de Nederlandse wet over relaties tussen mensen van hetzelfde geslacht?",
    questionRu: "Что говорит нидерландский закон об отношениях между людьми одного пола?",
    questionEn: "What does Dutch law say about relationships between people of the same sex?",
    options: [
      { nl: "Ze mogen wel samenwonen, maar ze mogen niet officieel trouwen.", ru: "Они могут жить вместе, но не имеют права вступать в официальный брак.", en: "They may live together, but they are not allowed to officially marry." },
      { nl: "Ze hebben precies dezelfde rechten en mogen in Nederland trouwen.", ru: "У них точно такие же права, и они могут вступать в брак в Нидерландах.", en: "They have the exact same rights and are allowed to marry in the Netherlands." },
      { nl: "Ze mogen een geregistreerd partnerschap sluiten, maar geen burgerlijk huwelijk.", ru: "Они могут оформить зарегистрированное партнёрство, но не официальный брак.", en: "They may enter a registered partnership, but not a civil marriage." }
    ],
    correct: 1,
    explainNl: "Nederland stelde in 2001 als eerste land ter wereld het huwelijk open voor paren van hetzelfde geslacht. Discriminatie op basis van seksuele gerichtheid is verboden.",
    explainRu: "Нидерланды в 2001 году первыми в мире легализовали однополые браки. Дискриминация и оскорбления по ориентации строго запрещены.",
    explainEn: "In 2001, the Netherlands became the first country in the world to legalize same-sex marriage. Same-sex couples have equal rights, and discrimination based on sexual orientation is strictly prohibited.",
    vocab: [{ nl: "hetzelfde geslacht", ru: "один и тот же пол", en: "the same sex" }, { nl: "seksuele gerichtheid", ru: "сексуальная ориентация", en: "sexual orientation" }]
  },
  {
    id: "t2_05", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Noura is uitgenodigd voor het verjaardagsfeestje van haar Nederlandse buurvrouw om 15.00 uur. De uitnodiging zegt niets over avondeten.",
    contextRu: "Нура приглашена на день рождения к голландской соседке в 15:00. В приглашении ничего не сказано про ужин.",
    contextEn: "Noura is invited to her Dutch neighbor's birthday party at 3:00 PM. The invitation does not mention dinner.",
    questionNl: "Wat gebeurt er meestal rond etenstijd bij een Nederlands verjaardagsbezoek?",
    questionRu: "Что обычно происходит ближе ко времени ужина на голландском дне рождения?",
    questionEn: "What usually happens around dinnertime at a Dutch birthday visit?",
    options: [
      { nl: "Gasten vertrekken vóór het eten, tenzij ze zijn uitgenodigd.", ru: "Гости уходят до ужина, если их не пригласили остаться.", en: "Guests leave before dinner unless they have been explicitly invited to stay." },
      { nl: "De gastvrouw kookt een uitgebreid diner voor alle bezoekers.", ru: "Хозяйка готовит большой ужин для всех пришедших гостей.", en: "The hostess cooks an elaborate dinner for all visitors." },
      { nl: "Elke gast neemt een warme maaltijd mee voor de hele groep.", ru: "Каждый гость приносит горячее блюдо на всю компанию.", en: "Each guest brings a hot meal for the entire group." }
    ],
    correct: 0,
    explainNl: "In Nederland blijven bezoekers alleen eten als dat vooraf is afgesproken of duidelijk wordt aangeboden. Voorafgaand krijg je koffie met taart en later een drankje met hapjes.",
    explainRu: "В Нидерландах на ужин остаются только по прямому приглашению (mee-eten). На дневном празднике обычно подают кофе с тортом и закуски, после чего гости уходят до 18:00.",
    explainEn: "In the Netherlands, guests only stay for dinner (mee-eten) if agreed in advance or clearly offered. Afternoon visits typically include coffee with cake followed by drinks and snacks, and guests leave before 18:00.",
    vocab: [{ nl: "blijven eten", ru: "остаться на ужин", en: "to stay for dinner" }, { nl: "de uitnodiging", ru: "приглашение", en: "invitation" }]
  },
  {
    id: "t2_06", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een vrouw wil scheiden van haar man omdat zij zich niet gelukkig en niet veilig voelt in het huwelijk. Haar man zegt dat hij geen toestemming geeft.",
    contextRu: "Женщина хочет развестись с мужем, так как чувствует себя несчастной и не чувствует себя в безопасности. Муж говорит, что не даёт согласия.",
    contextEn: "A woman wants to divorce her husband because she feels unhappy and unsafe in the marriage. Her husband says he does not give his consent.",
    questionNl: "Kan een vrouw in Nederland scheiden zonder toestemming van haar man?",
    questionRu: "Может ли женщина в Нидерландах развестись без согласия мужа?",
    questionEn: "Can a woman in the Netherlands get a divorce without her husband's consent?",
    options: [
      { nl: "Nee, beide partners moeten akkoord gaan met de scheiding.", ru: "Нет, оба супруга должны согласиться на развод.", en: "No, both partners must agree to the divorce." },
      { nl: "Ja, één partner kan via een advocaat en de rechter scheiden.", ru: "Да, один из супругов может оформить развод через адвоката и суд.", en: "Yes, one partner can obtain a divorce through a lawyer and a judge." },
      { nl: "Nee, een scheiding is pas mogelijk na vijf jaar huwelijk.", ru: "Нет, развод возможен только после пяти лет брака.", en: "No, a divorce is only possible after five years of marriage." }
    ],
    correct: 1,
    explainNl: "In Nederland kan zowel een man als een vrouw eenzijdig scheiden via de rechter, ook als de andere partner niet wil meewerken.",
    explainRu: "Новое требование KNM 2025/2026: развод возможен в одностороннем порядке через суд (с адвокатом) без согласия второго супруга.",
    explainEn: "In the Netherlands, either a man or a woman can file for a unilateral divorce through a lawyer and the court, even if the other spouse refuses to consent or cooperate.",
    vocab: [{ nl: "scheiden", ru: "разводиться", en: "to divorce" }, { nl: "de rechter", ru: "судья", en: "judge" }]
  },
  {
    id: "t2_07", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "De buurvrouw van Hassan is jarig. Als Hassan binnenkomt zitten haar man, zus en ouders in een kring in de woonkamer.",
    contextRu: "У соседки Хассана день рождения. Когда он заходит, её муж, сестра и родители сидят кругом в гостиной.",
    contextEn: "It is Hassan's neighbor's birthday. When Hassan walks in, her husband, sister, and parents are sitting in a circle in the living room.",
    questionNl: "Wie feliciteert Hassan volgens Nederlands gebruik?",
    questionRu: "Кого принято поздравлять по нидерландскому обычаю?",
    questionEn: "Whom does Hassan congratulate according to Dutch custom?",
    options: [
      { nl: "De jarige zelf en verder niemand anders.", ru: "Только саму именинницу и больше никого.", en: "Only the birthday person herself and nobody else." },
      { nl: "De jarige en ook haar partner en familie.", ru: "Именинницу, а также её партнёра и родных.", en: "The birthday person as well as her partner and family." },
      { nl: "De buren en collega's, maar niet de ouders of partner van de jarige.", ru: "Соседей и коллег, но не родителей и не партнёра именинника.", en: "The neighbors and colleagues, but not the birthday person's parents or partner." }
    ],
    correct: 1,
    explainNl: "In Nederland is het typisch om op een verjaardag niet alleen de jarige, maar ook de partner, ouders en soms de hele kring te feliciteren.",
    explainRu: "Классический культурный факт Нидерландов (kringverjaardag): поздравляют и именинника, и его близких («gefeliciteerd met...»).",
    explainEn: "A classic Dutch birthday custom (kringverjaardag) is to congratulate not only the birthday person, but also their partner, parents, and often everyone sitting in the circle ('gefeliciteerd met...').",
    vocab: [{ nl: "feliciteren", ru: "поздравлять", en: "to congratulate" }, { nl: "de jarige", ru: "именинник", en: "the birthday person" }]
  },
  {
    id: "t2_08", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Rashida draagt geen hoofddoek meer omdat zij zelf heeft gekozen om haar geloof anders te beleven. Een buurman spreekt haar boos aan op straat en bedreigt haar.",
    contextRu: "Рашида перестала носить платок, так как сама решила иначе относиться к религии. Сосед злобно подходит к ней на улице и угрожает ей.",
    contextEn: "Rashida no longer wears a headscarf because she chose to practice her faith differently. A neighbor confronts her angrily on the street and threatens her.",
    questionNl: "Wat is de positie van Rashida volgens de Nederlandse rechtsstaat?",
    questionRu: "Каково положение Рашиды в нидерландском правовом государстве?",
    questionEn: "What is Rashida's position under the Dutch rule of law?",
    options: [
      { nl: "Ze heeft vrijheid van godsdienst en kan aangifte doen van bedreiging.", ru: "У неё свобода веры, и она может заявить в полицию об угрозах.", en: "She has freedom of religion and can report the threats to the police." },
      { nl: "Ze moet in haar wijk rekening houden met de eisen van de buurman.", ru: "В своём районе она должна учитывать требования соседа.", en: "She must follow her neighbor's demands in her neighborhood." },
      { nl: "De politie behandelt geen meldingen over kleding of religie.", ru: "Полиция не принимает заявления, связанные с одеждой или религией.", en: "The police do not handle reports involving clothing or religion." }
    ],
    correct: 0,
    explainNl: "Vrijheid van godsdienst betekent ook het recht om niet te geloven of van geloof of kledingstijl te veranderen. Niemand mag u onder druk zetten of bedreigen.",
    explainRu: "KNM 2025/2026: свобода вероисповедания включает право не верить, сменить религию и свободно выбирать одежду. Угрозы и давление — преступление.",
    explainEn: "Freedom of religion (vrijheid van godsdienst) also includes the right not to believe, to change faith, and to choose your own clothing. Pressuring or threatening someone is a criminal offense that can be reported to the police.",
    vocab: [{ nl: "bedreigen", ru: "угрожать", en: "to threaten" }, { nl: "vrijheid van godsdienst", ru: "свобода вероисповедания", en: "freedom of religion" }]
  },
  {
    id: "t2_09", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Op het werk van Viktor vieren ze Sinterklaas. Viktor vraagt zich af wat voor feest dit is.",
    contextRu: "На работе Виктора отмечают Синтерклаас. Виктор спрашивает, что это за праздник.",
    contextEn: "At Viktor's workplace, they are celebrating Sinterklaas. Viktor wonders what kind of holiday this is.",
    questionNl: "Wanneer wordt pakjesavond gevierd in Nederland?",
    questionRu: "Когда в Нидерландах отмечают вечер подарков pakjesavond?",
    questionEn: "When is pakjesavond (gift-giving evening) celebrated in the Netherlands?",
    options: [
      { nl: "Op 5 december.", ru: "5 декабря.", en: "On 5 December." },
      { nl: "Op 25 december.", ru: "25 декабря.", en: "On 25 December." },
      { nl: "Op 27 april.", ru: "27 апреля.", en: "On 27 April." }
    ],
    correct: 0,
    explainNl: "Sinterklaas (pakjesavond) wordt op 5 december gevierd met cadeautjes, gedichten en pepernoten. 25/26 december is Kerstmis en 27 april is Koningsdag.",
    explainRu: "Синтерклаас (pakjesavond) отмечают 5 декабря (стихи, подарки, pepernoten). 25–26 декабря — Рождество (Kerstmis), 27 апреля — День короля (Koningsdag).",
    explainEn: "Sinterklaas (pakjesavond) is celebrated on 5 December with presents, humorous poems, and pepernoten. 25–26 December is Kerstmis (Christmas) and 27 April is Koningsdag (King's Day).",
    vocab: [{ nl: "pakjesavond", ru: "вечер подарков 5 декабря", en: "Sinterklaas gift evening (5 December)" }, { nl: "Koningsdag", ru: "День короля (27 апреля)", en: "King's Day (27 April)" }]
  },
  {
    id: "t2_10", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Mina wil graag beter Nederlands oefenen en nieuwe mensen in haar buurt leren kennen. Ze heeft nog geen betaalde baan.",
    contextRu: "Мина хочет лучше практиковать нидерландский и познакомиться с людьми в районе. Оплачиваемой работы у неё пока нет.",
    contextEn: "Mina wants to practice her Dutch better and meet new people in her neighborhood. She does not have a paid job yet.",
    questionNl: "Wat is in Nederland een heel gebruikelijke en gewaardeerde manier om mee te doen in de samenleving?",
    questionRu: "Какой способ участия в жизни общества очень популярен и ценится в Нидерландах?",
    questionEn: "What is a very common and appreciated way to participate in Dutch society?",
    options: [
      { nl: "Vrijwilligerswerk doen, bijvoorbeeld bij een buurthuis of club.", ru: "Заняться волонтёрством, например в общественном центре или клубе.", en: "Doing vrijwilligerswerk (volunteering), for example at a community center or club." },
      { nl: "Een officiële aanvraag bij de gemeente indienen om lid te worden van een club.", ru: "Подать официальное заявление в муниципалитет, чтобы вступить в клуб.", en: "Submit an official application to the municipality to join a club." },
      { nl: "Wachten op een Nederlands paspoort voordat u lid mag worden van een vereniging.", ru: "Ждать получения нидерландского паспорта, прежде чем вступать в объединения.", en: "Wait until you have a Dutch passport before joining an association." }
    ],
    correct: 0,
    explainNl: "Vrijwilligerswerk is erg populair in Nederland. Het helpt om de taal te oefenen, een netwerk op te bouwen en werkervaring op uw cv te zetten.",
    explainRu: "Волонтёрство (vrijwilligerswerk) — важная часть голландской культуры: практика языка, нетворкинг и плюс для резюме.",
    explainEn: "Volunteering (vrijwilligerswerk) is very popular and valued in the Netherlands. It helps you practice Dutch, build a social network, and add experience to your CV.",
    vocab: [{ nl: "vrijwilligerswerk", ru: "волонтёрская работа", en: "volunteer work" }, { nl: "het buurthuis", ru: "районный центр", en: "community center" }]
  },
  {
    id: "t2_11", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Ibrahim krijgt een nieuwe baas op zijn werk. De baas is een vrouw van 30 jaar. Ibrahim is 48 jaar oud.",
    contextRu: "У Ибрагима новый начальник на работе — женщина 30 лет. Самому Ибрагиму 48 лет.",
    contextEn: "Ibrahim gets a new boss at work. The boss is a 30-year-old woman. Ibrahim is 48 years old.",
    questionNl: "Hoe wordt de relatie tussen werknemer en leidinggevende in Nederland gezien?",
    questionRu: "Как в Нидерландах принято относиться к отношениям между сотрудником и руководителем?",
    questionEn: "How is the relationship between an employee and a manager viewed in the Netherlands?",
    options: [
      { nl: "Leeftijd en geslacht spelen geen rol voor haar gezag.", ru: "Возраст и пол не влияют на её полномочия руководителя.", en: "Age and gender play no role in her authority as a manager." },
      { nl: "Oudere werknemers hoeven haar instructies niet op te volgen.", ru: "Более старшие сотрудники не обязаны выполнять её указания.", en: "Older employees do not have to follow her instructions." },
      { nl: "Werknemers moeten haar formeel aanspreken en geen mening geven.", ru: "Сотрудники должны общаться строго формально и не высказывать мнений.", en: "Employees must address her formally and never voice an opinion." }
    ],
    correct: 0,
    explainNl: "In Nederland zijn mannen en vrouwen gelijk en is de werkcultuur weinig hiërarchisch: leeftijd of geslacht bepaalt niet wie de baas mag zijn.",
    explainRu: "В Нидерландах низкая иерархия и полное равноправие: пол и возраст руководителя не имеют значения, часто общаются на «ты» (jij) по имени.",
    explainEn: "In the Netherlands, men and women are equal and workplace culture has low hierarchy: age or gender does not determine who can be a manager, and colleagues often use first names and informal 'jij'.",
    vocab: [{ nl: "de leidinggevende", ru: "руководитель", en: "manager / supervisor" }, { nl: "de hiërarchie", ru: "иерархия", en: "hierarchy" }]
  },
  {
    id: "t2_12", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Sander en zijn collega's gaan na het werk samen iets drinken in een café. Iedereen bestelt twee drankjes.",
    contextRu: "Сандер с коллегами после работы идут выпить в кафе. Каждый заказывает по два напитка.",
    contextEn: "Sander and his colleagues go out for drinks at a café after work. Everyone orders two drinks.",
    questionNl: "Hoe wordt de rekening in Nederland meestal betaald met collega's of vrienden?",
    questionRu: "Как обычно оплачивают счёт в компании друзей или коллег в Нидерландах?",
    questionEn: "How is the bill usually paid with colleagues or friends in the Netherlands?",
    options: [
      { nl: "De oudste persoon aan tafel betaalt altijd de hele rekening.", ru: "Старший за столом всегда оплачивает весь счёт целиком.", en: "The oldest person at the table always pays the entire bill." },
      { nl: "Meestal betaalt iedereen zijn eigen deel of splitst men de rekening.", ru: "Обычно каждый платит за себя или счёт делят между всеми.", en: "Usually everyone pays for their own share or splits the bill." },
      { nl: "Degene die het etentje voorstelde betaalt voor iedereen.", ru: "Тот, кто предложил ужин, платит за всех.", en: "Whoever suggested dinner pays for everyone." }
    ],
    correct: 1,
    explainNl: "In Nederland is het heel gewoon dat iedereen zijn eigen drankjes of een gelijk deel betaalt ('ieder voor zich' / 'going Dutch').",
    explainRu: "В Нидерландах норма — делить счёт поровну или платить за себя (часто один платит картой и присылает остальным ссылку Tikkie).",
    explainEn: "In the Netherlands, it is completely normal for everyone to pay for their own drinks or split the bill evenly ('going Dutch', often with one person paying and sending a Tikkie payment request).",
    vocab: [{ nl: "de rekening delen", ru: "разделить счёт", en: "to split the bill" }]
  },
  {
    id: "t2_13", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Lina loopt met haar hond in een park. De hond poept op het gras waar kinderen spelen.",
    contextRu: "Лина гуляет с собакой в парке. Собака оставляет экскременты на газоне, где играют дети.",
    contextEn: "Lina is walking her dog in a park. The dog poops on the grass where children play.",
    questionNl: "Wat moet Lina doen?",
    questionRu: "Что должна сделать Лина?",
    questionEn: "What must Lina do?",
    options: [
      { nl: "Het laten liggen op het gras, want de regen spoelt het weg.", ru: "Оставить на траве, ведь дождь сам всё смоет.", en: "Leave it on the grass, because the rain will wash it away." },
      { nl: "De hondenpoep direct opruimen met een zakje en weggooien.", ru: "Сразу убрать за собакой пакетом и выбросить в урну.", en: "Immediately pick up the dog waste with a bag and throw it in a bin." },
      { nl: "Wachten tot de medewerkers van de gemeente het gras maaien.", ru: "Подождать, пока сотрудники муниципалитета покосят траву.", en: "Wait until municipal workers mow the grass." }
    ],
    correct: 1,
    explainNl: "In bijna alle Nederlandse gemeenten geldt een opruimplicht voor hondenpoep (behalve op speciale uitlaatveldjes). Anders riskeert u een boete.",
    explainRu: "Почти во всех муниципалитетах действует обязанность убирать за собакой (opruimplicht); за нарушение выписывают штраф.",
    explainEn: "Almost all Dutch municipalities enforce an opruimplicht (duty to clean up dog waste), except in designated dog relief areas. Failing to clean up can result in a fine.",
    vocab: [{ nl: "de opruimplicht", ru: "обязанность убирать за собакой", en: "obligation to clean up dog waste" }]
  },
  {
    id: "t2_14", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een man slaat zijn vrouw tijdens een ruzie thuis. De vrouw is bang om hulp te vragen omdat zij denkt dat familieproblemen privé moeten blijven.",
    contextRu: "Муж бьёт жену во время ссоры дома. Жена боится просить помощи, думая, что семейные проблемы должны оставаться внутри семьи.",
    contextEn: "A man hits his wife during an argument at home. The wife is afraid to ask for help because she thinks family problems must stay private.",
    questionNl: "Wat is waar over huiselijk geweld in Nederland?",
    questionRu: "Что верно относительно домашнего насилия в Нидерландах?",
    questionEn: "What is true about domestic violence in the Netherlands?",
    options: [
      { nl: "Het is strafbaar en u kunt Veilig Thuis of 112 bellen.", ru: "Оно наказуемо, и можно позвонить в Veilig Thuis или 112.", en: "It is a criminal offense, and you can call Veilig Thuis or 112." },
      { nl: "De politie mag een huis niet binnen bij ruzie tussen partners.", ru: "Полиция не имеет права входить в дом при ссоре супругов.", en: "The police are not allowed to enter a home during an argument between partners." },
      { nl: "De politie mag pas helpen nadat het slachtoffer een advocaat inschakelt.", ru: "Полиция может помочь только после того, как пострадавший наймёт адвоката.", en: "The police may only intervene after the victim hires a lawyer." }
    ],
    correct: 0,
    explainNl: "Geweld binnen het gezin is een misdrijf. Veilig Thuis (0800-2000) biedt gratis advies en hulp; bij acuut gevaar belt u altijd 112.",
    explainRu: "Домашнее насилие — серьёзное преступление. При прямой угрозе звонят 112, для помощи и совета (можно анонимно) — Veilig Thuis (0800-2000).",
    explainEn: "Domestic violence (huiselijk geweld) is a serious crime. Veilig Thuis (0800-2000) offers free advice and support (anonymously if desired); in immediate danger, always call 112.",
    vocab: [{ nl: "huiselijk geweld", ru: "домашнее насилие", en: "domestic violence" }, { nl: "anoniem", ru: "анонимно", en: "anonymously" }]
  },
  {
    id: "t2_15", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Op 27 april ziet Farid overal mensen in oranje kleding, vlaggen en vrijmarkten op straat.",
    contextRu: "27 апреля Фарид видит повсюду людей в оранжевой одежде, флаги и уличные барахолки (vrijmarkten).",
    contextEn: "On 27 April, Farid sees people wearing orange everywhere, along with flags and street flea markets (vrijmarkten).",
    questionNl: "Welke nationale feestdag wordt op 27 april gevierd?",
    questionRu: "Какой национальный праздник отмечают 27 апреля?",
    questionEn: "Which national holiday is celebrated on 27 April?",
    options: [
      { nl: "Bevrijdingsdag.", ru: "День освобождения.", en: "Bevrijdingsdag (Liberation Day)." },
      { nl: "Koningsdag.", ru: "День короля.", en: "Koningsdag (King's Day)." },
      { nl: "Prinsjesdag.", ru: "День принцев.", en: "Prinsjesdag (Budget Day)." }
    ],
    correct: 1,
    explainNl: "Op 27 april (of 26 april als 27 april een zondag is) viert Nederland Koningsdag. De nationale kleur is oranje (van het koningshuis Oranje-Nassau).",
    explainRu: "27 апреля — Koningsdag, день рождения короля Виллема-Александра (цвет праздника — оранжевый, от династии Оранских).",
    explainEn: "On 27 April (or 26 April when 27 April falls on a Sunday), the Netherlands celebrates Koningsdag (King's Day), King Willem-Alexander's birthday. The national color is orange, from the royal House of Oranje-Nassau.",
    vocab: [{ nl: "de vrijmarkt", ru: "уличная ярмарка в День короля", en: "King's Day street flea market" }]
  },
  {
    id: "t2_16", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Mei wil in een volle trein haar koffer op de stoel naast zich zetten terwijl andere reizigers moeten staan.",
    contextRu: "Мей хочет поставить чемодан на свободное кресло рядом в полном поезде, пока другие пассажиры стоят.",
    contextEn: "On a crowded train, Mei wants to put her suitcase on the seat next to her while other passengers have to stand.",
    questionNl: "Wat wordt verwacht in het openbaar vervoer?",
    questionRu: "Как принято вести себя в общественном транспорте?",
    questionEn: "What is expected on public transport?",
    options: [
      { nl: "Zij maakt de stoel vrij en zet haar tas op schoot.", ru: "Она освобождает сиденье и ставит сумку к себе на колени.", en: "She frees up the seat and puts her bag on her lap (or in the luggage rack)." },
      { nl: "Zij laat de tas staan, want zij zat daar als eerste.", ru: "Она оставляет сумку, потому что заняла место первой.", en: "She leaves the bag there because she sat down first." },
      { nl: "Zij staat op voor reizigers met een eersteklaskaartje.", ru: "Она уступает место пассажирам с билетом первого класса.", en: "She gives up her seat for passengers with a first-class ticket." }
    ],
    correct: 0,
    explainNl: "Zitplaatsen zijn voor reizigers, niet voor tassen. Ook is het beleefd om op te staan voor ouderen, zwangere vrouwen of mensen die slecht ter been zijn.",
    explainRu: "Места предназначены для пассажиров, а не для сумок; также принято уступать места пожилым, беременным и людям с ограниченной подвижностью.",
    explainEn: "Seats are for passengers, not for bags. It is also polite to offer your seat to elderly people, pregnant women, or people with limited mobility.",
    vocab: [{ nl: "het openbaar vervoer (OV)", ru: "общественный транспорт", en: "public transport (OV)" }]
  },
  {
    id: "t2_17", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Jamal fietst naar zijn werk in het donker in november. Zijn voor- en achterlicht zijn kapot.",
    contextRu: "Джамал едет на работу на велосипеде в темноте в ноябре. Его передний и задний фонари сломаны.",
    contextEn: "Jamal cycles to work in the dark in November. His front and rear bicycle lights are broken.",
    questionNl: "Wat riskeert Jamal volgens de Nederlandse verkeersregels?",
    questionRu: "Чем рискует Джамал по правилам дорожного движения Нидерландов?",
    questionEn: "What does Jamal risk under Dutch traffic rules?",
    options: [
      { nl: "Niets, want op fietspaden brandt straatverlichting.", ru: "Ничего, потому что на велодорожках есть уличное освещение.", en: "Nothing, because cycle paths have streetlights." },
      { nl: "Een boete van de politie en gevaar in het verkeer.", ru: "Штраф от полиции и опасность на дороге.", en: "A police fine and danger in traffic." },
      { nl: "Een schriftelijke waarschuwing van de gemeente.", ru: "Письменное предупреждение от муниципалитета.", en: "A written warning from the gemeente (municipality)." }
    ],
    correct: 1,
    explainNl: "In het donker en bij slecht zicht moet elke fiets goed werkende witte/gele verlichting voor en rode verlichting achter hebben. Ook het vasthouden van een telefoon op de fiets is verboden.",
    explainRu: "В темноте на велосипеде обязательны передний белый/жёлтый и задний красный фонари (штраф €75 + €9 адм. сбор). Также запрещено держать телефон в руке во время езды на велосипеде!",
    explainEn: "In the dark and in poor visibility, every bicycle must have a working white or yellow front light and a red rear light (or you risk a fine). Holding a mobile phone while cycling is also illegal.",
    vocab: [{ nl: "de fietsverlichting", ru: "освещение велосипеда", en: "bicycle lights" }, { nl: "de verkeersregels", ru: "ПДД", en: "traffic rules" }]
  },
  {
    id: "t2_18", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Een Nederlandse vriendin van Yasmin zegt: 'Kom je volgende week woensdagavond koffie drinken?'",
    contextRu: "Голландская подруга Ясмин спрашивает: «Придёшь на следующей неделе в среду вечером попить кофе?»",
    contextEn: "A Dutch friend of Yasmin's asks: 'Would you like to come over for coffee next Wednesday evening?'",
    questionNl: "Waarom plant de vriendin dit een week vooruit?",
    questionRu: "Почему подруга планирует встречу за неделю вперёд?",
    questionEn: "Why is her friend planning this a week in advance?",
    options: [
      { nl: "Omdat zij Yasmin eigenlijk liever niet meer wil zien.", ru: "Потому что она на самом деле больше не хочет видеться с Ясмин.", en: "Because she actually prefers not to see Yasmin anymore." },
      { nl: "Veel Nederlanders gebruiken een agenda en plannen bezoek vooraf.", ru: "Многие голландцы ведут ежедневник и планируют визиты заранее.", en: "Many Dutch people use a calendar (agenda) and schedule visits in advance." },
      { nl: "Omdat familie en vrienden elkaar in Nederland meestal pas in het weekend bezoeken.", ru: "Потому что родственники и друзья в Нидерландах обычно ходят в гости лишь по выходным.", en: "Because family and friends in the Netherlands usually only visit each other on weekends." }
    ],
    correct: 1,
    explainNl: "De agendacultuur is sterk in Nederland: afspraken met vrienden en familie worden vaak dagen of weken vooruit gepland.",
    explainRu: "«Культура ежедневника» (agendacultuur) — норма в Нидерландах: визиты почти всегда планируют заранее, а не приходят без звонка.",
    explainEn: "Calendar culture (agendacultuur) is strong in the Netherlands: visits with friends and family are usually scheduled days or weeks ahead rather than dropping by unannounced.",
    vocab: [{ nl: "de agenda", ru: "ежедневник / календарь", en: "calendar / planner" }, { nl: "onaangekondigd", ru: "без предупреждения", en: "unannounced" }]
  },
  {
    id: "t2_19", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Op school zegt een leerling dat hij niet naar een vrouwelijke docent wil luisteren of met haar wil samenwerken vanwege zijn overtuiging.",
    contextRu: "В школе ученик говорит, что не хочет слушать женщину-учителя или работать с ней из-за своих убеждений.",
    contextEn: "At school, a student says he does not want to listen to or work with a female teacher because of his beliefs.",
    questionNl: "Wat is het uitgangspunt in Nederlandse openbare instellingen en scholen?",
    questionRu: "Каков основной принцип в нидерландских школах и госучреждениях?",
    questionEn: "What is the basic principle in Dutch public institutions and schools?",
    options: [
      { nl: "Hij moet ook naar een vrouwelijke docent luisteren en met haar werken.", ru: "Он обязан слушаться женщину-учителя и работать с ней наравне с мужчиной.", en: "He must also listen to and work with a female teacher equally." },
      { nl: "De school moet voor deze leerling een mannelijke docent regelen.", ru: "Школа должна назначить этому ученику преподавателя-мужчину.", en: "The school must arrange a male teacher for this student." },
      { nl: "De leerling mag zelf kiezen of hij les krijgt van een man of vrouw.", ru: "Ученик вправе сам выбирать пол своего преподавателя.", en: "The student may choose whether to be taught by a man or a woman." }
    ],
    correct: 0,
    explainNl: "Gelijkwaardigheid tussen mannen en vrouwen is een kernwaarde van de Nederlandse samenleving en Grondwet. Iedereen moet vrouwelijke docenten, artsen en ambtenaren gelijk respecteren.",
    explainRu: "KNM 2025/2026: равноправие полов — базовая конституционная норма. Отказываться от общения/подчинения женщине-врачу, учителю или чиновнику недопустимо.",
    explainEn: "Gender equality is a core value of Dutch society and the Constitution. Everyone must treat female teachers, doctors, and civil servants with the same respect as male ones.",
    vocab: [{ nl: "de kernwaarde", ru: "базовая ценность", en: "core value" }]
  },
  {
    id: "t2_20", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Een nieuwe buurman verhuist naar een flat. Hij wil een groot verjaardagsfeest geven op vrijdagavond tot 01.00 uur.",
    contextRu: "Новый сосед переехал в многоквартирный дом. Он хочет устроить большой праздник по случаю дня рождения в пятницу вечером до 01:00.",
    contextEn: "A new neighbor moves into an apartment building. He wants to throw a big birthday party on Friday evening until 1:00 AM.",
    questionNl: "Wat is de beste manier om burenoverlast te voorkomen?",
    questionRu: "Как лучше всего избежать конфликта с соседями?",
    questionEn: "What is the best way to prevent causing a nuisance to neighbors?",
    options: [
      { nl: "Niets zeggen, op vrijdagavond geldt rusttijd pas na 00.00 uur.", ru: "Ничего не говорить, в пятницу режим тишины лишь с полуночи.", en: "Say nothing; Friday quiet hours only start after midnight." },
      { nl: "De buren vooraf waarschuwen en na 22.00 uur het volume zachter zetten.", ru: "Заранее предупредить соседей и после 22:00 сделать музыку тише.", en: "Warn the neighbors in advance and turn the volume down after 22:00." },
      { nl: "Eerst de politie bellen om een schriftelijke vergunning aan te vragen.", ru: "Сначала позвонить в полицию за письменным разрешением на праздник.", en: "Call the police first to request a written permit for the party." }
    ],
    correct: 1,
    explainNl: "Het is netjes om buren vooraf een briefje te sturen als u een feestje geeft, maar ook dan geldt: houd rekening met de nachtrust vanaf 22.00 uur.",
    explainRu: "Принято заранее повесить записку или предупредить соседей, но и это не даёт права шуметь всю ночь — после 22:00 звук нужно приглушить.",
    explainEn: "It is polite to leave a note or inform your neighbors before hosting a party, but even then you must respect quiet hours (nachtrust) starting at 22:00 and lower the volume.",
    vocab: [{ nl: "de nachtrust", ru: "ночной покой", en: "nighttime quiet hours" }, { nl: "rekening houden met", ru: "учитывать (интересы других)", en: "to be considerate of" }]
  },

  // ===================== THEMA 3: WONEN (20 vragen) =====================
  {
    id: "t3_01", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Dina huurt een sociale huurwoning. De cv-ketel (verwarming) gaat kapot in de winter en het huis is ijskoud.",
    contextRu: "Дина снимает социальное жильё. Зимой ломается газовый котёл (cv-ketel), и в квартире ледяной холод.",
    contextEn: "Dina rents a social housing apartment. The cv-ketel (central heating boiler) breaks down in winter and the house is freezing cold.",
    questionNl: "Wie is verantwoordelijk voor de reparatie van de cv-ketel?",
    questionRu: "Кто отвечает за ремонт котла отопления (cv-ketel)?",
    questionEn: "Who is responsible for repairing the central heating boiler (cv-ketel)?",
    options: [
      { nl: "Dina zelf als huurder van de woning.", ru: "Сама Дина как арендатор квартиры.", en: "Dina herself as the tenant of the home." },
      { nl: "De verhuurder van de woning.", ru: "Арендодатель квартиры.", en: "The verhuurder (landlord) of the home." },
      { nl: "De gemeente van haar woonplaats.", ru: "Муниципалитет по месту её жительства.", en: "The gemeente (municipality) where she lives." }
    ],
    correct: 1,
    explainNl: "Groot onderhoud (zoals dak, buitenkozijnen en cv-ketel) is voor de verhuurder. Klein dagelijks onderhoud (lampen, kraanleertje, binnen schilderen) is voor de huurder.",
    explainRu: "Крупный ремонт (крыша, котёл, наружные трубы и окна) оплачивает арендодатель (verhuurder). Мелкий ремонт (лампочки, прокладки, покраска внутри) — арендатор.",
    explainEn: "Major maintenance (groot onderhoud, such as the roof, exterior window frames, and cv-ketel) is the landlord's (verhuurder) responsibility. Minor everyday repairs (light bulbs, tap washers, interior painting) are the tenant's responsibility.",
    vocab: [{ nl: "de verhuurder", ru: "арендодатель", en: "landlord" }, { nl: "groot onderhoud", ru: "капитальный/крупный ремонт", en: "major maintenance" }]
  },
  {
    id: "t3_02", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De bovenbuurman van Marco draait elke nacht om 02.00 uur keiharde muziek. Marco kan al weken niet slapen.",
    contextRu: "Сосед сверху у Марко каждую ночь в 02:00 включает очень громкую музыку. Марко не может спать уже несколько недель.",
    contextEn: "Marco's upstairs neighbor plays extremely loud music every night at 2:00 AM. Marco has not been able to sleep for weeks.",
    questionNl: "Wat moet Marco als EERSTE stap doen?",
    questionRu: "Что Марко должен сделать в ПЕРВУЮ очередь?",
    questionEn: "What should Marco do as his FIRST step?",
    options: [
      { nl: "Direct alarmnummer 112 bellen zodat de politie direct komt.", ru: "Сразу позвонить на экстренный номер 112, чтобы приехала полиция.", en: "Immediately call emergency number 112 so the police come right away." },
      { nl: "Op een rustig moment zelf met de buurman praten over het geluid.", ru: "В спокойный момент самому поговорить с соседом о шуме.", en: "Talk calmly to the neighbor himself at a quiet moment about the noise." },
      { nl: "Stoppen met het betalen van de huur tot de buurman verhuist.", ru: "Перестать платить за аренду, пока шумный сосед не съедет.", en: "Stop paying rent until the neighbor moves out." }
    ],
    correct: 1,
    explainNl: "Bij burenoverlast praat u altijd eerst zelf rustig met de buren. Helpt dat niet? Dan schakelt u buurtbemiddeling, de woningcorporatie of de wijkagent (0900-8844) in.",
    explainRu: "Классический вопрос DUO: первый шаг при шуме — спокойно поговорить с соседом. Не помогло → buurtbemiddeling / woningcorporatie / полиция (0900-8844, НЕ 112).",
    explainEn: "For noise or neighbor disputes, the first step is always to talk calmly with your neighbor yourself. If that does not help, contact buurtbemiddeling (neighborhood mediation), the woningcorporatie (housing association), or the non-emergency police / wijkagent (0900-8844, not 112).",
    vocab: [{ nl: "buurtbemiddeling", ru: "медиация между соседями", en: "neighborhood mediation" }, { nl: "de wijkagent", ru: "участковый полицейский", en: "community police officer" }]
  },
  {
    id: "t3_03", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Amina heeft een laag inkomen en huurt een zelfstandige sociale huurwoning. De huur is hoog vergeleken met haar inkomen.",
    contextRu: "У Амины низкий доход, и она снимает отдельную социальную квартиру. Аренда высока по отношению к её доходу.",
    contextEn: "Amina has a low income and rents an independent social housing apartment. The rent is high compared to her income.",
    questionNl: "Waar kan Amina huurtoeslag aanvragen?",
    questionRu: "Где Амина может оформить субсидию на аренду huurtoeslag?",
    questionEn: "Where can Amina apply for huurtoeslag (rent allowance)?",
    options: [
      { nl: "Bij de Belastingdienst.", ru: "В налоговой службе Belastingdienst.", en: "At the Belastingdienst (Tax Administration / Dienst Toeslagen)." },
      { nl: "Bij haar eigen bank.", ru: "В своём банке.", en: "At her own bank." },
      { nl: "Bij de woningcorporatie.", ru: "В жилищной корпорации.", en: "At the woningcorporatie (housing association)." }
    ],
    correct: 0,
    explainNl: "Huurtoeslag vraagt u aan bij de Belastingdienst (Dienst Toeslagen) als u een zelfstandige woning huurt en uw inkomen en vermogen niet te hoog zijn. Sinds 2026 is de harde maximale huurgrens vervallen (boven de maximale rekenhuur krijgt u echter geen extra toeslag).",
    explainRu: "Huurtoeslag оформляется в Belastingdienst (Dienst Toeslagen) через DigiD для отдельного жилья при невысоком доходе и сбережениях. С 2026 года жёсткий потолок аренды отменён, но субсидия рассчитывается только до расчётного лимита (rekenhuur, €932,93 для 21+).",
    explainEn: "You apply for huurtoeslag (rent allowance) at the Belastingdienst (Dienst Toeslagen) using DigiD if you rent an independent home and your income and assets are within the limits. As of 2026, the hard maximum rent cap was abolished, though allowance is only calculated up to the maximum qualifying rent (rekenhuur, €932.93 for ages 21+).",
    vocab: [{ nl: "de huurtoeslag", ru: "субсидия на аренду", en: "rent allowance (huurtoeslag)" }, { nl: "zelfstandige woning", ru: "отдельная квартира", en: "independent dwelling" }]
  },
  {
    id: "t3_04", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Rami koopt een nieuwe bank en wil zijn oude kapotte bank weggooien.",
    contextRu: "Рами покупает новый диван и хочет выбросить старый сломанный диван.",
    contextEn: "Rami buys a new sofa and wants to dispose of his old broken sofa.",
    questionNl: "Wat moet Rami met de oude bank doen?",
    questionRu: "Что Рами должен сделать со старым диваном?",
    questionEn: "What must Rami do with the old sofa?",
    options: [
      { nl: "Naast de gewone vuilniscontainer op de stoep achterlaten.", ru: "Оставить рядом с обычным мусорным контейнером на тротуаре.", en: "Leave it on the sidewalk next to the regular garbage container." },
      { nl: "Naar de milieustraat brengen of laten ophalen als grofvuil.", ru: "Отвезти на milieustraat или заказать вывоз grofvuil.", en: "Take it to the milieustraat (recycling center) or schedule a grofvuil (bulky waste) pickup." },
      { nl: "Aanmelden bij de woningcorporatie zodat die oude meubels gratis ophaalt.", ru: "Сообщить в жилищную корпорацию, чтобы она бесплатно забрала старую мебель.", en: "Notify the housing corporation so they collect old furniture for free." }
    ],
    correct: 1,
    explainNl: "Groot afval (grofvuil) mag u niet zomaar naast een container zetten; daar staat een hoge boete op. Breng het naar de milieustraat of maak een grofvuilafspraak bij de gemeente.",
    explainRu: "Крупногабаритный мусор (grofvuil) нельзя бросать у контейнеров — это штраф. Его везут на milieustraat или заказывают вывоз через gemeente (а хорошую мебель отдают в kringloopwinkel).",
    explainEn: "You are not allowed to dump bulky waste (grofvuil) next to street containers — doing so carries a heavy fine. Take it to the milieustraat (recycling center) or schedule a pickup with the gemeente (and donate usable furniture to a kringloopwinkel).",
    vocab: [{ nl: "de milieustraat", ru: "пункт приёма вторсырья/мусора", en: "municipal recycling center" }, { nl: "de kringloopwinkel", ru: "комиссионный магазин", en: "thrift / charity shop" }]
  },
  {
    id: "t3_05", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Het zoontje van Olga schopt per ongeluk een voetbal door het raam van de buren. De reparatie kost € 450.",
    contextRu: "Сын Ольги случайно разбивает футбольным мячом окно соседей. Ремонт стоит €450.",
    contextEn: "Olga's young son accidentally kicks a soccer ball through the neighbors' window. The repair costs €450.",
    questionNl: "Welke verzekering vergoedt meestal deze schade aan anderen?",
    questionRu: "Какая страховка обычно покрывает такой ущерб, причинённый другим людям?",
    questionEn: "Which insurance usually covers this kind of accidental damage caused to others?",
    options: [
      { nl: "De basiszorgverzekering van haar zoontje.", ru: "Базовая медстраховка её сына.", en: "Her son's basic health insurance." },
      { nl: "De aansprakelijkheidsverzekering voor particulieren.", ru: "Страховка гражданской ответственности.", en: "Personal liability insurance (aansprakelijkheidsverzekering / AVP)." },
      { nl: "De opstalverzekering voor het dak.", ru: "Страховка конструкции здания.", en: "Building insurance (opstalverzekering) for the roof." }
    ],
    correct: 1,
    explainNl: "Een aansprakelijkheidsverzekering (AVP/WA) vergoedt schade die u, uw kinderen of huisdieren per ongeluk bij iemand anders veroorzaken. Niet verplicht, maar wel sterk aangeraden.",
    explainRu: "Aansprakelijkheidsverzekering (AVP/WA) покрывает случайный ущерб третьим лицам и их имуществу (очень важна в Нидерландах, хотя юридически не обязательна для пешеходов).",
    explainEn: "Aansprakelijkheidsverzekering (AVP/WA, personal liability insurance) covers accidental damage caused by you, your children, or your pets to other people or their property. It is not legally mandatory for individuals, but strongly recommended.",
    vocab: [{ nl: "de schade", ru: "ущерб", en: "damage" }, { nl: "aansprakelijkheidsverzekering", ru: "страховка ответственности (WA)", en: "personal liability insurance" }]
  },
  {
    id: "t3_06", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Er breekt brand uit in de keuken van Tarek. Al zijn meubels, kleding en televisie gaan verloren in zijn huurappartement.",
    contextRu: "На кухне Тарека случается пожар. Вся его мебель, одежда и телевизор в съёмной квартире сгорели.",
    contextEn: "A fire breaks out in Tarek's kitchen. All his furniture, clothes, and television in his rented apartment are destroyed.",
    questionNl: "Welke verzekering vergoedt schade aan uw spullen in huis?",
    questionRu: "Какая страховка покрывает ущерб вашим вещам внутри квартиры?",
    questionEn: "Which insurance covers damage to your personal belongings inside your home?",
    options: [
      { nl: "De inboedelverzekering.", ru: "Страховка домашнего имущества inboedelverzekering.", en: "Inboedelverzekering (home contents insurance)." },
      { nl: "De opstalverzekering.", ru: "Страховка здания opstalverzekering.", en: "Opstalverzekering (building insurance)." },
      { nl: "De reisverzekering.", ru: "Туристическая страховка reisverzekering.", en: "Reisverzekering (travel insurance)." }
    ],
    correct: 0,
    explainNl: "De inboedelverzekering verzekert alle losse spullen in uw huis (meubels, kleding, elektronica). De opstalverzekering is voor het gebouw zelf (voor woningeigenaren/verhuurders).",
    explainRu: "Запомните разницу: inboedel = вещи внутри (для арендаторов и владельцев), opstal = стены и крыша самого здания (для владельцев).",
    explainEn: "Inboedelverzekering (contents insurance) covers movable belongings inside your home (furniture, clothes, electronics) for both tenants and owners. Opstalverzekering covers the building structure itself and is for homeowners/landlords.",
    vocab: [{ nl: "de inboedel", ru: "имущество внутри дома", en: "household contents" }, { nl: "de opstal", ru: "само здание / конструкция", en: "building structure" }]
  },
  {
    id: "t3_07", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Sonia verhuist op 1 oktober naar een appartement in een andere stad.",
    contextRu: "Соня переезжает 1 октября в квартиру в другом городе.",
    contextEn: "On 1 October, Sonia moves to an apartment in a different city.",
    questionNl: "Wanneer moet Sonia haar nieuwe adres uiterlijk doorgeven aan de nieuwe gemeente?",
    questionRu: "В какой срок Соня обязана сообщить новый адрес в новый муниципалитет?",
    questionEn: "When must Sonia report her new address to her new gemeente (municipality)?",
    options: [
      { nl: "Binnen één jaar na de verhuisdatum.", ru: "В течение одного года после переезда.", en: "Within one year after the moving date." },
      { nl: "Vanaf 4 weken vóór tot 5 dagen ná de verhuizing.", ru: "Не ранее чем за 4 недели до и не позднее 5 дней после переезда.", en: "From 4 weeks before until 5 days after the move." },
      { nl: "Binnen één maand na het tekenen van het huurcontract.", ru: "В течение одного месяца после подписания договора аренды.", en: "Within one month after signing the rental contract." }
    ],
    correct: 1,
    explainNl: "Een verhuizing moet u tussen 4 weken vóór en maximaal 5 dagen ná de verhuisdatum melden bij uw nieuwe gemeente (vaak online met DigiD).",
    explainRu: "О переезде нужно уведомить новый gemeente не ранее чем за 4 недели до и не позднее 5 дней после переезда (обычно онлайн с DigiD). Старый gemeente уведомится автоматически.",
    explainEn: "You must register your move with your new gemeente (municipality) between 4 weeks before and at most 5 days after your moving date (usually online with DigiD). Your old municipality is notified automatically.",
    vocab: [{ nl: "verhuizen", ru: "переезжать", en: "to move house" }, { nl: "doorgeven", ru: "сообщить / передать данные", en: "to report / pass on" }]
  },
  {
    id: "t3_08", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De verhuurder van Kemal verhoogt de huur ineens met € 250 per maand, veel meer dan wettelijk mag. De verhuurder wil niet praten.",
    contextRu: "Арендодатель Кемаля внезапно повышает аренду на €250 в месяц — намного больше разрешённого законом. Обсуждать это он отказывается.",
    contextEn: "Kemal's landlord suddenly raises the rent by €250 per month, far more than legally allowed. The landlord refuses to discuss it.",
    questionNl: "Welke onafhankelijke instantie kan de huurprijs toetsen en een uitspraak doen?",
    questionRu: "Какая независимая организация проверяет законность арендной платы и выносит решение?",
    questionEn: "Which independent authority can assess the rent price and issue a ruling?",
    options: [
      { nl: "De Huurcommissie.", ru: "Комиссия по аренде Huurcommissie.", en: "The Huurcommissie (Rent Tribunal)." },
      { nl: "De woningcorporatie.", ru: "Жилищная корпорация (woningcorporatie).", en: "The housing corporation." },
      { nl: "De Belastingdienst Toeslagen.", ru: "Налоговая служба (Belastingdienst Toeslagen).", en: "The Tax Administration (Belastingdienst Toeslagen)." }
    ],
    correct: 0,
    explainNl: "De Huurcommissie is een onafhankelijke organisatie die geschillen tussen huurders en verhuurders over huurprijs, servicekosten en onderhoud beoordeelt.",
    explainRu: "Huurcommissie — официальный независимый орган по спорам между арендатором и арендодателем (цена аренды, коммунальные servicekosten, плесень/ремонт).",
    explainEn: "The Huurcommissie (Rent Tribunal) is an independent official body that resolves disputes between tenants and landlords over rent prices, service charges (servicekosten), and maintenance defects.",
    vocab: [{ nl: "de Huurcommissie", ru: "комиссия по арендным спорам", en: "Rent Tribunal (Huurcommissie)" }, { nl: "de huurverhoging", ru: "повышение аренды", en: "rent increase" }]
  },
  {
    id: "t3_09", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Leila woont in een huurwoning en wil haar huis goed ventileren om schimmel (vocht) in de badkamer te voorkomen.",
    contextRu: "Лейла живёт в съёмной квартире и хочет предотвратить появление плесени в ванной.",
    contextEn: "Leila lives in a rented home and wants to ventilate her house properly to prevent mold (dampness) in the bathroom.",
    questionNl: "Wat is de beste manier om schimmel en vocht in een Nederlands huis te voorkomen?",
    questionRu: "Как лучше всего предотвращать сырость и плесень в доме в Нидерландах?",
    questionEn: "What is the best way to prevent mold and dampness in a Dutch home?",
    options: [
      { nl: "Alle ramen en ventilatieroosters in de winter dichthouden tegen de kou.", ru: "Держать зимой все окна и вентиляционные решётки плотно закрытыми от холода.", en: "Keep all windows and ventilation grilles closed in winter to block out the cold." },
      { nl: "Dagelijks ventileren en het huis voldoende verwarmen.", ru: "Ежедневно проветривать дом и достаточно его отапливать.", en: "Ventilate daily and heat the home sufficiently." },
      { nl: "De verwarming overdag uitzetten en na het douchen de ramen en roosters dicht laten.", ru: "Отключать отопление днём и после душа держать окна и вентиляционные решётки закрытыми.", en: "Turn off the heating during the day and keep windows and air vents closed after showering." }
    ],
    correct: 1,
    explainNl: "In het vochtige Nederlandse klimaat voorkomt u schimmel door elke dag te ventileren én het huis niet te koud te laten worden.",
    explainRu: "Во влажном климате Нидерландов проветривание (ventilatieroosters открыты) + умеренный обогрев (не ниже ~15°C) защищают от плесени (schimmel).",
    explainEn: "In the damp Dutch climate, daily ventilation (keeping air vents open) combined with moderate heating (not letting the temperature drop below ~15°C) prevents mold (schimmel).",
    vocab: [{ nl: "ventileren", ru: "проветривать", en: "to ventilate" }, { nl: "de schimmel", ru: "плесень", en: "mold" }]
  },
  {
    id: "t3_10", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Mateo heeft in zijn keuken een groene container/bak met de letters 'GFT'.",
    contextRu: "У Матео есть зелёный мусорный бак с буквами «GFT».",
    contextEn: "Mateo has a green bin/container labeled 'GFT'.",
    questionNl: "Welk afval hoort in de GFT-bak?",
    questionRu: "Какой мусор нужно выбрасывать в бак GFT?",
    questionEn: "Which waste belongs in the GFT bin?",
    options: [
      { nl: "Lege glazen flessen, potten en oud metaal.", ru: "Пустые стеклянные бутылки, банки и старый металл.", en: "Empty glass bottles, jars, and scrap metal." },
      { nl: "Groente-, fruit- en tuinafval en etensresten.", ru: "Овощные, фруктовые, садовые отходы и остатки еды.", en: "Vegetable, fruit, and garden waste and food scraps." },
      { nl: "Lege batterijen, spaarlampen en verfblikken.", ru: "Старые батарейки, лампочки и банки из-под краски.", en: "Dead batteries, energy-saving light bulbs, and paint cans." }
    ],
    correct: 1,
    explainNl: "GFT staat voor Groente-, Fruit- en Tuinafval (organisch afval). Batterijen en verf zijn klein chemisch afval (KCA) en horen apart ingeleverd te worden.",
    explainRu: "GFT = Groente-, Fruit- en Tuinafval (органический мусор). Батарейки и краска — химические отходы (KCA), их сдают отдельно в магазинах или на milieustraat.",
    explainEn: "GFT stands for Groente-, Fruit- en Tuinafval (organic food and garden waste). Batteries and paint are klein chemisch afval (KCA, hazardous household waste) and must be handed in separately at collection points or the milieustraat.",
    vocab: [{ nl: "GFT-afval", ru: "органические отходы", en: "organic / food & garden waste (GFT)" }, { nl: "klein chemisch afval", ru: "опасные бытовые отходы", en: "small chemical / hazardous household waste" }]
  },
  {
    id: "t3_11", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Nabil ruikt plotseling een sterke gaslucht in zijn woning.",
    contextRu: "Набиль внезапно чувствует сильный запах газа в своей квартире.",
    contextEn: "Nabil suddenly smells a strong odor of gas in his home.",
    questionNl: "Wat moet Nabil direct doen?",
    questionRu: "Что Набиль должен сделать немедленно?",
    questionEn: "What must Nabil do immediately?",
    options: [
      { nl: "Eerst het licht aandoen om rustig te zoeken waar het lek zit.", ru: "Сначала включить свет, чтобы спокойно найти место утечки.", en: "Turn on the light first to calmly look for the leak." },
      { nl: "Geen licht of vuur gebruiken, ramen openen, naar buiten en 0800-9009 bellen.", ru: "Не трогать свет и огонь, открыть окна, выйти наружу и позвонить 0800-9009.", en: "Use no lights or fire, open windows, go outside, and call 0800-9009." },
      { nl: "Wachten tot morgenochtend en dan een e-mail sturen naar de verhuurder.", ru: "Подождать до утра и написать письмо арендодателю по почте.", en: "Wait until tomorrow morning and send an email to the landlord." }
    ],
    correct: 1,
    explainNl: "Bij een gaslek kan één vonk (zelfs een lichtschakelaar) een explosie veroorzaken. Open ramen, sluit indien veilig de hoofdkraan, ga naar buiten en bel het Nationaal Storingsnummer Gas en Stroom (0800-9009) of 112.",
    explainRu: "При запахе газа нельзя включать свет/огонь (искра вызывает взрыв). Выйти наружу и позвонить на горячую линию аварий газа/света 0800-9009 или 112.",
    explainEn: "In a gas leak, a single spark (even from a light switch) can trigger an explosion. Open windows, close the main gas valve if safe, go outside, and call the National Gas & Electricity Fault Line (0800-9009) or 112.",
    vocab: [{ nl: "het gaslek", ru: "утечка газа", en: "gas leak" }, { nl: "de hoofdkraan", ru: "главный вентиль", en: "main shut-off valve" }]
  },
  {
    id: "t3_12", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Hajar woont in een huurwoning met twee verdiepingen. Er hangt nergens een rookmelder.",
    contextRu: "Хаджар живёт в двухэтажном съёмном доме. В доме нет ни одного датчика дыма.",
    contextEn: "Hajar lives in a two-story rented house. There is no smoke detector anywhere in the house.",
    questionNl: "Wat zegt de Nederlandse wet over rookmelders in woningen?",
    questionRu: "Что говорит закон Нидерландов о датчиках дыма (rookmelders)?",
    questionEn: "What does Dutch law say about smoke detectors (rookmelders) in homes?",
    options: [
      { nl: "Op elke woonverdieping is een werkende rookmelder verplicht.", ru: "На каждом жилом этаже обязателен рабочий датчик дыма.", en: "A working smoke detector is mandatory on every residential floor." },
      { nl: "Rookmelders zijn alleen verplicht in nieuwbouwwoningen.", ru: "Датчики дыма обязательны только в новостройках.", en: "Smoke detectors are only mandatory in new-build homes." },
      { nl: "Eigenaren moeten melders ophangen, verhuurders niet.", ru: "Владельцы обязаны ставить датчики, а арендодатели — нет.", en: "Homeowners must install detectors, landlords do not." }
    ],
    correct: 0,
    explainNl: "Sinds 1 juli 2022 is een rookmelder verplicht op elke verdieping met een woonruimte in álle woningen in Nederland. De verhuurder moet deze plaatsen.",
    explainRu: "С 1 июля 2022 года датчик дыма (rookmelder) обязателен на каждом жилом этаже в каждом доме в Нидерландах; в съёмном жилье его устанавливает арендодатель.",
    explainEn: "Since 1 July 2022, a working smoke detector (rookmelder) is legally required on every floor with living space in all Dutch homes. In rental homes, the landlord is responsible for installing them.",
    vocab: [{ nl: "de rookmelder", ru: "датчик дыма", en: "smoke detector" }]
  },
  {
    id: "t3_13", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Zainab wil haar sociale huurwoning tijdelijk doorverhuren (onderverhuren) aan een vriendin terwijl zij zelf drie maanden in het buitenland is, zonder het aan de woningcorporatie te vragen.",
    contextRu: "Зайнаб хочет тайно сдать свою социальную квартиру в субаренду подруге на 3 месяца, пока сама будет за границей.",
    contextEn: "Zainab wants to temporarily sublet (onderverhuren) her social housing apartment to a friend while she is abroad for three months, without asking the woningcorporatie (housing association).",
    questionNl: "Is onderverhuren zonder toestemming toegestaan?",
    questionRu: "Разрешена ли субаренда без согласия арендодателя?",
    questionEn: "Is subletting without permission allowed?",
    options: [
      { nl: "Ja, zolang de huur elke maand op tijd wordt betaald.", ru: "Да, пока аренда каждый месяц оплачивается вовремя.", en: "Yes, as long as the rent is paid on time every month." },
      { nl: "Nee, zonder toestemming mag het niet en kan ze het huis verliezen.", ru: "Нет, без разрешения это запрещено, и она может потерять жильё.", en: "No, it is prohibited without permission and she could lose her home." },
      { nl: "Ja, zolang de onderhuur korter duurt dan zes maanden.", ru: "Да, если срок субаренды короче шести месяцев.", en: "Yes, as long as the sublet lasts less than six months." }
    ],
    correct: 1,
    explainNl: "Onderverhuren zonder schriftelijke toestemming van de verhuurder is verboden (woonfraude). De verhuurder kan het contract laten ontbinden.",
    explainRu: "Субаренда (onderverhuur) без письменного разрешения арендодателя — нарушение (woonfraude), ведущее к выселению и штрафу.",
    explainEn: "Subletting (onderverhuren) without written permission from the landlord is illegal housing fraud (woonfraude). The landlord can have the lease terminated and evict the tenant.",
    vocab: [{ nl: "onderverhuren", ru: "сдавать в субаренду", en: "to sublet" }, { nl: "woonfraude", ru: "жилищное мошенничество", en: "housing fraud" }]
  },
  {
    id: "t3_14", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Victor wil over drie jaar een sociale huurwoning vinden in Utrecht.",
    contextRu: "Виктор хочет через три года найти социальную квартиру в Утрехте.",
    contextEn: "Victor wants to find a social housing apartment in Utrecht in three years' time.",
    questionNl: "Wat moet Victor nu alvast doen?",
    questionRu: "Что Виктор должен сделать уже сейчас?",
    questionEn: "What should Victor already do right now?",
    options: [
      { nl: "Zich snel inschrijven bij de woningcorporatie voor wachttijd.", ru: "Как можно скорее встать в очередь в woningcorporatie.", en: "Register with the woningcorporatie (housing association) right away to build up waiting time." },
      { nl: "Wachten tot hij de sleutel wil hebben en dan direct bellen.", ru: "Подождать, когда понадобится жильё, и тогда позвонить.", en: "Wait until he wants the keys and then call directly." },
      { nl: "Een verzoek sturen aan de Belastingdienst voor een huurwoning.", ru: "Отправить запрос на социальную квартиру в налоговую службу.", en: "Send a request to the Belastingdienst (Tax Administration) for a rental home." }
    ],
    correct: 0,
    explainNl: "In Nederland zijn lange wachtlijsten voor sociale huurwoningen. Hoe eerder u zich inschrijft (vanaf 18 jaar), hoe meer inschrijfduur u opbouwt.",
    explainRu: "Очереди на социальное жильё в Нидерландах составляют годы — регистрироваться (inschrijven als woningzoekende) нужно сразу с 18 лет.",
    explainEn: "Social housing in the Netherlands has long waiting lists (often many years). The earlier you register as a house-seeker (from age 18), the more registration time (inschrijfduur) you accumulate.",
    vocab: [{ nl: "de wachtlijst", ru: "очередь ожидания", en: "waiting list" }, { nl: "de inschrijfduur", ru: "срок стояния в очереди", en: "registration duration" }]
  },
  {
    id: "t3_15", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Mevrouw Jansma koopt haar eerste huis in Nederland. Ze heeft niet genoeg spaargeld om € 350.000 in één keer te betalen.",
    contextRu: "Госпожа Янсма покупает свой первый дом в Нидерландах. У неё нет €350 000 наличными сразу.",
    contextEn: "Ms. Jansma is buying her first house in the Netherlands. She does not have enough savings to pay €350,000 all at once.",
    questionNl: "Hoe financieren de meeste mensen in Nederland een koopwoning?",
    questionRu: "Как большинство людей в Нидерландах финансирует покупку жилья?",
    questionEn: "How do most people in the Netherlands finance buying a home?",
    options: [
      { nl: "Met een hypotheek bij een bank, via de notaris.", ru: "С помощью ипотеки в банке, через нотариуса.", en: "With a hypotheek (mortgage) from a bank, finalized through a notaris (notary)." },
      { nl: "Met een renteloze woonlening rechtstreeks van de gemeente of corporatie.", ru: "С помощью беспроцентного жилищного займа напрямую от муниципалитета или корпорации.", en: "With an interest-free housing loan directly from the municipality or housing corporation." },
      { nl: "Met een maandelijkse koopsubsidie van de Belastingdienst via Mijn Toeslagen.", ru: "С помощью ежемесячной субсидии на покупку от Belastingdienst через Mijn Toeslagen.", en: "With a monthly home-purchase allowance from the Belastingdienst via Mijn Toeslagen." }
    ],
    correct: 0,
    explainNl: "Een hypotheek is een lening speciaal voor het kopen van een woning. De overdracht en hypotheekakte worden officieel getekend bij de notaris.",
    explainRu: "Покупка дома оформляется через ипотеку (hypotheek) и обязательно заверяется у нотариуса (notaris).",
    explainEn: "A hypotheek (mortgage) is a bank loan specifically for buying a home. Both the transfer deed and the mortgage deed must be officially signed at a notaris (notary).",
    vocab: [{ nl: "de hypotheek", ru: "ипотека", en: "mortgage" }, { nl: "de notaris", ru: "нотариус", en: "notary" }]
  },
  {
    id: "t3_16", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De familie Bakker ontvangt in februari een aanslag van de gemeente voor afvalstoffenheffing en rioolheffing.",
    contextRu: "Семья Баккер получает в феврале счёт от муниципалитета за afvalstoffenheffing и rioolheffing.",
    contextEn: "In February, the Bakker family receives a bill from the gemeente (municipality) for afvalstoffenheffing and rioolheffing.",
    questionNl: "Wat zijn deze gemeentelijke belastingen?",
    questionRu: "Что это за муниципальные налоги?",
    questionEn: "What are these municipal taxes?",
    options: [
      { nl: "Belastingen voor afval en riolering van de gemeente.", ru: "Муниципальные налоги за вывоз мусора и канализацию.", en: "Municipal taxes for waste collection and sewage." },
      { nl: "Een maandelijkse bijdrage aan de woningcorporatie voor groot onderhoud.", ru: "Ежемесячный взнос жилищной корпорации на капитальный ремонт.", en: "A monthly contribution to the housing corporation for major maintenance." },
      { nl: "Een landelijke inkomstenbelasting die via de gemeente wordt ingehouden.", ru: "Национальный подоходный налог, удерживаемый через муниципалитет.", en: "A national income tax collected through the municipality." }
    ],
    correct: 0,
    explainNl: "Alle huishoudens betalen gemeentelijke belastingen (afval, riool) en waterschapsbelasting. Mensen op bijstandsniveau kunnen bij de gemeente kwijtschelding aanvragen.",
    explainRu: "Каждый год домохозяйства платят муниципальные налоги (вывоз мусора, канализация) и налог waterschap. При минимальном доходе можно подать на kwijtschelding (списание налога).",
    explainEn: "All households pay annual municipal taxes (waste collection and sewage) as well as water board tax (waterschapsbelasting). People on minimum income can apply to the gemeente for kwijtschelding (tax waiver).",
    vocab: [{ nl: "kwijtschelding", ru: "освобождение от уплаты налога", en: "tax waiver / exemption" }, { nl: "afvalstoffenheffing", ru: "налог на вывоз мусора", en: "waste collection tax" }]
  },
  {
    id: "t3_17", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Anas krijgt de sleutels van zijn eerste huurhuis. Hij moet zelf contracten afsluiten voor energie en water.",
    contextRu: "Анас получает ключи от своего первого съёмного дома. Ему нужно самому подключить энергию и воду.",
    contextEn: "Anas receives the keys to his first rental home. He has to arrange his own contracts for energy and water.",
    questionNl: "Waar moet Anas op letten bij het afsluiten van gas, elektriciteit en water?",
    questionRu: "Что нужно знать Анасу при подключении газа, электричества и воды?",
    questionEn: "What should Anas keep in mind when setting up gas, electricity, and water?",
    options: [
      { nl: "Hij kiest zelf een energieleverancier, maar niet het waterbedrijf.", ru: "Поставщика энергии он выбирает сам, а поставщика воды — нет.", en: "He chooses his own energy supplier, but not the water company." },
      { nl: "Hij kiest zelf zowel zijn energieleverancier als zijn drinkwaterbedrijf.", ru: "Он сам выбирает как поставщика энергии, так и компанию питьевой воды.", en: "He chooses both his own energy supplier and his own drinking water company." },
      { nl: "De verhuurder sluit bij elk huurcontract de contracten voor gas, stroom en water af.", ru: "Арендодатель при каждом договоре аренды сам оформляет контракты на газ, свет и воду.", en: "The landlord sets up the gas, electricity, and water contracts for every rental agreement." }
    ],
    correct: 0,
    explainNl: "Op de vrije energiemarkt kiest u zelf een leverancier voor gas en elektriciteit (en noteert u de meterstanden bij intrek). Drinkwater komt altijd van het regionale waterbedrijf.",
    explainRu: "Поставщика электричества/газа выбирают сами (и фиксируют показания счётчиков — meterstanden при въезде). Поставщик воды (напр. Waternet, Vitens) в регионе один.",
    explainEn: "In the liberalized energy market, you choose your own gas and electricity supplier (and record meter readings when moving in). Tap water is always supplied by the single regional water company (e.g., Waternet, Vitens).",
    vocab: [{ nl: "de energieleverancier", ru: "поставщик энергии", en: "energy supplier" }, { nl: "de meterstand", ru: "показание счётчика", en: "meter reading" }]
  },
  {
    id: "t3_18", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Nadia betaalt elke maand een voorschot aan haar energieleverancier. Aan het einde van het jaar krijgt ze de jaarafrekening.",
    contextRu: "Надя каждый месяц платит аванс (voorschot) поставщику энергии. В конце года приходит годовой перерасчёт (jaarafrekening).",
    contextEn: "Nadia pays a monthly advance (voorschot) to her energy supplier. At the end of the year, she receives the annual statement (jaarafrekening).",
    questionNl: "Wat betekent het als Nadia minder energie heeft gebruikt dan geschat?",
    questionRu: "Что произойдёт, если Надя потребила меньше энергии, чем планировалось?",
    questionEn: "What happens if Nadia used less energy than estimated?",
    options: [
      { nl: "Zij krijgt het te veel betaalde bedrag terug van de leverancier.", ru: "Поставщик энергии вернёт ей переплаченную сумму.", en: "She gets the overpaid amount refunded by the supplier." },
      { nl: "Zij raakt het extra betaalde geld aan het einde van het jaar kwijt.", ru: "Переплаченные деньги сгорают в конце расчётного года.", en: "She forfeits the extra money paid at the end of the year." },
      { nl: "Het te veel betaalde bedrag blijft als verplichte borg staan voor volgend jaar.", ru: "Переплаченная сумма остаётся обязательным залогом на следующий год.", en: "The overpaid amount is kept as a mandatory deposit for the following year." }
    ],
    correct: 0,
    explainNl: "Op de jaarafrekening wordt uw werkelijke verbruik vergeleken met uw maandelijkse voorschotten: gebruikte u minder, dan krijgt u geld terug; gebruikte u meer, dan moet u bijbetalen.",
    explainRu: "В годовом расчёте (jaarafrekening) сверяют реальный расход с авансами: если потратили меньше — вам вернут разницу, если больше — придётся доплатить.",
    explainEn: "On the annual settlement (jaarafrekening), your actual energy usage is compared with your monthly advance payments (voorschot): if you used less, you receive a refund; if you used more, you pay the difference.",
    vocab: [{ nl: "het voorschot", ru: "ежемесячный авансовый платёж", en: "monthly advance payment" }, { nl: "de jaarafrekening", ru: "годовой перерасчёт", en: "annual bill / settlement" }]
  },
  {
    id: "t3_19", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Karel wil zijn huurcontract opzeggen omdat hij gaat samenwonen met zijn partner.",
    contextRu: "Карел хочет расторгнуть договор аренды, потому что переезжает жить к партнёру.",
    contextEn: "Karel wants to cancel his rental contract because he is moving in with his partner.",
    questionNl: "Hoeveel tijd van tevoren moet een huurder de huur meestal schriftelijk opzeggen?",
    questionRu: "За какой срок арендатор обычно обязан письменно предупредить о выезде?",
    questionEn: "How far in advance must a tenant usually give written notice to cancel a lease?",
    options: [
      { nl: "Minimaal één kalendermaand van tevoren.", ru: "Минимум за один календарный месяц.", en: "At least one calendar month in advance." },
      { nl: "Op dezelfde dag dat hij de sleutel inlevert.", ru: "В тот же день, когда он сдаёт ключи.", en: "On the same day he hands in the keys." },
      { nl: "Minimaal één volledig jaar van tevoren.", ru: "Минимум за один полный год заранее.", en: "At least one full year in advance." }
    ],
    correct: 0,
    explainNl: "Als u per maand huur betaalt, is de opzegtermijn voor de huurder in Nederland normaal één maand. Zeg altijd schriftelijk (brief of e-mail/portaal) op.",
    explainRu: "При помесячной оплате арендатор обязан письменно уведомить за 1 месяц (opzegtermijn).",
    explainEn: "When rent is paid monthly, the tenant's notice period (opzegtermijn) in the Netherlands is normally one calendar month. Always give notice in writing (by letter, email, or online tenant portal).",
    vocab: [{ nl: "de opzegtermijn", ru: "срок предупреждения о расторжении", en: "notice period" }]
  },
  {
    id: "t3_20", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "In een straat staat een ondergrondse container met de tekst 'PMD'.",
    contextRu: "На улице стоит подземный контейнер с надписью «PMD».",
    contextEn: "On a street there is an underground waste container labeled 'PMD'.",
    questionNl: "Welk afval mag in de PMD-container?",
    questionRu: "Какой мусор бросают в контейнер PMD?",
    questionEn: "Which waste is allowed in the PMD container?",
    options: [
      { nl: "Plastic verpakkingen, blikjes en drinkpakken.", ru: "Пластиковые упаковки, банки и пакеты от напитков.", en: "Plastic packaging, metal cans, and beverage cartons." },
      { nl: "Oud papier, kranten, boeken en kartonnen dozen.", ru: "Старую бумагу, газеты, книги и картонные коробки.", en: "Old paper, newspapers, books, and cardboard boxes." },
      { nl: "Kapotte pannen, kleine meubels en elektronica.", ru: "Сломанные сковородки, мелкую мебель и электронику.", en: "Broken pans, small furniture, and electronics." }
    ],
    correct: 0,
    explainNl: "PMD staat voor Plastic verpakkingen, Metalen verpakkingen (zoals frisdrankblikjes) en Drinkpakken (zoals melk- en sappakken).",
    explainRu: "PMD = Plastic (пластик), Metaal (жестяные банки), Drinkpakken (тетрапаки от молока/сока).",
    explainEn: "PMD stands for Plastic packaging (Plastic), Metal packaging such as drink cans (Metaal), and Drink cartons such as milk and juice cartons (Drinkpakken).",
    vocab: [{ nl: "PMD", ru: "пластик, металл и пакеты от напитков", en: "plastic, metal, and drink cartons (PMD)" }]
  },

  // ===================== THEMA 4: GEZONDHEID EN GEZONDHEIDSZORG (20 vragen) =====================
  {
    id: "t4_01", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Farah heeft al een week last van pijn in haar knie. Ze wil graag door een specialist in het ziekenhuis worden onderzocht.",
    contextRu: "У Фары уже неделю болит колено. Она хочет, чтобы её осмотрел специалист в больнице.",
    contextEn: "Farah has had pain in her knee for a week. She would like to be examined by a specialist at the hospital.",
    questionNl: "Wat moet Farah eerst doen?",
    questionRu: "Что Фара должна сделать сначала?",
    questionEn: "What must Farah do first?",
    options: [
      { nl: "Direct een afspraak maken bij de specialist in het ziekenhuis.", ru: "Напрямую записаться к специалисту в больницу.", en: "Make an appointment directly with the specialist at the hospital." },
      { nl: "Eerst naar de huisarts gaan voor onderzoek of een verwijsbrief.", ru: "Сначала пойти к семейному врачу за осмотром или направлением.", en: "Go to her huisarts (GP) first for an examination or a verwijsbrief (referral letter)." },
      { nl: "Direct naar de spoedeisende hulp van het ziekenhuis rijden.", ru: "Сразу поехать в отделение скорой помощи больницы.", en: "Drive straight to the hospital's emergency department (spoedeisende hulp)." }
    ],
    correct: 1,
    explainNl: "In Nederland is de huisarts de poortwachter van de zorg. Voor niet-spoedeisende zorg in het ziekenhuis heeft u altijd eerst een verwijsbrief van de huisarts nodig.",
    explainRu: "Золотое правило нидерландской медицины: сначала всегда к huisarts! Без направления (verwijsbrief) к специалисту в больницу не примут (или страховка не оплатит).",
    explainEn: "In the Netherlands, the huisarts (GP) is the gatekeeper of healthcare. For non-emergency hospital specialist care, you always need a verwijsbrief (referral letter) from your huisarts first, or your insurance will not cover it.",
    vocab: [{ nl: "de huisarts", ru: "семейный врач", en: "general practitioner (GP)" }, { nl: "de verwijsbrief", ru: "направление к специалисту", en: "referral letter" }]
  },
  {
    id: "t4_02", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Het is zaterdagavond om 22.30 uur. Het driejarige kind van Samir heeft ineens 40 graden koorts, huilt ontroostbaar en drinkt niet meer. Het is geen direct levensgevaar, maar het kan niet wachten tot maandag.",
    contextRu: "Суббота, 22:30. У 3-летнего ребёнка Самира внезапно 40°C, он безутешно плачет и не пьёт. Прямой угрозы жизни нет, но ждать до понедельника нельзя.",
    contextEn: "It is Saturday evening at 10:30 PM. Samir's three-year-old child suddenly has a 40°C fever, cries inconsolably, and refuses to drink. It is not immediately life-threatening, but it cannot wait until Monday.",
    questionNl: "Wie moet Samir bellen?",
    questionRu: "Куда Самир должен позвонить?",
    questionEn: "Whom should Samir call?",
    options: [
      { nl: "De huisartsenpost in zijn regio.", ru: "Дежурный пункт врачей huisartsenpost.", en: "The huisartsenpost (out-of-hours GP clinic) in his region." },
      { nl: "Het consultatiebureau in zijn wijk.", ru: "Детскую консультацию consultatiebureau.", en: "The consultatiebureau (child health clinic) in his neighborhood." },
      { nl: "De apotheek van zijn woonplaats.", ru: "Аптеку по месту жительства.", en: "The pharmacy (apotheek) in his town." }
    ],
    correct: 0,
    explainNl: "Voor dringende medische hulp 's avonds, 's nachts of in het weekend die niet kan wachten tot de eigen huisarts open is, belt u eerst de huisartsenpost (HAP).",
    explainRu: "Вечером, ночью и в выходные при срочных, но не смертельных случаях сначала ЗВОНЯТ в huisartsenpost (HAP). При угрозе жизни — 112.",
    explainEn: "For urgent medical problems in the evening, at night, or on weekends that cannot wait until your own huisarts (GP) opens, you first call the huisartsenpost (HAP). For life-threatening emergencies, call 112.",
    vocab: [{ nl: "de huisartsenpost (HAP)", ru: "дежурный пункт врачей (вечер/ночь/выходные)", en: "out-of-hours GP post (HAP)" }]
  },
  {
    id: "t4_03", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De vader van Nadia krijgt plotseling hevige pijn op de borst, transpireert sterk en zakt in elkaar op de grond.",
    contextRu: "У отца Нади внезапно возникает сильная боль в груди, обильный пот, и он падает без сознания.",
    contextEn: "Nadia's father suddenly gets severe chest pain, sweats heavily, and collapses onto the floor.",
    questionNl: "Welk telefoonnummer moet Nadia direct bellen?",
    questionRu: "По какому номеру Надя должна немедленно позвонить?",
    questionEn: "Which phone number must Nadia call immediately?",
    options: [
      { nl: "0900-8844.", ru: "0900-8844.", en: "0900-8844." },
      { nl: "112.", ru: "112.", en: "112." },
      { nl: "Het nummer van de huisartsenpost.", ru: "Номер дежурного пункта врачей.", en: "The number of the huisartsenpost (out-of-hours GP post)." }
    ],
    correct: 1,
    explainNl: "Bij een mogelijk levensbedreigende situatie (zoals hartklachten, bewusteloosheid, ernstig ongeluk of brand) belt u altijd direct 112.",
    explainRu: "При угрозе жизни (потеря сознания, боль в груди, сильное кровотечение, пожар, преступление прямо сейчас) — всегда немедленно 112!",
    explainEn: "In any potentially life-threatening situation (such as chest pain, unconsciousness, severe bleeding, a serious accident, or a fire), always call 112 immediately.",
    vocab: [{ nl: "levensbedreigend", ru: "угрожающий жизни", en: "life-threatening" }, { nl: "de ambulance", ru: "скорая помощь", en: "ambulance" }]
  },
  {
    id: "t4_04", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Marek gaat drie keer per jaar naar zijn huisarts vanwege rugpijn. Hij is bang dat hij zijn hele eigen risico (€ 385) moet betalen voor deze bezoeken.",
    contextRu: "Марек три раза в год ходит к семейному врачу из-за боли в спине. Он боится, что за эти визиты с него спишут весь eigen risico (€385).",
    contextEn: "Marek visits his huisarts (GP) three times a year for back pain. He worries that he will have to pay his entire eigen risico (deductible, €385) for these visits.",
    questionNl: "Betaalt Marek eigen risico voor een consult bij de huisarts?",
    questionRu: "Платит ли Марек eigen risico за приём у семейного врача?",
    questionEn: "Does Marek pay eigen risico (deductible) for a consultation with his huisarts (GP)?",
    options: [
      { nl: "Ja, elk bezoek kost € 50 van het eigen risico.", ru: "Да, каждый визит списывает €50 из eigen risico.", en: "Yes, every visit costs €50 toward the eigen risico." },
      { nl: "Nee, een bezoek aan de huisarts valt buiten het eigen risico.", ru: "Нет, визит к семейному врачу не входит в eigen risico.", en: "No, a visit to the huisarts (GP) is exempt from the eigen risico." },
      { nl: "Ja, vanaf het tweede consult per kalenderjaar.", ru: "Да, начиная со второго визита в календарном году.", en: "Yes, starting from the second consultation per calendar year." }
    ],
    correct: 1,
    explainNl: "Huisartsenzorg, verloskundige zorg en zorg voor kinderen onder 18 jaar vallen NIET onder het eigen risico. Bloedonderzoek, medicijnen en ziekenhuisbezoek wél.",
    explainRu: "Важнейший факт для экзамена: визит к huisarts, ведение беременности/родов у акушерки и вся базовая медицина для детей до 18 лет НЕ списываются из eigen risico! А вот анализы крови, лекарства по рецепту и больница — списываются.",
    explainEn: "Visits to the huisarts (GP), midwifery/maternity care, and basic healthcare for children under 18 are NOT subject to the eigen risico (deductible). Blood tests, prescription medication, and hospital care are.",
    vocab: [{ nl: "het eigen risico", ru: "собственный риск (франшиза)", en: "annual health insurance deductible" }]
  },
  {
    id: "t4_05", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Selma is 26 jaar en heeft alleen een basisverzekering. Ze gaat voor een controle en het vullen van een gaatje naar de tandarts.",
    contextRu: "Сельме 26 лет, у неё только базовая медстраховка. Она идёт к стоматологу на осмотр и лечение кариеса.",
    contextEn: "Selma is 26 years old and only has basic health insurance (basisverzekering). She goes to the dentist for a check-up and a cavity filling.",
    questionNl: "Wie betaalt deze tandartsrekening?",
    questionRu: "Кто оплачивает этот счёт у стоматолога?",
    questionEn: "Who pays this dentist bill?",
    options: [
      { nl: "De basisverzekering betaalt tandartskosten voor volwassenen.", ru: "Базовая страховка оплачивает стоматолога для взрослых.", en: "Basic health insurance pays dental costs for adults." },
      { nl: "Selma betaalt zelf omdat de tandarts niet in de basisverzekering zit.", ru: "Сельма платит сама, так как стоматолог не входит в базовую страховку.", en: "Selma pays herself because dental care for adults is not covered by basic health insurance." },
      { nl: "Zij betaalt eerst haar eigen risico, daarna vergoedt de basisverzekering de rest.", ru: "Сначала она платит своё eigen risico, а остальное покрывает базовая страховка.", en: "She pays her eigen risico first, and basic insurance reimburses the rest." }
    ],
    correct: 1,
    explainNl: "Voor kinderen tot 18 jaar wordt de tandarts wél vergoed uit de basisverzekering. Volwassenen (18+) moeten zelf betalen of een aanvullende tandartsverzekering afsluiten.",
    explainRu: "Для детей до 18 лет стоматолог бесплатен по basisverzekering; для взрослых (18+) — только за свой счёт или через aanvullende verzekering.",
    explainEn: "For children under 18, dental care is covered by basic health insurance (basisverzekering). Adults (18+) must pay dental costs themselves or take out supplementary dental insurance (aanvullende verzekering).",
    vocab: [{ nl: "de tandarts", ru: "стоматолог", en: "dentist" }, { nl: "aanvullende verzekering", ru: "дополнительная страховка", en: "supplementary insurance" }]
  },
  {
    id: "t4_06", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Ali heeft een dochter van 10 jaar. Hij vraagt zich af of hij voor haar een aparte betaalde zorgverzekering moet afsluiten.",
    contextRu: "У Али дочь 10 лет. Он спрашивает, нужно ли ему покупать отдельную платную медстраховку для дочери.",
    contextEn: "Ali has a 10-year-old daughter. He wonders whether he needs to buy a separate paid health insurance policy for her.",
    questionNl: "Hoe zijn kinderen onder de 18 jaar in Nederland verzekerd voor zorg?",
    questionRu: "Как застрахованы дети младше 18 лет в Нидерландах?",
    questionEn: "How are children under 18 insured for healthcare in the Netherlands?",
    options: [
      { nl: "Ze zijn gratis meeverzekerd bij een ouder zonder eigen risico.", ru: "Они бесплатно вписаны к родителю и не платят eigen risico.", en: "They are co-insured for free under a parent's policy with no eigen risico (deductible)." },
      { nl: "Ouders betalen vanaf de geboorte de volle maandpremie per kind.", ru: "Родители с рождения платят полный ежемесячный взнос за ребёнка.", en: "Parents pay the full monthly premium per child from birth." },
      { nl: "Kinderen hebben pas vanaf hun 12e een zorgverzekering nodig.", ru: "Детям медстраховка нужна только начиная с 12 лет.", en: "Children only need health insurance starting at age 12." }
    ],
    correct: 0,
    explainNl: "U moet uw kind binnen 4 maanden na de geboorte (of aankomst in NL) aanmelden bij uw zorgverzekeraar. Tot 18 jaar is de basisverzekering gratis zonder eigen risico.",
    explainRu: "Дети до 18 лет застрахованы бесплатно в полисе одного из родителей (нужно лишь вписать их) и не имеют eigen risico.",
    explainEn: "You must register your child with your health insurer within 4 months of birth (or arrival in the Netherlands). Until age 18, basic health insurance is free and has no eigen risico (deductible).",
    vocab: [{ nl: "meeverzekerd", ru: "вписан в страховку совместно", en: "co-insured (on a parent's policy)" }]
  },
  {
    id: "t4_07", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Aisha is zwanger van haar eerste kind. Ze is gezond en heeft geen medische complicaties.",
    contextRu: "Аиша беременна первым ребёнком. Она здорова, осложнений нет.",
    contextEn: "Aisha is pregnant with her first child. She is healthy and has no medical complications.",
    questionNl: "Wie begeleidt in Nederland normaal gesproken een gezonde zwangerschap?",
    questionRu: "Кто в Нидерландах обычно ведёт здоровую беременность?",
    questionEn: "Who normally supervises a healthy pregnancy in the Netherlands?",
    options: [
      { nl: "De verloskundige.", ru: "Акушерка verloskundige.", en: "The verloskundige (midwife)." },
      { nl: "De gynaecoloog in het ziekenhuis.", ru: "Гинеколог в больнице.", en: "The gynecologist at the hospital." },
      { nl: "De jeugdarts van het consultatiebureau.", ru: "Детский врач в consultatiebureau.", en: "The youth doctor at the consultatiebureau." }
    ],
    correct: 0,
    explainNl: "Een normale zwangerschap wordt in Nederland begeleid door een verloskundige. Alleen bij medische risico's of complicaties verwijst zij naar de gynaecoloog in het ziekenhuis.",
    explainRu: "Обычную беременность в Нидерландах ведёт verloskundige (акушерка), а к гинекологу в больницу направляют только при медицинских показаниях.",
    explainEn: "In the Netherlands, a normal, uncomplicated pregnancy is supervised by a verloskundige (midwife). Only if there are medical risks or complications does she refer you to a hospital gynecologist.",
    vocab: [{ nl: "de verloskundige", ru: "акушерка", en: "midwife" }, { nl: "de zwangerschap", ru: "беременность", en: "pregnancy" }]
  },
  {
    id: "t4_08", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De baby van David en Sara is 2 maanden oud. Ze krijgen een uitnodiging om de baby te laten wegen, meten en vaccineren.",
    contextRu: "Малышу Давида и Сары 2 месяца. Им приходит приглашение взвесить, измерить и привить ребёнка.",
    contextEn: "David and Sara's baby is 2 months old. They receive an invitation to have the baby weighed, measured, and vaccinated.",
    questionNl: "Welke instelling begeleidt baby's en peuters van 0 tot 4 jaar?",
    questionRu: "Какое учреждение наблюдает малышей от 0 до 4 лет?",
    questionEn: "Which institution monitors babies and toddlers from age 0 to 4?",
    options: [
      { nl: "Het consultatiebureau.", ru: "Детская консультация consultatiebureau.", en: "The consultatiebureau (child health clinic)." },
      { nl: "De huisartsenpost.", ru: "Дежурная клиника (HAP).", en: "The out-of-hours GP clinic." },
      { nl: "De kraamzorg.", ru: "Послеродовый уход (kraamzorg).", en: "Maternity care (kraamzorg)." }
    ],
    correct: 0,
    explainNl: "Het consultatiebureau controleert gratis de groei en ontwikkeling van kinderen van 0 tot 4 jaar en geeft de gratis (vrijwillige) vaccinaties uit het Rijksvaccinatieprogramma.",
    explainRu: "Consultatiebureau бесплатно следит за развитием детей 0–4 лет и делает прививки (вакцинация в Нидерландах бесплатная и добровольная).",
    explainEn: "The consultatiebureau (child health clinic) monitors the growth and development of children aged 0 to 4 free of charge and administers the free, voluntary vaccinations in the National Immunisation Programme.",
    vocab: [{ nl: "het consultatiebureau", ru: "детская консультация (0–4 года)", en: "child health clinic (ages 0–4)" }, { nl: "vaccineren", ru: "делать прививки", en: "to vaccinate" }]
  },
  {
    id: "t4_09", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Mehmet heeft lichte hoofdpijn en wil gewoon paracetamol kopen. Zijn vrouw heeft daarentegen antibiotica nodig waarvoor de huisarts een recept heeft geschreven.",
    contextRu: "У Мехмета лёгкая головная боль, и он хочет купить парацетамол. А его жене нужны антибиотики по рецепту от врача.",
    contextEn: "Mehmet has a mild headache and simply wants to buy paracetamol. His wife, on the other hand, needs antibiotics for which the huisarts (GP) wrote a prescription.",
    questionNl: "Waar halen zij deze middelen?",
    questionRu: "Где они покупают эти лекарства?",
    questionEn: "Where do they get these medications?",
    options: [
      { nl: "Paracetamol bij de drogist en antibiotica bij de apotheek.", ru: "Парацетамол в drogist, а антибиотики в apotheek.", en: "Paracetamol at the drogist (drugstore) and antibiotics at the apotheek (pharmacy)." },
      { nl: "Antibiotica zonder recept bij de drogist of de supermarkt.", ru: "Антибиотики без рецепта в drogist или супермаркете.", en: "Antibiotics without a prescription at the drogist or supermarket." },
      { nl: "Paracetamol op recept in de apotheek van het ziekenhuis.", ru: "Парацетамол по рецепту в больничной аптеке.", en: "Paracetamol by prescription at the hospital pharmacy." }
    ],
    correct: 0,
    explainNl: "Vrij verkrijgbare middelen (zoals paracetamol, pleisters, vitamines) koopt u bij de drogist. Receptplichtige medicijnen (zoals antibiotica) krijgt u alleen bij de apotheek.",
    explainRu: "В Нидерландах антибиотики строго по рецепту в apotheek (врачи назначают их осторожно). Парацетамол и безрецептурные средства продаются в drogist (Kruidvat, Etos) и супермаркетах.",
    explainEn: "Over-the-counter items (such as paracetamol, bandages, and vitamins) are sold at a drogist (e.g., Kruidvat, Etos) or supermarket. Prescription-only medicines (such as antibiotics) are dispensed strictly at an apotheek (pharmacy).",
    vocab: [{ nl: "op recept", ru: "по рецепту", en: "by prescription" }, { nl: "de drogist", ru: "магазин безрецептурных средств", en: "drugstore (over-the-counter shop)" }]
  },
  {
    id: "t4_10", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De 20-jarige zoon van meneer Yilmaz is naar de huisarts geweest. Meneer Yilmaz belt de huisarts om te vragen wat zijn zoon precies heeft.",
    contextRu: "20-летний сын господина Йылмаза сходил к семейному врачу. Отец звонит врачу узнать, что именно с его сыном.",
    contextEn: "Mr. Yilmaz's 20-year-old son visited the huisarts (GP). Mr. Yilmaz calls the GP to ask what exactly is wrong with his son.",
    questionNl: "Mag de huisarts deze medische informatie aan de vader geven?",
    questionRu: "Имеет ли врач право рассказать отцу эту медицинскую информацию?",
    questionEn: "Is the huisarts (GP) allowed to share this medical information with the father?",
    options: [
      { nl: "Ja, ouders hebben recht op inzage in het dossier van kinderen tot 21 jaar.", ru: "Да, родители имеют право видеть медицинскую карту детей до 21 года.", en: "Yes, parents have the right to view their children's medical records up to age 21." },
      { nl: "Nee, door het beroepsgeheim mag dat niet zonder toestemming.", ru: "Нет, врачебная тайна запрещает это без согласия сына.", en: "No, medical confidentiality (beroepsgeheim) forbids this without the son's permission." },
      { nl: "Ja, zolang de vader de zorgpremie betaalt en op hetzelfde adres woont.", ru: "Да, пока отец оплачивает медицинскую страховку и живёт по тому же адресу.", en: "Yes, as long as the father pays the health insurance premium and lives at the same address." }
    ],
    correct: 1,
    explainNl: "Artsen hebben medisch beroepsgeheim. Vanaf 16 jaar beslist een jongere zelf over zijn medische behandeling en dossier, en mag een arts niets met ouders delen zonder toestemming.",
    explainRu: "Врачебная тайна (beroepsgeheim) строга: уже с 16 лет пациент сам распоряжается своей медкартой, и врач не вправе ничего сообщать родителям или супругу без согласия.",
    explainEn: "Doctors are bound by strict medical confidentiality (beroepsgeheim). From age 16 onward, patients decide on their own treatment and medical records, and a doctor may not share any information with parents or spouses without consent.",
    vocab: [{ nl: "het beroepsgeheim", ru: "врачебная тайна", en: "medical / professional confidentiality" }, { nl: "het medisch dossier", ru: "медицинская карта", en: "medical record" }]
  },
  {
    id: "t4_11", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Hanna heeft psychische klachten: ze slaapt al maanden slecht, voelt zich somber en heeft veel stress.",
    contextRu: "У Ханны психологические трудности: она месяцами плохо спит, чувствует подавленность и сильный стресс.",
    contextEn: "Hanna is experiencing mental health issues: she has been sleeping poorly for months, feels depressed, and has a lot of stress.",
    questionNl: "Waar kan Hanna in Nederland het beste als eerste hulp zoeken?",
    questionRu: "Где Ханне лучше всего искать помощь в первую очередь?",
    questionEn: "Where is the best place for Hanna to seek help first in the Netherlands?",
    options: [
      { nl: "Bij haar huisarts.", ru: "У своего семейного врача.", en: "At her huisarts (GP)." },
      { nl: "Bij de gemeente.", ru: "В муниципалитете.", en: "At the gemeente (municipality)." },
      { nl: "Direct bij het ziekenhuis.", ru: "Напрямую в больнице.", en: "Directly at the hospital." }
    ],
    correct: 0,
    explainNl: "Ook bij psychische problemen (stress, depressie, trauma) gaat u eerst naar de huisarts. Vaak werkt daar een POH-GGZ en zo nodig krijgt u een verwijzing naar een psycholoog (GGZ).",
    explainRu: "С депрессией, тревогой и стрессом также идут сначала к huisarts — при практике есть специалист POH-GGZ (бесплатно, без eigen risico!), а при необходимости дадут направление в GGZ.",
    explainEn: "For mental health issues (stress, depression, anxiety, trauma), you also go to your huisarts (GP) first. Many GP practices have a mental health nurse practitioner (POH-GGZ, exempt from eigen risico) and can refer you to a psychologist (GGZ) if needed.",
    vocab: [{ nl: "psychische klachten", ru: "психологические жалобы", en: "mental health complaints" }, { nl: "GGZ", ru: "служба психического здоровья", en: "mental healthcare (GGZ)" }]
  },
  {
    id: "t4_12", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De 82-jarige oma van Noor woont zelfstandig thuis, maar kan zelf haar huis niet meer schoonmaken en heeft een traplift nodig.",
    contextRu: "82-летняя бабушка Нур живёт одна дома, но уже не может сама убираться и нуждается в подъёмнике на лестнице.",
    contextEn: "Noor's 82-year-old grandmother lives independently at home, but she can no longer clean her house herself and needs a stairlift.",
    questionNl: "Waar kan de familie hulp bij het huishouden aanvragen?",
    questionRu: "Куда семья может обратиться за поддержкой по хозяйству?",
    questionEn: "Where can the family apply for domestic help and home support?",
    options: [
      { nl: "Bij de gemeente.", ru: "В муниципалитет.", en: "At the gemeente (municipality)." },
      { nl: "Bij de huisarts via de basiszorgverzekering.", ru: "У домашнего врача по базовой страховке.", en: "Through the GP under basic health insurance." },
      { nl: "Bij de Sociale Verzekeringsbank (SVB).", ru: "В Sociale Verzekeringsbank (SVB).", en: "At the Sociale Verzekeringsbank (SVB)." }
    ],
    correct: 0,
    explainNl: "Via de Wet maatschappelijke ondersteuning (Wmo) helpt de gemeente ouderen en mensen met een beperking met huishoudelijke hulp, aanpassingen in huis of vervoer.",
    explainRu: "По закону Wmo муниципалитет (gemeente) помогает пожилым и людям с ограничениями: помощь по дому, адаптация жилья, соцтакси.",
    explainEn: "Under the Social Support Act (Wmo), the gemeente (municipality) supports elderly people and people with disabilities with domestic help, home adaptations (such as a stairlift), and special transport.",
    vocab: [{ nl: "de Wmo", ru: "закон о социальной поддержке (муниципалитет)", en: "Social Support Act (Wmo)" }]
  },
  {
    id: "t4_13", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Yassin wil van zorgverzekeraar veranderen omdat hij een goedkopere basisverzekering heeft gezien.",
    contextRu: "Яссин хочет сменить медицинскую страховую компанию, так как нашёл более выгодную базовую страховку.",
    contextEn: "Yassin wants to switch health insurance providers because he has found a cheaper basic insurance policy.",
    questionNl: "Wanneer kunt u in Nederland overstappen naar een andere zorgverzekeraar?",
    questionRu: "Когда в Нидерландах можно перейти в другую медстраховую компанию?",
    questionEn: "When can you switch to another health insurer in the Netherlands?",
    options: [
      { nl: "Op elke willekeurige dag van het kalenderjaar.", ru: "В любой день календарного года без ограничений.", en: "On any random day of the calendar year." },
      { nl: "Eén keer per jaar aan het einde van het jaar.", ru: "Один раз в год в конце календарного года.", en: "Once a year at the end of the calendar year." },
      { nl: "Pas na vijf jaar bij dezelfde verzekeraar of na een verhuizing.", ru: "Только через пять лет в одной страховой или после переезда.", en: "Only after five years with the same insurer or after moving house." }
    ],
    correct: 1,
    explainNl: "Overstappen van zorgverzekering kan eens per jaar tijdens het overstapseizoen (november–december, opzeggen vóór 1 januari). Voor de basisverzekering geldt acceptatieplicht.",
    explainRu: "Сменить медстраховку можно раз в год в ноябре–декабре (до 31 декабря). В базовой страховке страховая ОБЯЗАНА принять любого (acceptatieplicht) независимо от болезней.",
    explainEn: "You can switch health insurers once a year during the switching season (November–December; cancel before 1 January). For basic insurance, insurers have an acceptatieplicht (duty to accept everyone regardless of health conditions).",
    vocab: [{ nl: "overstappen", ru: "перейти к другому поставщику", en: "to switch providers" }, { nl: "acceptatieplicht", ru: "обязанность принять клиента", en: "obligation to accept applicants" }]
  },
  {
    id: "t4_14", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "In Nederland geldt sinds 2020 de nieuwe Donorwet (Actieve Donorregistratie).",
    contextRu: "В Нидерландах с 2020 года действует новый закон о донорстве органов (Donorwet).",
    contextEn: "Since 2020, the new Donor Act (Actieve Donorregistratie) has been in effect in the Netherlands.",
    questionNl: "Wat gebeurt er als iemand van 18 jaar of ouder géén keuze invult in het Donorregister?",
    questionRu: "Что происходит, если житель 18+ лет НЕ указал свой выбор в Реестре доноров (Donorregister)?",
    questionEn: "What happens if a resident aged 18 or older does NOT register a choice in the Donorregister?",
    options: [
      { nl: "Hij staat geregistreerd met 'geen bezwaar tegen orgaandonatie'.", ru: "Он регистрируется со статусом «нет возражений против донорства».", en: "They are registered as having 'no objection to organ donation' ('geen bezwaar')." },
      { nl: "Hij staat automatisch geregistreerd als 'nee, geen toestemming'.", ru: "Он автоматически регистрируется как «нет, без согласия».", en: "He is automatically registered as 'no, no consent'." },
      { nl: "De huisarts beslist later zelf over orgaandonatie.", ru: "Домашний врач позже сам решает вопрос о донорстве.", en: "The GP later decides on organ donation alone." }
    ],
    correct: 0,
    explainNl: "Volgens de Donorwet krijgt iedereen vanaf 18 jaar brieven om zelf een keuze vast te leggen (Ja, Nee, partner/familie beslist, of specifiek persoon). Vul je niets in, dan wordt 'geen bezwaar' geregistreerd.",
    explainRu: "Важный факт KNM: если после писем не внести выбор в Donorregister (через DigiD), автоматически ставится «geen bezwaar» (нет возражений). Выбор можно изменить в любой момент (в том числе поставить «Nee»).",
    explainEn: "Under the Donor Act, everyone aged 18+ receives letters asking them to record their choice in the Donorregister (Yes, No, partner/family decides, or a specific person). If you do not respond, you are registered as 'geen bezwaar' (no objection), though you can change your choice at any time via DigiD.",
    vocab: [{ nl: "het Donorregister", ru: "реестр доноров органов", en: "Organ Donor Register" }, { nl: "geen bezwaar", ru: "нет возражений", en: "no objection" }]
  },
  {
    id: "t4_15", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Laila heeft net een baby gekregen in het ziekenhuis en mag dezelfde dag al naar huis.",
    contextRu: "Лайла только что родила ребёнка в больнице, и её выписывают домой в тот же день.",
    contextEn: "Laila has just given birth in the hospital and is discharged to go home on the same day.",
    questionNl: "Welke hulp komt de eerste dagen na de bevalling thuis helpen met de baby?",
    questionRu: "Какая служба приходит домой в первые дни после родов помогать с малышом?",
    questionEn: "Which service comes to the home during the first days after childbirth to help with the baby?",
    options: [
      { nl: "De kraamzorg.", ru: "Послеродовой уход kraamzorg.", en: "Kraamzorg (postnatal maternity home care)." },
      { nl: "De huisartsenpost.", ru: "Дежурный пункт HAP.", en: "The huisartsenpost (out-of-hours GP post)." },
      { nl: "De schoolarts.", ru: "Школьный врач.", en: "The school doctor." }
    ],
    correct: 0,
    explainNl: "Kraamzorg is uniek voor Nederland: de eerste 8 dagen na de bevalling komt een kraamverzorgster thuis om moeder en baby te verzorgen en te controleren. U vraagt dit aan tijdens de zwangerschap.",
    explainRu: "Kraamzorg — уникальная нидерландская служба: после родов специалист 8 дней приходит домой, проверяет маму и малыша и учит уходу (оформлять нужно во время беременности!).",
    explainEn: "Kraamzorg (maternity home care) is unique to the Netherlands: for the first 8 days after birth, a maternity care assistant visits your home to check on mother and baby and teach newborn care. You arrange it during pregnancy.",
    vocab: [{ nl: "de kraamzorg", ru: "послеродовой уход на дому", en: "postnatal maternity home care" }, { nl: "de bevalling", ru: "роды", en: "childbirth / delivery" }]
  },
  {
    id: "t4_16", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De buurman van Peter komt net in Nederland wonen met een verblijfsvergunning. Hij heeft na 6 maanden nog geen zorgverzekering afgesloten omdat hij zich gezond voelt.",
    contextRu: "Сосед Петера недавно переехал в Нидерланды с ВНЖ. Он уже 6 месяцев не оформляет медстраховку, потому что чувствует себя здоровым.",
    contextEn: "Peter's neighbor recently moved to the Netherlands with a residence permit. After 6 months, he still has not taken out health insurance because he feels healthy.",
    questionNl: "Wat zijn de gevolgen als je in Nederland woont maar geen basisverzekering afsluit?",
    questionRu: "Каковы последствия, если жить в Нидерландах без базовой медстраховки?",
    questionEn: "What are the consequences of living in the Netherlands without taking out basic health insurance?",
    options: [
      { nl: "Er zijn geen gevolgen zolang je gezond blijft.", ru: "Последствий нет, пока человек остаётся здоровым.", en: "There are no consequences as long as you stay healthy." },
      { nl: "Je krijgt een boete van het CAK en wordt verplicht verzekerd.", ru: "CAK выписывает штраф и оформляет страховку принудительно.", en: "You receive a fine from the CAK and are compulsorily enrolled in insurance." },
      { nl: "Je hoeft pas vanaf je 30e een basisverzekering te nemen.", ru: "Оформлять базовую страховку нужно только с 30 лет.", en: "You only have to get basic health insurance starting at age 30." }
    ],
    correct: 1,
    explainNl: "Iedereen van 18 jaar en ouder die in Nederland woont of werkt moet binnen 4 maanden een basisverzekering afsluiten. Onverzekerd blijven leidt tot boetes via het CAK.",
    explainRu: "Базовая медстраховка обязательна по закону для всех жителей 18+ (оформить нужно в течение 4 месяцев после регистрации). За отсутствие страховки CAK назначает крупные штрафы.",
    explainEn: "Everyone aged 18 and over who lives or works in the Netherlands is legally required to take out basic health insurance within 4 months of registration. Remaining uninsured results in heavy fines from the CAK and compulsory enrollment.",
    vocab: [{ nl: "onverzekerd", ru: "незастрахованный", en: "uninsured" }, { nl: "het CAK", ru: "ведомство контроля медстрахования", en: "CAK (Central Administration Office)" }]
  },
  {
    id: "t4_17", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De huisarts van Hassan geeft hem het advies om bij zijn verkoudheid veel water te drinken, rust te nemen en zo nodig paracetamol te nemen, zonder antibiotica.",
    contextRu: "Семейный врач советует Хассану при простуде пить много воды, отдыхать и при необходимости принять парацетамол — без антибиотиков.",
    contextEn: "For his cold, Hassan's huisarts (GP) advises him to drink plenty of water, rest, and take paracetamol if needed, without prescribing antibiotics.",
    questionNl: "Waarom schrijven Nederlandse huisartsen niet snel antibiotica voor?",
    questionRu: "Почему нидерландские врачи редко выписывают антибиотики?",
    questionEn: "Why are Dutch GPs reluctant to prescribe antibiotics quickly?",
    options: [
      { nl: "Ze helpen niet tegen virussen en maken bacteriën resistent.", ru: "Они не действуют на вирусы и вызывают устойчивость бактерий.", en: "They do not work against viruses and cause bacteria to become resistant." },
      { nl: "Omdat antibiotica in Nederland niet onder de basiszorgverzekering vallen.", ru: "Потому что антибиотики в Нидерландах не входят в базовую медицинскую страховку.", en: "Because antibiotics are not covered by basic health insurance in the Netherlands." },
      { nl: "Omdat eerst een specialist in het ziekenhuis antibiotica moet voorschrijven.", ru: "Потому что выписывать антибиотики имеет право лишь специалист в больнице.", en: "Because only a hospital specialist is allowed to prescribe antibiotics first." }
    ],
    correct: 0,
    explainNl: "Nederlandse artsen zijn terughoudend met antibiotica om antibioticaresistentie te voorkomen; bij virale infecties geneest het lichaam meestal vanzelf.",
    explainRu: "В Нидерландах строгая политика против резистентности бактерий: антибиотики выписывают только при доказанной бактериальной инфекции, а не при простуде.",
    explainEn: "Dutch doctors are conservative with antibiotics to prevent antibiotic resistance; antibiotics only treat bacterial infections, whereas viral infections like a common cold usually heal on their own.",
    vocab: [{ nl: "terughoudend", ru: "сдержанный / осторожный", en: "restrained / cautious" }, { nl: "resistent", ru: "устойчивый (к лекарству)", en: "resistant (to medication)" }]
  },
  {
    id: "t4_18", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Klara is ontevreden over hoe zij in het ziekenhuis is behandeld en heeft een ernstige klacht over een arts.",
    contextRu: "Клара недовольна лечением в больнице и хочет подать серьёзную жалобу на врача.",
    contextEn: "Klara is dissatisfied with how she was treated in the hospital and has a serious complaint about a doctor.",
    questionNl: "Wat is de juiste volgorde om een klacht in de zorg op te lossen?",
    questionRu: "Каков правильный порядок решения жалобы на врача или больницу?",
    questionEn: "What is the right sequence of steps to resolve a healthcare complaint?",
    options: [
      { nl: "Eerst praten met de arts en daarna met de klachtenfunctionaris.", ru: "Сначала поговорить с врачом, затем обратиться к менеджеру по жалобам.", en: "First talk with the doctor, and then contact the klachtenfunctionaris (complaints officer)." },
      { nl: "Direct een klacht indienen bij de eigen gemeente.", ru: "Сразу подать жалобу в свой муниципалитет.", en: "Immediately file a complaint with the municipality." },
      { nl: "Direct stoppen met het betalen van de zorgpremie.", ru: "Сразу прекратить оплачивать взносы страховки.", en: "Immediately stop paying the health insurance premium." }
    ],
    correct: 0,
    explainNl: "Elke zorginstelling heeft verplicht een onafhankelijke klachtenfunctionaris. Praat eerst met de zorgverlener, en schakel daarna zo nodig de klachtenfunctionaris in.",
    explainRu: "Сначала разговор с врачом, затем обращение к независимому klachtenfunctionaris клиники/больницы (есть по закону в каждом медучреждении).",
    explainEn: "By law, every healthcare institution must have an independent klachtenfunctionaris (complaints officer). First discuss the issue with the doctor or care provider, and if unresolved, contact the complaints officer.",
    vocab: [{ nl: "de klachtenfunctionaris", ru: "специалист по разбору жалоб", en: "complaints officer" }]
  },
  {
    id: "t4_19", theme: 4, visual: "zorg_huisarts", isNew2025: true,
    contextNl: "Een patiënt wil zijn medisch dossier bekijken en online een afspraak maken bij de huisarts of het ziekenhuis.",
    contextRu: "Пациент хочет посмотреть свою электронную медкарту и записаться онлайн к врачу или в больницу.",
    contextEn: "A patient wants to view their medical record and book an appointment online with their huisarts (GP) or hospital.",
    questionNl: "Hoe logt u veilig in op het patiëntenportaal van een Nederlands ziekenhuis?",
    questionRu: "Как безопасно войти в личный кабинет пациента в нидерландской больнице?",
    questionEn: "How do you log in securely to a Dutch hospital's patient portal?",
    options: [
      { nl: "Met uw persoonlijke DigiD.", ru: "С помощью личного DigiD.", en: "With your personal DigiD." },
      { nl: "Met uw polisnummer van de zorgverzekeraar en geboortedatum.", ru: "С помощью номера полиса страховой компании и даты рождения.", en: "With your health insurance policy number and date of birth." },
      { nl: "Met het algemene wachtwoord van uw huisartsenpraktijk.", ru: "С помощью общего пароля вашей клиники домашнего врача.", en: "With the general password of your GP practice." }
    ],
    correct: 0,
    explainNl: "Ziekenhuizen en veel huisartsen gebruiken beveiligde patiëntenportalen waar u veilig inlogt met uw eigen DigiD. Deel uw DigiD nooit met anderen.",
    explainRu: "KNM 2025/2026 (цифровизация): вход в портал пациента («MijnZiekenhuis») выполняется исключительно через личный DigiD с двухфакторной проверкой.",
    explainEn: "Hospitals and many GP practices use secure patient portals (such as MijnZiekenhuis) where you log in with your personal DigiD and two-factor authentication. Never share your DigiD with anyone.",
    vocab: [{ nl: "het patiëntenportaal", ru: "личный кабинет пациента", en: "online patient portal" }]
  },
  {
    id: "t4_20", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Meneer Van Dijk is 58 jaar. Hij krijgt een brief van de overheid met een uitnodiging voor een gratis bevolkingsonderzoek (darmkanker).",
    contextRu: "Господину ван Дейку 58 лет. Он получает письмо от государства с приглашением на бесплатный скрининг (bevolkingsonderzoek) на рак кишечника.",
    contextEn: "Mr. Van Dijk is 58 years old. He receives a letter from the government inviting him to a free bevolkingsonderzoek (national health screening) for bowel cancer.",
    questionNl: "Is meedoen aan een bevolkingsonderzoek in Nederland verplicht?",
    questionRu: "Обязательно ли участвовать в государственном скрининге (bevolkingsonderzoek)?",
    questionEn: "Is participating in a national health screening (bevolkingsonderzoek) mandatory in the Netherlands?",
    options: [
      { nl: "Ja, wie niet meedoet krijgt een boete van de GGD.", ru: "Да, за отказ от участия GGD выписывает штраф.", en: "Yes, anyone who does not participate receives a fine from the GGD." },
      { nl: "Nee, meedoen is vrijwillig en gratis.", ru: "Нет, участие добровольное и бесплатное.", en: "No, participation is voluntary and free." },
      { nl: "Ja, maar je moet eerst een aanvullende verzekering hebben.", ru: "Да, но сначала нужна дополнительная медстраховка.", en: "Yes, but you must have supplementary health insurance first." }
    ],
    correct: 1,
    explainNl: "De Nederlandse overheid organiseert gratis, vrijwillige bevolkingsonderzoeken naar borstkanker, baarmoederhalskanker en darmkanker om ziektes vroegtijdig te ontdekken.",
    explainRu: "Государственные скрининги (bevolkingsonderzoek — рак груди, шейки матки, кишечника) бесплатны и добровольны; их цель — ранняя диагностика.",
    explainEn: "The Dutch government organizes free, voluntary national health screenings (bevolkingsonderzoek) for breast cancer, cervical cancer, and bowel cancer to detect diseases at an early stage.",
    vocab: [{ nl: "het bevolkingsonderzoek", ru: "государственный медицинский скрининг", en: "national health screening" }, { nl: "vrijwillig", ru: "добровольно", en: "voluntary" }]
  }
];
