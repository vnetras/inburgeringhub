// 15 Complete DUO-Style Schrijven A2 Practice Exams (60 Original Tasks)
// Structure aligned with DUO Schrijven A2: 40 minutes, 4 tasks (1 Formulier + 3 writing tasks; Exam 9: 4 writing tasks)
window.SCHRIJVEN_EXAMS = [
  // ==================== PROEFEXAMEN 1 ====================
  {
    id: 1,
    title: "Proefexamen 1 — Dagelijks leven & Wonen",
    subtitleRu: "Перенос приёма у стоматолога, любимая еда (Wijkkrant), формуляр ремонта по фото, записка соседке по 3 картинкам.",
    subtitleEn: "Rescheduling a dentist appointment, favorite food (Wijkkrant), repair form from photos, note to a neighbor from 3 pictures.",
    durationMin: 40,
    tasks: [
      {
        id: "e1_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Afspraak bij de tandarts verzetten",
        titleRu: "Перенести приём у стоматолога",
        titleEn: "Reschedule a dentist appointment",
        contextNl: "U heeft morgen om 10.00 uur een afspraak bij uw tandarts, mevrouw De Vries. U kunt helaas niet komen. U schrijft een e-mail naar de tandartspraktijk.",
        contextRu: "Завтра в 10:00 у вас приём у стоматолога, госпожи Де Врис. Вы, к сожалению, не можете прийти. Вы пишете письмо в клинику.",
        contextEn: "You have an appointment tomorrow at 10:00 with your dentist, Ms. De Vries. Unfortunately, you cannot make it. You write an email to the dental practice.",
        bulletsNl: [
          "Schrijf dat u de afspraak wilt verzetten.",
          "Schrijf waarom u morgen niet kunt komen. Bedenk zelf waarom.",
          "Stel een nieuwe dag en tijd voor."
        ],
        bulletsRu: [
          "Напишите, что хотите перенести приём.",
          "Напишите причину, почему завтра не можете прийти. Придумайте её сами.",
          "Предложите новый день и время."
        ],
        bulletsEn: [
          "Write that you want to reschedule the appointment.",
          "Explain why you cannot come tomorrow. Make up a reason yourself.",
          "Propose a new day and time."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "praktijk@tandartsdevries.nl",
          subject: "Afspraak verzetten",
          salutation: "Beste mevrouw De Vries,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указан перенос встречи (afspraak verzetten / nieuwe afspraak)", labelEn: "Mentions rescheduling the appointment (afspraak verzetten / nieuwe afspraak)", regex: "afspraak|verzet|verplaats|andere\\s+dag|nieuwe\\s+afspraak|niet\\s+komen" },
          { labelRu: "Названа причина (want / omdat / ziek / werk / kind / auto)", labelEn: "Gives a reason (want / omdat / ziek / werk / kind / auto)", regex: "want|omdat|ziek|werk|koorts|kind|moet|file|familie|probleem|helaas" },
          { labelRu: "Предложен новый день/время (maandag..vrijdag / uur / datum)", labelEn: "Proposes a new day/time (maandag..vrijdag / uur / datum)", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|volgende\\s+week|uur|\\d{1,2}[\\.:]\\d{2}|\\d{1,2}\\s+(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)" }
        ],
        modelAnswerNl: "Ik wil mijn afspraak van morgen graag verzetten.\nIk kan helaas niet komen, want ik moet werken.\nKan ik dinsdag om 14.00 uur komen?\nIk hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "Я хочу перенести свой завтрашний приём.\nК сожалению, я не могу прийти, потому что мне нужно работать.\nМогу ли я прийти во вторник в 14:00?\nБуду рад(а) Вашему ответу.\n\n[Ваше имя]",
        modelAnswerEn: "I would like to reschedule my appointment for tomorrow.\nUnfortunately, I cannot come because I have to work.\nCan I come on Tuesday at 14:00?\nI look forward to hearing from you.\n\n[Your name]"
      },
      {
        id: "e1_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Mijn favoriete eten",
        titleRu: "Районная газета: Моя любимая еда",
        titleEn: "Neighborhood newspaper: My favorite food",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over het eten dat u het lekkerst vindt.",
        contextRu: "Вы каждую неделю получаете районную газету. Каждый житель может написать туда короткий текст. Напишите о своём любимом блюде.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write about the food you like most.",
        bulletsNl: [
          "Wat eet u het liefst?",
          "Met wie eet u dit vaak?",
          "Waarom vindt u dit eten zo lekker?"
        ],
        bulletsRu: [
          "Что вы больше всего любите есть?",
          "С кем вы это обычно едите?",
          "Почему вам так нравится эта еда?"
        ],
        bulletsEn: [
          "What do you like to eat most?",
          "Who do you often eat it with?",
          "Why do you like this food so much?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over mijn favoriete eten:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about favorite food. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text about food is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме любимой еды (eten / koken / lekker / gerecht / конкретное блюдо)", labelEn: "On-topic text about favorite food (eten / koken / lekker / gerecht / specific dish)", regex: "\\b(eet|eten|kook\\w*|gekookt|gerecht|maaltijd|soep|pasta|rijst|kip|vis|pizza|brood|groente\\w*|salade|vlees|stamppot|pannenkoek\\w*|taart|koek\\w*|fruit|kaas|lekker\\w*|restaurant|keuken|ontbijt|lunch|avondeten|aardappel\\w*|nasi|bami|curry|friet|patat)\\b" }
        ],
        modelAnswerNl: "Ik eet het liefst kippensoep met brood.\nIk eet dit vaak op zondag met mijn gezin.\nIk vind dit eten heel lekker, want het is warm en gezond.",
        modelAnswerRu: "Больше всего я люблю куриный суп с хлебом.\nЯ часто ем это в воскресенье с семьёй.\nМне очень нравится эта еда, потому что она тёплая и полезная.",
        modelAnswerEn: "I like to eat chicken soup with bread most.\nI often eat this on Sunday with my family.\nI like this food a lot because it is warm and healthy."
      },
      {
        id: "e1_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Reparatieformulier woningcorporatie",
        titleRu: "Бланк заявки на ремонт (по 2 фото)",
        titleEn: "Housing association repair form (from 2 photos)",
        contextNl: "In uw huurwoning zijn twee dingen kapot. Op de plaatjes ziet u wat er kapot is. U vult het reparatieformulier van uw woningcorporatie in.",
        contextRu: "В вашей съёмной квартире сломались две вещи. На картинках показано, что именно. Заполните бланк заявки в жилищную корпорацию. Часть данных придумайте сами.",
        contextEn: "Two things are broken in your rental home. The pictures show what is broken. Fill out your housing association's repair form. Make up some details yourself.",
        pictures: ["leaking_tap", "broken_window"],
        instructionNl: "Vul het formulier in. Kijk naar de plaatjes. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Reparatieformulier WoonSter",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес (улица и номер дома)", labelEn: "Address (street and house number)", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс (4 цифры + 2 буквы)", labelEn: "Postal code (4 digits + 2 letters)", kind: "text", placeholder: "", validator: "postcode" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "problemen", labelNl: "Wat is er kapot in uw woning?", labelRu: "Что сломано в квартире?", labelEn: "What is broken in your home?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "wanneer", labelNl: "Wanneer bent u thuis voor de monteur?", labelRu: "Когда вы дома для мастера?", labelEn: "When are you home for the repair technician?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Описана 1-я картинка: кран течёт (kraan lekt / kapot)", labelEn: "Describes picture 1: leaking tap (kraan lekt / kapot)", regex: "kraan|lekt|water|keuken|druppelt" },
          { labelRu: "Описана 2-я картинка: разбитое окно (raam / glas kapot)", labelEn: "Describes picture 2: broken window (raam / glas kapot)", regex: "raam|glas|kapot|gebroken|stuk|barst" },
          { labelRu: "Указано время, когда вы дома для мастера", labelEn: "States when you are home for the technician", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|ochtend|middag|uur|thuis|morgen|week" }
        ],
        modelAnswerNl: "Wat is er kapot: De kraan in de keuken lekt. Ook is een raam in de woonkamer kapot.\nWanneer thuis: Ik ben dinsdag en donderdag tussen 09.00 en 12.00 uur thuis.",
        modelAnswerRu: "Что сломано: Кран на кухне течёт. Также разбито окно в гостиной.\nКогда дома: Я дома во вторник и четверг с 09:00 до 12:00.",
        modelAnswerEn: "What is broken: The tap in the kitchen is leaking. Also, a window in the living room is broken.\nWhen at home: I am home on Tuesday and Thursday between 09:00 and 12:00."
      },
      {
        id: "e1_t4",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Briefje voor de buurvrouw",
        titleRu: "Записка соседке (3 дела по картинкам)",
        titleEn: "Note for the neighbor (3 tasks from pictures)",
        contextNl: "U gaat volgende week vijf dagen op vakantie. Uw buurvrouw Sanne wil op uw huis passen. Kijk naar de drie plaatjes en schrijf een briefje voor haar.",
        contextRu: "На следующей неделе вы уезжаете на 5 дней в отпуск. Соседка Санне готова присмотреть за домом. Посмотрите на 3 картинки и напишите ей записку.",
        contextEn: "Next week you are going on vacation for five days. Your neighbor Sanne offered to look after your house. Look at the three pictures and write a note for her.",
        pictures: ["water_plants", "feed_cat", "get_mail"],
        bulletsNl: [
          "Vertel welke drie dingen Sanne moet doen."
        ],
        bulletsRu: [
          "Напишите, какие три дела нужно сделать Санне."
        ],
        bulletsEn: [
          "Tell Sanne which three things she needs to do."
        ],
        instructionNl: "Schrijf het briefje voor Sanne. Schrijf in hele zinnen.",
        noteMeta: {
          salutation: "Hoi Sanne,",
          closing: "Alvast heel erg bedankt!\nGroetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Картинка 1: полить растения (planten water geven)", labelEn: "Picture 1: water the plants (planten water geven)", regex: "plant|bloem|water\\s+geef|water\\s+geven|giet" },
          { labelRu: "Картинка 2: покормить кошку (kat / poes eten geven)", labelEn: "Picture 2: feed the cat (kat / poes eten geven)", regex: "kat|poes|eten|voer|bakje" },
          { labelRu: "Картинка 3: забрать почту из ящика (post / brievenbus)", labelEn: "Picture 3: collect the mail from the mailbox (post / brievenbus)", regex: "post|brief|brieven|brievenbus" }
        ],
        modelAnswerNl: "Bedankt dat je op mijn huis wilt passen!\nKun je de planten water geven?\nWil je ook elke dag mijn kat eten geven?\nEn kun je de post uit de brievenbus halen?\n\n[Uw naam]",
        modelAnswerRu: "Спасибо, что присмотришь за моим домом!\nМожешь полить растения?\nПокорми, пожалуйста, каждый день мою кошку.\nИ забери, пожалуйста, почту из почтового ящика.\n\n[Ваше имя]",
        modelAnswerEn: "Thank you for looking after my house!\nCould you water the plants?\nWould you also feed my cat every day?\nAnd could you take the mail from the mailbox?\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 2 ====================
  {
    id: 2,
    title: "Proefexamen 2 — School, Werk & Gevonden voorwerpen",
    subtitleRu: "Письмо в школу о болезни ребёнка, спорт (Wijkkrant), бланк утери вещей в поезде по фото, письмо коллеге.",
    subtitleEn: "Reporting a sick child to school, sports (Wijkkrant), lost-items train form from photos, email to a colleague.",
    durationMin: 40,
    tasks: [
      {
        id: "e2_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Kind ziek melden op school",
        titleRu: "Сообщить в школу о болезни ребёнка",
        titleEn: "Report a sick child to school",
        contextNl: "Uw zoon of dochter is vandaag ziek en kan niet naar de basisschool komen. U schrijft een e-mail aan de juf, mevrouw Van Dijk.",
        contextRu: "Ваш ребёнок сегодня заболел и не может пойти в начальную школу. Напишите e-mail учительнице, госпоже Ван Дейк.",
        contextEn: "Your son or daughter is sick today and cannot go to primary school. Write an email to the teacher, Ms. Van Dijk.",
        bulletsNl: [
          "Schrijf dat uw kind vandaag ziek is en niet op school komt.",
          "Schrijf wat uw kind heeft. Bedenk dit zelf.",
          "Schrijf wanneer uw kind waarschijnlijk weer op school komt."
        ],
        bulletsRu: [
          "Напишите, что ребёнок сегодня болен и не придёт в школу.",
          "Напишите, какие у ребёнка симптомы. Придумайте их сами.",
          "Напишите, когда ребёнок предположительно снова придёт в школу."
        ],
        bulletsEn: [
          "Write that your child is sick today and will not come to school.",
          "Write what symptoms your child has. Make this up yourself.",
          "Write when your child will probably return to school."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "m.vandijk@basisschoolzon.nl",
          subject: "Ziekmelding vandaag",
          salutation: "Beste juf Van Dijk,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано, что ребёнок болен и не придёт (ziek / niet naar school)", labelEn: "States child is sick and won't attend (ziek / niet naar school)", regex: "ziek|niet\\s+(naar\\s+school|op\\s+school|komen)" },
          { labelRu: "Указаны симптомы (koorts / griep / buikpijn / hoesten / hoofdpijn)", labelEn: "Mentions symptoms (koorts / griep / buikpijn / hoesten / hoofdpijn)", regex: "koorts|griep|buikpijn|hoofdpijn|keelpijn|hoest|verkouden|overgeven|pijn" },
          { labelRu: "Указано, когда вернётся (morgen / donderdag / maandag / over twee dagen)", labelEn: "States expected return date (morgen / donderdag / maandag / over twee dagen)", regex: "morgen|overmorgen|maandag|dinsdag|woensdag|donderdag|vrijdag|week|dagen|weer\\s+(naar\\s+school|komen|beter)" }
        ],
        modelAnswerNl: "Mijn zoon Adam is vandaag ziek en kan niet naar school komen.\nHij heeft koorts en keelpijn.\nIk denk dat hij donderdag weer op school komt.\n\n[Uw naam]",
        modelAnswerRu: "Мой сын Адам сегодня болен и не может прийти в школу.\nУ него температура и болит горло.\nДумаю, в четверг он снова придёт в школу.\n\n[Ваше имя]",
        modelAnswerEn: "My son Adam is sick today and cannot come to school.\nHe has a fever and a sore throat.\nI think he will come back to school on Thursday.\n\n[Your name]"
      },
      {
        id: "e2_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Sporten en bewegen",
        titleRu: "Районная газета: Спорт и движение",
        titleEn: "Neighborhood newspaper: Sports and exercise",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over sporten of bewegen.",
        contextRu: "Вы пишете короткий текст для районной газеты о том, каким спортом или активностью вы занимаетесь.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write about sports or physical activity.",
        bulletsNl: [
          "Wat doet u graag om te bewegen?",
          "Wanneer en waar doet u dit?",
          "Met wie doet u dit?"
        ],
        bulletsRu: [
          "Чем вы любите заниматься для движения / спорта?",
          "Когда и где вы это делаете?",
          "С кем вы этим занимаетесь?"
        ],
        bulletsEn: [
          "What do you like to do to stay active?",
          "When and where do you do it?",
          "Who do you do it with?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over sporten en bewegen:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about sports or physical activity. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме спорта и движения (sporten / bewegen / fietsen / wandelen / zwemmen / voetbal / gezond)", labelEn: "On-topic text about sports or exercise (sporten / bewegen / fietsen / wandelen / zwemmen / voetbal / gezond)", regex: "\\b(fiets\\w*|wandel\\w*|loop|lopen|hardloop\\w*|zwem\\w*|voetbal\\w*|tennis\\w*|yoga|sport\\w*|dans\\w*|gym\\w*|fitness|beweeg\\w*|bewegen|gezond\\w*|park|zwembad|sportschool|club|team)\\b" }
        ],
        modelAnswerNl: "Ik fiets en wandel graag.\nIk fiets twee keer per week in het park.\nOp zaterdag doe ik dat vaak met mijn buurman.\nHet is gezond en gezellig.",
        modelAnswerRu: "Я люблю кататься на велосипеде и гулять.\nЯ катаюсь два раза в неделю в парке.\nВ субботу я часто делаю это с соседом.\nЭто полезно и приятно.",
        modelAnswerEn: "I like cycling and walking.\nI cycle twice a week in the park.\nOn Saturday I often do that with my neighbor.\nIt is healthy and fun."
      },
      {
        id: "e2_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Formulier Verloren Voorwerpen (NS)",
        titleRu: "Бланк о потерянных вещах в поезде (по 2 фото)",
        titleEn: "Lost Property Form (NS train, from 2 photos)",
        contextNl: "U reisde gisteren met de trein naar Amsterdam. U bent twee dingen vergeten in de trein. U vult het formulier in.",
        contextRu: "Вчера вы ехали поездом в Амстердам и забыли в поезде две вещи. Посмотрите на картинки и заполните бланк утери. Часть данных придумайте сами.",
        contextEn: "Yesterday you traveled by train to Amsterdam and left two items on the train. Look at the pictures and fill out the lost property form. Make up some details yourself.",
        pictures: ["red_backpack", "black_phone"],
        instructionNl: "Vul het formulier in. Kijk naar de plaatjes. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Formulier Verloren Voorwerpen",
        formFields: [
          { id: "wat", labelNl: "Welke twee dingen bent u verloren?", labelRu: "Какие две вещи вы потеряли?", labelEn: "Which two items did you lose?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "uiterlijk", labelNl: "Hoe zien de spullen eruit?", labelRu: "Как выглядят вещи?", labelEn: "What do the items look like?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "waar", labelNl: "Waar en wanneer bent u ze vergeten?", labelRu: "Где и когда вы их забыли?", labelEn: "Where and when did you leave them?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес", labelEn: "Address", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Телефон", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" }
        ],
        bulletChecks: [
          { labelRu: "Упомянут рюкзак (rugzak / tas) и его красный цвет (rood/rode)", labelEn: "Mentions backpack (rugzak / tas) and its red color (rood/rode)", regex: "rugzak|tas" },
          { labelRu: "Упомянут телефон (telefoon / mobiel / smartphone) и чёрный цвет (zwart/zwarte)", labelEn: "Mentions phone (telefoon / mobiel / smartphone) and black color (zwart/zwarte)", regex: "telefoon|mobiel|smartphone|gsm" },
          { labelRu: "Указаны цвета и когда/где забыли (rood/zwart, trein/gisteren)", labelEn: "States colors and where/when lost (rood/zwart, trein/gisteren)", regex: "rood|rode|zwart|zwarte|trein|gisteren|uur" }
        ],
        modelAnswerNl: "Welke spullen: Ik ben mijn rugzak en mijn telefoon verloren.\nHoe zien ze eruit: De rugzak is rood. De telefoon is zwart.\nWaar en wanneer: Gisteren om 17.30 uur in de trein naar Amsterdam.",
        modelAnswerRu: "Какие вещи: Я потерял(а) рюкзак и телефон.\nКак выглядят: Рюкзак красный. Телефон чёрный.\nГде и когда: Вчера в 17:30 в поезде в Амстердам.",
        modelAnswerEn: "Which items: I lost my backpack and my phone.\nWhat they look like: The backpack is red. The phone is black.\nWhere and when: Yesterday at 17:30 on the train to Amsterdam."
      },
      {
        id: "e2_t4",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Eerder weg van het werk (aan collega)",
        titleRu: "Попросить коллегу подменить в конце смены",
        titleEn: "Ask a colleague to cover the end of your shift",
        contextNl: "U werkt donderdag tot 17.00 uur in een winkel. U wilt graag om 15.00 uur naar huis gaan. U schrijft een e-mail aan uw collega Bas om hulp te vragen.",
        contextRu: "В четверг вы работаете в магазине до 17:00, но хотите уйти домой в 15:00. Напишите письмо коллеге Басу с просьбой помочь.",
        contextEn: "On Thursday you work in a store until 17:00, but you would like to go home at 15:00. Write an email to your colleague Bas asking for help.",
        bulletsNl: [
          "Schrijf wat u aan Bas wilt vragen.",
          "Schrijf waarom u eerder weg wilt. Bedenk zelf een reden.",
          "Schrijf wat u terug kunt doen voor Bas. Bedenk dit zelf."
        ],
        bulletsRu: [
          "Напишите, о чём просите Баса.",
          "Напишите причину, почему хотите уйти раньше. Придумайте её сами.",
          "Напишите, что вы можете сделать для Баса взамен. Придумайте сами."
        ],
        bulletsEn: [
          "Write what you want to ask Bas.",
          "Explain why you want to leave early. Make up a reason yourself.",
          "Write what you can do for Bas in return. Make this up yourself."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "bas@winkelplus.nl",
          subject: "Donderdag eerder weg",
          salutation: "Hallo Bas,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Просьба подменить/помочь в четверг с 15:00", labelEn: "Asks to cover/help on Thursday from 15:00", regex: "donderdag|15|eerder|overne|ruil|help|werk" },
          { labelRu: "Причина (want / omdat / dokter / school / kind / afspraak)", labelEn: "Gives a reason (want / omdat / dokter / school / kind / afspraak)", regex: "want|omdat|afspraak|dokter|arts|school|kind|familie|trein|bezoek|moet" },
          { labelRu: "Предложение отработать взамен (vrijdag / zaterdag / volgende week / terug)", labelEn: "Offers to make up hours in return (vrijdag / zaterdag / volgende week / terug)", regex: "vrijdag|zaterdag|maandag|dinsdag|woensdag|volgende\\s+week|extra|voor\\s+jou|terug|ruil" }
        ],
        modelAnswerNl: "Kun je mij donderdag helpen?\nIk wil donderdag al om 15.00 uur naar huis, want ik heb een gesprek op school.\nKun jij tot 17.00 uur voor mij werken?\nDan werk ik zaterdag twee uur extra voor jou.\n\n[Uw naam]",
        modelAnswerRu: "Можешь помочь мне в четверг?\nВ четверг я хочу пойти домой уже в 15:00, потому что у меня встреча в школе.\nСможешь поработать за меня до 17:00?\nТогда в субботу я поработаю два лишних часа за тебя.\n\n[Ваше имя]",
        modelAnswerEn: "Can you help me on Thursday?\nOn Thursday I would like to go home at 15:00 already, because I have a meeting at school.\nCould you work until 17:00 for me?\nThen I will work two extra hours for you on Saturday.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 3 ====================
  {
    id: 3,
    title: "Proefexamen 3 — Werk, Gemeente & Vakantie",
    subtitleRu: "Отклик на вакансию, отпуск (Wijkkrant), жалоба в gemeente по 2 фото, записка коллеге в кафе по 3 картинкам.",
    subtitleEn: "Job application, vacation (Wijkkrant), municipal complaint from 2 photos, note to a café colleague from 3 pictures.",
    durationMin: 40,
    tasks: [
      {
        id: "e3_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Reageren op een vacature",
        titleRu: "Откликнуться на вакансию",
        titleEn: "Apply for a job vacancy",
        contextNl: "U ziet een vacature voor medewerker bij bakkerij De Zon. U wilt graag solliciteren. U schrijft een e-mail aan de eigenaar, meneer Smit.",
        contextRu: "Вы увидели вакансию сотрудника в пекарне De Zon и хотите откликнуться. Напишите письмо владельцу, господину Смиту.",
        contextEn: "You saw a job opening for an employee at De Zon bakery and would like to apply. Write an email to the owner, Mr. Smit.",
        bulletsNl: [
          "Schrijf dat u wilt solliciteren op de baan in de bakkerij.",
          "Schrijf waarom u geschikt bent voor dit werk. Bedenk dit zelf.",
          "Schrijf op welke dagen u kunt werken."
        ],
        bulletsRu: [
          "Напишите, что хотите податься на вакансию в пекарне.",
          "Напишите, почему вы подходите для этой работы. Придумайте сами.",
          "Напишите, в какие дни вы можете работать."
        ],
        bulletsEn: [
          "Write that you want to apply for the job at the bakery.",
          "Write why you are a good fit for this job. Make this up yourself.",
          "Write which days you are available to work."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "info@bakkerijdezon.nl",
          subject: "Sollicitatie medewerker bakkerij",
          salutation: "Beste meneer Smit,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указан отклик на вакансию в пекарне (vacature / solliciteren / bakkerij)", labelEn: "Mentions applying for the bakery vacancy (vacature / solliciteren / bakkerij)", regex: "vacature|sollicit|bakkerij|baan|werk" },
          { labelRu: "Указан опыт или качества (ervaring / vriendelijk / hard / winkel / klant / vroeg)", labelEn: "Mentions experience or qualities (ervaring / vriendelijk / hard / winkel / klant / vroeg)", regex: "ervaring|gewerkt|vriendelijk|hard|klant|snel|netjes|vroeg|leuk|graag|goed" },
          { labelRu: "Указаны доступные дни (maandag..zaterdag / elke dag / dagen)", labelEn: "Lists available days (maandag..zaterdag / elke dag / dagen)", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|elke\\s+dag|dagen|beschikbaar|uur" }
        ],
        modelAnswerNl: "Ik zag uw vacature en ik wil graag solliciteren bij bakkerij De Zon.\nIk heb twee jaar ervaring in een winkel en ik ben vriendelijk.\nIk kan werken op maandag, dinsdag en zaterdag.\nIk hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "Я увидел(а) Вашу вакансию и хочу откликнуться в пекарню De Zon.\nУ меня два года опыта в магазине, и я дружелюбен/дружелюбна.\nЯ могу работать в понедельник, вторник и субботу.\nБуду рад(а) Вашему ответу.\n\n[Ваше имя]",
        modelAnswerEn: "I saw your vacancy and would like to apply at De Zon bakery.\nI have two years of experience in a shop and I am friendly.\nI can work on Monday, Tuesday, and Saturday.\nI look forward to hearing from you.\n\n[Your name]"
      },
      {
        id: "e3_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Mijn leukste vakantie",
        titleRu: "Районная газета: Мой лучший отпуск",
        titleEn: "Neighborhood newspaper: My best vacation",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over een leuke vakantie die u heeft gehad.",
        contextRu: "Напишите для районной газеты короткий рассказ о хорошем отпуске, который у вас был.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write a short text about a great vacation you had.",
        bulletsNl: [
          "Waar bent u op vakantie geweest?",
          "Met wie was u daar?",
          "Wat heeft u daar gedaan?"
        ],
        bulletsRu: [
          "Где вы были в отпуске?",
          "С кем вы там были?",
          "Что вы там делали?"
        ],
        bulletsEn: [
          "Where did you go on vacation?",
          "Who were you there with?",
          "What did you do there?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over mijn leukste vakantie:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about a vacation. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 vacation story is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме отпуска / поездки (vakantie / reis / strand / bergen / geweest / hotel / bezocht)", labelEn: "On-topic text about a vacation / trip (vakantie / reis / strand / bergen / geweest / hotel / bezocht)", regex: "\\b(vakantie|reis\\w*|gereisd|strand|zee|bergen|hotel|camping|geweest|bezocht|gezwommen|zwom|gewandeld|gefietst|zon|zomer|vliegtuig|trein|auto|stad|land|eiland|texel|zeeland|spanje|italië|frankrijk|duitsland|turkije|marokko)\\b" }
        ],
        modelAnswerNl: "Vorig jaar ben ik op vakantie geweest op Texel.\nIk was daar één week met mijn gezin.\nWij hebben veel gefietst en op het strand gewandeld.\nHet was erg leuk.",
        modelAnswerRu: "В прошлом году я был(а) в отпуске на Текселе.\nЯ был(а) там одну неделю с семьёй.\nМы много катались на велосипеде и гуляли по пляжу.\nБыло очень здорово.",
        modelAnswerEn: "Last year I went on vacation to Texel.\nI was there for one week with my family.\nWe cycled a lot and walked on the beach.\nIt was very nice."
      },
      {
        id: "e3_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Meldingsformulier Gemeente (Problemen in de straat)",
        titleRu: "Заявление в муниципалитет о проблемах на улице (по 2 фото)",
        titleEn: "Municipal Report Form: Street problems (from 2 photos)",
        contextNl: "In uw straat zijn twee problemen. Op de plaatjes ziet u wat er aan de hand is. U meldt dit bij de gemeente met dit formulier.",
        contextRu: "На вашей улице две проблемы — они показаны на картинках. Сообщите об этом в муниципалитет с помощью этого бланка. Часть данных придумайте сами.",
        contextEn: "There are two problems on your street, shown in the pictures. Report them to the municipality using this form. Make up some details yourself.",
        pictures: ["broken_lamp", "street_trash"],
        instructionNl: "Vul het formulier in. Kijk naar de plaatjes. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Meldingsformulier Openbare Ruimte — Gemeente",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес", labelEn: "Address", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "email", labelNl: "E-mailadres", labelRu: "E-mail", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          { id: "straat", labelNl: "In welke straat zijn de problemen?", labelRu: "На какой улице проблемы?", labelEn: "Which street are the problems on?", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "problemen", labelNl: "Wat zijn de problemen?", labelRu: "Какие проблемы на улице?", labelEn: "What are the problems?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Картинка 1: не горит / сломан уличный фонарь (lantaarnpaal / lamp / licht kapot)", labelEn: "Picture 1: broken / out streetlight (lantaarnpaal / lamp / licht kapot)", regex: "lantaarn|lamp|licht|donker|kapot|werkt\\s+niet|doet\\s+het\\s+niet" },
          { labelRu: "Картинка 2: мусор / мешки рядом с контейнером (afval / vuilnis / zakken / bak)", labelEn: "Picture 2: trash / bags next to container (afval / vuilnis / zakken / bak)", regex: "afval|vuilnis|zak|container|bak|rommel|straat" }
        ],
        modelAnswerNl: "In welke straat: In de Parklaan, naast nummer 10.\nWat zijn de problemen: De lantaarnpaal doet het niet, dus het is donker. Ook liggen er veel vuilniszakken naast de bak.",
        modelAnswerRu: "На какой улице: На Parklaan, рядом с домом 10.\nКакие проблемы: Фонарь не работает, поэтому темно. Также рядом с баком лежит много пакетов с мусором.",
        modelAnswerEn: "Which street: On Parklaan, next to number 10.\nWhat are the problems: The streetlight is not working, so it is dark. Also, there are many trash bags next to the bin."
      },
      {
        id: "e3_t4",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Bericht voor collega in het café",
        titleRu: "Записка коллеге в кафе (3 поручения по картинкам)",
        titleEn: "Note for a café colleague (3 tasks from pictures)",
        contextNl: "U werkt in een café en uw dienst is klaar. Straks komt uw collega Tarik. Hij moet drie dingen doen voordat hij naar huis gaat. Kijk naar de plaatjes.",
        contextRu: "Вы работаете в кафе, ваша смена закончилась. Скоро придёт коллега Тарик — ему нужно сделать 3 дела по картинкам. Напишите ему записку.",
        contextEn: "You work in a café and your shift is over. Your colleague Tarik is coming in soon and needs to do three things before going home. Look at the pictures and write him a note.",
        pictures: ["clean_table", "make_coffee", "lock_door"],
        bulletsNl: [
          "Vertel welke drie dingen Tarik moet doen."
        ],
        bulletsRu: [
          "Напишите три дела, которые должен сделать Тарик."
        ],
        bulletsEn: [
          "Tell Tarik which three things he needs to do."
        ],
        instructionNl: "Schrijf een briefje voor Tarik. Schrijf in hele zinnen.",
        noteMeta: {
          salutation: "Hallo Tarik,",
          closing: "Alvast bedankt!\nGroeten,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Картинка 1: протереть / помыть столы (tafels schoonmaken)", labelEn: "Picture 1: wipe / clean the tables (tafels schoonmaken)", regex: "tafel|schoon|poets|veeg|doek" },
          { labelRu: "Картинка 2: сварить / сделать кофе (koffie zetten / maken)", labelEn: "Picture 2: brew / make coffee (koffie zetten / maken)", regex: "koffie|apparaat|zet|maken" },
          { labelRu: "Картинка 3: закрыть дверь на ключ (deur op slot doen / sluiten)", labelEn: "Picture 3: lock the door (deur op slot doen / sluiten)", regex: "deur|slot|sleutel|sluit|dicht" }
        ],
        modelAnswerNl: "Ik ben klaar met werken.\nKun je straks alle tafels schoonmaken?\nWil je ook verse koffie zetten?\nEn vergeet niet de deur op slot te doen.\n\n[Uw naam]",
        modelAnswerRu: "Я закончил(а) работу.\nМожешь потом протереть все столы?\nСвари, пожалуйста, свежий кофе.\nИ не забудь закрыть дверь на ключ.\n\n[Ваше имя]",
        modelAnswerEn: "I am done with work.\nCould you clean all the tables later?\nWould you also make fresh coffee?\nAnd don't forget to lock the door.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 4 ====================
  {
    id: 4,
    title: "Proefexamen 4 — Klacht, Buurt, Taalcafé & Feest",
    subtitleRu: "Жалоба на сломанный стул по фото, мой район (Wijkkrant), запись в Taalcafé, приглашение на день рождения.",
    subtitleEn: "Complaint about a broken chair from photo, my neighborhood (Wijkkrant), Taalcafé registration form, birthday invitation.",
    durationMin: 40,
    tasks: [
      {
        id: "e4_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Klacht over een kapotte bestelling",
        titleRu: "Жалоба в магазин на сломанный заказ (по фото)",
        titleEn: "Complaint about a damaged order (from photo)",
        contextNl: "U heeft vorige week online een nieuwe stoel gekocht bij winkel MeubelDirect. Vandaag is de stoel bezorgd, maar er is een probleem. Kijk naar het plaatje. U schrijft een e-mail naar de klantenservice.",
        contextRu: "На прошлой неделе вы купили стул онлайн в магазине MeubelDirect. Сегодня его доставили, но есть проблема. Посмотрите на картинку и напишите письмо в службу поддержки.",
        contextEn: "Last week you bought a new chair online from MeubelDirect. Today the chair was delivered, but there is a problem. Look at the picture and write an email to customer service.",
        pictures: ["broken_chair"],
        bulletsNl: [
          "Schrijf wat u heeft gekocht en wanneer.",
          "Schrijf wat er mis is met de stoel.",
          "Schrijf wat u van de winkel wilt."
        ],
        bulletsRu: [
          "Напишите, что и когда вы купили.",
          "Напишите, что не так со стулом.",
          "Напишите, чего вы хотите от магазина."
        ],
        bulletsEn: [
          "Write what you bought and when.",
          "Explain what is wrong with the chair.",
          "State what you want from the store."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "klantenservice@meubeldirect.nl",
          subject: "Klacht over kapotte stoel",
          salutation: "Beste meneer/mevrouw,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано, что и когда купили (stoel gekocht / besteld / vorige week)", labelEn: "States what was bought and when (stoel gekocht / besteld / vorige week)", regex: "stoel|gekocht|besteld|vorige\\s+week|datum" },
          { labelRu: "Описана поломка (poot / kapot / gebroken / beschadigd)", labelEn: "Describes the damage (poot / kapot / gebroken / beschadigd)", regex: "kapot|gebroken|stuk|poot|beschadigd" },
          { labelRu: "Указано требование (nieuwe stoel / geld terug / ruilen)", labelEn: "States requested resolution (nieuwe stoel / geld terug / ruilen)", regex: "nieuwe\\s+stoel|geld\\s+terug|ruil|oplossing|omruil|terugstuur" }
        ],
        modelAnswerNl: "Vorige week heb ik online een stoel bij u gekocht.\nVandaag kwam de stoel, maar één poot is kapot.\nIk wil graag een nieuwe stoel of mijn geld terug.\nIk hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "На прошлой неделе я купил(а) у Вас онлайн стул.\nСегодня стул привезли, но одна ножка сломана.\nЯ хочу получить новый стул или вернуть деньги.\nБуду рад(а) Вашему ответу.\n\n[Ваше имя]",
        modelAnswerEn: "Last week I bought a chair from you online.\nToday the chair arrived, but one leg is broken.\nI would like a new chair or my money back.\nI look forward to hearing from you.\n\n[Your name]"
      },
      {
        id: "e4_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Wonen in mijn buurt",
        titleRu: "Районная газета: Жизнь в моём районе",
        titleEn: "Neighborhood newspaper: Living in my neighborhood",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over de buurt waar u woont.",
        contextRu: "Напишите для районной газеты короткий текст о районе, в котором вы живёте.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write about the neighborhood where you live.",
        bulletsNl: [
          "Hoe lang woont u al in deze buurt?",
          "Wat vindt u fijn aan de buurt?",
          "Wat kan er nog beter in de buurt?"
        ],
        bulletsRu: [
          "Как давно вы живёте в этом районе?",
          "Что вам нравится в районе?",
          "Что можно улучшить в районе?"
        ],
        bulletsEn: [
          "How long have you lived in this neighborhood?",
          "What do you like about the neighborhood?",
          "What could still be improved in the neighborhood?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over mijn buurt:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about living in the candidate's neighborhood. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text about the neighborhood is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме вашего района (buurt / wijk / woon / buren / park / winkels / straat / rustig)", labelEn: "On-topic text about your neighborhood (buurt / wijk / woon / buren / park / winkels / straat / rustig)", regex: "\\b(buurt|wijk|woon\\w*|buren|buur\\w*|straat|park|winkel\\w*|school|speeltuin|supermarkt|rustig|groen|veilig|schoon|dichtbij|station|bus|huis|flat|woning)\\b" }
        ],
        modelAnswerNl: "Ik woon nu twee jaar in deze buurt.\nIk vind de buurt fijn, want de buren zijn vriendelijk en er is een park.\nMaar er mogen wel meer speelplekken voor kinderen komen.",
        modelAnswerRu: "Я живу в этом районе уже два года.\nМне нравится район, потому что соседи дружелюбные и есть парк.\nНо хотелось бы больше детских площадок.",
        modelAnswerEn: "I have lived in this neighborhood for two years.\nI like the neighborhood because the neighbors are friendly and there is a park.\nHowever, there could be more playgrounds for children."
      },
      {
        id: "e4_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Aanmeldformulier Taalcafé",
        titleRu: "Анкета записи в языковое кафе (Taalcafé)",
        titleEn: "Taalcafé Registration Form",
        contextNl: "U wilt elke week gratis Nederlands oefenen bij het Taalcafé in de bibliotheek. U vult het aanmeldformulier in.",
        contextRu: "Вы хотите каждую неделю бесплатно практиковать нидерландский в Taalcafé при библиотеке. Заполните анкету. Часть данных придумайте сами.",
        contextEn: "You want to practice Dutch for free every week at the library's Taalcafé. Fill out the registration form. Make up some details yourself.",
        instructionNl: "Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Aanmeldformulier Taalcafé Bibliotheek",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес", labelEn: "Address", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "email", labelNl: "E-mail", labelRu: "E-mail", labelEn: "Email", kind: "text", placeholder: "", validator: "email" },
          {
            id: "groep",
            labelNl: "Wanneer wilt u komen?",
            labelRu: "Когда вы хотите приходить?",
            labelEn: "When would you like to come?",
            kind: "radio",
            options: [
              "Dinsdagochtend 10.00 - 11.30 uur",
              "Woensdagavond 19.00 - 20.30 uur",
              "Vrijdagmiddag 14.00 - 15.30 uur"
            ],
            validator: "radio"
          },
          { id: "waarom", labelNl: "Waarom wilt u Nederlands oefenen?", labelRu: "Почему вы хотите практиковать нидерландский?", labelEn: "Why do you want to practice Dutch?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "onderwerp", labelNl: "Waarover wilt u graag praten in het Taalcafé?", labelRu: "На какие темы вы хотите говорить в Taalcafé?", labelEn: "What topics would you like to talk about at Taalcafé?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { fieldId: "groep", labelRu: "Выбрана группа (радиокнопка)", labelEn: "Group selected (radio button)", regex: "dinsdag|woensdag|vrijdag" },
          { fieldId: "waarom", labelRu: "Указана причина изучения языка", labelEn: "Gives reason for practicing Dutch", regex: "beter|sprek|praat|praten|werk|examen|buren|nederland|leren|contact|inburger|vriend|mensen|wonen|taal" },
          { fieldId: "onderwerp", labelRu: "Указаны темы для разговора", labelEn: "Mentions conversation topics", regex: "\\b(praat|praten|spreek|spreken|over\\s+[a-zà-ÿ]{3,}|werk|nieuws|leven|cultuur|eten|koken|school|kinderen|hobby|sport|reizen|boek\\w*|wonen|muziek|film\\w*|kunst|natuur|dieren|familie|gezin|vriend\\w*|weer|stad|buurt|gezondheid|taal|nederland)\\b" }
        ],
        modelAnswerNl: "Groep: Woensdagavond 19.00 - 20.30 uur.\nWaarom oefenen: Ik wil beter Nederlands spreken voor mijn werk en examen.\nOnderwerpen: Ik praat graag over het dagelijks leven, werk en koken.",
        modelAnswerRu: "Группа: Среда вечер 19:00–20:30.\nЗачем практиковать: Я хочу лучше говорить по-нидерландски для работы и экзамена.\nТемы: Я люблю говорить о повседневной жизни, работе и готовке.",
        modelAnswerEn: "Group: Wednesday evening 19:00 - 20:30.\nWhy practice: I want to speak Dutch better for my work and exam.\nTopics: I like talking about daily life, work, and cooking."
      },
      {
        id: "e4_t4",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Uitnodiging voor uw verjaardag",
        titleRu: "Приглашение другу/подруге на день рождения",
        titleEn: "Birthday invitation to a friend",
        contextNl: "U bent volgende week jarig en u geeft een feestje thuis. U schrijft een e-mail om uw vriendin Lisa uit te nodigen.",
        contextRu: "На следующей неделе у вас день рождения, и вы устраиваете праздник дома. Напишите подруге Лизе письмо с приглашением.",
        contextEn: "It is your birthday next week and you are throwing a party at home. Write an email to invite your friend Lisa.",
        bulletsNl: [
          "Nodig Lisa uit voor uw verjaardagsfeest.",
          "Schrijf de dag, de tijd en het adres.",
          "Vraag haar of ze kan komen."
        ],
        bulletsRu: [
          "Пригласите Лизу на свой день рождения.",
          "Напишите день, время и адрес.",
          "Спросите, сможет ли она прийти."
        ],
        bulletsEn: [
          "Invite Lisa to your birthday party.",
          "Include the day, time, and address.",
          "Ask her if she can come."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "lisa@mail.nl",
          subject: "Uitnodiging verjaardag!",
          salutation: "Lieve Lisa,",
          closing: "Liefs,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Есть приглашение на день рождения (uitnodigen / jarig / feest)", labelEn: "Includes birthday invitation (uitnodigen / jarig / feest)", regex: "uitnodig|jarig|verjaardag|feest" },
          { checkType: "dayTimeAddress", labelRu: "Указаны день, время и адрес (улица и номер дома)", labelEn: "Gives day, time, and address (street and house number)" },
          { labelRu: "Есть вопрос, сможет ли она прийти (kun je / laat weten / kom je)", labelEn: "Asks whether she can come (kun je / laat weten / kom je)", regex: "kun\\s+je|kunt\\s+komen|kom\\s+je|of\\s+je\\s+(komt|kunt)|laat\\s+(je\\s+)?(me|mij)?\\s*weten|hoor\\s+graag" }
        ],
        modelAnswerNl: "Volgende week ben ik jarig en ik geef een feestje!\nIk wil je graag uitnodigen.\nHet feest is zaterdag 18 mei om 15.00 uur op de Bloemenlaan 12.\nLaat je mij weten of je kunt komen?\n\n[Uw naam]",
        modelAnswerRu: "На следующей неделе у меня день рождения, и я устраиваю праздник!\nЯ хочу пригласить тебя.\nПраздник в субботу 18 мая в 15:00 на Bloemenlaan 12.\nНапишешь мне, сможешь ли прийти?\n\n[Ваше имя]",
        modelAnswerEn: "It is my birthday next week and I am having a party!\nI would love to invite you.\nThe party is on Saturday, May 18 at 15:00 at Bloemenlaan 12.\nWill you let me know if you can come?\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 5 ====================
  {
    id: 5,
    title: "Proefexamen 5 — Excuses, Hobby, Fiets & Huishouden",
    subtitleRu: "Отмена встречи + извинения, хобби (Wijkkrant), бланк ремонта велосипеда по фото, записка по дому по 3 картинкам.",
    subtitleEn: "Missing a meeting + apology, hobby (Wijkkrant), bike repair form from photo, household note from 3 pictures.",
    durationMin: 40,
    tasks: [
      {
        id: "e5_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Niet naar het werkoverleg + excuses",
        titleRu: "Не можете прийти на собрание + извинения",
        titleEn: "Cannot attend work meeting + apologies",
        contextNl: "Morgenochtend is er een belangrijk werkoverleg met uw manager, mevrouw Bakker. U kunt er helaas niet bij zijn. U schrijft haar een e-mail.",
        contextRu: "Завтра утром важное рабочее собрание с вашим руководителем, госпожой Баккер. Вы не можете присутствовать. Напишите ей письмо.",
        contextEn: "Tomorrow morning there is an important work meeting with your manager, Ms. Bakker. Unfortunately, you cannot attend. Write her an email.",
        bulletsNl: [
          "Schrijf dat u morgen niet bij het overleg kunt zijn.",
          "Schrijf waarom u niet kunt komen. Bedenk zelf een reden.",
          "Bied uw excuses aan.",
          "Vraag hoe u later kunt horen wat er is besproken."
        ],
        bulletsRu: [
          "Напишите, что не сможете быть завтра на собрании.",
          "Напишите причину. Придумайте её сами.",
          "Принесите свои извинения.",
          "Спросите, как вы сможете позже узнать, что обсуждалось."
        ],
        bulletsEn: [
          "Write that you cannot attend the meeting tomorrow.",
          "Give a reason why you cannot come. Make up a reason yourself.",
          "Offer your apologies.",
          "Ask how you can find out later what was discussed."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "m.bakker@bedrijf.nl",
          subject: "Werkoverleg morgen",
          salutation: "Beste mevrouw Bakker,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Указано, что не можете быть на собрании", labelEn: "States you cannot attend the meeting", regex: "overleg|vergadering|niet\\s+(komen|bij\\s+zijn|aanwezig)" },
          { labelRu: "Указана причина", labelEn: "Gives a reason", regex: "want|omdat|ziek|dokter|ziekenhuis|kind|auto|familie|tandarts|moet" },
          { labelRu: "Есть извинения (spijt / excuses / sorry)", labelEn: "Includes an apology (spijt / excuses / sorry)", regex: "spijt|excuses|excuus|sorry" },
          { labelRu: "Есть вопрос, как узнать итоги (besproken / verslag / horen / vertellen)", labelEn: "Asks how to learn what was discussed (besproken / verslag / horen / vertellen)", regex: "besproken|verslag|notulen|horen|vertel|weten|lezen|later" }
        ],
        modelAnswerNl: "Ik kan morgen helaas niet bij het overleg zijn.\nMijn kind is ziek en ik moet naar de huisarts.\nHet spijt mij heel erg.\nKunt u mij later sturen wat er is besproken?\n\n[Uw naam]",
        modelAnswerRu: "К сожалению, я не смогу быть завтра на собрании.\nМой ребёнок заболел, и мне нужно к врачу.\nМне очень жаль.\nНе могли бы Вы позже прислать мне, что обсуждалось?\n\n[Ваше имя]",
        modelAnswerEn: "Unfortunately, I cannot attend the meeting tomorrow.\nMy child is sick and I have to go to the doctor.\nI am very sorry.\nCould you send me what was discussed later?\n\n[Your name]"
      },
      {
        id: "e5_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Mijn hobby",
        titleRu: "Районная газета: Моё хобби",
        titleEn: "Neighborhood newspaper: My hobby",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over uw hobby.",
        contextRu: "Напишите для районной газеты короткий рассказ о своём любимом хобби.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write a short text about your hobby.",
        bulletsNl: [
          "Wat is uw hobby?",
          "Wanneer doet u deze hobby?",
          "Waarom vindt u deze hobby leuk?"
        ],
        bulletsRu: [
          "Какое у вас хобби?",
          "Когда вы им занимаетесь?",
          "Почему вам нравится это хобби?"
        ],
        bulletsEn: [
          "What is your hobby?",
          "When do you do this hobby?",
          "Why do you enjoy this hobby?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over mijn hobby:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about the candidate's hobby. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text about a hobby is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме вашего хобби (hobby / vrije tijd / lezen / koken / sport / muziek / zingen / foto)", labelEn: "On-topic text about your hobby (hobby / vrije tijd / lezen / koken / sport / muziek / zingen / foto)", regex: "\\b(hobby\\w*|vrije\\s+tijd|lees\\w*|lezen|kook\\w*|koken|bak\\w*|schilder\\w*|teken\\w*|tuin\\w*|muziek|zing\\w*|zang|foto\\w*|gitaar|piano|naai\\w*|brei\\w*|haak\\w*|haken|sport\\w*|fiets\\w*|wandel\\w*|zwem\\w*|game\\w*|film\\w*|boek\\w*|knutsel\\w*|schak\\w*|dans\\w*|vis\\w*|klus\\w*)\\b" }
        ],
        modelAnswerNl: "Mijn hobby is fotograferen.\nIk doe dit vaak in het weekend in het park.\nIk vind het leuk, want ik ben graag buiten en ik maak mooie foto's.",
        modelAnswerRu: "Моё хобби — фотография.\nЯ часто занимаюсь этим на выходных в парке.\nМне это нравится, потому что я люблю бывать на улице и делать красивые фото.",
        modelAnswerEn: "My hobby is photography.\nI often do this on weekends in the park.\nI like it because I enjoy being outdoors and taking nice photos."
      },
      {
        id: "e5_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Reparatieformulier Fietsenmaker",
        titleRu: "Бланк ремонта велосипеда (по фото)",
        titleEn: "Bike Repair Form (from photo)",
        contextNl: "Uw fiets is kapot. Kijk naar het plaatje. U brengt uw fiets naar fietsenwinkel FietsSnel en vult het reparatieformulier in.",
        contextRu: "Ваш велосипед сломался. Посмотрите на картинку. Вы отдаёте его в веломастерскую FietsSnel — заполните бланк ремонта. Часть данных придумайте сами.",
        contextEn: "Your bicycle is broken. Look at the picture. You bring your bike to FietsSnel bike shop and fill out the repair form. Make up some details yourself.",
        pictures: ["broken_bike"],
        instructionNl: "Vul het formulier in. Kijk naar het plaatje. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Reparatieformulier FietsSnel",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Телефон", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "email", labelNl: "E-mail", labelRu: "E-mail", labelEn: "Email", kind: "text", placeholder: "", validator: "email" },
          {
            id: "kleur",
            labelNl: "Hoe wilt u bericht krijgen als de fiets klaar is?",
            labelRu: "Как сообщить вам, когда велосипед будет готов?",
            labelEn: "How would you like to be notified when the bike is ready?",
            kind: "radio",
            options: [
              "Via een sms-bericht",
              "Via een telefoontje",
              "Via een e-mail"
            ],
            validator: "radio"
          },
          { id: "probleem", labelNl: "Wat is er kapot aan uw fiets?", labelRu: "Что сломано в велосипеде?", labelEn: "What is broken on your bicycle?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "ophalen", labelNl: "Wanneer wilt u de fiets weer ophalen?", labelRu: "Когда вы хотите забрать велосипед?", labelEn: "When would you like to pick up the bicycle?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Выбран способ уведомления (радиокнопка)", labelEn: "Notification method selected (radio button)", regex: "sms|telefoon|e-mail" },
          { labelRu: "Описана проблема по картинке (lekke band / wiel kapot)", labelEn: "Describes the problem from the picture (lekke band / wiel kapot)", regex: "band|lek|wiel|kapot|voorband|achterband|fiets" },
          { labelRu: "Указано, когда заберёте велосипед", labelEn: "States when you want to pick up the bike", regex: "morgen|vandaag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|uur|middag|avond" }
        ],
        modelAnswerNl: "Bericht: Via een sms-bericht.\nWat is er kapot: De voorband van mijn fiets is lek.\nWanneer ophalen: Ik wil de fiets morgen om 17.00 uur ophalen.",
        modelAnswerRu: "Уведомление: Через SMS.\nЧто сломано: Переднее колесо моего велосипеда проколото.\nКогда забрать: Я хочу забрать велосипед завтра в 17:00.",
        modelAnswerEn: "Notify via: SMS message.\nWhat is broken: The front tire of my bicycle is flat.\nWhen to pick up: I want to pick up the bicycle tomorrow at 17:00."
      },
      {
        id: "e5_t4",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Briefje voor uw huisgenoot",
        titleRu: "Записка соседу по дому / партнёру (3 дела по картинкам)",
        titleEn: "Note for your housemate / partner (3 chores from pictures)",
        contextNl: "U bent vroeg naar uw werk gegaan. Vanavond komen er vrienden op bezoek. Kijk naar de drie plaatjes en schrijf een briefje voor uw huisgenoot Alex.",
        contextRu: "Вы рано ушли на работу, а вечером придут гости. Посмотрите на 3 картинки и напишите записку соседу по квартире Алексу.",
        contextEn: "You left early for work and friends are coming over tonight. Look at the three pictures and write a note to your housemate Alex.",
        pictures: ["vacuum", "wash_dishes", "water_plants"],
        bulletsNl: [
          "Vertel welke drie dingen Alex vandaag thuis moet doen."
        ],
        bulletsRu: [
          "Напишите три дела по дому, которые должен сделать Алекс."
        ],
        bulletsEn: [
          "Tell Alex which three household chores he needs to do today."
        ],
        instructionNl: "Schrijf het briefje voor Alex. Schrijf in hele zinnen.",
        noteMeta: {
          salutation: "Hoi Alex,",
          closing: "Tot vanavond!\nGroetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Картинка 1: пропылесосить (stofzuigen)", labelEn: "Picture 1: vacuum the floor (stofzuigen)", regex: "stofzuig|zuig|vloer|kamer" },
          { labelRu: "Картинка 2: помыть посуду (afwassen / vaat / borden)", labelEn: "Picture 2: wash the dishes (afwassen / vaat / borden)", regex: "afwas|was.*af|vaat|borden|keuken|afwassen" },
          { labelRu: "Картинка 3: полить растения (planten water geven)", labelEn: "Picture 3: water the plants (planten water geven)", regex: "plant|bloem|water" }
        ],
        modelAnswerNl: "Vanavond komen onze vrienden eten!\nKun je de woonkamer stofzuigen?\nWil je ook de borden afwassen?\nEn kun je de planten water geven?\n\n[Uw naam]",
        modelAnswerRu: "Сегодня вечером придут наши друзья на ужин!\nМожешь пропылесосить гостиную?\nПомой, пожалуйста, посуду.\nИ полей, пожалуйста, растения.\n\n[Ваше имя]",
        modelAnswerEn: "Our friends are coming for dinner tonight!\nCould you vacuum the living room?\nWould you also wash the dishes?\nAnd could you water the plants?\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 6 ====================
  {
    id: 6,
    title: "Proefexamen 6 — Opzeggen, Weer, Sportclub & Bedanken",
    subtitleRu: "Расторжение абонемента, погода (Wijkkrant), запись в спортклуб, благодарность за ужин.",
    subtitleEn: "Canceling a gym membership, Dutch weather (Wijkkrant), sports club signup form, thanking a friend for dinner.",
    durationMin: 40,
    tasks: [
      {
        id: "e6_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Lidmaatschap sportschool opzeggen",
        titleRu: "Расторгнуть абонемент в спортклуб",
        titleEn: "Cancel a gym membership",
        contextNl: "U bent lid van sportschool FitPlus, maar u wilt uw abonnement opzeggen. U schrijft een e-mail naar de sportschool.",
        contextRu: "У вас есть абонемент в спортклуб FitPlus, но вы хотите его расторгнуть. Напишите письмо в спортклуб.",
        contextEn: "You are a member of FitPlus gym, but you want to cancel your membership. Write an email to the gym.",
        bulletsNl: [
          "Schrijf dat u uw abonnement wilt opzeggen.",
          "Schrijf vanaf welke datum u wilt stoppen.",
          "Schrijf waarom u wilt stoppen. Bedenk zelf waarom.",
          "Vraag om een bevestiging per e-mail."
        ],
        bulletsRu: [
          "Напишите, что хотите расторгнуть абонемент.",
          "Укажите дату, с которой хотите прекратить абонемент.",
          "Укажите причину (придумайте сами).",
          "Попросите прислать подтверждение по e-mail."
        ],
        bulletsEn: [
          "Write that you want to cancel your membership.",
          "State the date from which you want to stop.",
          "Explain why you want to cancel (make up a reason yourself).",
          "Ask for a confirmation by email."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "leden@fitplus.nl",
          subject: "Opzeggen abonnement",
          salutation: "Beste meneer/mevrouw,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Указано расторжение абонемента (abonnement / lidmaatschap opzeggen / stoppen)", labelEn: "Mentions canceling membership (abonnement / lidmaatschap opzeggen / stoppen)", regex: "opzeg|stop|abonnement|lidmaatschap" },
          { labelRu: "Указана дата прекращения (1 juni / 1 juli / volgende maand)", labelEn: "Gives end date (1 juni / 1 juli / volgende maand)", regex: "\\d{1,2}\\s*(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|volgende\\s+maand|\\d{1,2}-\\d{1,2}" },
          { labelRu: "Указана причина (verhuizen / geen tijd / duur / werk / knie)", labelEn: "Gives a reason (verhuizen / geen tijd / duur / werk / knie)", regex: "want|omdat|verhui[sz]|tijd|duur|werk|pijn|blessure|ver\\s+weg" },
          { labelRu: "Просьба прислать подтверждение (bevestiging / e-mail / laten weten)", labelEn: "Requests confirmation (bevestiging / e-mail / laten weten)", regex: "bevestig|e-mail|mail|laten\\s+weten|reactie" }
        ],
        modelAnswerNl: "Ik wil graag mijn abonnement bij FitPlus opzeggen.\nIk wil stoppen per 1 juli.\nIk ga verhuizen naar een andere stad, dus ik kan niet meer komen.\nKunt u mij een bevestiging per e-mail sturen?\n\n[Uw naam]",
        modelAnswerRu: "Я хочу расторгнуть свой абонемент в FitPlus.\nЯ хочу прекратить его с 1 июля.\nЯ переезжаю в другой город, поэтому больше не смогу ходить.\nПришлите, пожалуйста, подтверждение по e-mail.\n\n[Ваше имя]",
        modelAnswerEn: "I would like to cancel my membership at FitPlus.\nI want to stop as of July 1.\nI am moving to another city, so I can no longer come.\nCould you send me a confirmation by email?\n\n[Your name]"
      },
      {
        id: "e6_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Het weer in Nederland",
        titleRu: "Районная газета: Погода в Нидерландах",
        titleEn: "Neighborhood newspaper: The weather in the Netherlands",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over het weer in Nederland.",
        contextRu: "Напишите для районной газеты короткий текст о погоде в Нидерландах.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write a short text about the weather in the Netherlands.",
        bulletsNl: [
          "Welk seizoen vindt u het fijnst in Nederland?",
          "Wat doet u graag als de zon schijnt?",
          "Wat doet u als het regent?"
        ],
        bulletsRu: [
          "Какое время года в Нидерландах вам нравится больше всего?",
          "Что вы любите делать, когда светит солнце?",
          "Что вы делаете, когда идёт дождь?"
        ],
        bulletsEn: [
          "Which season do you like best in the Netherlands?",
          "What do you like to do when the sun shines?",
          "What do you do when it rains?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over het weer in Nederland:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about the weather in the Netherlands. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text about the weather is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме погоды в Нидерландах (weer / zon / regen / wind / koud / warm / lente / zomer / herfst / winter)", labelEn: "On-topic text about Dutch weather (weer / zon / regen / wind / koud / warm / lente / zomer / herfst / winter)", regex: "\\b(weer|zon\\w*|regen\\w*|wind\\w*|sneeuw\\w*|wolk\\w*|koud|warm|nat|droog|lente|zomer|herfst|winter|voorjaar|najaar|seizoen\\w*|temperatuur|graden|paraplu|jas)\\b" }
        ],
        modelAnswerNl: "Ik vind de lente het fijnste seizoen, want dan bloeien de bloemen.\nAls de zon schijnt, ga ik graag fietsen.\nAls het regent, blijf ik thuis en drink ik warme thee.",
        modelAnswerRu: "Больше всего мне нравится весна, потому что тогда цветут цветы.\nКогда светит солнце, я люблю кататься на велосипеде.\nКогда идёт дождь, я остаюсь дома и пью горячий чай.",
        modelAnswerEn: "I like spring best because the flowers bloom then.\nWhen the sun shines, I like to go cycling.\nWhen it rains, I stay home and drink hot tea."
      },
      {
        id: "e6_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Inschrijfformulier Zwemles / Sportclub",
        titleRu: "Анкета записи в бассейн / спортивный клуб",
        titleEn: "Swimming Lessons / Sports Club Registration Form",
        contextNl: "U wilt sporten bij wijkcentrum De Brug. U vult het inschrijfformulier in.",
        contextRu: "Вы хотите заниматься спортом в районном центре De Brug. Заполните анкету записи. Часть данных придумайте сами.",
        contextEn: "You want to play sports at the De Brug community center. Fill out the registration form. Make up some details yourself.",
        instructionNl: "Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Inschrijfformulier Sport — Wijkcentrum De Brug",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "geboortedatum", labelNl: "Geboortedatum (dd-mm-jjjj)", labelRu: "Дата рождения (дд-мм-гггг)", labelEn: "Date of birth (dd-mm-yyyy)", kind: "text", placeholder: "", validator: "date" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес", labelEn: "Address", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Телефон", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          {
            id: "sport",
            labelNl: "Voor welke sport wilt u zich inschrijven?",
            labelRu: "На какой вид спорта вы хотите записаться?",
            labelEn: "Which sport would you like to register for?",
            kind: "radio",
            options: [
              "Zwemles voor volwassenen (maandagavond)",
              "Yoga voor beginners (woensdagochtend)",
              "Zaalvoetbal (donderdagavond)"
            ],
            validator: "radio"
          },
          { id: "ervaring", labelNl: "Heeft u al ervaring met deze sport?", labelRu: "Есть ли у вас уже опыт в этом спорте?", labelEn: "Do you already have experience with this sport?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "doel", labelNl: "Waarom wilt u meedoen?", labelRu: "Почему вы хотите участвовать?", labelEn: "Why do you want to join?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Выбран вид спорта (радиокнопка)", labelEn: "Sport selected (radio button)", regex: "zwemles|yoga|zaalvoetbal" },
          { labelRu: "Указан опыт (ja/nee/beginner/beetje/ervaring)", labelEn: "Mentions experience level (ja/nee/beginner/beetje/ervaring)", regex: "ja|nee|begin|beetje|ervaring|vroeger|nooit|soms|goed" },
          { labelRu: "Указана цель/причина участия", labelEn: "Gives goal/reason for joining", regex: "fit|gezond|mensen|leuk|leren|bewegen|sport|ontspan|vrienden" }
        ],
        modelAnswerNl: "Sport: Zwemles voor volwassenen (maandagavond).\nErvaring: Nee, ik ben een beginner.\nWaarom meedoen: Ik wil graag leren zwemmen, want dat is gezond en belangrijk.",
        modelAnswerRu: "Спорт: Плавание для взрослых (понедельник вечер).\nОпыт: Нет, я новичок.\nЗачем участвую: Я хочу научиться плавать, потому что это полезно и важно.",
        modelAnswerEn: "Sport: Adult swimming lessons (Monday evening).\nExperience: No, I am a beginner.\nWhy join: I want to learn to swim because it is healthy and important."
      },
      {
        id: "e6_t4",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Bedanken voor een etentje",
        titleRu: "Поблагодарить знакомого за ужин",
        titleEn: "Thank a friend for dinner",
        contextNl: "U bent gisteren bij uw vriend Jan gaan eten. Het was erg gezellig. U schrijft hem vandaag een e-mail om hem te bedanken.",
        contextRu: "Вчера вы ходили на ужин к другу Яну, было очень уютно. Напишите ему сегодня письмо с благодарностью.",
        contextEn: "Yesterday you had dinner at your friend Jan's place and it was very enjoyable. Write him an email today to thank him.",
        bulletsNl: [
          "Bedank Jan voor het leuke etentje.",
          "Schrijf wat u het lekkerst of leukst vond.",
          "Nodig Jan uit om volgende week bij u te komen eten."
        ],
        bulletsRu: [
          "Поблагодарите Яна за отличный ужин.",
          "Напишите, что вам особенно понравилось (еда или вечер).",
          "Пригласите Яна прийти к вам на ужин на следующей неделе."
        ],
        bulletsEn: [
          "Thank Jan for the wonderful dinner.",
          "Write what you enjoyed most (the food or the evening).",
          "Invite Jan to come to your place for dinner next week."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "jan@mail.nl",
          subject: "Bedankt voor gisteren!",
          salutation: "Hoi Jan,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Есть благодарность за ужин (bedankt / dank / etentje / gisteren)", labelEn: "Includes thanks for dinner (bedankt / dank / etentje / gisteren)", regex: "bedank|dank|eten|avond|gisteren" },
          { labelRu: "Указано, что особенно понравилось (lekker / gezellig / leuk / soep / pasta / toetje)", labelEn: "Mentions what you liked most (lekker / gezellig / leuk / soep / pasta / toetje)", regex: "lekker|gezellig|leuk|fijn|eten|gerecht|soep|pasta|taart|salade|vond" },
          { labelRu: "Есть ответное приглашение на следующей неделе", labelEn: "Includes a return invitation for next week", regex: "uitnodig|volgende\\s+week|bij\\s+mij|kom\\s+je|wil\\s+je|kook\\s+ik|eten" }
        ],
        modelAnswerNl: "Bedankt voor het gezellige etentje gisteren!\nIk vond de pasta erg lekker.\nWil je volgende week vrijdag bij mij komen eten?\nDan kook ik voor jou!\n\n[Uw naam]",
        modelAnswerRu: "Спасибо за уютный ужин вчера!\nПаста была очень вкусной.\nХочешь прийти ко мне на ужин в пятницу на следующей неделе?\nЯ приготовлю для тебя!\n\n[Ваше имя]",
        modelAnswerEn: "Thank you for the lovely dinner yesterday!\nI thought the pasta was very tasty.\nWould you like to come to my place for dinner next Friday?\nThen I will cook for you!\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 7 ====================
  {
    id: 7,
    title: "Proefexamen 7 — Advies, Opleiding, Schade & Oppas",
    subtitleRu: "Совет другу о работе, новая учёба (Wijkkrant), страховой бланк ущерба по фото, записка няне по 2 картинкам.",
    subtitleEn: "Job advice to a friend, new training (Wijkkrant), school damage claim form from photo, babysitter note from 2 pictures.",
    durationMin: 40,
    tasks: [
      {
        id: "e7_t1",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Advies geven aan een vriend",
        titleRu: "Дать совет другу по поиску работы",
        titleEn: "Give job-search advice to a friend",
        contextNl: "Uw vriend Omar woont pas in Nederland. Hij werkte vroeger als kok, maar hij vindt hier nog geen werk. Hij vraagt u om advies. U schrijft hem een e-mail.",
        contextRu: "Ваш друг Омар недавно живёт в Нидерландах. Раньше он работал поваром, но здесь пока не может найти работу и просит совета. Напишите ему e-mail.",
        contextEn: "Your friend Omar recently moved to the Netherlands. He used to work as a cook, but he cannot find a job here yet and asks you for advice. Write him an email.",
        bulletsNl: [
          "Schrijf dat u hem graag wilt helpen met een advies.",
          "Geef Omar een tip om werk te vinden.",
          "Leg uit waarom u hem dit advies geeft."
        ],
        bulletsRu: [
          "Напишите, что с радостью дадите ему совет.",
          "Дайте Омару совет, как найти работу.",
          "Объясните, почему вы даёте именно такой совет."
        ],
        bulletsEn: [
          "Write that you are happy to help him with some advice.",
          "Give Omar a tip on how to find work.",
          "Explain why you are giving him this advice."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "omar@mail.nl",
          subject: "Advies voor nieuw werk",
          salutation: "Hoi Omar,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Отклик / готовность помочь советом (advies / helpen / vervelend / werk)", labelEn: "Expresses willingness to help with advice (advies / helpen / vervelend / werk)", regex: "advies|help|tip|vervelend|jammer|werk" },
          { labelRu: "Конкретный совет (cursus / Nederlands / cv / restaurant / hotel / uitzendbureau / solliciteren)", labelEn: "Gives concrete advice (cursus / Nederlands / cv / restaurant / hotel / uitzendbureau / solliciteren)", regex: "cursus|nederlands|cv|restaurant|hotel|uitzendbureau|sollicit|internet|winkel|keuken|langsgaan|beste|kunt|vraag\\s+bij" },
          { labelRu: "Объяснение причины совета (want / omdat / belangrijk / helpt / sneller / meer kans / veel ... hebben)", labelEn: "Explains reason for advice (want / omdat / belangrijk / helpt / sneller / meer kans / veel ... hebben)", regex: "\\b(want|omdat|daarom|dus|belangrijk|helpt|helpen|snel\\w*|kans|beter|goed|makkelijk\\w*|nodig|werkgevers)\\b|\\bveel\\s+[a-zà-ÿ]+\\s+(?:hebben|zoeken|vragen|nodig)\\b|\\bhebben\\s+(?:vaak|veel|altijd|een\\s+groot|een\\s+grote)\\b|\\ber\\s+(?:is|zijn)\\s+veel\\b" }
        ],
        modelAnswerNl: "Wat vervelend dat je nog geen werk hebt. Ik geef je graag advies.\nJe kunt een cursus Nederlands doen en met je cv bij restaurants langsgaan.\nIk zeg dit, want Nederlands en een persoonlijk gesprek helpen veel.\n\n[Uw naam]",
        modelAnswerRu: "Как жаль, что у тебя ещё нет работы. Я с радостью дам тебе совет.\nТы можешь пойти на курс нидерландского и зайти с резюме в рестораны.\nЯ советую это, потому что нидерландский и личный разговор очень помогают.\n\n[Ваше имя]",
        modelAnswerEn: "What a shame you have no job yet. I am happy to give you advice.\nYou can take a Dutch course and visit restaurants with your CV.\nI say this because Dutch and a personal conversation help a lot.\n\n[Your name]"
      },
      {
        id: "e7_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Een nieuwe opleiding",
        titleRu: "Районная газета: Новая учёба / профессия",
        titleEn: "Neighborhood newspaper: A new training program",
        contextNl: "U krijgt elke week een wijkkrant. Iedereen uit de buurt mag iets voor deze krant schrijven. U schrijft over een opleiding of cursus die u in de toekomst graag wilt doen.",
        contextRu: "Напишите в районную газету короткий текст о курсе или профессии, которым вы хотели бы научиться.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write about a training program or course you would like to take in the future.",
        bulletsNl: [
          "Welke opleiding of cursus wilt u graag doen?",
          "Waarom vindt u deze opleiding interessant?",
          "Waar gaat u informatie zoeken over deze opleiding?"
        ],
        bulletsRu: [
          "Чему вы хотели бы научиться или какой курс пройти?",
          "Почему вам интересна эта учёба?",
          "Где вы будете искать информацию об этом курсе?"
        ],
        bulletsEn: [
          "Which training program or course would you like to take?",
          "Why do you find this program interesting?",
          "Where will you look for information about this program?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over de opleiding die ik graag wil doen:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about a training program or course the candidate wants to take. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 text is valid.",
        bulletChecks: [
          { labelRu: "Текст по теме будущей учёбы / курса (opleiding / cursus / leren / studie / school / werk / beroep)", labelEn: "On-topic text about a future course or training (opleiding / cursus / leren / studie / school / werk / beroep)", regex: "\\b([a-zà-ÿ]*opleiding\\w*|[a-zà-ÿ]*cursus\\w*|studie|studeer\\w*|school|roc|universiteit|leer\\w*|leren|beroep|baan|werk|zorg|techniek|computer|it|koken|kapper|chauffeur|leraar|verpleeg\\w*|boekhoud\\w*|diploma|certificaat|toekomst)\\b" }
        ],
        modelAnswerNl: "Ik wil volgend jaar een opleiding in de zorg doen.\nIk vind dit interessant, want ik help graag mensen.\nIk ga informatie zoeken op internet en bij de school.",
        modelAnswerRu: "В следующем году я хочу пойти учиться в сфере ухода (zorg).\nМне это интересно, потому что я люблю помогать людям.\nЯ буду искать информацию в интернете и в колледже.",
        modelAnswerEn: "Next year I want to take a healthcare course.\nI find this interesting because I like helping people.\nI am going to look for information online and at the school."
      },
      {
        id: "e7_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Schadeformulier Basisschool",
        titleRu: "Страховой бланк ущерба (по фото)",
        titleEn: "Primary School Damage Claim Form (from photo)",
        contextNl: "Uw kind Sami zit in groep 6 van basisschool De Zon. In de pauze heeft een klasgenoot iets van uw kind laten vallen. Kijk naar het plaatje. De school is verzekerd. U vult het schadeformulier in.",
        contextRu: "Ваш ребёнок Сами учится в 6-м классе начальной школы De Zon. На перемене одноклассник уронил вещь вашего ребёнка. Посмотрите на картинку. Школа застрахована — заполните бланк ущерба. Часть данных придумайте сами.",
        contextEn: "Your child Sami is in group 6 at De Zon primary school. During recess, a classmate dropped something belonging to your child. Look at the picture. The school is insured — fill out the damage form. Make up some details yourself.",
        pictures: ["cracked_phone"],
        instructionNl: "Vul het formulier in. Kijk naar het plaatje. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Schadeformulier Basisschool De Zon",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam ouder", labelRu: "Имя и фамилия родителя", labelEn: "Parent's first and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес (улица и номер дома)", labelEn: "Address (street and house number)", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "kind", labelNl: "Naam en groep van uw kind", labelRu: "Имя и класс ребёнка", labelEn: "Name and class of your child", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "bedrag", labelNl: "Hoe hoog is het schadebedrag (in euro's)?", labelRu: "Сумма ущерба в евро", labelEn: "Damage amount in euros", kind: "text", placeholder: "", validator: "amount", includeInChecks: true },
          { id: "wat", labelNl: "Wat is er beschadigd?", labelRu: "Что именно повреждено?", labelEn: "What is damaged?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "gebeurd", labelNl: "Wat is er gebeurd?", labelRu: "Что произошло?", labelEn: "What happened?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "handtekening", labelNl: "Handtekening", labelRu: "Подпись (ваше имя)", labelEn: "Signature (your name)", kind: "text", placeholder: "", validator: "nonempty" }
        ],
        bulletChecks: [
          { fieldId: "bedrag", labelRu: "Указана сумма ущерба (цифра в евро)", labelEn: "States damage amount (number in euros)", regex: "\\d+" },
          { fieldId: "wat", labelRu: "Назван повреждённый предмет по картинке (telefoon / mobiel / scherm)", labelEn: "Names damaged item from picture (telefoon / mobiel / scherm)", regex: "\\b(telefoon|mobiel\\w*|smartphone|iphone|gsm|scherm|beeldscherm|display|telefoonglas|glas\\s+van\\s+(?:de\\s+|het\\s+|mijn\\s+)?(?:telefoon|mobiel|scherm))\\b" },
          { fieldId: "gebeurd", labelRu: "Описано, как одноклассник уронил телефон (klasgenoot + telefoon/hem + laten vallen)", labelEn: "Describes classmate dropping the phone (klasgenoot + telefoon/hem + laten vallen)", regex: "(?=.*\\b(klasgenoot\\w*|kind\\s+uit\\s+(?:de\\s+|zijn\\s+|haar\\s+)?klas|ander\\w*\\s+kind|medeleerling|leerling|vriendje|vriendinnetje|jongen|meisje)\\b)(?=.*\\b(telefoon|mobiel\\w*|smartphone|iphone|gsm|scherm|toestel|hem|die)\\b)(?:(?=.*\\b(?:laten|liet(?:en)?)\\b[^.!?]{0,45}\\bvallen\\b)|(?=.*\\b(gevallen|vallen|viel|gestoten|omgestoten|uit\\s+de\\s+hand|op\\s+de\\s+grond)\\b))" }
        ],
        modelAnswerNl: "Schadebedrag: 180 euro.\nWat is er beschadigd: Het scherm van de telefoon van mijn kind is kapot.\nWat is er gebeurd: Een klasgenoot heeft de telefoon tijdens de pauze laten vallen.",
        modelAnswerRu: "Сумма ущерба: 180 евро.\nЧто повреждено: Экран телефона моего ребёнка разбит.\nЧто произошло: Одноклассник уронил телефон во время перемены.",
        modelAnswerEn: "Damage amount: 180 euros.\nWhat is damaged: The screen of my child's phone is broken.\nWhat happened: A classmate dropped the phone during recess."
      },
      {
        id: "e7_t4",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Briefje voor de oppas",
        titleRu: "Записка соседке-няне (2 дела по картинкам)",
        titleEn: "Note for the babysitter (2 tasks from pictures)",
        contextNl: "U gaat vanavond met uw partner uit eten. Uw buurmeisje Lisa komt oppassen op uw kind. Kijk naar de plaatjes. U schrijft een briefje voor haar.",
        contextRu: "Сегодня вечером вы с партнёром идёте на ужин. Соседка Лиза приходит посидеть с вашим ребёнком. Посмотрите на картинки и напишите ей записку.",
        contextEn: "Tonight you and your partner are going out for dinner. Your young neighbor Lisa is coming to babysit your child. Look at the pictures and write a note for her.",
        pictures: ["give_dinner", "child_bedtime"],
        bulletsNl: [
          "Bedank Lisa dat zij vanavond wil oppassen.",
          "Schrijf twee dingen die Lisa moet doen.",
          "Schrijf hoe laat u weer thuis bent. Bedenk zelf een tijd."
        ],
        bulletsRu: [
          "Поблагодарите Лизу за то, что она посидит с ребёнком.",
          "Напишите два дела, которые нужно сделать (по картинкам).",
          "Напишите, во сколько вы вернётесь домой. Придумайте время сами."
        ],
        bulletsEn: [
          "Thank Lisa for babysitting tonight.",
          "Write two things Lisa needs to do (from the pictures).",
          "Write what time you will be back home. Make up a time yourself."
        ],
        instructionNl: "Schrijf het briefje voor Lisa. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Briefje op de keukentafel",
          salutation: "Hoi Lisa,",
          closing: "Alvast bedankt!\nGroetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Есть благодарность за присмотр (bedankt / fijn / oppassen)", labelEn: "Includes thanks for babysitting (bedankt / fijn / oppassen)", regex: "bedank|dank|fijn|super|oppas" },
          { labelRu: "1-я картинка: покормить ребёнка (eten / diner / avondeten / melk geven)", labelEn: "Picture 1: feed the child (eten / diner / avondeten / melk geven)", regex: "eten|bord|warm|diner|melk|drinken|maaltijd|geven" },
          { labelRu: "2-я картинка: уложить спать (naar bed / slapen / pyjama)", labelEn: "Picture 2: put to bed (naar bed / slapen / pyjama)", regex: "bed|slap|slaap|uur" },
          { labelRu: "Указано время возвращения домой (thuis / terug / uur)", labelEn: "States return time (thuis / terug / uur)", regex: "thuis|terug|\\d{1,2}[.:]\\d{2}|\\d{1,2}\\s*uur|half\\s+\\w+|kwart\\s+(voor|over)" }
        ],
        modelAnswerNl: "Bedankt dat je vanavond wilt oppassen!\nWil je ons kind om 18.00 uur warm eten geven?\nOm 20.00 uur moet hij naar bed gaan.\nWij zijn om 22.30 uur weer thuis.\n\n[Uw naam]",
        modelAnswerRu: "Спасибо, что посидишь с ребёнком сегодня вечером!\nДай ему, пожалуйста, в 18:00 тёплый ужин.\nВ 20:00 ему нужно лечь в кровать.\nМы вернёмся домой в 22:30.\n\n[Ваше имя]",
        modelAnswerEn: "Thank you for babysitting tonight!\nWould you give our child warm dinner at 18:00?\nAt 20:00 he needs to go to bed.\nWe will be back home at 22:30.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 8 ====================
  {
    id: 8,
    title: "Proefexamen 8 — Cursus, Nieuwe wijk, Sollicitatie & Les missen",
    subtitleRu: "Запрос информации о курсе (+2 вопроса), переезд в новый район (Wijkkrant), анкета соискателя, пропуск 1-го урока.",
    subtitleEn: "Course info request (+2 questions), moving to a new neighborhood (Wijkkrant), job application form, missing the first class.",
    durationMin: 40,
    tasks: [
      {
        id: "e8_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Informatie vragen over een taalcursus",
        titleRu: "Запрос информации о курсе языка (+2 вопроса)",
        titleEn: "Request information about a language course (+2 questions)",
        contextNl: "U wilt een avondcursus Nederlands volgen bij taalschool TaalPunt. U schrijft een e-mail naar de school om meer informatie te vragen.",
        contextRu: "Вы хотите пойти на вечерний курс нидерландского в школе TaalPunt. Напишите письмо в школу, расскажите коротко о себе и задайте 2 своих вопроса.",
        contextEn: "You want to take an evening Dutch course at TaalPunt language school. Write an email to the school asking for more information, introduce yourself briefly, and ask 2 questions.",
        bulletsNl: [
          "Schrijf waarom u deze e-mail stuurt.",
          "Vertel kort iets over uzelf.",
          "Stel zelf twee vragen over de cursus."
        ],
        bulletsRu: [
          "Напишите, почему вы отправляете это письмо.",
          "Расскажите коротко о себе.",
          "Задайте два своих вопроса о курсе."
        ],
        bulletsEn: [
          "Write why you are sending this email.",
          "Briefly tell something about yourself.",
          "Ask two questions of your own about the course."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "info@taalpunt.nl",
          subject: "Informatie over de cursus Nederlands",
          salutation: "Beste meneer/mevrouw,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        aiCriteriaNote: "Candidate must ask TWO distinct questions about the course (e.g., cost, days, start date, duration). A single question or repeating the same question twice is incomplete for Adequaatheid.",
        bulletChecks: [
          { labelRu: "Указана цель письма (informatie / cursus Nederlands)", labelEn: "States purpose of email (informatie / cursus Nederlands)", regex: "informatie|cursus|vragen|nederlands|avondcursus" },
          { labelRu: "Есть короткая информация о себе (woon / naam / jaar / niveau / werk)", labelEn: "Includes brief info about yourself (woon / naam / jaar / niveau / werk)", regex: "woon|kom\\s+uit|jaar|niveau|a1|a2|werk|inburgering|verbeter" },
          {
            labelRu: "Заданы два разных вопроса о курсе (напр. цена, дни, дата начала)",
            labelEn: "Asks two different questions about the course (e.g. cost, days, start date)",
            checkType: "minDistinctQuestions",
            minQuestions: 2,
            regex: "(wanneer|hoeveel|kost|prijs|welke\\s+dag|hoe\\s+laat|hoe\\s+lang|start|begin).*\\?"
          }
        ],
        modelAnswerNl: "Ik schrijf u, want ik wil graag informatie over de avondcursus Nederlands.\nIk woon twee jaar in Utrecht en ik wil niveau A2 halen.\nWanneer begint de cursus precies?\nEn hoeveel kost de cursus per maand?\nIk hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "Я пишу Вам, потому что хочу узнать о вечернем курсе нидерландского.\nЯ живу в Утрехте два года и хочу получить уровень A2.\nКогда точно начинается курс?\nИ сколько стоит курс в месяц?\nБуду рад(а) Вашему ответу.\n\n[Ваше имя]",
        modelAnswerEn: "I am writing to you because I would like information about the evening Dutch course.\nI have lived in Utrecht for two years and want to reach level A2.\nWhen exactly does the course start?\nAnd how much does the course cost per month?\nI look forward to hearing from you.\n\n[Your name]"
      },
      {
        id: "e8_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Nieuw in de buurt",
        titleRu: "Районная газета: Переезд в новый район",
        titleEn: "Neighborhood newspaper: New in the neighborhood",
        contextNl: "U bent pas verhuisd en u woont nu in een nieuwe wijk. U schrijft een kort stukje in de wijkkrant om uzelf voor te stellen aan de buren.",
        contextRu: "Вы недавно переехали в новый район. Напишите короткую заметку о себе в районную газету, чтобы познакомиться с соседями.",
        contextEn: "You recently moved and now live in a new neighborhood. Write a short piece in the neighborhood newspaper to introduce yourself to the neighbors.",
        bulletsNl: [
          "Wie bent u en waar komt u vandaan?",
          "Met wie woont u in uw nieuwe huis?",
          "Wat vindt u fijn aan de nieuwe buurt of wat doet u graag?"
        ],
        bulletsRu: [
          "Кто вы и откуда приехали?",
          "С кем вы живёте в новом доме?",
          "Что вам нравится в новом районе или чем вы любите заниматься?"
        ],
        bulletsEn: [
          "Who are you and where are you from?",
          "Who do you live with in your new home?",
          "What do you like about the new neighborhood or what do you enjoy doing?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst voor de buren in mijn nieuwe wijk:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences introducing the candidate to their new neighborhood/neighbors. The 'Denk aan' questions are optional ideas (not required points); any on-topic A2 self-introduction for neighbors is valid.",
        bulletChecks: [
          { labelRu: "Текст-знакомство с соседями в новом районе (buren / buurt / wijk / verhuisd / woon / naam / heet)", labelEn: "On-topic introduction to neighbors in a new neighborhood (buren / buurt / wijk / verhuisd / woon / naam / heet)", regex: "\\b(buren|buur\\w*|buurt|wijk|verhuis\\w*|woon\\w*|huis|flat|straat|naam|heet|ik\\s+ben|kom\\s+uit|nieuw\\w*|gezin|familie|vrouw|man|partner|kinderen)\\b" }
        ],
        modelAnswerNl: "Hallo buren, ik ben Alex en ik kom uit Polen.\nIk woon hier met mijn vrouw en onze zoon.\nWij vinden de nieuwe buurt erg rustig en wij fietsen graag in het weekend.",
        modelAnswerRu: "Привет, соседи! Я Алекс, и я из Польши.\nЯ живу здесь с женой и нашим сыном.\nНам нравится новый район — он очень тихий, и мы любим кататься на велосипеде по выходным.",
        modelAnswerEn: "Hello neighbors, I am Alex and I am from Poland.\nI live here with my wife and our son.\nWe find the new neighborhood very quiet and we like cycling on weekends."
      },
      {
        id: "e8_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Sollicitatieformulier Bakkerij",
        titleRu: "Анкета соискателя на работу (пекарня-кафе)",
        titleEn: "Bakery Job Application Form",
        contextNl: "Bakkerij Koorn zoekt nieuwe medewerkers voor de winkel en de lunchroom. U wilt graag solliciteren en vult het sollicitatieformulier in.",
        contextRu: "Пекарня-кафе Bakkerij Koorn ищет новых сотрудников. Заполните анкету соискателя. Часть данных придумайте сами.",
        contextEn: "Bakkerij Koorn is looking for new staff for its shop and lunchroom. You want to apply and fill out the application form. Make up some details yourself.",
        instructionNl: "Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Sollicitatieformulier — Bakkerij Koorn",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Телефон", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "email", labelNl: "E-mailadres", labelRu: "Электронная почта", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          { id: "startdatum", labelNl: "Per welke datum kunt u beginnen? (dd-mm-jjjj)", labelRu: "С какой даты можете выйти на работу? (дд-мм-гггг)", labelEn: "From what date can you start? (dd-mm-yyyy)", kind: "text", placeholder: "", validator: "date", includeInChecks: true },
          {
            id: "weekend",
            labelNl: "Kunt u ook in het weekend werken?",
            labelRu: "Можете ли вы работать по выходным?",
            labelEn: "Can you also work on weekends?",
            kind: "radio",
            options: [
              "Ja, ik kan in het weekend werken",
              "Nee, alleen op doordeweekse dagen"
            ],
            validator: "radio"
          },
          {
            id: "vervoer",
            labelNl: "Hoe komt u naar het werk?",
            labelRu: "Как вы добираетесь до работы?",
            labelEn: "How do you commute to work?",
            kind: "radio",
            options: [
              "Met de fiets of lopend",
              "Met de auto (eigen rijbewijs)",
              "Met het openbaar vervoer"
            ],
            validator: "radio"
          },
          { id: "ervaring", labelNl: "Schrijf hieronder welke werkervaring u heeft.", labelRu: "Напишите, какой у вас есть опыт работы.", labelEn: "Write below what work experience you have.", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Указана дата выхода на работу", labelEn: "States start date", regex: "\\d{1,2}[-./]\\d{1,2}[-./]\\d{2,4}|\\d{1,2}\\s+[a-z]{3,}\\s+\\d{4}" },
          { labelRu: "Выбраны график и способ проезда (радиокнопки)", labelEn: "Weekend availability and commute selected (radio buttons)", regex: "(weekend|doordeweekse).*(fiets|auto|openbaar)" },
          { labelRu: "Описан опыт работы (gewerkt / winkel / café / keuken / klanten / jaar / ervaring)", labelEn: "Describes work experience (gewerkt / winkel / café / keuken / klanten / jaar / ervaring)", regex: "gewerk|werk|winkel|caf|keuken|bakker|klant|jaar|ervaring|baan|helpen|kassa" }
        ],
        modelAnswerNl: "Startdatum: 01-02-2027.\nWeekend: Ja, ik kan in het weekend werken.\nVervoer: Met de fiets of lopend.\nWerkervaring: Ik heb twee jaar in een winkel en een café gewerkt. Ik help graag klanten.",
        modelAnswerRu: "Дата начала: 01-02-2027.\nВыходные: Да, я могу работать по выходным.\nТранспорт: На велосипеде или пешком.\nОпыт работы: Я два года работал(а) в магазине и в кафе. Мне нравится помогать клиентам.",
        modelAnswerEn: "Start date: 01-02-2027.\nWeekend: Yes, I can work on weekends.\nTransport: By bicycle or on foot.\nWork experience: I worked for two years in a shop and a café. I like helping customers."
      },
      {
        id: "e8_t4",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Eerste les van de cursus missen",
        titleRu: "Не могу прийти на первый урок курса",
        titleEn: "Missing the first class of a course",
        contextNl: "U heeft zich ingeschreven voor een computercursus. De cursus begint volgende week maandagavond, maar op die eerste avond kunt u helaas niet komen. U schrijft een e-mail aan uw docent.",
        contextRu: "Вы записались на компьютерный курс, который начинается в следующий понедельник вечером, но на первое занятие прийти не сможете. Напишите письмо преподавателю.",
        contextEn: "You registered for a computer course that starts next Monday evening, but unfortunately you cannot attend that first evening. Write an email to your teacher.",
        bulletsNl: [
          "Schrijf waarom u volgende week maandag niet naar de eerste les kunt komen. Bedenk zelf waarom.",
          "Vraag of u de eerste les kunt inhalen of het huiswerk kunt krijgen.",
          "Schrijf dat u op de andere maandagen wel kunt komen."
        ],
        bulletsRu: [
          "Напишите причину, почему не сможете прийти на первый урок в понедельник.",
          "Спросите, можно ли наверстать (inhalen) урок или получить домашнее задание.",
          "Напишите, что в остальные понедельники вы сможете ходить."
        ],
        bulletsEn: [
          "Explain why you cannot attend the first class next Monday (make up a reason yourself).",
          "Ask whether you can make up (inhalen) the first class or receive the homework.",
          "Write that you will be able to attend on all the other Mondays."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "docent@digicursus.nl",
          subject: "Afwezig bij de eerste les",
          salutation: "Beste docent,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Объяснена причина отсутствия на 1-м уроке (eerste les / maandag / want / omdat / werk / kind / arts)", labelEn: "Explains reason for missing the 1st class (eerste les / maandag / want / omdat / werk / kind / arts)", regex: "eerste\\s+les|maandag|niet\\s+komen|want|omdat|werk|kind|dochter|zoon|ziek|arts|afspraak|familie" },
          { labelRu: "Есть вопрос про наверстать урок или задания (inhalen / huiswerk / materiaal / ?)", labelEn: "Asks about making up the lesson or getting homework (inhalen / huiswerk / materiaal / ?)", regex: "(inhal|huiswerk|materiaal|andere\\s+dag|gemist|sturen).*\\?" },
          { labelRu: "Указано, что на остальные занятия сможете ходить (andere maandagen / volgende / wel komen)", labelEn: "States you can attend the remaining classes (andere maandagen / volgende / wel komen)", regex: "andere\\s+maandag|volgende\\s+les|andere\\s+lessen|wel\\s+komen|elke\\s+week|daarna" }
        ],
        modelAnswerNl: "Ik kan volgende week maandag helaas niet naar de eerste les komen.\nMijn dochter heeft die avond een optreden op school.\nKan ik de les inhalen of het huiswerk per e-mail krijgen?\nOp de andere maandagen kan ik wel komen.\n\n[Uw naam]",
        modelAnswerRu: "В следующий понедельник я, к сожалению, не смогу прийти на первый урок.\nУ моей дочери в этот вечер выступление в школе.\nМогу ли я наверстать урок или получить домашнее задание по e-mail?\nВ остальные понедельники я смогу приходить.\n\n[Ваше имя]",
        modelAnswerEn: "Unfortunately, I cannot come to the first class next Monday.\nMy daughter has a school performance that evening.\nCan I make up the class or get the homework by email?\nOn the other Mondays I can attend.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 9 ====================
  {
    id: 9,
    title: "Proefexamen 9 — Feliciteren, Probleem op het werk, Afzeggen & Buren",
    subtitleRu: "Поздравление друга и встреча, проблема на работе менеджеру, отказ от приглашения на день рождения, записка соседям о проблеме в подъезде.",
    subtitleEn: "Congratulating a friend + meeting up, workplace problem to a manager, declining a birthday invite, polite note to neighbors.",
    durationMin: 40,
    tasks: [
      {
        id: "e9_t1",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Feliciteren met een nieuwe baan",
        titleRu: "Поздравить друга с новой работой и договориться о встрече",
        titleEn: "Congratulate a friend on a new job and plan to meet",
        contextNl: "Uw vriend Bram heeft een nieuwe baan gevonden. U bent heel blij voor hem. U schrijft hem een e-mail.",
        contextRu: "Ваш друг Брам нашёл новую работу. Вы очень рады за него и пишете ему e-mail.",
        contextEn: "Your friend Bram has found a new job. You are very happy for him and write him an email.",
        bulletsNl: [
          "Feliciteer Bram met zijn nieuwe baan.",
          "Schrijf dat u graag wilt afspreken om het te vieren.",
          "Noem een leuke activiteit om samen te doen.",
          "Schrijf wanneer u wilt afspreken."
        ],
        bulletsRu: [
          "Поздравьте Брама с новой работой.",
          "Напишите, что хотите встретиться, чтобы это отпраздновать.",
          "Назовите интересное занятие, которое можно сделать вместе.",
          "Напишите, когда вы хотите встретиться."
        ],
        bulletsEn: [
          "Congratulate Bram on his new job.",
          "Write that you would like to meet up to celebrate.",
          "Name a fun activity to do together.",
          "Write when you would like to meet."
        ],
        instructionNl: "Bedenk de activiteit en de tijd zelf. Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "bram@mail.nl",
          subject: "Gefeliciteerd!",
          salutation: "Hoi Bram,",
          closing: "Groetjes,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Есть поздравление (gefeliciteerd / proficiat / van harte)", labelEn: "Congratulates on the new job (gefeliciteerd / proficiat / van harte)", regex: "\\b(gefeliciteerd|feliciteer|proficiat|van\\s+harte|blij\\s+voor\\s+je)\\b" },
          { labelRu: "Предложено встретиться или отметить (afspreken / vieren / zullen we)", labelEn: "Suggests meeting up or celebrating (afspreken / vieren / zullen we)", regex: "\\b(afsprek\\w*|afspraak|vieren|samen\\s+(iets|gaan|doen|eten|drinken|uit)|zullen\\s+we|elkaar\\s+zien)\\b" },
          { labelRu: "Названа совместная активность (uit eten / bowlen / zwemmen / film / koffie / wandelen)", labelEn: "Names a shared activity (uit eten / bowlen / zwemmen / film / koffie / wandelen)", regex: "\\b(uit\\s+eten|restaurant|bowl\\w*|film|bioscoop|koffie\\s+drinken|terras|drankje|wandel\\w*|zwemm?\\w*|fiets\\w*|museum|park|koken|cafe|café|pannenkoek\\w*|pizza|barbecue|bbq|concert|voetbal\\w*|tennis\\w*)\\b" },
          { labelRu: "Указано время/день встречи (zaterdag / vrijdag / 19.00 uur / dit weekend)", labelEn: "States when to meet (zaterdag / vrijdag / 19.00 uur / dit weekend)", regex: "\\b((kun|kan)\\s+je\\s+[^.!?]{0,25}(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|vanavond|vanmiddag|weekend|week|\\d{1,2})|(zullen|kunnen|gaan|willen)\\s+we\\s+[^.!?]{0,25}(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|vanavond|vanmiddag|weekend|week|\\d{1,2})|wanneer\\s+(kun|kan|heb)\\s+je|heb\\s+je\\s+[^.!?]{0,25}tijd|op\\s+(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)|(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)(ochtend|middag|avond)|(?<!elke\\s)(?<!iedere\\s)(deze|volgende|komende|aanstaande)\\s+(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|week|weekend)|dit\\s+weekend|komend\\w*\\s+weekend|vandaag|morgen\\w*|overmorgen|vanavond|vanmiddag|\\d{1,2}[.:]\\d{2}|\\d{1,2}\\s*uur|om\\s+\\d{1,2})\\b" }
        ],
        modelAnswerNl: "Gefeliciteerd met je nieuwe baan!\nIk wil graag met je afspreken om het te vieren.\nZullen we samen uit eten gaan en gezellig praten?\nKun je zaterdag om 19.00 uur?\n\n[Uw naam]",
        modelAnswerRu: "Поздравляю с новой работой!\nЯ хочу встретиться с тобой, чтобы это отпраздновать.\nДавай сходим вместе поужинать и уютно пообщаемся?\nТы можешь в субботу в 19:00?\n\n[Ваше имя]",
        modelAnswerEn: "Congratulations on your new job!\nI would love to meet up with you to celebrate.\nShall we go out for dinner together and have a nice chat?\nCan you make it on Saturday at 19:00?\n\n[Your name]"
      },
      {
        id: "e9_t2",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Probleem op het werk melden aan uw manager",
        titleRu: "Проблема на работе — письмо менеджеру",
        titleEn: "Report a workplace problem to your manager",
        contextNl: "U werkt elke avond vanaf 18.00 uur in het magazijn van een winkel. In het gangpad staan vaak lege dozen en karren. Daardoor kunt u niet goed werken. U schrijft een e-mail aan uw manager, meneer De Vries.",
        contextRu: "Вы работаете каждый вечер с 18:00 на складе магазина. В проходе часто стоят пустые коробки и тележки. Из-за этого вы не можете нормально работать. Напишите e-mail менеджеру, господину Де Врису.",
        contextEn: "You work every evening from 18:00 in a store warehouse. Empty boxes and carts are often in the aisle. Because of that, you cannot work properly. Write an email to your manager, Mr. De Vries.",
        bulletsNl: [
          "Vertel dat u niet fijn kunt werken.",
          "Vertel ook waarom u niet fijn kunt werken.",
          "Schrijf wat u graag wilt."
        ],
        bulletsRu: [
          "Сообщите, что вам неудобно работать.",
          "Объясните, почему вы не можете нормально работать.",
          "Напишите, чего вы хотите."
        ],
        bulletsEn: [
          "Explain that you cannot work comfortably.",
          "Explain why you cannot work properly.",
          "Write what you would like to happen."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "devries@winkelnoord.nl",
          subject: "Werk in het magazijn",
          salutation: "Beste meneer De Vries,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Сказано, что неудобно работать (niet fijn / niet goed werken / probleem / lastig)", labelEn: "States you cannot work comfortably (niet fijn / niet goed werken / probleem / lastig)", regex: "\\b(niet\\s+(fijn|goed|prettig|veilig)\\s+werken|kan\\s+[^.!?]{0,20}niet\\s+(fijn|goed)|vervelend|probleem|lastig|moeilijk\\s+(werken|om\\s+te\\s+werken)|klacht)\\b" },
          { labelRu: "Объяснена причина (dozen / karren / in de gang / vol / niet langs)", labelEn: "Explains the reason (dozen / karren / in de gang / vol / niet langs)", regex: "\\b(dozen|doos|karren|kar|gangpad\\w*|in\\s+de\\s+gang|vol\\s+met|niet\\s+(er\\s+)?langs|niet\\s+doorlopen|in\\s+de\\s+weg|blokkeer\\w*)\\b" },
          { labelRu: "Сформулирована просьба к менеджеру (kunt u / wilt u / opruimen / gang vrij)", labelEn: "States what you want from the manager (kunt u / wilt u / opruimen / gang vrij)", regex: "\\b(opruim\\w*|weg\\s*haal\\w*|weghalen|zorgen\\s+dat|vrij\\s+blijf\\w*|leeg\\s+blijf\\w*|wil\\s+graag\\s+dat|kunt\\s+u|wilt\\s+u|zou\\s+u|oplossing|praten\\s+over)\\b" }
        ],
        modelAnswerNl: "Ik kan niet goed werken in het magazijn.\nEr staan veel dozen en karren in de gang.\nIk kan er niet langs.\nKunt u zorgen dat de gang vrij blijft?\n\n[Uw naam]",
        modelAnswerRu: "Я не могу нормально работать на складе.\nВ проходе стоит много коробок и тележек.\nЯ не могу там пройти.\nНе могли бы вы позаботиться о том, чтобы проход оставался свободным?\n\n[Ваше имя]",
        modelAnswerEn: "I cannot work properly in the warehouse.\nThere are many boxes and carts in the aisle.\nI cannot get past them.\nCould you make sure the aisle stays clear?\n\n[Your name]"
      },
      {
        id: "e9_t3",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Afzeggen voor een verjaardagsfeest",
        titleRu: "Вежливый отказ от приглашения коллеги на день рождения",
        titleEn: "Politely decline a colleague's birthday invitation",
        contextNl: "Uw collega Nadia is zaterdag jarig. Zij heeft u uitgenodigd voor haar verjaardagsfeest. U kunt helaas niet komen, want uw ouders komen dat weekend op bezoek. U stuurt haar een e-mail.",
        contextRu: "У вашей коллеги Нади в субботу день рождения, она пригласила вас на праздник. Вы, к сожалению, не можете прийти, потому что на эти выходные приезжают ваши родители. Напишите ей e-mail.",
        contextEn: "Your colleague Nadia has her birthday on Saturday and invited you to her birthday party. Unfortunately you cannot come because your parents are visiting that weekend. Send her an email.",
        bulletsNl: [
          "Feliciteer uw collega met haar verjaardag.",
          "Bedank haar voor de uitnodiging.",
          "Vertel dat u niet kunt komen.",
          "Vertel waarom u niet kunt komen."
        ],
        bulletsRu: [
          "Поздравьте коллегу с днём рождения.",
          "Поблагодарите её за приглашение.",
          "Сообщите, что вы не сможете прийти.",
          "Объясните, почему вы не сможете прийти."
        ],
        bulletsEn: [
          "Congratulate your colleague on her birthday.",
          "Thank her for the invitation.",
          "Tell her that you cannot come.",
          "Explain why you cannot come."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "nadia@mail.nl",
          subject: "RE: Uitnodiging verjaardag",
          salutation: "Hoi Nadia,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Есть поздравление (gefeliciteerd / van harte / proficiat)", labelEn: "Congratulates on birthday (gefeliciteerd / van harte / proficiat)", regex: "\\b(gefeliciteerd|feliciteer|proficiat|van\\s+harte|fijne\\s+verjaardag)\\b" },
          { labelRu: "Есть благодарность (bedankt / dank je wel / hartelijk dank)", labelEn: "Thanks for the invitation (bedankt / dank je wel / hartelijk dank)", regex: "\\b(bedank\\w*|dank\\s+(je|u|voor)|hartelijk\\s+dank|fijn\\s+dat\\s+je\\s+me\\s+hebt\\s+uitgenodigd)\\b" },
          { labelRu: "Указано, что не сможете прийти (kan niet komen / kan er niet bij zijn)", labelEn: "States you cannot attend (kan niet komen / kan er niet bij zijn)", regex: "\\b(niet\\s+komen|kan\\s+([^.!?]{0,25}\\s+)?niet\\s+(komen|erbij|bij\\s+zijn)|kom\\s+([^.!?]{0,15}\\s+)?niet|ben\\s+er\\s+([^.!?]{0,20}\\s+)?niet\\s+bij|er\\s+([^.!?]{0,20}\\s+)?niet\\s+bij\\s+(zijn|kan|kunnen)|afzeg\\w*|lukt\\s+([^.!?]{0,15}\\s+)?niet)\\b" },
          { labelRu: "Объяснена причина из задания (приезжают родители: ouders / op bezoek / komen langs)", labelEn: "Explains the reason from the prompt (parents visiting: ouders / op bezoek / komen langs)", regex: "(?:\\b(?:ouders|vader\\s+en\\s+moeder|moeder\\s+en\\s+vader|familie)\\b[^.!?]{0,45}\\b(?:op\\s+bezoek|langs|naar\\s+(?:mij|me|ons)\\s+toe|bij\\s+(?:mij|me|ons)|loger\\w*)\\b|\\b(?:bezoek\\s+van|logeren)\\b[^.!?]{0,30}\\b(?:mijn\\s+|onze\\s+)?(?:ouders|vader\\s+en\\s+moeder|moeder\\s+en\\s+vader|familie)\\b)", antiRegex: "\\bik\\s+ga\\b[^.!?]{0,35}\\b(?:bij|naar)\\s+(?:mijn\\s+|onze\\s+)?(?:ouders|vader|moeder|familie|vriendin|vriend)\\b" }
        ],
        modelAnswerNl: "Alvast gefeliciteerd met je verjaardag!\nBedankt voor de leuke uitnodiging voor je feest.\nIk kan zaterdag helaas niet komen, want mijn ouders komen op bezoek.\n\n[Uw naam]",
        modelAnswerRu: "Заранее поздравляю с днём рождения!\nСпасибо за классное приглашение на праздник.\nВ субботу я, к сожалению, не смогу прийти, потому что ко мне приезжают родители.\n\n[Ваше имя]",
        modelAnswerEn: "Happy birthday in advance!\nThank you for the lovely invitation to your party.\nUnfortunately, I cannot come on Saturday because my parents are coming to visit.\n\n[Your name]"
      },
      {
        id: "e9_t4",
        type: "note",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Briefje aan de buren over fietsen in de hal",
        titleRu: "Вежливая записка соседям о велосипедах в подъезде",
        titleEn: "Polite note to neighbors about bicycles in the hallway",
        contextNl: "U woont in een flat. In de kleine hal bij de voordeur staan vaak veel fietsen. Daardoor kunt u er met boodschappen of een kinderwagen moeilijk langs. U schrijft een briefje voor alle buren in uw flat.",
        contextRu: "Вы живёте в многоквартирном доме. В маленьком холле у входной двери часто стоит много велосипедов, из-за чего трудно пройти с покупками или коляской. Напишите записку всем соседям.",
        contextEn: "You live in an apartment building. Many bicycles are often parked in the small entrance hallway, making it hard to pass with groceries or a stroller. Write a note to all neighbors in your building.",
        bulletsNl: [
          "Vertel wat het probleem is.",
          "Schrijf wat u van de buren wilt.",
          "Bedank de buren."
        ],
        bulletsRu: [
          "Расскажите, в чём заключается проблема.",
          "Напишите, о чём вы просите соседей.",
          "Поблагодарите соседей."
        ],
        bulletsEn: [
          "Explain what the problem is.",
          "Write what you want the neighbors to do.",
          "Thank the neighbors."
        ],
        instructionNl: "Schrijf het briefje. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Briefje bij de voordeur",
          salutation: "Beste buren,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Описана проблема (fietsen / in de hal / moeilijk langs / kinderwagen)", labelEn: "Describes the problem (fietsen / in de hal / moeilijk langs / kinderwagen)", regex: "\\b(fiets\\w*|kinderwagen|boodschappen|moeilijk\\s+langs|niet\\s+langs|in\\s+de\\s+hal|in\\s+de\\s+gang|bij\\s+de\\s+voordeur|blokkeer\\w*)\\b" },
          { labelRu: "Сформулирована просьба к соседям (wilt u / kunt u / buiten / berging / schuur)", labelEn: "States what you want neighbors to do (wilt u / kunt u / buiten / berging / schuur)", regex: "\\b(buiten\\s+(neer)?(zet|plaats|parkeer)\\w*|(zet|plaats|parkeer)\\b[^.!?]{0,30}\\b(buiten|ergens\\s+anders|weg|neer)|in\\s+de\\s+(schuur|berging|stalling)|fietsenrek|niet\\s+in\\s+de\\s+hal|wilt\\s+u|kunt\\s+u|kunnen\\s+jullie|willen\\s+jullie|alstublieft|hal\\s+vrij|gang\\s+vrij|ergens\\s+anders\\s+(neer)?(zet|plaats|parkeer)\\w*|weghalen|verplaatsen)\\b" },
          { labelRu: "Есть благодарность соседям (bedankt / dank u wel)", labelEn: "Thanks the neighbors (bedankt / dank u wel)", regex: "\\b(bedank\\w*|dank\\s+(u|je)|hartelijk\\s+dank)\\b" }
        ],
        modelAnswerNl: "Er staan vaak veel fietsen in de hal.\nMet de kinderwagen kan ik er moeilijk langs.\nWilt u alstublieft uw fiets buiten of in de berging zetten?\nAlvast hartelijk bedankt voor uw begrip!\n\n[Uw naam]",
        modelAnswerRu: "В холле часто стоит много велосипедов.\nС коляской мне там трудно пройти.\nПожалуйста, ставьте свой велосипед на улице или в кладовой (berging).\nЗаранее большое спасибо за понимание!\n\n[Ваше имя]",
        modelAnswerEn: "There are often many bicycles in the hallway.\nWith the stroller it is hard for me to get past.\nCould you please park your bicycle outside or in the storage room?\nThank you very much in advance for your understanding!\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 10 ====================
  {
    id: 10,
    title: "Proefexamen 10 — Museum, Taalcursus, Jeugd & Huisarts",
    subtitleRu: "Письмо учительнице о поездке в музей (одежда, время, аллергия), анкета на вечерний курс языка, Wijkkrant о детстве, запись к семейному врачу.",
    subtitleEn: "Email to teacher about a museum trip (clothes, times, allergy), evening Dutch course form, childhood Wijkkrant text, GP appointment email.",
    durationMin: 40,
    tasks: [
      {
        id: "e10_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Een dag naar het museum",
        titleRu: "Поездка в музей — письмо учительнице",
        titleEn: "A day at the museum — email to teacher",
        contextNl: "Uw zoon gaat met zijn klas naar een museum. U schrijft een e-mail aan zijn juf, mevrouw Peters.",
        contextRu: "Ваш сын едет с классом в музей. Вы пишете e-mail его учительнице, госпоже Петерс.",
        contextEn: "Your son is going to a museum with his class. You write an email to his teacher, Ms. Peters.",
        bulletsNl: [
          "Vraag welke kleren uw zoon aan moet doen.",
          "Vraag hoe laat de klas vertrekt.",
          "Vraag hoe laat de kinderen terugkomen.",
          "Schrijf waar uw zoon allergisch voor is. Bedenk dit zelf."
        ],
        bulletsRu: [
          "Спросите, какую одежду нужно надеть сыну.",
          "Спросите, во сколько класс отправляется.",
          "Спросите, во сколько дети вернутся.",
          "Напишите, на что у сына аллергия. Придумайте это сами."
        ],
        bulletsEn: [
          "Ask what clothes your son should wear.",
          "Ask what time the class leaves.",
          "Ask what time the children come back.",
          "Write what your son is allergic to. Make this up yourself."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "peters@basisschooldeberk.nl",
          subject: "Naar het museum",
          salutation: "Beste mevrouw Peters,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        aiCriteriaNote: "Check all four content points: (1) clothes to wear, (2) departure/gathering time, (3) return/pick-up time (asking both times in one sentence is completely acceptable), and (4) fictional allergy.",
        bulletChecks: [
          { labelRu: "Есть вопрос про одежду (kleren / kleding / jas / schoenen / aan)", labelEn: "Asks about clothes to wear (kleren / kleding / jas / schoenen / aan)", regex: "\\b(kleding|kleren|jas|regenjas|schoenen|laarzen|aantrek\\w*|aandoen|dragen|warme\\s+kleren)\\b|\\b(?:moet|mag|kan)\\b[^.!?]{0,20}\\baan\\b" },
          { labelRu: "Уточнено время отправления / сбора (hoe laat / wanneer + vertrekken / weggaan / verzamelen)", labelEn: "Asks departure / gathering time (hoe laat / wanneer + vertrekken / weggaan / verzamelen)", regex: "(?:(?:hoe\\s+laat|wanneer|welke\\s+tijd)[^.!?]{0,45}\\b(verzamel\\w*|vertrek\\w*|begin\\w*|start\\w*|er\\s+zijn|op\\s+school\\s+zijn|aanwezig|breng\\w*|wegga\\w*|heenga\\w*|gaa[tn]\\s+(?:[a-zà-ÿ]+\\s+){1,2}weg)\\b|\\b(verzamel\\w*|vertrek\\w*|begin\\w*|start\\w*|er\\s+zijn|op\\s+school\\s+zijn|aanwezig|breng\\w*|gaa[tn]\\s+(?:[a-zà-ÿ]+\\s+){1,2}weg)\\b[^.!?]{0,45}\\?)" },
          { labelRu: "Уточнено время возвращения / когда забирать (hoe laat / wanneer + terug / ophalen)", labelEn: "Asks return / pick-up time (hoe laat / wanneer + terug / ophalen)", regex: "(?:(?:hoe\\s+laat|wanneer|welke\\s+tijd)[^.!?]{0,45}\\b(terug\\w*|ophal\\w*|eindig\\w*|klaar|afgelopen|weer\\s+(?:op\\s+school|thuis|terug))\\b|\\b(terug\\w*|ophal\\w*|eindig\\w*|klaar|afgelopen|weer\\s+(?:op\\s+school|thuis))\\b[^.!?]{0,30}\\?)" },
          { labelRu: "Указана аллергия / непереносимость (allergisch / allergie / mag geen / kan niet tegen)", labelEn: "Mentions allergy / restriction (allergisch / allergie / mag geen / kan niet tegen)", regex: "\\b(allergi\\w*|intolerant\\w*|mag\\s+geen|kan\\s+niet\\s+tegen|niet\\s+mag\\s+eten|geen\\s+(?:noten|pinda|melk|gluten|lactose|ei|eieren|fruit|vis)\\w*)\\b" }
        ],
        modelAnswerNl: "Ik heb een paar vragen over het bezoek aan het museum.\nWelke kleren moet mijn zoon aan?\nHoe laat vertrekt de klas en hoe laat zijn de kinderen terug?\nMijn zoon is allergisch voor melk.\n\n[Uw naam]",
        modelAnswerRu: "У меня есть несколько вопросов о поездке в музей.\nКакую одежду нужно надеть моему сыну?\nВо сколько отправляется класс и во сколько дети вернутся?\nУ моего сына аллергия на молоко.\n\n[Ваше имя]",
        modelAnswerEn: "I have a few questions about the museum visit.\nWhat clothes should my son wear?\nWhat time does the class leave and what time will the children be back?\nMy son is allergic to milk.\n\n[Your name]"
      },
      {
        id: "e10_t2",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Een cursus Nederlands",
        titleRu: "Анкета на вечерний курс нидерландского",
        titleEn: "Evening Dutch course registration form",
        contextNl: "U wilt Nederlands leren bij taalschool De Rijn. U werkt overdag. U kunt alleen ’s avonds naar de les.",
        contextRu: "Вы хотите учить нидерландский в языковой школе De Rijn. Днём вы работаете и можете ходить на занятия только вечером.",
        contextEn: "You want to learn Dutch at De Rijn language school. You work during the day and can only attend lessons in the evening.",
        instructionNl: "Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Taalschool De Rijn",
        aiCriteriaNote: "The prompt specifies the candidate works during the day and can ONLY attend in the evening ('In de avond'). Also check: native language filled in, difficulty named, and a clear answer about how they learn or learned Dutch (any length of clear A2 text is acceptable).",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "email", labelNl: "E-mailadres", labelRu: "E-mail", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          {
            id: "moment",
            labelNl: "Wanneer kunt u naar de les?",
            labelRu: "Когда вы можете ходить на занятия?",
            labelEn: "When can you attend lessons?",
            kind: "radio",
            options: [
              "In de ochtend (09.00 - 11.30 uur)",
              "In de middag (13.30 - 16.00 uur)",
              "In de avond (19.00 - 21.30 uur)"
            ],
            validator: "radio",
            expectedValue: "In de avond (19.00 - 21.30 uur)",
            expectedHintRu: "По условию задания вы работаете днём и можете ходить только вечером — выберите вариант «In de avond (19.00 - 21.30 uur)».",
            expectedHintEn: "According to the prompt you work during the day and can only attend in the evening — select 'In de avond (19.00 - 21.30 uur)'."
          },
          { id: "moedertaal", labelNl: "Wat is uw moedertaal?", labelRu: "Какой ваш родной язык?", labelEn: "What is your native language?", kind: "text", placeholder: "", validator: "nonempty", includeInChecks: true },
          { id: "moeilijk", labelNl: "Wat vindt u moeilijk aan het Nederlands?", labelRu: "Что вам даётся трудно в нидерландском?", labelEn: "What do you find difficult about Dutch?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "ervaring", labelNl: "Hoe leert of leerde u Nederlands?", labelRu: "Как вы учите или учили нидерландский?", labelEn: "How do you learn or did you learn Dutch?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", printSize: "md" }
        ],
        bulletChecks: [
          { fieldId: "moment", labelRu: "Выбрано вечернее время по условию (In de avond)", labelEn: "Evening option selected per prompt (In de avond)", regex: "avond" },
          { fieldId: "moedertaal", labelRu: "Указан родной язык", labelEn: "States native language", regex: "[A-Za-zÀ-ÿ]{3,}" },
          { fieldId: "moeilijk", labelRu: "Названа трудность в нидерландском (spreken / schrijven / grammatica / luisteren / woorden)", labelEn: "Names a difficulty in Dutch (spreken / schrijven / grammatica / luisteren / woorden)", regex: "\\b(spreken|praten|schrijven|lezen|luisteren|grammatica|zinsbouw|woorden|uitspraak|werkwoorden|lidwoorden|de\\s+en\\s+het|moeilijk|lastig|verstaan|snel)\\b" },
          { fieldId: "ervaring", labelRu: "Описано, как вы учите/учили язык (cursus / geleerd / geoefend / app / boek / nieuws / praten)", labelEn: "Describes how you learn/learned Dutch (cursus / geleerd / geoefend / app / boek / nieuws / talking)", regex: "\\b(cursus|les|lessen|school|taalschool|taalcaf[eé]|taalmaatje|bibliotheek|zelfstudie|duolingo|leer\\w*|geleerd|oefen\\w*|geoefend|app|boek\\w*|video|youtube|internet|nieuws|journaal|podcast\\w*|radio|krant|televisie|tv|film\\w*|serie\\w*|buren|collega\\w*|praat|praten|spreek|spreken|thuis|zelf|jaar|maand\\w*|week|weken|niveau|a1|a2|nederlands|ervaring|begin\\w*|begonnen|volg\\w*|gevolgd)\\b" }
        ],
        modelAnswerNl: "Tijd: In de avond (19.00 - 21.30 uur)\nMoedertaal: Pools\nMoeilijk: Ik vind schrijven moeilijk.\nErvaring: Ik heb een cursus gevolgd. Nu oefen ik elke dag met een app.",
        modelAnswerRu: "Время: Вечером (19:00 – 21:30)\nРодной язык: Польский\nЧто трудно: Мне трудно писать.\nОпыт: Я прошёл(прошла) курс. Сейчас я каждый день тренируюсь в приложении.",
        modelAnswerEn: "Time: In the evening (19.00 - 21.30)\nNative language: Polish\nDifficult: I find writing difficult.\nExperience: I took a course. Now I practice every day with an app."
      },
      {
        id: "e10_t3",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Mijn jeugd",
        titleRu: "Районная газета: Моё детство",
        titleEn: "Neighborhood newspaper: My childhood",
        contextNl: "U krijgt elke week een wijkkrant. Deze week schrijven de buren over hun jeugd. U schrijft ook een stukje.",
        contextRu: "Вы каждую неделю получаете районную газету. На этой неделе соседи пишут о своём детстве. Вы тоже пишете короткую заметку.",
        contextEn: "You receive a weekly neighborhood newspaper. This week neighbors are writing about their childhood. You also write a short piece.",
        bulletsNl: [
          "Waar woonde u als kind?",
          "Wat vond u van school?",
          "Wat deed u na school?"
        ],
        bulletsRu: [
          "Где вы жили в детстве?",
          "Как вы относились к школе?",
          "Чем вы занимались после школы?"
        ],
        bulletsEn: [
          "Where did you live as a child?",
          "What did you think of school?",
          "What did you do after school?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over mijn jeugd:",
        optionalPrompts: true,
        minSentences: 3,
        aiCriteriaNote: "Requires at least 3 full Dutch sentences about the candidate's childhood/past. The 'Denk aan' questions are optional ideas (not required points); any childhood story (family, grandma, cooking, hobbies, friends, school, sports, games, etc.) is completely valid.",
        bulletChecks: [
          { labelRu: "Текст рассказывает именно о детстве (vroeger / als kind / toen ik / basisschool / oma / jeugd)", labelEn: "Talks specifically about your childhood (vroeger / als kind / toen ik / basisschool / oma / jeugd)", regex: "\\b(vroeger|toen\\s+ik|jeugd|als\\s+kind|kind\\s+was|klein\\s+was|jong\\s+was|kinderjaren|basisschool|school\\w*|opgegroeid|gewoond|woonde|woonden|oma|opa|ouders|gezin|speelde|speelden|speelgoed|bakte|bakten|fietste|fietsten|vriendjes)\\b" }
        ],
        modelAnswerNl: "Als kind was ik vaak bij mijn oma.\nWe bakten samen koekjes.\nIk vond dat heel leuk.",
        modelAnswerRu: "В детстве я часто бывал(а) у бабушки.\nМы вместе пекли печенье.\nМне это очень нравилось.",
        modelAnswerEn: "As a child I often stayed with my grandmother.\nWe baked cookies together.\nI really enjoyed that."
      },
      {
        id: "e10_t4",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Naar de huisarts",
        titleRu: "Запись к семейному врачу (huisarts)",
        titleEn: "Make an appointment with the GP (huisarts)",
        contextNl: "U voelt zich al een paar dagen niet goed. U wilt een afspraak maken bij de huisarts. U schrijft een e-mail aan de assistente, mevrouw De Boer.",
        contextRu: "Вы уже несколько дней плохо себя чувствуете и хотите записаться к семейному врачу. Вы пишете e-mail ассистентке, госпоже Де Бур.",
        contextEn: "You have not felt well for a few days and want to make an appointment with the GP. You write an email to the assistant, Ms. De Boer.",
        bulletsNl: [
          "Vraag om een afspraak.",
          "Schrijf wat uw klachten zijn.",
          "Schrijf op welke dag u kunt komen.",
          "Geef een telefoonnummer. Bedenk zelf een nummer."
        ],
        bulletsRu: [
          "Попросите записать вас на приём.",
          "Напишите, какие у вас жалобы.",
          "Укажите, в какой день вы можете прийти.",
          "Укажите вымышленный номер телефона."
        ],
        bulletsEn: [
          "Ask for an appointment.",
          "Write what your symptoms/complaints are.",
          "Write which day you can come.",
          "Give a phone number. Make up a number yourself."
        ],
        instructionNl: "Bedenk zelf uw klachten. Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "assistente@huisartsdelinden.nl",
          subject: "Afspraak",
          salutation: "Beste mevrouw De Boer,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        aiCriteriaNote: "Check all four points: (1) request for a GP appointment, (2) fictional symptoms/complaints (duration is already given in the prompt context and is NOT required in the email), (3) which day the candidate can come (a clock time alone without a day is not enough), and (4) a fictional phone number inside the email.",
        bulletChecks: [
          { labelRu: "Указана цель — запись к врачу (afspraak / huisarts / spreekuur / langskomen)", labelEn: "States goal — GP appointment (afspraak / huisarts / spreekuur / langskomen)", regex: "\\b(afspraak|spreekuur|langskomen|huisarts|dokter|arts)\\b" },
          { labelRu: "Описаны жалобы / симптомы (hoofdpijn / keelpijn / koorts / hoest / klachten / pijn)", labelEn: "Describes symptoms (hoofdpijn / keelpijn / koorts / hoest / klachten / pijn)", regex: "\\b(klacht\\w*|pijn|hoofdpijn|buikpijn|keelpijn|rugpijn|oorpijn|koorts|hoest\\w*|ziek|moe|duizelig|verkouden|misselijk|uitslag|jeuk|last\\s+van)\\b" },
          {
            labelRu: "Указан день, когда вы можете прийти (maandag..vrijdag / morgen / дата)",
            labelEn: "States which day you can come (maandag..vrijdag / morgen / date)",
            regex: "\\b((?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)(?:ochtend|middag|avond)?|morgen(?:ochtend|middag)?|overmorgen|vandaag|vanmiddag|vanavond|deze\\s+week|volgende\\s+week|elke\\s+dag|alle\\s+dagen|\\d{1,2}\\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|\\d{1,2}[-./]\\d{1,2}(?:[-./]\\d{2,4})?)\\b",
            antiRegex: "\\b(sinds|niet\\s+(?:komen|langskomen|beschikbaar)|kan\\s+(?:ik\\s+)?(?:dan\\s+)?niet|lukt\\s+(?:mij\\s+|me\\s+)?niet|geen\\s+tijd|bezet)\\b"
          },
          { labelRu: "Указан вымышленный номер телефона в тексте (напр. 06 12345678)", labelEn: "Includes a fictional phone number in the text (e.g. 06 12345678)", regex: "(?:\\+31|0031|0)\\s*(?:6|[1-9]\\d)[-\\s.]?\\d(?:[-\\s.]?\\d){6,8}" }
        ],
        modelAnswerNl: "Ik wil graag een afspraak maken bij de huisarts.\nIk heb keelpijn en koorts.\nIk kan vrijdag om tien uur komen.\nU kunt mij bellen op 06 12345678.\n\n[Uw naam]",
        modelAnswerRu: "Я хочу записаться на приём к семейному врачу.\nУ меня болит горло и температура.\nЯ могу прийти в пятницу в десять часов.\nВы можете позвонить мне по номеру 06 12345678.\n\n[Ваше имя]",
        modelAnswerEn: "I would like to make an appointment with the GP.\nI have a sore throat and a fever.\nI can come on Friday at ten o'clock.\nYou can call me at 06 12345678.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 11 ====================
  {
    id: 11,
    title: "Proefexamen 11 — Vakantie, Supermarkt, Toets & Gymles",
    subtitleRu: "Запрос отпуска и остатка часов в отдел кадров, форма жалобы в супермаркет по 3 картинкам, письмо о пропущенном тесте на курсе ремонта велосипедов, записка учителю физкультуры.",
    subtitleEn: "Vacation request & remaining hours to HR, 3-picture supermarket complaint form, email about making up a bike-repair course test, note to PE teacher.",
    durationMin: 40,
    tasks: [
      {
        id: "e11_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Een week vrij",
        titleRu: "Запрос отпуска и остатка часов в отдел кадров",
        titleEn: "Requesting a week off and remaining vacation hours",
        contextNl: "U wilt deze zomer een week vrij van uw werk. U schrijft een e-mail aan de afdeling Personeelszaken.",
        contextRu: "Этим летом вы хотите взять неделю отпуска на работе. Вы пишете e-mail в отдел кадров (Personeelszaken).",
        contextEn: "This summer you want to take a week off from work. You write an email to the HR department (Personeelszaken).",
        bulletsNl: [
          "Vraag of u vrij kunt krijgen.",
          "Schrijf van wanneer tot wanneer u vrij wilt.",
          "Schrijf waarom u vrij wilt. Bedenk zelf een reden.",
          "Vraag hoeveel vakantie-uren u nog heeft."
        ],
        bulletsRu: [
          "Спросите, можете ли вы взять отпуск.",
          "Напишите, с какого по какое число вы хотите быть свободны.",
          "Напишите, почему вы хотите взять отпуск. Придумайте причину сами.",
          "Спросите, сколько отпускных часов у вас ещё осталось."
        ],
        bulletsEn: [
          "Ask if you can get time off.",
          "Write from when to when you want to be off.",
          "Write why you want time off. Make up a reason yourself.",
          "Ask how many vacation hours you still have left."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "hr@logiekbv.nl",
          subject: "Vrij vragen",
          salutation: "Beste meneer/mevrouw,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 4,
        aiCriteriaNote: "Check all four points: (1) request for time off / vacation, (2) specific period with start and end, (3) reason for leave, and (4) question asking how many vacation hours remain.",
        bulletChecks: [
          { labelRu: "Есть просьба об отпуске (vrij krijgen / vakantie / verlof)", labelEn: "Requests vacation / time off (vrij krijgen / vakantie / verlof)", regex: "\\b(vakantie|verlof|vrij\\s+(krijgen|nemen|opnemen|vragen|zijn|hebben))\\b" },
          { labelRu: "Указан период с началом и концом (van ... tot ... / t/m / диапазон дат)", labelEn: "States vacation period with start and end (van ... tot ... / t/m / date range)", regex: "(?:\\bvan\\b[^.!?]{1,35}\\b(?:tot(?:\\s+en\\s+met)?|t\\/m)\\b|\\b\\d{1,2}\\s*(?:tot(?:\\s+en\\s+met)?|t\\/m|-|–)\\s*\\d{1,2}\\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\\b|\\b\\d{1,2}[-./]\\d{1,2}(?:[-./]\\d{2,4})?\\s*(?:tot(?:\\s+en\\s+met)?|t\\/m|-|–)\\s*\\d{1,2}[-./]\\d{1,2}(?:[-./]\\d{2,4})?|\\b(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\\b[^.!?]{0,20}\\b(?:tot(?:\\s+en\\s+met)?|t\\/m|-|–)\\b[^.!?]{0,25}\\b(?:\\d{1,2}|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\\b)" },
          { labelRu: "Объяснена причина отпуска (want / omdat / familie / reis / bruiloft / bezoek)", labelEn: "Gives reason for vacation (want / omdat / familie / reis / bruiloft / bezoek)", regex: "\\b(want|omdat|familie|ouders|zus|broer|bezoek|bruiloft|feest|reis|buitenland|uitrusten|kinderen|schoolvakantie|verjaardag)\\b" },
          { labelRu: "Есть вопрос об остатке отпускных часов (hoeveel vakantie-uren / vakantiedagen ... ?)", labelEn: "Asks about remaining vacation hours (hoeveel vakantie-uren / vakantiedagen ... ?)", regex: "(hoeveel|wat\\s+is|kunt\\s+u[^.!?]{0,25}vertellen)[^.!?]{0,50}(vakantie-?uren|verlofuren|vakantiedagen|uren|dagen|saldo|over)|\\b(vakantie-?uren|verlofuren|vakantiedagen)\\b[^.!?]{0,30}(over|rest|saldo|\\?)" }
        ],
        modelAnswerNl: "Mag ik een week vrij krijgen?\nIk wil graag vrij van 10 tot en met 16 augustus.\nIk ga naar de bruiloft van mijn zus.\nHoeveel vakantie-uren heb ik nog?\n\n[Uw naam]",
        modelAnswerRu: "Могу ли я взять неделю отпуска?\nЯ хочу быть свободным(ой) с 10 по 16 августа.\nЯ еду на свадьбу сестры.\nСколько отпускных часов у меня ещё осталось?\n\n[Ваше имя]",
        modelAnswerEn: "May I take a week off?\nI would like to be off from August 10 through August 16.\nI am going to my sister's wedding.\nHow many vacation hours do I still have left?\n\n[Your name]"
      },
      {
        id: "e11_t2",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "In de supermarkt",
        titleRu: "Форма жалобы в супермаркет (по 3 картинкам)",
        titleEn: "Supermarket complaint form (3 pictures)",
        contextNl: "Gisteren deed u boodschappen bij VersMarkt. Er waren drie problemen. U wilt dit aan de supermarkt laten weten.",
        contextRu: "Вчера вы делали покупки в супермаркете VersMarkt. Там было три проблемы. Вы хотите сообщить об этом супермаркету.",
        contextEn: "Yesterday you went grocery shopping at VersMarkt. There were three problems. You want to let the supermarket know.",
        pictures: ["empty_shelf", "dirty_floor", "long_queue"],
        instructionNl: "Kijk naar de plaatjes. Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "VersMarkt",
        aiCriteriaNote: "Check that: (1) 'Klacht' is selected for the topic radio button, and (2) the complaint field describes all three distinct problems shown in the pictures: empty shelves (empty_shelf), dirty/wet floor with spilled bottle (dirty_floor), and a long queue at the checkout (long_queue). Combining problems into 1 or 2 sentences is completely acceptable.",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "email", labelNl: "E-mailadres", labelRu: "E-mail", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          { id: "datum", labelNl: "Wanneer was u in de winkel? (dd-mm-jjjj)", labelRu: "Когда вы были в магазине? (дд-мм-гггг)", labelEn: "When were you in the store? (dd-mm-yyyy)", kind: "text", placeholder: "", validator: "date", includeInChecks: true },
          {
            id: "onderwerp",
            labelNl: "Waarover gaat uw bericht?",
            labelRu: "О чём ваше обращение?",
            labelEn: "What is your message about?",
            kind: "radio",
            options: [
              "Klacht",
              "Compliment",
              "Vraag"
            ],
            validator: "radio",
            expectedValue: "Klacht",
            expectedHintRu: "По условию задания вы сообщаете о трёх проблемах — выберите вариант «Klacht».",
            expectedHintEn: "According to the prompt you are reporting three problems — select 'Klacht'."
          },
          { id: "klacht", labelNl: "Welke drie problemen waren er?", labelRu: "Какие три проблемы там были? (Посмотрите на картинки.)", labelEn: "What three problems were there? (Look at the pictures.)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", printSize: "lg" }
        ],
        bulletChecks: [
          { fieldId: "onderwerp", labelRu: "Выбран тип обращения «Klacht»", labelEn: "Topic 'Klacht' selected", regex: "^Klacht$" },
          {
            fieldId: "klacht",
            labelRu: "Проблема 1: пустые полки (lege schappen / rekken / geen producten)",
            labelEn: "Problem 1: empty shelves (lege schappen / rekken / geen producten)",
            regex: "(?:\\b(?:schap\\w*|rek\\w*)\\b[^.!?]{0,35}\\b(?:leeg|lege|bijna\\s+leeg|niet\\s+gevuld)\\b|\\b(?:leeg|lege)\\b[^.!?]{0,25}\\b(?:schap\\w*|rek\\w*)\\b|\\b(?:product\\w*|brood|melk|groente\\w*|fruit|eten|spullen|alles)\\b[^.!?]{0,25}\\b(?:is|was|zijn|waren)\\s+(?:bijna\\s+)?op\\b|\\b(?:uitverkocht|geen\\s+(?:product\\w*|eten|brood|groente\\w*|fruit|melk|spullen)|niets\\s+meer|niks\\s+meer|niet\\s+meer\\s+op\\s+voorraad)\\b)",
            antiRegex: "\\b(?:niet\\s+leeg|waren\\s+vol|zijn\\s+vol|goed\\s+gevuld|genoeg\\s+producten)\\b"
          },
          {
            fieldId: "klacht",
            labelRu: "Проблема 2: грязный/мокрый пол (vies / nat / niet schoon / plas / water / fles op de vloer)",
            labelEn: "Problem 2: dirty/wet floor (vies / nat / niet schoon / plas / water / bottle on floor)",
            regex: "\\b(?:vies|vieze|vuil\\w*|nat|natte|plas|rommel|troep|glad|vlek\\w*|smerig\\w*|niet\\s+schoon|gevallen\\s+fles|kapotte\\s+fles)\\b|\\b(?:water|fles|sap|melk|drinken|glas)\\b[^.!?]{0,30}\\b(?:vloer|grond)\\b|\\b(?:vloer|grond)\\b[^.!?]{0,30}\\b(?:water|fles|sap|melk|drinken|glas)\\b",
            antiRegex: "(?:\\b(?:is|was|waren)\\s+(?:heel\\s+|erg\\s+)?schoon\\b|\\bniet\\s+(?:vies|vuil|nat|glad)\\b|\\bgeen\\s+(?:rommel|troep|plas|vuil|water)\\b)"
          },
          {
            fieldId: "klacht",
            labelRu: "Проблема 3: длинная очередь на кассе (lange rij / lang wachten / druk bij de kassa)",
            labelEn: "Problem 3: long queue at checkout (lange rij / lang wachten / druk bij de kassa)",
            regex: "\\b(?:lange\\s+rij|heel\\s+lang\\w*\\s+rij|rij\\s+was\\s+lang|stond\\s+(?:een\\s+)?(?:lange\\s+)?rij|lang\\s+(?:moeten\\s+)?wacht\\w*|moest\\w*\\s+lang\\s+wacht\\w*|wachttijd|erg\\s+druk|heel\\s+druk|te\\s+druk|veel\\s+mensen\\s+(?:bij\\s+de\\s+kassa|in\\s+de\\s+rij)|één\\s+kassa\\s+open|1\\s+kassa\\s+open|maar\\s+een\\s+kassa|kassa\\s+(?:ging|was)\\s+langzaam)\\b",
            antiRegex: "(?:\\bgeen\\s+(?:lange\\s+)?rij\\b|\\bniet\\s+lang\\s+(?:hoeven\\s+|moeten\\s+)?wacht\\w*|\\bniet\\s+druk\\b|\\bkorte\\s+rij\\b)"
          }
        ],
        modelAnswerNl: "Onderwerp: Klacht\nProblemen: De schappen waren leeg. De vloer was nat. Bij de kassa stond een lange rij.",
        modelAnswerRu: "Тема: Klacht (жалоба)\nПроблемы: Полки были пустыми. Пол был мокрым. На кассе стояла длинная очередь.",
        modelAnswerEn: "Topic: Klacht (complaint)\nProblems: The shelves were empty. The floor was wet. There was a long queue at the checkout."
      },
      {
        id: "e11_t3",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Toets inhalen",
        titleRu: "Сдать пропущенный тест — письмо преподавателю",
        titleEn: "Making up a missed test — email to teacher",
        contextNl: "U volgt een cursus fietsen repareren. Morgen is er een toets. U kunt niet komen. U schrijft een e-mail aan uw docent, mevrouw De Wit.",
        contextRu: "Вы проходите курс по ремонту велосипедов. Завтра тест, но вы не сможете прийти. Вы пишете e-mail преподавателю, госпоже Де Вит.",
        contextEn: "You are taking a bicycle repair course. Tomorrow there is a test and you cannot attend. You write an email to your teacher, Ms. De Wit.",
        bulletsNl: [
          "Schrijf waarom u morgen niet kunt komen. Bedenk zelf een reden.",
          "Bied uw excuses aan.",
          "Vraag wanneer u de toets kunt inhalen."
        ],
        bulletsRu: [
          "Напишите, почему вы завтра не сможете прийти. Придумайте причину сами.",
          "Извинитесь.",
          "Спросите, когда вы сможете сдать пропущенный тест."
        ],
        bulletsEn: [
          "Write why you cannot come tomorrow. Make up a reason yourself.",
          "Offer your apologies.",
          "Ask when you can make up the test."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "dewit@cursuscentrum.nl",
          subject: "Toets inhalen",
          salutation: "Beste mevrouw De Wit,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) reason for missing tomorrow's test, (2) clear apology, and (3) question asking when the candidate can make up / retake the test.",
        bulletChecks: [
          { labelRu: "Объяснена причина пропуска теста (want / omdat / ziek / arts / werk / familie / afspraak)", labelEn: "Explains reason for missing the test (want / omdat / ziek / arts / werk / familie / afspraak)", regex: "\\b(want|omdat|daarom|dus|ziek|koorts|griep|pijn|huisarts|dokter|tandarts|ziekenhuis|werk\\w*|dienst|familie|kind|dochter|zoon|ouders|afspraak|auto|trein|vertraging|buitenland|bruiloft|probleem|moet\\s+(?:werken|naar|thuis|oppassen|helpen))\\b" },
          { labelRu: "Есть извинение (het spijt mij / sorry / excuses)", labelEn: "Includes an apology (het spijt mij / sorry / excuses)", regex: "\\b(spijt|sorry|excuses|excuseer|vervelend)\\b" },
          { labelRu: "Есть вопрос о дате сдачи теста (wanneer / welke dag / inhalen / alsnog maken ... ?)", labelEn: "Asks when to make up the test (wanneer / welke dag / inhalen / alsnog maken ... ?)", regex: "(wanneer|welke\\s+dag|op\\s+welke\\s+datum|kan\\s+ik|mag\\s+ik)[^.!?]{0,45}(inhal\\w*|herkans\\w*|opnieuw|overdoen|alsnog|andere\\s+(dag|keer)|toets\\b[^.!?]{0,25}\\bmaken)|\\b(inhal\\w*|herkans\\w*)\\b[^.!?]{0,30}\\?" }
        ],
        modelAnswerNl: "Morgen kan ik de toets niet maken, want ik moet werken.\nHet spijt mij.\nWanneer kan ik de toets inhalen?\n\n[Uw naam]",
        modelAnswerRu: "Завтра я не смогу сдать тест, потому что мне нужно работать.\nМне очень жаль.\nКогда я могу сдать пропущенный тест?\n\n[Ваше имя]",
        modelAnswerEn: "Tomorrow I cannot take the test because I have to work.\nI am sorry.\nWhen can I make up the test?\n\n[Your name]"
      },
      {
        id: "e11_t4",
        type: "note",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Geen gymles",
        titleRu: "Записка учителю физкультуры",
        titleEn: "Note to the PE teacher",
        contextNl: "Uw dochter kan niet meedoen met gym. U schrijft een briefje aan haar gymleraar, meneer Bos.",
        contextRu: "Ваша дочь не может участвовать в уроке физкультуры. Вы пишете записку её учителю физкультуры, господину Босу.",
        contextEn: "Your daughter cannot join PE (gym) class. You write a note to her PE teacher, Mr. Bos.",
        bulletsNl: [
          "Schrijf wat er is gebeurd. Bedenk dit zelf.",
          "Schrijf hoe lang uw dochter niet kan meedoen.",
          "Geef een telefoonnummer. Bedenk zelf een nummer."
        ],
        bulletsRu: [
          "Напишите, что случилось. Придумайте это сами.",
          "Напишите, как долго дочь не сможет заниматься.",
          "Укажите вымышленный номер телефона."
        ],
        bulletsEn: [
          "Write what happened. Make this up yourself.",
          "Write how long your daughter cannot participate.",
          "Give a phone number. Make up a number yourself."
        ],
        instructionNl: "Schrijf het briefje. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Briefje voor de gymleraar",
          salutation: "Beste meneer Bos,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) what happened / fictional injury, (2) how long the daughter cannot join gym class, and (3) a fictional contact phone number.",
        bulletChecks: [
          { labelRu: "Описано, что случилось / травма (gevallen / gebroken / verstuikt / pijn / enkel / arm / voet)", labelEn: "Explains what happened / injury (gevallen / gebroken / verstuikt / pijn / enkel / arm / voet)", regex: "\\b(gevallen|gebroken|verstuikt|blessure|pijn|voet|enkel|been|arm|pols|knie|hand|ongeluk|fiets|spelen|ziekenhuis|dokter|gips)\\b" },
          {
            labelRu: "Указан срок освобождения от физкультуры (een week / twee weken / deze week / 3 dagen / tot ...)",
            labelEn: "States how long the child cannot join gym (een week / twee weken / deze week / 3 dagen / tot ...)",
            regex: "\\b((?:een|één|twee|drie|vier|vijf|zes|\\d+)\\s+(?:dag\\w*|wee?k\\w*|maand\\w*|lessen|keer)(?!\\s+geleden\\b)|(?:deze|volgende|komende|hele)\\s+(?:week|weken|maand|dag)|vandaag|morgen|de\\s+komende\\s+(?:dagen|weken|tijd)|tot\\s+(?:en\\s+met\\s+)?(?:maandag|dinsdag|woensdag|donderdag|vrijdag|volgende\\s+week|\\d))\\b",
            antiRegex: "\\b(geleden|gevallen|gebroken|verstuikt|ongeluk)\\b"
          },
          { labelRu: "Указан вымышленный номер телефона для связи (напр. 06 12345678)", labelEn: "Includes a fictional phone number for contact (e.g. 06 12345678)", regex: "(?:\\+31|0031|0)\\s*(?:6|[1-9]\\d)[-\\s.]?\\d(?:[-\\s.]?\\d){6,8}" }
        ],
        modelAnswerNl: "Mijn dochter is van de fiets gevallen.\nZe kan twee weken niet meedoen met gym.\nU kunt mij bellen op 06 12345678.\n\n[Uw naam]",
        modelAnswerRu: "Моя дочь упала с велосипеда.\nОна две недели не сможет заниматься физкультурой.\nВы можете позвонить мне по номеру 06 12345678.\n\n[Ваше имя]",
        modelAnswerEn: "My daughter fell off her bicycle.\nShe cannot join gym class for two weeks.\nYou can call me at 06 12345678.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 12 ====================
  {
    id: 12,
    title: "Proefexamen 12 — Ladder, Sportclub, Voetbal & Eerste les",
    subtitleRu: "Одолжить лестницу у соседа, форма о краже и поломке в спортклубе по 3 картинкам, записка маме подруги о поездке на футбол, заметка в газету района о первом уроке.",
    subtitleEn: "Borrowing a ladder from a neighbor, 3-picture sports club theft & damage form, note to a friend's mother about carpooling to football, neighborhood paper story about your first lesson.",
    durationMin: 40,
    tasks: [
      {
        id: "e12_t1",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Een ladder lenen",
        titleRu: "Одолжить лестницу у соседа",
        titleEn: "Borrowing a ladder from a neighbor",
        contextNl: "U wilt zaterdag een lamp ophangen. U hebt geen ladder. Uw buurman Joost heeft een ladder. U schrijft hem een e-mail.",
        contextRu: "В субботу вы хотите повесить лампу, но у вас нет лестницы. У вашего соседа Йоста есть лестница. Вы пишете ему e-mail.",
        contextEn: "On Saturday you want to hang a lamp, but you do not have a ladder. Your neighbor Joost has a ladder. You write him an email.",
        bulletsNl: [
          "Vraag of u zijn ladder mag lenen.",
          "Schrijf waarvoor u de ladder nodig hebt.",
          "Schrijf wanneer u de ladder terugbrengt."
        ],
        bulletsRu: [
          "Спросите, можно ли одолжить его лестницу.",
          "Напишите, для чего вам нужна лестница.",
          "Напишите, когда вы вернёте лестницу."
        ],
        bulletsEn: [
          "Ask if you may borrow his ladder.",
          "Write what you need the ladder for.",
          "Write when you will bring the ladder back."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "joost@mail.nl",
          subject: "Ladder lenen",
          salutation: "Hoi Joost,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) polite request to borrow Joost's ladder, (2) reason for needing the ladder (hanging a lamp), and (3) when the candidate will return it (stating only when they want to borrow it does NOT satisfy the return-time point).",
        bulletChecks: [
          { labelRu: "Есть просьба одолжить лестницу (mag ik / kan ik ... ladder lenen / gebruiken)", labelEn: "Asks to borrow the ladder (mag ik / kan ik ... ladder lenen / gebruiken)", regex: "\\b(lenen|gebruiken|mag\\s+ik|kan\\s+ik|kun\\s+je|zou\\s+ik)[^.!?]{0,45}\\b(ladder|trap)\\b|\\b(ladder|trap)\\b[^.!?]{0,35}\\b(lenen|gebruiken)\\b" },
          { labelRu: "Объяснено, зачем нужна лестница (een lamp ophangen / op te hangen)", labelEn: "Explains why the ladder is needed (een lamp ophangen / op te hangen)", regex: "\\b(lamp|ophang\\w*|op\\s+te\\s+hangen|hang\\w*|plafond|licht|kluss\\w*)\\b" },
          {
            labelRu: "Указано, когда вы вернёте лестницу (terugbrengen / teruggeven + день/время)",
            labelEn: "States when you will return the ladder (terugbrengen / teruggeven + day/time)",
            regex: "(?:\\b(?:terug\\s*breng\\w*|terug\\s*gev\\w*|terug\\s*zet\\w*|terug\\s*krijg\\w*|terug\\s*hebt|terug\\s*heeft|terug\\b|weer\\s+bij\\s+je)\\b[^.!?]{0,45}\\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|overmorgen|vandaag|vanavond|straks|avond\\w*|ochtend\\w*|middag\\w*|weekend|week|uur|dag\\w*|\\d{1,2})\\w*|\\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|overmorgen|vandaag|vanavond|straks|avond\\w*|ochtend\\w*|middag\\w*|weekend|week|uur|dag\\w*|\\d{1,2})\\w*[^.!?]{0,45}\\b(?:terug\\s*breng\\w*|terug\\s*gev\\w*|terug\\s*zet\\w*|terug\\s*krijg\\w*|terug\\s*hebt|terug\\s*heeft|terug\\b|weer\\s+bij\\s+je)\\b)",
            antiRegex: "\\b(mag\\s+ik[^.!?]{0,30}lenen|kan\\s+ik[^.!?]{0,30}lenen|wil\\s+ik[^.!?]{0,30}lenen)\\b"
          }
        ],
        modelAnswerNl: "Mag ik zaterdag je ladder lenen?\nIk heb hem nodig, want ik wil een lamp ophangen.\nIk breng de ladder zaterdagavond terug.\n\n[Uw naam]",
        modelAnswerRu: "Можно я в субботу одолжу твою лестницу?\nОна мне нужна, потому что я хочу повесить лампу.\nЯ верну лестницу в субботу вечером.\n\n[Ваше имя]",
        modelAnswerEn: "May I borrow your ladder on Saturday?\nI need it because I want to hang a lamp.\nI will bring the ladder back on Saturday evening.\n\n[Your name]"
      },
      {
        id: "e12_t2",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Diefstal bij de sportclub",
        titleRu: "Форма о краже и поломке в спортклубе (по 3 картинкам)",
        titleEn: "Sports club theft & damage form (3 pictures)",
        contextNl: "U was gisteren bij de sportclub. Iemand heeft uw spullen uit een kastje gestolen. Ook is er iets kapot. U vult een formulier in voor de sportclub.",
        contextRu: "Вчера вы были в спортклубе. Кто-то украл ваши вещи из шкафчика, и кое-что сломано. Вы заполняете форму для спортклуба.",
        contextEn: "Yesterday you were at the sports club. Someone stole your belongings from a locker, and something is broken. You fill in a form for the sports club.",
        pictures: ["stolen_blue_backpack", "stolen_red_jacket", "broken_locker_lock"],
        instructionNl: "Kijk naar de plaatjes. Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        formTitleNl: "Formulier Diefstal en Schade — Sportclub",
        aiCriteriaNote: "Check each field separately (do NOT require a minimum sentence count): (1) when it happened in 'Wanneer is het gebeurd?', (2) both missing/stolen items in 'Welke spullen zijn weg?' (backpack and jacket), (3) appearance in 'Hoe zien ze eruit?' (accept colors like blue/red OR non-color details such as stripes, hood, zipper, pocket, sporty style — candidates using a black-and-white printed booklet cannot see colors!), and (4) the broken locker lock in 'Wat is er kapot?' (clearly distinguishing damage to the lock/locker from the stolen items).",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "wanneer", labelNl: "Wanneer is het gebeurd?", labelRu: "Когда это произошло?", labelEn: "When did it happen?", kind: "text", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "shortOpen", includeInChecks: true },
          { id: "spullen", labelNl: "Welke spullen zijn weg?", labelRu: "Какие вещи пропали?", labelEn: "Which items are missing?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", includeInChecks: true },
          { id: "uiterlijk", labelNl: "Hoe zien ze eruit?", labelRu: "Как они выглядят?", labelEn: "What do they look like?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", includeInChecks: true },
          { id: "kapot", labelNl: "Wat is er kapot?", labelRu: "Что сломано?", labelEn: "What is broken?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", includeInChecks: true }
        ],
        bulletChecks: [
          {
            fieldId: "wanneer",
            labelRu: "Указано, когда это произошло (gisteren / время / дата)",
            labelEn: "States when it happened (gisteren / time / date)",
            regex: "\\b(gisteren|vandaag|ochtend|middag|avond|nacht|uur|om\\s+\\d|\\d{1,2}[.:]\\d{2}|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|\\d{1,2}[-./]\\d{1,2})\\b"
          },
          {
            fieldId: "spullen",
            labelRu: "Названы обе пропавшие вещи (rugzak / tas и jas / sportjas)",
            labelEn: "Names both stolen items (rugzak / tas and jas / sportjas)",
            regex: "(?:\\b(rugzak|tas|sporttas|schooltas)\\b[\\s\\S]{0,120}\\b(jas|jack|vest|trainingsjas|sportjas|winterjas|hoodie)\\b|\\b(jas|jack|vest|trainingsjas|sportjas|winterjas|hoodie)\\b[\\s\\S]{0,120}\\b(rugzak|tas|sporttas|schooltas)\\b)"
          },
          {
            fieldId: "uiterlijk",
            checkType: "bothItemsDescribed",
            labelRu: "Описан внешний вид обеих вещей (цвета blauw/rood ИЛИ детали для ч/б печати: strepen / capuchon / rits / voorvak / groot)",
            labelEn: "Describes how both items look (colors blauw/rood OR visual features for B&W print: strepen / capuchon / rits / voorvak / groot)"
          },
          {
            fieldId: "kapot",
            labelRu: "Указано, что сломан замок шкафчика (slot / hangslot / kastje kapot)",
            labelEn: "States that the locker lock is broken (slot / hangslot / kastje kapot)",
            regex: "\\b(slot|hangslot|sluiting)\\b|\\b(kastje|kluisje|deur\\w*)\\b[^.!?]{0,40}\\b(kapot|stuk|gebroken|opengebroken|beschadigd|vernield|krom)\\b|\\b(kapot\\w*|stuk|gebroken|opengebroken|beschadigd\\w*)\\b[^.!?]{0,35}\\b(kastje|kluisje|deur\\w*)\\b",
            antiRegex: "\\b(niet\\s+kapot|niet\\s+stuk|niets\\s+kapot|niks\\s+kapot|heel\\s+gebleven)\\b"
          }
        ],
        modelAnswerNl: "Wanneer: Gisteren om vier uur.\nSpullen weg: Mijn rugzak en mijn jas zijn weg.\nUiterlijk: Mijn rugzak is blauw met witte strepen en mijn jas is rood met een capuchon.\nKapot: Het slot van het kastje is kapot.",
        modelAnswerRu: "Когда: Вчера в четыре часа.\nПропавшие вещи: Пропали мой рюкзак и моя куртка.\nВнешний вид: Мой рюкзак синий с белыми полосками, а куртка красная с капюшоном.\nЧто сломано: Сломан замок шкафчика.",
        modelAnswerEn: "When: Yesterday at four o'clock.\nMissing items: My backpack and my jacket are gone.\nAppearance: My backpack is blue with white stripes and my jacket is red with a hood.\nBroken: The lock of the locker is broken."
      },
      {
        id: "e12_t3",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Samen naar de voetbalclub",
        titleRu: "Записка маме подруги — подвезти на футбол",
        titleEn: "Note to a friend's mother — carpooling to football",
        contextNl: "Uw dochter gaat zaterdag naar de voetbalclub. Haar vriendin Sara gaat ook. U gaat met de auto. U schrijft een briefje aan de moeder van Sara.",
        contextRu: "В субботу ваша дочь едет в футбольный клуб, и её подруга Сара тоже едет туда. Вы едете на машине. Вы пишете записку маме Сары.",
        contextEn: "On Saturday your daughter is going to the football club. Her friend Sara is going too. You are driving by car. You write a note to Sara's mother.",
        bulletsNl: [
          "Schrijf waarom u het briefje schrijft.",
          "Vraag of Sara met u mee mag rijden.",
          "Schrijf hoe laat u Sara kunt ophalen. Bedenk zelf een tijd."
        ],
        bulletsRu: [
          "Напишите, почему вы пишете записку.",
          "Спросите, можно ли Саре поехать с вами.",
          "Напишите, во сколько вы можете забрать Сару. Придумайте время сами."
        ],
        bulletsEn: [
          "Write why you are writing the note.",
          "Ask if Sara may ride along with you.",
          "Write what time you can pick Sara up. Make up a time yourself."
        ],
        instructionNl: "Schrijf het briefje. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Briefje voor de moeder van Sara",
          salutation: "Hoi Kim,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) why the candidate is writing (driving to the football club on Saturday), (2) asking Sara's mother for permission for Sara to ride along, and (3) giving a specific clock time to pick Sara up.",
        bulletChecks: [
          { labelRu: "Объяснено, зачем вы пишете (auto / voetbalclub / zaterdag / brengen)", labelEn: "Explains why you are writing (auto / voetbalclub / zaterdag / brengen)", regex: "\\b(auto|rijd\\w*|voetbal\\w*|club|zaterdag|breng\\w*|samen|training|wedstrijd)\\b" },
          {
            labelRu: "Есть вопрос-разрешение подвезти Сару (Mag Sara mee? / Mag ik Sara een lift geven? / Vindt u het goed als Sara meegaat?)",
            labelEn: "Asks permission for Sara to ride along (Mag Sara mee? / Mag ik Sara een lift geven? / Vindt u het goed als Sara meegaat?)",
            regex: "(?:(?:^|[.!?]\\s+|\\n+)(?:mag\\s+(?:sara|ze|zij|ik)|kan\\s+(?:sara|ze|zij)|vindt?\\s+(?:u|je|jij)\\s+het\\s+(?:goed|oké|oke|fijn)|is\\s+het\\s+goed|wil\\s+(?:je|jij)|wilt\\s+u|zou\\s+(?:sara|ik)|zal\\s+ik)\\b[^.!?]{0,75}\\b(?:mee\\s*rijd\\w*|mee\\s*gaan|mee\\s*gaat|mee\\s*kom\\w*|in\\s+de\\s+auto|een\\s+lift|lift\\s+gev\\w*|breng\\w*|meenemen|ophal\\w*|mee\\b)|\\b(?:mag\\s+(?:sara|ik)|kan\\s+sara|vindt?\\s+(?:u|je|jij)\\s+het\\s+goed|is\\s+het\\s+goed|mee\\s*rijd\\w*|een\\s+lift|mee\\s*gaan|mee\\s*gaat|ook\\s+mee|mee\\s+naar)\\b[^.!?]{0,55}\\?)"
          },
          {
            checkType: "pickupTime",
            labelRu: "Указано точное время, когда заберёте Сару (om 9 uur / om half tien / 09:30)",
            labelEn: "Gives a specific pickup time for Sara (om 9 uur / om half tien / 09:30)"
          }
        ],
        modelAnswerNl: "Ik ga zaterdag met de auto naar de voetbalclub.\nMag Sara met ons meerijden?\nIk kan haar om negen uur ophalen.\n\n[Uw naam]",
        modelAnswerRu: "Я в субботу еду на машине в футбольный клуб.\nМожно Саре поехать с нами?\nЯ могу забрать её в девять часов.\n\n[Ваше имя]",
        modelAnswerEn: "I am driving to the football club on Saturday.\nMay Sara ride along with us?\nI can pick her up at nine o'clock.\n\n[Your name]"
      },
      {
        id: "e12_t4",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Wijkkrant: Mijn eerste les",
        titleRu: "Статья в газету района: Моё первое занятие",
        titleEn: "Neighborhood paper: My first lesson",
        contextNl: "In uw buurt is een buurthuis. U hebt daar voor het eerst een les gevolgd. U schrijft voor de wijkkrant een kort stukje over deze les.",
        contextRu: "В вашем районе есть дом культуры (buurthuis). Вы впервые сходили туда на занятие. Вы пишете короткую заметку об этом уроке для районной газеты (wijkkrant).",
        contextEn: "There is a community center (buurthuis) in your neighborhood. You attended a class there for the first time. You write a short piece about this lesson for the neighborhood paper (wijkkrant).",
        optionalPrompts: true,
        bulletsNl: [
          "Welke les hebt u gevolgd?",
          "Wat hebt u gedaan?",
          "Wat vond u van de les?"
        ],
        bulletsRu: [
          "На какое занятие вы ходили?",
          "Что вы делали?",
          "Как вам понравилось занятие?"
        ],
        bulletsEn: [
          "Which lesson did you attend?",
          "What did you do?",
          "What did you think of the lesson?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        wijkkrantHeader: "Dit is mijn tekst over mijn eerste les:",
        minSentences: 3,
        aiCriteriaNote: "Wijkkrant task: require at least 3 full sentences about the candidate's first lesson at the community center. The 'Denk aan' questions are optional guiding ideas only — accept any clear on-topic A2 text of at least 3 full sentences even if not every guiding question is answered.",
        bulletChecks: [
          { labelRu: "Текст по теме первого занятия (les / cursus / buurthuis / docent / geleerd / gedanst / gekookt)", labelEn: "On-topic about your first lesson (les / cursus / buurthuis / docent / geleerd / gedanst / gekookt)", regex: "\\b(les|lessen|dansles|kookles|yogales|taalles|schilderles|sportles|muziekles|cursus|buurthuis|docent\\w*|leraar|lerares|groep|eerste\\s+keer|voor\\s+het\\s+eerst|geleerd|leren|geoefend|oefenen|gedanst|dansen|gekookt|koken|geschilderd|gesport|gezongen|gevolgd|meegedaan)\\b" }
        ],
        modelAnswerNl: "Vorige week had ik mijn eerste dansles in het buurthuis.\nWe hebben samen gedanst en nieuwe stappen geleerd.\nIk vond de muziek erg leuk.",
        modelAnswerRu: "На прошлой неделе у меня был первый урок танцев в доме культуры.\nМы танцевали вместе и выучили новые движения.\nМне очень понравилась музыка.",
        modelAnswerEn: "Last week I had my first dance lesson at the community center.\nWe danced together and learned new steps.\nI liked the music a lot."
      }
    ]
  },

  // ==================== PROEFEXAMEN 13 ====================
  {
    id: 13,
    title: "Proefexamen 13 — Rekening, Uitnodiging, Vrijwilligerswerk & Dag vrij",
    subtitleRu: "Вопрос по счёту в спортклубе, частичное принятие приглашения друга, анкета волонтёра в доме культуры (с вопросом организатору), запрос одного выходного с указанием заместителя.",
    subtitleEn: "Question about a sports club invoice, partially accepting a friend's invitation, community center volunteer form (with your own question), requesting one day off with a named colleague covering.",
    durationMin: 40,
    tasks: [
      {
        id: "e13_t1",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Een vraag over de rekening",
        titleRu: "Вопрос по счёту в спортклубе",
        titleEn: "Question about a sports club invoice",
        contextNl: "U hebt een losse les gevolgd bij Sportclub Noord. U dacht dat de les 10 euro kostte. Op de rekening staat 20 euro. U schrijft een e-mail aan de sportclub.",
        contextRu: "Вы сходили на разовое занятие в Sportclub Noord. Вы думали, что занятие стоит 10 евро, а в счёте указано 20 евро. Вы пишете e-mail в спортклуб.",
        contextEn: "You attended a single class at Sportclub Noord. You thought the class cost 10 euros, but the invoice says 20 euros. You write an email to the sports club.",
        bulletsNl: [
          "Schrijf over welke rekening u mailt.",
          "Schrijf wat niet klopt op de rekening.",
          "Vraag de sportclub om het bedrag te controleren."
        ],
        bulletsRu: [
          "Напишите, о каком счёте вы пишете.",
          "Напишите, что не совпадает в счёте.",
          "Попросите спортклуб проверить сумму."
        ],
        bulletsEn: [
          "Write which invoice you are emailing about.",
          "Write what does not match on the invoice.",
          "Ask the sports club to check the amount."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "info@sportclubnoord.nl",
          subject: "Vraag over de rekening",
          salutation: "Beste meneer/mevrouw,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) identifies which invoice the candidate is writing about (the single class at Sportclub Noord), (2) states the mismatch (expected 10 euro vs 20 euro on the bill), and (3) politely asks the club to check the amount. Do NOT require calculations, insurance terms, or a refund demand.",
        bulletChecks: [
          { labelRu: "Указано, о каком счёте письмо (rekening / factuur van de losse les / sportclub)", labelEn: "Identifies which invoice you are writing about (rekening / factuur for the class)", regex: "\\b(rekening|factuur)\\b[^.!?]{0,65}\\b(les|losse|sportclub|sport|training|gisteren|vorige|deze|nummer|van)\\b|\\b(losse\\s+les|sportclub|sportles)\\b[^.!?]{0,55}\\b(rekening|factuur)\\b" },
          { labelRu: "Указано несоответствие суммы (10 и 20 евро / bedrag klopt niet / te hoog)", labelEn: "Explains the amount mismatch (10 vs 20 euro / bedrag klopt niet / te hoog)", regex: "(?:\\b(?:10|tien)\\b[\\s\\S]{0,60}\\b(?:20|twintig)\\b|\\b(?:20|twintig)\\b[\\s\\S]{0,60}\\b(?:10|tien)\\b|\\b(?:klopt\\s+niet|te\\s+hoog|te\\s+veel|verkeerd\\w*\\s+bedrag|fout\\w*\\s+bedrag|andere\\s+prijs)\\b)" },
          { labelRu: "Есть просьба проверить сумму (kunt u / wilt u controleren / nakijken / klopt dit?)", labelEn: "Asks the club to check the amount (kunt u / wilt u controleren / nakijken / klopt dit?)", regex: "(?:\\b(kunt\\s+u|kan\\s+u|wilt\\s+u|wil\\s+u|zou\\s+u)\\b[^.!?]{0,60}\\b(nakijk\\w*|kijk\\w*|control\\w*|check\\w*|bekijk\\w*|laten\\s+weten|uitlegg\\w*|klopt)\\b|\\b(nakijk\\w*|control\\w*|check\\w*|klopt\\s+(?:dit|dat|het\\s+bedrag|de\\s+rekening))\\b[^.!?]{0,40}\\?)" }
        ],
        modelAnswerNl: "Ik mail over de rekening van mijn losse les bij Sportclub Noord.\nIk dacht dat de les 10 euro kostte.\nMaar op de rekening staat 20 euro.\nKunt u het bedrag controleren?\n\n[Uw naam]",
        modelAnswerRu: "Я пишу по поводу счёта за моё разовое занятие в Sportclub Noord.\nЯ думал(а), что занятие стоит 10 евро.\nНо в счёте указано 20 евро.\nНе могли бы вы проверить сумму?\n\n[Ваше имя]",
        modelAnswerEn: "I am emailing about the invoice for my single class at Sportclub Noord.\nI thought the class cost 10 euros.\nBut the invoice says 20 euros.\nCould you please check the amount?\n\n[Your name]"
      },
      {
        id: "e13_t2",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Samen wandelen en eten",
        titleRu: "Частично принять приглашение друга (прогулка — да, ужин — нет)",
        titleEn: "Partially accepting a friend's invitation (walk yes, dinner no)",
        contextNl: "Uw vriend Tom nodigt u zaterdag uit om samen te wandelen en te eten. U wilt graag met Tom wandelen, maar u kunt niet blijven eten. U schrijft een berichtje aan Tom.",
        contextRu: "Ваш друг Том приглашает вас в субботу вместе погулять и поужинать. Вы хотите пойти на прогулку с Томом, но не сможете остаться на ужин. Вы пишете сообщение Тому.",
        contextEn: "Your friend Tom invites you on Saturday to go for a walk and have dinner. You would like to walk with Tom, but you cannot stay for dinner. You write a short message to Tom.",
        bulletsNl: [
          "Schrijf dat u wel mee gaat wandelen.",
          "Schrijf dat u niet kunt blijven eten.",
          "Schrijf waarom u niet kunt blijven eten. Bedenk zelf een reden."
        ],
        bulletsRu: [
          "Напишите, что вы пойдёте на прогулку.",
          "Напишите, что вы не сможете остаться на ужин.",
          "Напишите, почему вы не сможете остаться на ужин. Придумайте причину сами."
        ],
        bulletsEn: [
          "Write that you will join the walk.",
          "Write that you cannot stay for dinner.",
          "Write why you cannot stay for dinner. Make up a reason yourself."
        ],
        instructionNl: "Schrijf het berichtje. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Berichtje voor Tom",
          salutation: "Hoi Tom,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points: (1) clearly accepts the walk, (2) clearly declines dinner, and (3) gives a fictional reason for skipping dinner. Accepting both or declining both does NOT satisfy the task.",
        bulletChecks: [
          {
            labelRu: "Согласие прийти на прогулку (ik ga graag / wel mee wandelen)",
            labelEn: "Accepts the walk (ik ga graag / wel mee wandelen)",
            regex: "\\b(wandel\\w*|loop\\s+mee|meelop\\w*|meegaan\\s+wandel\\w*)\\b",
            antiRegex: "\\b(niet|geen\\s+tijd|helaas\\s+niet|lukt\\s+(?:mij\\s+|me\\s+)?niet)\\b"
          },
          {
            labelRu: "Отказ от ужина (ik kan niet blijven eten / mee-eten)",
            labelEn: "Declines dinner (ik kan niet blijven eten / mee-eten)",
            regex: "(?:\\b(niet|geen\\s+tijd|helaas|lukt\\s+(?:mij\\s+|me\\s+)?niet|afzeg\\w*|sla\\s+[^.!?]{0,15}over)\\b[^.!?]{0,40}\\b(eten|diner|maaltijd|blijven|mee-?eten|avondeten)\\b|\\b(eten|diner|maaltijd|mee-?eten|avondeten)\\b[^.!?]{0,35}\\b(niet|geen\\s+tijd|lukt\\s+(?:mij\\s+|me\\s+)?niet|overslaan|over)\\b)",
            antiRegex: "\\b(graag\\s+(?:mee\\s*)?(?:blijven\\s+)?eten|wel\\s+(?:mee\\s*)?(?:blijven\\s+)?eten|kom\\s+(?:ook\\s+)?(?:mee\\s*)?eten|blijf\\s+(?:ook\\s+|graag\\s+)?eten)\\b"
          },
          {
            labelRu: "Названа причина отказа от ужина (want / omdat / moet werken / familie / bezoek / afspraak)",
            labelEn: "Gives a reason for skipping dinner (want / omdat / moet werken / familie / bezoek / afspraak)",
            regex: "\\b(want|omdat|daarom|dus|moet\\s+(?:werken|naar|thuis|koken|oppassen|weg|studeren|leren)|werk\\w*|familie|ouders|kinderen|zoon|dochter|verjaardag|feest|bezoek|afspraak|moe|ziek|druk|cursus|sport|trein|thuis)\\b"
          }
        ],
        modelAnswerNl: "Ik ga zaterdag graag met je wandelen!\nIk kan helaas niet blijven eten, want mijn ouders komen op bezoek.\nTot zaterdag!\n\n[Uw naam]",
        modelAnswerRu: "Я с удовольствием пойду с тобой гулять в субботу!\nК сожалению, я не смогу остаться на ужин, потому что ко мне приезжают родители.\nДо субботы!\n\n[Ваше имя]",
        modelAnswerEn: "I would love to go for a walk with you on Saturday!\nUnfortunately I cannot stay for dinner because my parents are visiting.\nSee you Saturday!\n\n[Your name]"
      },
      {
        id: "e13_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Vrijwilligerswerk in het buurthuis",
        titleRu: "Анкета волонтёра в доме культуры (с вопросом организатору)",
        titleEn: "Community center volunteer sign-up form (with your own question)",
        contextNl: "U wilt vrijwilligerswerk doen in het buurthuis. U vult een aanmeldformulier in.",
        contextRu: "Вы хотите заниматься волонтёрством в районном доме культуры (buurthuis). Вы заполняете анкету.",
        contextEn: "You want to do volunteer work at the community center (buurthuis). You fill in a registration form.",
        instructionNl: "Vul het formulier in. Sommige gegevens moet u zelf bedenken. Stel in het laatste veld ook één vraag aan het buurthuis.",
        formTitleNl: "Aanmeldformulier Vrijwilligerswerk — Buurthuis De Brug",
        aiCriteriaNote: "Check each field separately (do NOT enforce artificial word or sentence minimums): (1) fictional contact details, (2) one activity selected and one time slot selected, (3) a clear reason/motivation for volunteering in 'Waarom wilt u vrijwilligerswerk doen?', and (4) ONE actual question addressed to the organizer in the final field (writing 'nee' or a statement without a question does NOT fulfill the final field).",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "email", labelNl: "E-mailadres", labelRu: "E-mail", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          {
            id: "activiteit",
            labelNl: "Waarmee wilt u helpen?",
            labelRu: "Чем вы хотите помогать?",
            labelEn: "What would you like to help with?",
            kind: "radio",
            options: [
              "Koffie en thee schenken",
              "Helpen bij de Nederlandse taalgroep",
              "Samen koken voor ouderen"
            ],
            validator: "radio"
          },
          {
            id: "moment",
            labelNl: "Wanneer kunt u helpen?",
            labelRu: "Когда вы можете помогать?",
            labelEn: "When can you help?",
            kind: "radio",
            options: [
              "Maandagochtend (09.30 - 12.00 uur)",
              "Woensdagmiddag (13.30 - 16.00 uur)",
              "Vrijdagochtend (09.30 - 12.00 uur)"
            ],
            validator: "radio"
          },
          { id: "motivatie", labelNl: "Waarom wilt u vrijwilligerswerk doen?", labelRu: "Почему вы хотите заниматься волонтёрством?", labelEn: "Why do you want to do volunteer work?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open", includeInChecks: true },
          { id: "vraag", labelNl: "Stel één vraag aan het buurthuis:", labelRu: "Задайте один вопрос организатору дома культуры:", labelEn: "Ask the community center one question:", kind: "textarea", placeholder: "Schrijf uw vraag in het Nederlands...", validator: "shortOpen", includeInChecks: true }
        ],
        bulletChecks: [
          { fieldId: "activiteit", labelRu: "Выбрано занятие для волонтёрства", labelEn: "Volunteer activity selected", regex: "\\S+" },
          { fieldId: "moment", labelRu: "Выбрано время помощи", labelEn: "Preferred time slot selected", regex: "\\S+" },
          { fieldId: "motivatie", labelRu: "Указана мотивация (helpen / mensen / Nederlands oefenen / leuk / buurt)", labelEn: "States motivation (helpen / mensen / Nederlands oefenen / leuk / buurt)", regex: "\\b(help\\w*|mensen|buurt|ouderen|nederlands|taal|oefen\\w*|leren|leuk|fijn|graag|ervaring|contact\\w*|samen|tijd|vrij|nut\\w*|want|omdat|koken|koffie)\\b" },
          {
            fieldId: "vraag",
            labelRu: "Задан один вопрос организатору (прямой или вежливый косвенный вопрос)",
            labelEn: "Asks one question to the organizer (direct or polite indirect question)",
            regex: "(?:\\?|(?:^|[.!?]\\s+|\\n+)(?:wanneer|hoe\\s+(?:laat|vaak|lang|veel)|hoeveel|welke|welk|waar|wat\\s+(?:is|zijn|moet|kan|mag|doet|doen|kost|krijg|heb|heeft|ga|gaan|gebeurt|voor|houdt|betekent)|wie|kan\\s+ik|kunt\\s+u|mag\\s+ik|moet\\s+ik|is\\s+er|zijn\\s+er|heeft\\s+u|hebt\\s+u|krijg\\s+ik)\\b|\\b(?:ik\\s+wil\\s+(?:graag\\s+)?weten|ik\\s+zou\\s+(?:graag\\s+)?willen\\s+weten|kunt\\s+u\\s+(?:mij\\s+|me\\s+)?(?:vertellen|zeggen|laten\\s+weten)|ik\\s+vraag\\s+(?:mij|me)\\s+af|mijn\\s+vraag\\s+is)\\b[^.!?]{0,45}\\b(?:of|wanneer|hoe|wat|waar|welke|welk|wie|hoeveel)\\b)",
            antiRegex: "^\\s*(?:nee|geen\\s+vraag|geen\\s+vragen|ik\\s+heb\\s+geen\\s+vraag|niks|niets)\\.?\\s*$"
          }
        ],
        modelAnswerNl: "Activiteit: Koffie en thee schenken\nMoment: Maandagochtend (09.30 - 12.00 uur)\nWaarom: Ik wil graag mensen helpen en Nederlands oefenen.\nVraag: Wanneer kan ik beginnen?",
        modelAnswerRu: "Занятие: Подавать кофе и чай\nВремя: Понедельник утром (09.30 – 12.00)\nПочему: Я хочу помогать людям и практиковать нидерландский.\nВопрос: Когда я могу начать?",
        modelAnswerEn: "Activity: Serving coffee and tea\nTime: Monday morning (09:30 - 12:00)\nWhy: I would like to help people and practice Dutch.\nQuestion: When can I start?"
      },
      {
        id: "e13_t4",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Een dag vrij",
        titleRu: "Попросить один выходной у руководителя (с указанием замены)",
        titleEn: "Requesting one day off from your manager (naming a colleague to cover)",
        contextNl: "U wilt volgende week een dag vrij van uw werk. U schrijft een e-mail aan uw chef, meneer Vermeer.",
        contextRu: "На следующей неделе вы хотите взять один выходной на работе. Вы пишете e-mail своему руководителю, господину Вермееру.",
        contextEn: "Next week you want to take one day off from work. You write an email to your manager, Mr. Vermeer.",
        bulletsNl: [
          "Schrijf op welke dag u vrij wilt. Noem ook de datum.",
          "Schrijf waarom u vrij wilt hebben. Bedenk zelf een reden.",
          "Schrijf welke collega uw werk kan overnemen."
        ],
        bulletsRu: [
          "Напишите, в какой день вы хотите взять выходной. Укажите также дату.",
          "Напишите, почему вы хотите взять выходной. Придумайте причину сами.",
          "Напишите, какой именно коллега сможет подменить вас на работе."
        ],
        bulletsEn: [
          "Write which day you want off. Also mention the date.",
          "Write why you want the day off. Make up a reason yourself.",
          "Write which colleague can take over your work."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "vermeer@bedrijf.nl",
          subject: "Een dag vrij",
          salutation: "Beste meneer Vermeer,",
          closing: "Vriendelijke groet,"
        },
        minSentences: 3,
        aiCriteriaNote: "Check all three points (aligned with DUO sample 2 task 4): (1) requests one day off with BOTH a weekday AND a date, (2) gives a fictional reason, and (3) names a SPECIFIC colleague who can cover/take over the candidate's work (asking the manager to find someone / 'Kunt u iemand zoeken?' does NOT fulfill point 3).",
        bulletChecks: [
          {
            labelRu: "Указан день недели И дата выходного (напр. vrijdag 15 mei / woensdag 20-05)",
            labelEn: "States BOTH weekday and date for the day off (e.g. vrijdag 15 mei / woensdag 20-05)",
            regex: "(?:\\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\\b[^.!?]{0,35}\\b(?:\\d{1,2}\\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|\\d{1,2}[-./]\\d{1,2}(?:[-./]\\d{2,4})?)\\b|\\b(?:\\d{1,2}\\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|\\d{1,2}[-./]\\d{1,2}(?:[-./]\\d{2,4})?)\\b[^.!?]{0,35}\\b(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\\b)"
          },
          {
            labelRu: "Объяснена причина выходного (want / omdat / ziekenhuis / afspraak / familie / bruiloft / verhuizen)",
            labelEn: "Explains reason for taking the day off (want / omdat / ziekenhuis / afspraak / familie / bruiloft)",
            regex: "\\b(want|omdat|daarom|dus|ziekenhuis|huisarts|dokter|tandarts|afspraak|familie|ouders|kinderen|zoon|dochter|bruiloft|feest|verjaardag|verhuiz\\w*|examen|rijexamen|gemeente|ind|bezoek|reparatie|monteur|moet\\s+(?:naar|thuis|helpen|oppassen))\\b"
          },
          {
            checkType: "namedColleague",
            excludeNames: ["Vermeer"],
            labelRu: "Названо имя конкретного коллеги, который подменит вас (напр. Nadia kan mijn werk overnemen)",
            labelEn: "Names a specific colleague who can cover for you (e.g. Nadia kan mijn werk overnemen)"
          }
        ],
        modelAnswerNl: "Ik wil graag op vrijdag 15 mei een dag vrij hebben.\nIk moet naar het ziekenhuis voor een afspraak.\nMijn collega Nadia kan mijn werk die dag overnemen.\n\n[Uw naam]",
        modelAnswerRu: "Я хочу взять один выходной в пятницу 15 мая.\nМне нужно пойти в больницу на приём.\nМоя коллега Надя сможет подменить меня в этот день.\n\n[Ваше имя]",
        modelAnswerEn: "I would like to take a day off on Friday, May 15.\nI have to go to the hospital for an appointment.\nMy colleague Nadia can take over my work that day.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 14 ====================
  {
    id: 14,
    title: "Proefexamen 14 — Advertentie, Jeugd, Bibliotheek & Fiets",
    subtitleRu: "Объявление о помощнике по уборке, заметка в Wijkkrant о книгах и спорте в детстве, анкета библиотеки и ответ на объявление о велосипеде.",
    subtitleEn: "Bulletin-board ad for cleaning help, Wijkkrant text on childhood books & sport, library registration form, and email replying to a bicycle ad.",
    tasks: [
      {
        id: "e14_t1",
        type: "advert",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Schoonmaakhulp gezocht",
        titleRu: "Объявление на доске в супермаркете: ищу помощь по уборке дома",
        titleEn: "Supermarket bulletin-board ad: looking for cleaning help",
        contextNl: "U zoekt iemand die elke week uw huis schoonmaakt. U hangt een advertentie op het prikbord in de supermarkt.",
        contextRu: "Вы ищете человека, который каждую неделю убирает ваш дом. Вы вешаете объявление на доску объявлений в супермаркете.",
        contextEn: "You are looking for someone who cleans your house every week. You put an advertisement on the supermarket bulletin board.",
        bulletsNl: [
          "Schrijf wie u zoekt en wat die persoon moet doen.",
          "Schrijf op welke dag en hoe laat u hulp wilt.",
          "Schrijf hoe mensen contact met u kunnen opnemen. Bedenk zelf een telefoonnummer of e-mailadres."
        ],
        bulletsRu: [
          "Напишите, кого вы ищете и что этот человек должен делать.",
          "Напишите, в какой день и во сколько вам нужна помощь.",
          "Напишите, как люди могут с вами связаться. Придумайте номер телефона или e-mail."
        ],
        bulletsEn: [
          "Write who you are looking for and what that person should do.",
          "Write on which day and at what time you want help.",
          "Write how people can contact you. Make up a phone number or email address."
        ],
        instructionNl: "Schrijf de advertentie. Schrijf in hele zinnen.",
        leadInNl: "Schoonmaakhulp gezocht",
        minSentences: 3,
        aiCriteriaNote: "Bulletin-board advertisement (Advertentie op een prikbord): do NOT require an email greeting, closing, or formal signature. Accept both formal 'u' and informal 'je' as well as natural A2 phrasing ('Ik zoek een schoonmaakster / schoonmaakhulp / iemand die mijn huis schoonmaakt'). Check all 3 required points: (1) who is sought and what cleaning task(s) they should do, (2) which day and what start time, and (3) how to contact with a fictional phone number or email address.",
        bulletChecks: [
          {
            checkType: "advertCleanerTask",
            labelRu: "Указано, кого ищете и что нужно делать по уборке (schoonmaakster / schoonmaakhulp / iemand + задача)",
            labelEn: "States who you are looking for and what cleaning task(s) are needed"
          },
          {
            checkType: "advertDayTime",
            labelRu: "Указан день недели и время начала (напр. op woensdag om 10.00 uur / van 9 tot 12)",
            labelEn: "States both the day and start time (e.g. op woensdag om 10.00 uur / van 9 tot 12)"
          },
          {
            labelRu: "Указан способ связи и вымышленный телефон или e-mail",
            labelEn: "States how to get in touch and gives a fictional phone number or email address",
            allRegex: [
              "\\b(bel\\w*|contact\\w*|mail\\w*|e-?mail\\w*|bericht\\w*|app\\w*|whatsapp|sms|bereik\\w*|telefoon\\w*|nummer|stuur\\w*|schrijf\\w*)\\b",
              "(?:\\b0\\d[\\d\\s-]{7,11}\\d\\b|\\+31[\\d\\s-]{8,12}|[^\\s@]+@[^\\s@]+\\.[^\\s@]+)"
            ]
          }
        ],
        modelAnswerNl: "Ik zoek een schoonmaakhulp voor mijn huis. U maakt de keuken en de badkamer schoon.\nIk wil graag hulp op woensdag om 10.00 uur.\nHeeft u interesse? U kunt mij bellen op 06-12345678.",
        modelAnswerRu: "Я ищу помощника / помощницу по уборке дома. Вы убираете кухню и ванную.\nМне нужна помощь по средам в 10:00.\nВас это интересует? Вы можете позвонить мне по номеру 06-12345678.",
        modelAnswerEn: "I am looking for a cleaner for my house. You clean the kitchen and the bathroom.\nI would like help on Wednesday at 10:00.\nAre you interested? You can call me on 06-12345678."
      },
      {
        id: "e14_t2",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Boeken en sport vroeger",
        titleRu: "Заметка в районную газету: книги и спорт в моём детстве",
        titleEn: "Wijkkrant article: books and sport in my childhood",
        contextNl: "U krijgt elke week een wijkkrant. U schrijft voor de wijkkrant over boeken en sport in uw jeugd.",
        contextRu: "Каждую неделю вы получаете районную газету (wijkkrant). Вы пишете в газету о книгах и спорте в вашем детстве.",
        contextEn: "You receive a neighborhood newspaper every week. You write for the wijkkrant about books and sport in your childhood.",
        optionalPrompts: true,
        bulletsNl: [
          "Welke boeken las u vroeger graag?",
          "Welke sport deed u als kind?",
          "Wat vond u leuk of niet leuk?"
        ],
        bulletsRu: [
          "Какие книги вы любили читать раньше?",
          "Каким спортом вы занимались в детстве?",
          "Что вам нравилось или не нравилось?"
        ],
        bulletsEn: [
          "Which books did you like to read when you were younger?",
          "Which sport did you do as a child?",
          "What did you like or dislike?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over boeken en sport vroeger:",
        minSentences: 3,
        explicitMinSentences: 3,
        aiCriteriaNote: "Wijkkrant text with optional Denk aan guiding ideas: do NOT penalize skipping individual Denk aan bullets as long as the candidate writes at least 3 full Dutch sentences on the theme (books/reading and sport in their childhood). Simple negative answers ('Ik las niet graag.', 'Ik deed vroeger niet aan sport.') are completely valid at A2, as are both imperfectum (las, deed, speelde, zwom) and perfectum (heb gelezen, heb gezwommen).",
        bulletChecks: [
          {
            checkType: "wijkkrantBooksSportPast",
            labelRu: "Раскрыта тема заметки: книги/чтение И спорт в детстве (прошедшее время; подходят и отрицательные ответы)",
            labelEn: "Covers the article theme: childhood books/reading AND sport (past/childhood context; negative answers are valid)"
          }
        ],
        modelAnswerNl: "Als kind las ik graag boeken over dieren.\nIk zwom vaak met mijn vrienden.\nDat vond ik heel leuk.",
        modelAnswerRu: "В детстве я любил(а) читать книги о животных.\nЯ часто плавал(а) с друзьями.\nМне это очень нравилось.",
        modelAnswerEn: "As a child, I liked reading books about animals.\nI often went swimming with my friends.\nI really enjoyed that."
      },
      {
        id: "e14_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Inschrijfformulier bibliotheek",
        titleRu: "Анкета записи в библиотеку",
        titleEn: "Library registration form",
        contextNl: "U wilt lid worden van de bibliotheek in uw stad. U wilt boeken lenen. U wilt op zaterdag naar de bibliotheek komen. Vul het inschrijfformulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Вы хотите записаться в библиотеку в вашем городе. Вы хотите брать книги. Вы хотите приходить в библиотеку по субботам. Заполните регистрационную анкету. Часть данных придумайте сами.",
        contextEn: "You want to become a member of the library in your city. You want to borrow books. You want to come to the library on Saturday. Fill in the registration form. Make up some of the details yourself.",
        instructionNl: "Vul het formulier in. Schrijf bij de open vragen in hele zinnen.",
        formTitleNl: "Inschrijfformulier Stadsbibliotheek",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", validator: "name", placeholder: "bijv. Samira El Amrani" },
          { id: "adres", labelNl: "Adres", labelRu: "Улица и номер дома", labelEn: "Street and house number", kind: "text", validator: "address", placeholder: "bijv. Lindenlaan 18" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", validator: "postcode", placeholder: "bijv. 2514 AB" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City / town", kind: "text", validator: "nonempty", placeholder: "bijv. Den Haag" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", validator: "phone", placeholder: "bijv. 06-12345678" },
          { id: "email", labelNl: "E-mailadres", labelRu: "Электронная почта", labelEn: "Email address", kind: "text", validator: "email", placeholder: "bijv. samira@voorbeeld.nl" },
          {
            id: "abonnement",
            labelNl: "Welk abonnement kiest u?",
            labelRu: "Какой абонемент вы выбираете?",
            labelEn: "Which membership do you choose?",
            kind: "radio",
            options: [
              "Alleen lezen in de bibliotheek",
              "Standaard (boeken lenen)",
              "Alleen films en muziek"
            ],
            expectedValue: "Standaard (boeken lenen)",
            expectedHintRu: "По условию вы хотите брать книги — выберите «Standaard (boeken lenen)».",
            expectedHintEn: "According to the prompt you want to borrow books — select 'Standaard (boeken lenen)'."
          },
          {
            id: "watLenen",
            labelNl: "Welke boeken wilt u graag lenen?",
            labelRu: "Какие книги вы хотели бы брать?",
            labelEn: "Which books would you like to borrow?",
            kind: "textarea",
            validator: "open",
            minSentences: 1,
            printSize: "sm",
            placeholder: "bijv. Ik wil graag makkelijke Nederlandse boeken lenen."
          },
          {
            id: "wanneerWaarom",
            labelNl: "Wanneer wilt u komen? Waarom wilt u lid worden?",
            labelRu: "Когда вы хотите приходить? Почему вы хотите стать читателем?",
            labelEn: "When do you want to come? Why do you want to become a member?",
            kind: "textarea",
            validator: "open",
            minSentences: 1,
            printSize: "sm",
            placeholder: "bijv. Ik wil op zaterdag komen. Ik wil lid worden, want ik lees graag."
          }
        ],
        aiCriteriaNote: "Library registration form (Formulier, max 7 pts): check that all personal details use plausible fictional Dutch formatting, that the chosen membership matches borrowing books ('Standaard (boeken lenen)'), that the first open field states what books the candidate wants to borrow, and that the second open field mentions coming on Saturday ('zaterdag') and a clear reason for becoming a member in full A2 sentences.",
        bulletChecks: [
          {
            fieldId: "abonnement",
            labelRu: "Выбран абонемент «Standaard (boeken lenen)»",
            labelEn: "Selected 'Standaard (boeken lenen)' membership",
            regex: "standaard|boeken\\s+lenen"
          },
          {
            fieldId: "watLenen",
            checkType: "libraryBooksPositive",
            labelRu: "Указано, какие книги хотите брать",
            labelEn: "States which books you would like to borrow"
          },
          {
            fieldId: "wanneerWaarom",
            checkType: "librarySatAndReason",
            labelRu: "Указан день (суббота) и причина записи в библиотеку",
            labelEn: "States coming on Saturday and why you want to join"
          }
        ],
        modelAnswerNl: "Abonnement: Standaard (boeken lenen)\nWelke boeken: Ik wil graag makkelijke Nederlandse boeken en kookboeken lenen.\nWanneer en waarom: Ik wil op zaterdag naar de bibliotheek komen. Ik wil lid worden, want ik wil beter Nederlands leren lezen.",
        modelAnswerRu: "Абонемент: Standaard (boeken lenen)\nКакие книги: Я хотел(а) бы брать простые книги на нидерландском и кулинарные книги.\nКогда и почему: Я хочу приходить в библиотеку по субботам. Я хочу стать читателем, потому что хочу лучше научиться читать по-нидерландски.",
        modelAnswerEn: "Membership: Standaard (boeken lenen)\nWhich books: I would like to borrow easy Dutch books and cookbooks.\nWhen and why: I want to come to the library on Saturday. I want to become a member because I want to learn to read Dutch better."
      },
      {
        id: "e14_t4",
        type: "email",
        tone: "formal",
        maxPoints: 10,
        titleNl: "Reageren op een advertentie",
        titleRu: "Ответ по e-mail на объявление о продаже велосипеда",
        titleEn: "Replying by email to a second-hand bicycle ad",
        contextNl: "U wilt een tweedehands fiets kopen. Op internet ziet u deze advertentie van meneer Bakker:\n\n“Te koop: mooie blauwe damesfiets. De fiets is vier jaar oud en rijdt goed. Goede remmen en goed licht.”\n\nU wilt reageren op de advertentie. U schrijft een e-mail aan meneer Bakker.",
        contextRu: "Вы хотите купить подержанный велосипед. В интернете вы видите это объявление от господина Баккера:\n\n«Продаётся: красивый синий женский велосипед. Велосипеду четыре года, он хорошо едет. Хорошие тормоза и хороший свет.»\n\nВы хотите откликнуться на объявление. Вы пишете e-mail господину Баккеру.",
        contextEn: "You want to buy a second-hand bicycle. Online you see this advertisement from Mr. Bakker:\n\n“For sale: nice blue women's bicycle. The bicycle is four years old and rides well. Good brakes and good lights.”\n\nYou want to reply to the advertisement. You write an email to Mr. Bakker.",
        bulletsNl: [
          "Schrijf dat u interesse heeft in de fiets.",
          "Vraag hoeveel de fiets kost.",
          "Vraag wanneer u naar de fiets kunt komen kijken."
        ],
        bulletsRu: [
          "Напишите, что вы заинтересованы в велосипеде.",
          "Спросите, сколько стоит велосипед.",
          "Спросите, когда вы можете прийти посмотреть велосипед."
        ],
        bulletsEn: [
          "Write that you are interested in the bicycle.",
          "Ask how much the bicycle costs.",
          "Ask when you can come look at the bicycle."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "p.bakker@voorbeeld.nl",
          subject: "Advertentie fiets",
          salutation: "Beste meneer Bakker,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        aiCriteriaNote: "Formal email replying to a bicycle advertisement (salutation 'Beste meneer Bakker,' and closing 'Met vriendelijke groet,' are pre-printed on the sheet). Check all 3 required points: (1) expresses interest in buying/taking the bicycle, (2) asks how much the bicycle costs, and (3) asks when the candidate can come look at / inspect it. Keep formal register ('u / uw').",
        bulletChecks: [
          {
            checkType: "advertInterestPositive",
            labelRu: "Выражен интерес к велосипеду (interesse / kopen)",
            labelEn: "Expresses interest in the bicycle (interesse / want to buy)"
          },
          {
            labelRu: "Вопрос о цене велосипеда (Hoeveel kost... / Wat is de prijs... / Hoe duur is...?)",
            labelEn: "Asks how much the bicycle costs (Hoeveel kost... / Wat is de prijs... / Hoe duur is...?)",
            regex: "(?:hoeveel\\s+(?:kost\\w*|is\\s+de\\s+prijs|(?:vraagt|wilt|wil)\\s+u\\b)|hoe\\s+duur\\s+(?:is|zijn)\\b|wat\\s+(?:kost\\w*|is\\s+de\\s+prijs|(?:vraagt|wilt|wil)\\s+u\\b[^.!?]*(?:voor\\s+(?:de\\s+fiets|deze\\s+fiets|uw\\s+fiets|hem|het)|ervoor))|voor\\s+hoeveel\\b|welke\\s+prijs\\b|wat\\s+u\\s+(?:ervoor|voor\\s+(?:de\\s+fiets|hem))\\s+(?:vraagt|wilt)|ervoor\\s+(?:vraagt|wilt\\s+hebben)[^.!?]*\\?|prijs\\b[^.!?]*\\?|kost\\w*\\b[^.!?]*\\?|\\b(?:vraag|vragen)\\b[^.!?]*\\b(?:prijs|kost)\\b)"
          },
          {
            checkType: "advertViewingTime",
            labelRu: "Вопрос, когда можно прийти посмотреть велосипед",
            labelEn: "Asks when you can come look at the bicycle"
          }
        ],
        modelAnswerNl: "Ik heb uw advertentie op internet gezien en ik heb interesse in de blauwe fiets.\nHoeveel kost de fiets?\nWanneer kan ik komen om naar de fiets te kijken? Ik kan deze week in de avond.\n\n[Uw naam]",
        modelAnswerRu: "Я видел(а) Ваше объявление в интернете, и меня интересует этот синий велосипед.\nСколько стоит велосипед?\nКогда я могу прийти посмотреть велосипед? Я могу на этой неделе вечером.\n\n[Ваше имя]",
        modelAnswerEn: "I saw your advertisement online and I am interested in the blue bicycle.\nHow much does the bicycle cost?\nWhen can I come to look at the bicycle? I am available in the evening this week.\n\n[Your name]"
      }
    ]
  },
  // ==================== PROEFEXAMEN 15 ====================
  {
    id: 15,
    title: "Proefexamen 15 — Collega's, Bestelling, Dieren & Te koop",
    subtitleRu: "Новость о коллеге и общий подарок (e-mail), анкета возврата заказа по 2 картинкам, заметка в Wijkkrant о животном и объявление о продаже мебели по картинке.",
    subtitleEn: "News about a colleague and a joint gift (email), return form for an online order from 2 pictures, Wijkkrant text about an animal, and an ad to sell furniture from a picture.",
    vocab: [
      { nl: "de baby", ru: "младенец", en: "baby" },
      { nl: "het cadeau", ru: "подарок", en: "gift" },
      { nl: "de trui", ru: "свитер", en: "sweater" },
      { nl: "de maat", ru: "размер", en: "size" },
      { nl: "het pakket", ru: "посылка", en: "parcel" },
      { nl: "de webwinkel", ru: "интернет-магазин", en: "online shop" },
      { nl: "de hond", ru: "собака", en: "dog" },
      { nl: "het karakter", ru: "характер", en: "character" },
      { nl: "de kast", ru: "шкаф", en: "wardrobe / cupboard" },
      { nl: "het hout", ru: "дерево (материал)", en: "wood" },
      { nl: "geboren worden — werd geboren — is geboren", ru: "родиться", en: "to be born" },
      { nl: "betalen — betaalde — heeft betaald", ru: "платить", en: "to pay" },
      { nl: "passen — paste — heeft gepast", ru: "подходить по размеру", en: "to fit" },
      { nl: "terugsturen — stuurde terug — heeft teruggestuurd", ru: "отправить обратно", en: "to send back" },
      { nl: "verkopen — verkocht — heeft verkocht", ru: "продавать", en: "to sell" },
      { nl: "uitlaten — liet uit — heeft uitgelaten", ru: "выгуливать", en: "to walk (a dog)" },
      { nl: "aardig", ru: "приветливый, добрый", en: "kind, nice" },
      { nl: "lief", ru: "милый, ласковый", en: "sweet" },
      { nl: "vrolijk", ru: "весёлый", en: "cheerful" },
      { nl: "grappig", ru: "забавный", en: "funny" },
      { nl: "breed", ru: "широкий", en: "wide" },
      { nl: "zwaar", ru: "тяжёлый", en: "heavy" }
    ],
    tasks: [
      {
        id: "e15_t1",
        type: "email",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Nieuws over Sara",
        titleRu: "Письмо коллеге: новость о Саре и общий подарок",
        titleEn: "Email to a colleague: news about Sara and a joint gift",
        contextNl: "Uw collega Sara is vorige week moeder geworden. U wilt samen met uw collega Tom iets voor haar kopen. U schrijft een e-mail aan Tom.",
        contextRu: "Ваша коллега Сара на прошлой неделе стала мамой. Вы хотите вместе с коллегой Томом что-то ей купить. Вы пишете Тому e-mail.",
        contextEn: "Your colleague Sara became a mother last week. You want to buy something for her together with your colleague Tom. You write an email to Tom.",
        bulletsNl: [
          "Vertel Tom het nieuws over Sara.",
          "Schrijf wat u samen wilt geven en hoeveel het kost. Bedenk dit zelf.",
          "Vraag wanneer Tom mee kan naar Sara."
        ],
        bulletsRu: [
          "Расскажите Тому новость о Саре.",
          "Напишите, что вы хотите вместе подарить и сколько это стоит. Придумайте сами.",
          "Спросите, когда Том может пойти с вами к Саре."
        ],
        bulletsEn: [
          "Tell Tom the news about Sara.",
          "Write what you want to give together and how much it costs. Make this up yourself.",
          "Ask when Tom can come with you to see Sara."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "tom@voorbeeld.nl",
          subject: "Nieuws over Sara",
          salutation: "Hoi Tom,",
          closing: "Groetjes,"
        },
        minSentences: 3,
        aiCriteriaNote: "Informal email to a colleague (salutation 'Hoi Tom,' and closing 'Groetjes,' are pre-printed on the sheet). Check all 3 required points: (1) tells Tom the news that Sara has had a baby (any natural wording: 'De baby is geboren', 'Sara heeft een zoon / dochter', 'Sara is moeder geworden'), (2) names a concrete gift AND its price, and (3) asks Tom when he can come along to visit Sara. The gift, price, and the baby's gender are the candidate's own invention. Informal 'je / jij' fits; do not penalize a simple A2 style.",
        bulletChecks: [
          {
            labelRu: "Рассказана новость о Саре (родился ребёнок / стала мамой)",
            labelEn: "Tells the news about Sara (baby born / became a mother)",
            regex: "\\b(baby\\w*|kind|kindje|zoon|zoontje|dochter|dochtertje|jongen|jongetje|meisje|bevallen|geboren|moeder|mama)\\b"
          },
          {
            labelRu: "Назван конкретный подарок И его цена",
            labelEn: "Names a concrete gift AND its price",
            allRegex: [
              "\\b(bloem\\w*|knuffel\\w*|beer|beertje|deken\\w*|kleertjes|kleren|kleding|babykleding|babykleertjes|speelgoed|\\w*boek|boekje|boeken|rompertje\\w*|taart|bon|\\w*bon|mutsje|muts|sokjes|sokken|slofjes|schoentjes|jasje|truitje|pakje|bedje|lamp|lampje|mand|fles|chocolade|speeltje|pop|luiers|kinderwagen|box|slabbetje\\w*|handdoek\\w*|ketting|geld|plant\\w*|kussen\\w*|kaars\\w*|foto\\w*|schilderij\\w*)\\b|\\b(?:een|de|het)\\s+(?:(?!(?:cadeau\\w*|kado\\w*|kleinigheid\\w*|iets|baby|kind|kindje|meisje|jongen|moeder)\\b)[a-zà-ÿ]+\\s+){1,3}(?:voor\\s+(?:[a-zà-ÿ]+\\s+){1,3})?(?:kopen|geven)\\b|\\bdenk(?:en)?\\s+aan\\s+(?:een|de|het)\\s+(?!(?:(?!als\\b)[a-zà-ÿ]+\\s+){0,2}(?:cadeau\\w*|kado\\w*|kleinigheid\\w*|iets|baby|kind|kindje|meisje|jongen|moeder)\\b)[a-zà-ÿ]+",
              "€\\s*\\d+|\\d\\s*(?:€|,-)|\\b\\d+(?:[.,]\\d{2})?\\s*euro\\b|\\b(?:vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|(?:(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen)[eë]n)?(?:twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)|honderd)\\s+euro\\b"
            ]
          },
          {
            labelRu: "Вопрос Тому, когда он может пойти к Саре (Wanneer kun je mee...?)",
            labelEn: "Asks when Tom can come along to Sara (Wanneer kun je mee...?)",
            regex: "(?:^|[.!?\\n])(?=(?:\\d\\.\\d|[^.!?\\n])*\\b(?:wanneer|welke\\s+dag|hoe\\s+laat|(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\\w*|vandaag|vanochtend|vanmorgen|morgen\\w*|overmorgen|weekend|week|vanmiddag|vanavond|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\\b)(?=(?:\\d\\.\\d|[^.!?\\n])*\\b(?:mee\\w*|samen|ga|gaan|langs\\w*|bezoek\\w*|naar|kun|kan|kunnen|tijd)\\b)(?:\\d\\.\\d|[^.!?\\n])*\\?|\\bweten\\b[^.!?\\n]*\\b(?:wanneer|welke\\s+dag)\\b"
          }
        ],
        modelAnswerNl: "Heb je het al gehoord? De baby van Sara is geboren! Het is een meisje.\nZullen we samen een cadeau kopen? Ik denk aan een warme deken. Die kost 30 euro.\nWanneer kun je mee naar Sara? Ik kan zaterdagmiddag.\n\n[Uw naam]",
        modelAnswerRu: "Ты уже слышал? У Сары родился ребёнок! Это девочка.\nДавай вместе купим подарок? Я думаю о тёплом одеяле. Оно стоит 30 евро.\nКогда ты можешь пойти со мной к Саре? Я могу в субботу днём.\n\n[Ваше имя]",
        modelAnswerEn: "Have you heard yet? Sara's baby has been born! It is a girl.\nShall we buy a gift together? I am thinking of a warm blanket. It costs 30 euros.\nWhen can you come with me to see Sara? I can do Saturday afternoon.\n\n[Your name]"
      },
      {
        id: "e15_t2",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Een probleem met een bestelling",
        titleRu: "Анкета возврата заказа в интернет-магазин (по 2 картинкам)",
        titleEn: "Return form for an online order (from 2 pictures)",
        contextNl: "U heeft op internet iets gekocht. Gisteren is het gekomen, maar er is een probleem. Kijk naar de plaatjes. U wilt uw geld terug. Vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Вы кое-что купили в интернете. Вчера это пришло, но есть проблема. Посмотрите на картинки. Вы хотите вернуть деньги. Заполните анкету. Часть данных придумайте сами.",
        contextEn: "You bought something online. It arrived yesterday, but there is a problem. Look at the pictures. You want your money back. Fill in the form. Make up some of the details yourself.",
        pictures: ["blue_sweater_box", "sweater_too_small"],
        instructionNl: "Vul het formulier in. Schrijf bij de open vragen in hele zinnen.",
        formTitleNl: "Retourformulier webwinkel De Hoek",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", validator: "name", placeholder: "bijv. Samira El Amrani" },
          { id: "adres", labelNl: "Adres", labelRu: "Улица и номер дома", labelEn: "Street and house number", kind: "text", validator: "address", placeholder: "bijv. Lindenlaan 18" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", validator: "postcode", placeholder: "bijv. 2514 AB" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City / town", kind: "text", validator: "nonempty", placeholder: "bijv. Den Haag" },
          { id: "email", labelNl: "E-mailadres", labelRu: "Электронная почта", labelEn: "Email address", kind: "text", validator: "email", placeholder: "bijv. samira@voorbeeld.nl" },
          { id: "betaald", labelNl: "Hoe heeft u betaald?", labelRu: "Как вы оплатили?", labelEn: "How did you pay?", kind: "text", validator: "nonempty", placeholder: "bijv. met mijn creditcard" },
          {
            id: "wens",
            labelNl: "Wat wilt u van ons?",
            labelRu: "Чего вы хотите от нас?",
            labelEn: "What would you like from us?",
            kind: "radio",
            options: ["Een andere maat", "Een ander product", "Mijn geld terug"],
            expectedValue: "Mijn geld terug",
            expectedHintRu: "По условию вы хотите вернуть деньги — выберите «Mijn geld terug».",
            expectedHintEn: "According to the prompt you want your money back — select 'Mijn geld terug'."
          },
          {
            id: "probleem",
            labelNl: "Wat heeft u gekocht en wat is het probleem?",
            labelRu: "Что вы купили и в чём проблема?",
            labelEn: "What did you buy and what is the problem?",
            kind: "textarea",
            validator: "open",
            minSentences: 1,
            printSize: "sm",
            placeholder: "Schrijf uw antwoord in het Nederlands..."
          },
          {
            id: "retour",
            labelNl: "Hoe en wanneer krijgen wij het product van u?",
            labelRu: "Как и когда мы получим от вас товар?",
            labelEn: "How and when will we receive the product from you?",
            kind: "textarea",
            validator: "open",
            minSentences: 1,
            printSize: "sm",
            placeholder: "Schrijf uw antwoord in het Nederlands..."
          }
        ],
        aiCriteriaNote: "Return form for an online shop (Formulier, max 7 pts). The pictures show (1) an opened parcel with a blue knitted sweater and (2) a man wearing the same sweater, which is clearly too small for him, with a size label 'S'. Check that personal details use plausible fictional Dutch formatting, that the payment method is filled in (short answers without a verb are fine there), that the chosen wish is 'Mijn geld terug', that the first open field names the sweater (trui) and says it is too small / does not fit, and that the second open field says both HOW (send back / bring to the post) and WHEN the product will be returned, in full A2 sentences. The sweater is not damaged.",
        bulletChecks: [
          {
            fieldId: "wens",
            labelRu: "Выбрано «Mijn geld terug»",
            labelEn: "Selected 'Mijn geld terug'",
            regex: "geld\\s+terug"
          },
          {
            fieldId: "probleem",
            labelRu: "Назван товар с картинки (trui) и проблема: мал / не подходит (te klein / past niet)",
            labelEn: "Names the item in the picture (trui) and the problem: too small / does not fit (te klein / past niet)",
            allRegex: [
              "\\b(trui|truien|truitje|sweater|pullover|vest)\\b",
              "^(?![\\s\\S]*\\bniet\\s+te\\s+klein\\b)[\\s\\S]*(?:\\bte\\s+klein\\w*\\b|\\bkleiner\\b|\\bkleine\\s+maat\\b|\\b(?:is|zit)\\s+(?:(?:mij|me|voor|heel|erg|echt|zo)\\s+){0,3}klein\\b|\\bniet\\s+groot\\s+genoeg\\b|\\bte\\s+(?:kort|strak|smal)\\b|\\bpas(?:t|sen)?\\b[^.!?]{0,25}\\bniet\\b|\\bniet\\b[^.!?]{0,15}\\bpas(?:t|sen)\\b|\\bverkeerde\\s+maat\\b|\\b(?:grotere|andere)\\s+maat\\b|\\bmaat\\b[^.!?]{0,20}\\b(?:niet|fout|verkeerd)\\b|\\bmaat\\b[^.!?]{0,15}(?<!['’])\\b(?:xs|s)\\b[\\s\\S]{0,60}\\b(?:m|l|xl|xxl)\\b|\\bmaat\\s+(?:m|l|xl|xxl)\\b[\\s\\S]{0,60}(?<!['’])\\b(?:xs|s)\\b)"
            ]
          },
          {
            fieldId: "retour",
            labelRu: "Сказано, как И когда вы вернёте товар (terugsturen / naar de post + день)",
            labelEn: "States how AND when you will return the product (terugsturen / naar de post + day)",
            allRegex: [
              "(?:^|[.!?,\\n]|\\bmaar\\b)(?![^.!?,\\n]*\\bniet\\s+(?:terug|op|in|naar)\\w*)[^.!?,\\n]*\\b(?:(?<!\\bgeld\\s)terug\\w*|stuur\\w*|sturen|opstu\\w*|opgestuurd|verstu\\w*|verzend\\w*|breng\\w*|post|postkantoor|postnl|ophalen|lever\\w*|inlever\\w*|afge\\w*|geef\\b[^.!?,\\n]*\\baf|\\w*pakketpunt|dhl|dpd)\\b",
              "\\b((?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\\w*|morgen\\w*|overmorgen|vandaag|vanmiddag|vanavond|vanochtend|vanmorgen|weekend|week|direct|meteen|binnen|over\\s+(?:een|twee|drie|\\d+)\\s+dagen?|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\\b|\\b\\d{1,2}[./-](?:0?[1-9]|1[0-2])\\b(?!\\s*uur)"
            ]
          }
        ],
        modelAnswerNl: "Hoe betaald: Met mijn creditcard\nWat wilt u: Mijn geld terug\nProbleem: Ik heb een blauwe trui gekocht. De trui past niet, want hij is te klein.\nHoe en wanneer: Ik stuur het pakket morgen terug. Ik breng het naar de post.",
        modelAnswerRu: "Как оплатили: Моей кредитной картой\nЧего вы хотите: Mijn geld terug (вернуть деньги)\nПроблема: Я купил(а) синий свитер. Свитер не подходит, потому что он слишком маленький.\nКак и когда: Я отправлю посылку обратно завтра. Я отнесу её на почту.",
        modelAnswerEn: "How paid: With my credit card\nWhat you want: Mijn geld terug (my money back)\nProblem: I bought a blue sweater. The sweater does not fit because it is too small.\nHow and when: I will send the parcel back tomorrow. I will take it to the post office."
      },
      {
        id: "e15_t3",
        type: "wijkkrant",
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Een dier",
        titleRu: "Заметка в районную газету: животное",
        titleEn: "Wijkkrant article: an animal",
        contextNl: "U krijgt elke week een wijkkrant. U schrijft voor de wijkkrant over een dier. Dat kan uw eigen dier zijn of het dier van iemand anders.",
        contextRu: "Каждую неделю вы получаете районную газету (wijkkrant). Вы пишете в газету о животном. Это может быть ваше животное или чужое.",
        contextEn: "You receive a neighborhood newspaper every week. You write for the wijkkrant about an animal. It can be your own animal or someone else's.",
        optionalPrompts: true,
        bulletsNl: [
          "Welk dier is het en van wie is het?",
          "Hoe ziet het dier eruit en hoe is zijn karakter?",
          "Wat heeft het dier elke dag nodig?"
        ],
        bulletsRu: [
          "Какое это животное и чьё оно?",
          "Как оно выглядит и какой у него характер?",
          "Что ему нужно каждый день?"
        ],
        bulletsEn: [
          "Which animal is it and whose is it?",
          "What does the animal look like and what is its character?",
          "What does the animal need every day?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over een dier:",
        minSentences: 3,
        explicitMinSentences: 3,
        aiCriteriaNote: "Wijkkrant text with optional Denk aan guiding ideas: do NOT penalize skipping individual Denk aan bullets as long as the candidate writes at least 3 full Dutch sentences about an animal. Any animal is valid (own pet, someone else's pet, a farm or wild animal), and so is writing that they have no pet but like a certain animal.",
        bulletChecks: [
          {
            labelRu: "Раскрыта тема заметки: животное (любое, своё или чужое)",
            labelEn: "Covers the article theme: an animal (any, your own or someone else's)",
            regex: "\\b(dier|dieren|diertje|huisdier\\w*|hond\\w*|puppy\\w*|kat|katten|kater|katje|poes\\w*|poezen|kitten\\w*|vis|vissen|goudvis\\w*|vogel\\w*|papegaai\\w*|parkiet\\w*|kanarie\\w*|konijn\\w*|hamster\\w*|cavia\\w*|paard\\w*|pony\\w*|koe|koeien|schaap|schapen|geit\\w*|kip|kippen|schildpad\\w*|muis|muizen|rat|ratten|eend\\w*|aap|apen|olifant\\w*|tijger\\w*|leeuw\\w*|slang\\w*|varken\\w*|egel\\w*|ezel\\w*|hagedis\\w*)\\b"
          }
        ],
        modelAnswerNl: "Mijn buurman heeft een hond. De hond heet Max en is bruin.\nMax is lief en vrolijk. Soms is hij ook grappig.\nMijn buurman laat hem elke dag drie keer uit.",
        modelAnswerRu: "У моего соседа есть собака. Собаку зовут Макс, она коричневая.\nМакс ласковый и весёлый. Иногда он ещё и забавный.\nМой сосед выгуливает его три раза в день.",
        modelAnswerEn: "My neighbor has a dog. The dog is called Max and is brown.\nMax is sweet and cheerful. Sometimes he is also funny.\nMy neighbor walks him three times a day."
      },
      {
        id: "e15_t4",
        type: "advert",
        advertOnline: true,
        tone: "neutral",
        maxPoints: 10,
        titleNl: "Te koop",
        titleRu: "Объявление в интернете: продаю мебель (по картинке)",
        titleEn: "Online ad: selling furniture (from a picture)",
        contextNl: "U heeft nieuwe meubels gekocht. Het oude meubel op het plaatje heeft u niet meer nodig. U zet een advertentie op internet.",
        contextRu: "Вы купили новую мебель. Старый предмет мебели на картинке вам больше не нужен. Вы размещаете объявление в интернете.",
        contextEn: "You have bought new furniture. You no longer need the old piece of furniture in the picture. You place an advertisement online.",
        pictures: ["wooden_wardrobe"],
        bulletsNl: [
          "Schrijf wat er te koop is en waarom.",
          "Schrijf hoe het meubel eruitziet. Kijk naar het plaatje.",
          "Schrijf wat de prijs is en hoe mensen contact met u kunnen opnemen. Bedenk zelf een telefoonnummer of e-mailadres."
        ],
        bulletsRu: [
          "Напишите, что продаётся и почему.",
          "Напишите, как выглядит эта мебель. Посмотрите на картинку.",
          "Напишите цену и как с вами связаться. Придумайте номер телефона или e-mail."
        ],
        bulletsEn: [
          "Write what is for sale and why.",
          "Write what the piece of furniture looks like. Look at the picture.",
          "Write the price and how people can contact you. Make up a phone number or email address."
        ],
        instructionNl: "Schrijf de advertentie. Schrijf in hele zinnen.",
        leadInNl: "Te koop",
        minSentences: 3,
        aiCriteriaNote: "Online for-sale advertisement (Advertentie): do NOT require an email greeting, closing, or formal signature. The picture shows an old but intact brown wooden wardrobe (kast) with two doors and one drawer, 200 cm high, 120 cm wide, price tag € 60. Check all 3 required points: (1) says that the wardrobe is for sale and why, (2) describes it with at least one correct detail from the picture (material, colour, size, doors), and (3) states the price (60 euro) and how to get in touch with a fictional phone number or email address. Accept both 'u' and 'je' if used consistently.",
        bulletChecks: [
          {
            labelRu: "Указано, что продаётся (kast) И почему (want / nieuwe kast / niet meer nodig)",
            labelEn: "States what is for sale (kast) AND why (want / nieuwe kast / niet meer nodig)",
            allRegex: [
              "\\b(\\w*kast|\\w*kasten|garderobe\\w*|meubel\\w*)\\b",
              "\\b(?:want|omdat)\\b(?![^.!?]*\\bzwaar\\b)|\\b(?:verkoop|verkopen|te\\s+koop|weg|kwijt)\\b[^.!?]*\\b(?:want|omdat)\\b|\\b(?:dus|daarom)\\b[^.!?]*\\b(?:verkoop|verkopen|te\\s+koop|weg|kwijt)\\b|\\b(?:verhuis\\w*|verhuiz\\w*|niet\\s+(?:meer\\s+)?nodig|geen\\s+(?:plaats|plek|ruimte)|nieuwe\\s+(?:kast|meubel\\w*|woning)|nieuw\\s+(?:huis|meubel)|te\\s+(?:groot|klein)|past\\s+(?:er\\s+)?niet)\\b|\\bnieuwe?\\b[^.!?]{0,25}\\b(?:gekocht|besteld)\\b|\\b(?:heb|koop|kocht)\\b[^.!?]{0,15}\\been\\s+nieuwe\\b"
            ]
          },
          {
            labelRu: "Описание по картинке: материал, цвет, размер или дверцы (van hout / bruin / 120 cm breed)",
            labelEn: "Describes it from the picture: material, colour, size, or doors (van hout / bruin / 120 cm breed)",
            regex: "\\b(hout|houten|eiken|bruin|bruine|breed|brede|hoog|hoge|zwaar|zware|groot|grote|deur|deuren|deurtjes|la|laatje|lade|lades|laden)\\b|\\d\\s*(?:cm|centimeter|meter|m)\\b"
          },
          {
            labelRu: "Указана цена с картинки (60 euro) и вымышленный телефон или e-mail",
            labelEn: "States the price from the picture (60 euro) and a fictional phone number or email address",
            allRegex: [
              "€\\s*60(?!\\d)|(?:^|[^\\d])60(?:[.,]00)?\\s*(?:€|euro\\b|,-)|\\bzestig\\s+euro\\b",
              "(?:\\b0\\d[\\d\\s-]{7,11}\\d\\b|\\+31[\\d\\s-]{8,12}|[^\\s@]+@[^\\s@]+\\.[^\\s@]+)"
            ]
          }
        ],
        modelAnswerNl: "Ik wil mijn kast verkopen, want ik heb een nieuwe kast gekocht.\nDe kast is van hout. Hij is 120 cm breed en 200 cm hoog. De kast is zwaar, dus kom met twee personen.\nDe prijs is 60 euro. U kunt mij bellen op 06-12345678.",
        modelAnswerRu: "Я хочу продать свой шкаф, потому что купил(а) новый.\nШкаф деревянный. Его ширина 120 см, высота 200 см. Шкаф тяжёлый, поэтому приходите вдвоём.\nЦена 60 евро. Вы можете позвонить мне по номеру 06-12345678.",
        modelAnswerEn: "I want to sell my wardrobe because I have bought a new one.\nThe wardrobe is made of wood. It is 120 cm wide and 200 cm high. The wardrobe is heavy, so come with two people.\nThe price is 60 euros. You can call me on 06-12345678."
      }
    ]
  }
];

// Schrijven A2 Practice Specification & Direct Links to the 3 Official DUO PDFs on inburgeren.nl
window.SCHRIJVEN_DUO_SPEC = {
  durationMinutes: 40,
  tasksPerExam: 4,
  passRatio: 0.65, // Trainer study target (~65% of max points; DUO does not publish exact cut scores)
  officialPdfs: [
    { label: "Oefenexamen Schrijven A2 — №1 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #1 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-1.pdf" },
    { label: "Oefenexamen Schrijven A2 — №2 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #2 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-2.pdf" },
    { label: "Oefenexamen Schrijven A2 — №3 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #3 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-3.pdf" }
  ]
};
