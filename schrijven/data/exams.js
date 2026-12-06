// 8 Complete Authentic DUO Schrijven A2 Practice Exams (32 Original Tasks)
// Each exam matches the official DUO structure: 40 minutes, 4 tasks (1 Formulier [7 pts] + 3 Texts [10 pts each] = 37 max pts)
window.SCHRIJVEN_EXAMS = [
  // ==================== PROEFEXAMEN 1 ====================
  {
    id: 1,
    title: "Proefexamen 1 — Dagelijks leven & Wonen",
    subtitleRu: "Перенос приёма у врача, любимая еда (Wijkkrant), формуляр ремонта по фото, записка соседке по 3 картинкам.",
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
          "Напишите причину, почему завтра не можете прийти (придумайте сами).",
          "Предложите новый день и время."
        ],
        bulletsEn: [
          "Write that you want to reschedule the appointment.",
          "Explain why you cannot come tomorrow (make up a reason yourself).",
          "Propose a new day and time."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "praktijk@tandartsdevries.nl",
          subject: "Afspraak verzetten",
          salutation: "Beste mevrouw De Vries,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указан перенос встречи (afspraak verzetten / nieuwe afspraak)", labelEn: "Mentions rescheduling the appointment (afspraak verzetten / nieuwe afspraak)", regex: "afspraak|verzet|verplaats|andere\\s+dag|nieuwe\\s+afspraak|niet\\s+komen" },
          { labelRu: "Названа причина (want / omdat / ziek / werk / kind / auto)", labelEn: "Gives a reason (want / omdat / ziek / werk / kind / auto)", regex: "want|omdat|ziek|werk|koorts|kind|moet|file|familie|probleem|helaas" },
          { labelRu: "Предложен новый день/время (maandag..vrijdag / uur / datum)", labelEn: "Proposes a new day/time (maandag..vrijdag / uur / datum)", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|volgende\\s+week|uur|\\d{1,2}[\\.:]\\d{2}|\\d{1,2}\\s+(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)" }
        ],
        modelAnswerNl: "Ik heb morgen om 10.00 uur een afspraak bij u, maar ik wil deze afspraak graag verzetten. Ik kan morgen helaas niet komen, want ik moet werken. Kan ik volgende week dinsdag om 14.00 uur komen? Ik hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "У меня завтра в 10:00 приём у Вас, но я хотел(а) бы перенести эту встречу. Я, к сожалению, не могу завтра прийти, потому что мне нужно работать. Могу ли я прийти на следующей неделе во вторник в 14:00? Буду рад(а) Вашему ответу. [Ваше имя]",
        modelAnswerEn: "I have an appointment with you tomorrow at 10:00, but I would like to reschedule this appointment. Unfortunately, I cannot come tomorrow because I have to work. Can I come next Tuesday at 14:00? I look forward to hearing from you.\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Названо любимое блюдо (eet / kook / lekker / favoriet)", labelEn: "Names favorite dish (eet / kook / lekker / favoriet)", regex: "eet|eten|kook|koken|gerecht|soep|pasta|rijst|kip|vis|pizza|brood|groente|salade|vlees|stamppot|pannenkoek|favoriet" },
          { labelRu: "Указано, с кем едите (met mijn familie/gezin/vrienden/man/vrouw/kinderen)", labelEn: "States who you eat with (met mijn familie/gezin/vrienden/man/vrouw/kinderen)", regex: "met\\s+mijn|familie|gezin|vriend|man|vrouw|kinderen|samen|alleen|partner|moeder|vader" },
          { labelRu: "Объяснено, почему нравится (want / omdat / gezond / lekker / gezellig)", labelEn: "Explains why you like it (want / omdat / gezond / lekker / gezellig)", regex: "want|omdat|lekker|gezond|warm|zoet|kruidig|gezellig|vers|makkelijk|vind" }
        ],
        modelAnswerNl: "Ik eet het liefst zelfgemaakte kippensoep met vers brood. Ik eet dit vaak op zondag samen met mijn gezin en mijn ouders. Ik vind dit eten heel lekker, want het is warm, gezond en gezellig om samen te eten.",
        modelAnswerRu: "Больше всего я люблю домашний куриный суп со свежим хлебом. Я часто ем это в воскресенье вместе с семьёй и родителями. Мне очень нравится эта еда, потому что она тёплая, полезная и приятно есть вместе.",
        modelAnswerEn: "My favorite food to eat is homemade chicken soup with fresh bread. I often eat it on Sundays together with my family and my parents. I really like this food because it is warm, healthy, and cozy to eat together."
      },
      {
        id: "e1_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Reparatieformulier woningcorporatie",
        titleRu: "Бланк заявки на ремонт (по 2 фото)",
        titleEn: "Housing association repair form (from 2 photos)",
        contextNl: "In uw huurwoning zijn twee dingen kapot. Op de plaatjes ziet u wat er kapot is. U vult het reparatieformulier van uw woningcorporatie in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "В вашей съёмной квартире сломались две вещи. На картинках показано, что именно. Заполните бланк заявки в жилищную корпорацию (часть данных придумайте сами).",
        contextEn: "Two things are broken in your rental home. The pictures show what is broken. Fill out your housing association's repair form (make up some details yourself).",
        pictures: ["leaking_tap", "broken_window"],
        instructionNl: "Vul het formulier volledig in. Kijk goed naar de plaatjes.",
        formTitleNl: "Reparatieformulier WoonSter",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres (straat + huisnummer)", labelRu: "Адрес (улица и номер дома)", labelEn: "Address (street + house number)", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс (4 цифры + 2 буквы)", labelEn: "Postal code (4 digits + 2 letters)", kind: "text", placeholder: "", validator: "postcode" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "problemen", labelNl: "Wat is er kapot in uw woning? (Kijk naar de twee plaatjes)", labelRu: "Что сломано в квартире? (Смотрите на 2 картинки)", labelEn: "What is broken in your home? (Look at the 2 pictures)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "wanneer", labelNl: "Wanneer bent u thuis voor de monteur?", labelRu: "Когда вы дома для мастера?", labelEn: "When are you home for the repair technician?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Описана 1-я картинка: кран течёт (kraan lekt / kapot)", labelEn: "Describes picture 1: leaking tap (kraan lekt / kapot)", regex: "kraan|lekt|water|keuken|druppelt" },
          { labelRu: "Описана 2-я картинка: разбитое окно (raam / glas kapot)", labelEn: "Describes picture 2: broken window (raam / glas kapot)", regex: "raam|glas|kapot|gebroken|stuk|barst" },
          { labelRu: "Указано время, когда вы дома для мастера", labelEn: "States when you are home for the technician", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|ochtend|middag|uur|thuis|morgen|week" }
        ],
        modelAnswerNl: "Wat is er kapot: De kraan in de keuken lekt veel water. Ook is er een raam in de woonkamer kapot.\nWanneer thuis: Ik ben op dinsdag en donderdag de hele ochtend thuis, tussen 09.00 en 12.00 uur.",
        modelAnswerRu: "Что сломано: Кран на кухне сильно течёт. Также разбито окно в гостиной.\nКогда дома: Я дома во вторник и четверг всё утро, с 09:00 до 12:00.",
        modelAnswerEn: "What is broken: The tap in the kitchen is leaking a lot of water. Also, a window in the living room is broken.\nWhen at home: I am home all morning on Tuesday and Thursday, between 09:00 and 12:00."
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
          "Vertel welke drie dingen Sanne moet doen (kijk naar de plaatjes).",
          "Schrijf in hele zinnen."
        ],
        bulletsRu: [
          "Напишите, какие 3 дела нужно сделать Санне (смотрите на картинки).",
          "Пишите полными предложениями."
        ],
        bulletsEn: [
          "Tell Sanne which three things she needs to do (look at the pictures).",
          "Write in complete sentences."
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
        modelAnswerNl: "Bedankt dat je op mijn huis wilt passen! Kun je de planten in de woonkamer water geven? Wil je ook elke dag mijn kat eten geven? En kun je de post uit de brievenbus halen?\n\n[Uw naam]",
        modelAnswerRu: "Спасибо, что готова присмотреть за домом! Можешь полить растения в гостиной? Покорми, пожалуйста, каждый день мою кошку. И можешь забирать почту из почтового ящика? [Ваше имя]",
        modelAnswerEn: "Thank you for looking after my house! Could you water the plants in the living room? Would you also feed my cat every day? And could you collect the mail from the mailbox?\n\n[Your name]"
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
          "Schrijf wat uw kind heeft (bedenk zelf wat).",
          "Schrijf wanneer uw kind waarschijnlijk weer op school komt."
        ],
        bulletsRu: [
          "Напишите, что ребёнок сегодня болен и не придёт в школу.",
          "Напишите, какие симптомы / что болит (придумайте сами).",
          "Напишите, когда ребёнок предположительно снова придёт в школу."
        ],
        bulletsEn: [
          "Write that your child is sick today and will not come to school.",
          "Write what symptoms your child has (make something up yourself).",
          "Write when your child will probably return to school."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "m.vandijk@basisschoolzon.nl",
          subject: "Ziekmelding vandaag",
          salutation: "Beste juf Van Dijk,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано, что ребёнок болен и не придёт (ziek / niet naar school)", labelEn: "States child is sick and won't attend (ziek / niet naar school)", regex: "ziek|niet\\s+(naar\\s+school|op\\s+school|komen)" },
          { labelRu: "Указаны симптомы (koorts / griep / buikpijn / hoesten / hoofdpijn)", labelEn: "Mentions symptoms (koorts / griep / buikpijn / hoesten / hoofdpijn)", regex: "koorts|griep|buikpijn|hoofdpijn|keelpijn|hoest|verkouden|overgeven|pijn" },
          { labelRu: "Указано, когда вернётся (morgen / donderdag / maandag / over twee dagen)", labelEn: "States expected return date (morgen / donderdag / maandag / over twee dagen)", regex: "morgen|overmorgen|maandag|dinsdag|woensdag|donderdag|vrijdag|week|dagen|weer\\s+(naar\\s+school|komen|beter)" }
        ],
        modelAnswerNl: "Mijn zoon Adam is vandaag ziek en kan helaas niet naar school komen. Hij heeft hoge koorts en keelpijn. Ik denk dat hij donderdag weer naar school kan komen. Ik laat het u weten als hij langer ziek blijft.\n\n[Uw naam]",
        modelAnswerRu: "Мой сын Адам сегодня болен и, к сожалению, не может прийти в школу. У него высокая температура и боль в горле. Думаю, в четверг он снова сможет прийти в школу. Я сообщу Вам, если он останется болен дольше. [Ваше имя]",
        modelAnswerEn: "My son Adam is sick today and unfortunately cannot come to school. He has a high fever and a sore throat. I think he will be able to return to school on Thursday. I will let you know if he stays sick longer.\n\n[Your name]"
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
          "Welke sport of beweging doet u graag?",
          "Wanneer en waar doet u dit?",
          "Met wie doet u dit?"
        ],
        bulletsRu: [
          "Каким спортом или движением вы любите заниматься?",
          "Когда и где вы это делаете?",
          "С кем вы этим занимаетесь?"
        ],
        bulletsEn: [
          "What sport or exercise do you enjoy?",
          "When and where do you do it?",
          "Who do you do it with?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over sporten en bewegen:",
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Назван вид спорта/активности (fietsen / wandelen / zwemmen / voetbal / sportschool)", labelEn: "Names a sport/activity (fietsen / wandelen / zwemmen / voetbal / sportschool)", regex: "fiets|wandel|loop|hardloop|zwem|voetbal|tennis|yoga|sport|dans|gym|fitness" },
          { labelRu: "Указано когда и где (park / zwembad / sportschool / week / avond / weekend)", labelEn: "States when and where (park / zwembad / sportschool / week / avond / weekend)", regex: "park|zwembad|sportschool|buiten|club|veld|bos|strand|week|avond|ochtend|weekend|zaterdag|zondag|maandag|dinsdag|woensdag|donderdag|vrijdag" },
          { labelRu: "Указано с кем (alleen / vriend / buur / gezin / collega / groep)", labelEn: "States who with (alleen / vriend / buur / gezin / collega / groep)", regex: "alleen|met\\s+|vriend|buur|familie|gezin|collega|groep|team|man|vrouw|kinderen" }
        ],
        modelAnswerNl: "Ik vind wandelen en fietsen heel leuk. Ik fiets twee keer per week door het park bij mij in de buurt. Meestal doe ik dat op zaterdagochtend samen met mijn buurman. Het is gezond en gezellig.",
        modelAnswerRu: "Мне очень нравятся прогулки и езда на велосипеде. Я катаюсь два раза в неделю по парку рядом с домом. Обычно я делаю это в субботу утром вместе с соседом. Это полезно и приятно.",
        modelAnswerEn: "I really enjoy walking and cycling. I cycle twice a week through the park near my home. I usually do that on Saturday mornings together with my neighbor. It is healthy and fun."
      },
      {
        id: "e2_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Formulier Verloren Voorwerpen (NS)",
        titleRu: "Бланк о потерянных вещах в поезде (по 2 фото)",
        titleEn: "Lost Property Form (NS train, from 2 photos)",
        contextNl: "U reisde gisteren met de trein naar Amsterdam. U bent twee dingen vergeten in de trein. Kijk naar de plaatjes en vul het formulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Вчера вы ехали поездом в Амстердам и забыли в поезде две вещи. Посмотрите на картинки и заполните бланк утери.",
        contextEn: "Yesterday you traveled by train to Amsterdam and left two items on the train. Look at the pictures and fill out the lost property form (make up some details yourself).",
        pictures: ["red_backpack", "black_phone"],
        instructionNl: "Vul het formulier in. Kijk naar de plaatjes.",
        formTitleNl: "Formulier Verloren Voorwerpen",
        formFields: [
          { id: "wat", labelNl: "Welke twee dingen bent u verloren? (Kijk naar de plaatjes)", labelRu: "Какие две вещи вы потеряли? (Смотрите на картинки)", labelEn: "Which two items did you lose? (Look at the pictures)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "uiterlijk", labelNl: "Hoe zien de spullen eruit? (kleur / vorm)", labelRu: "Как выглядят вещи? (цвет / вид)", labelEn: "What do the items look like? (color / shape)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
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
        modelAnswerNl: "Welke spullen: Ik ben mijn rugzak en mijn telefoon verloren.\nHoe zien ze eruit: De rugzak is rood en heeft een klein voorvak. De telefoon is zwart.\nWaar en wanneer: Ik ben ze gisteren rond 17.30 uur vergeten in de trein naar Amsterdam.",
        modelAnswerRu: "Какие вещи: Я потерял(а) рюкзак и телефон.\nКак выглядят: Рюкзак красный с небольшим передним карманом. Телефон чёрный.\nГде и когда: Я забыл(а) их вчера около 17:30 в поезде в Амстердам.",
        modelAnswerEn: "Which items: I lost my backpack and my phone.\nWhat they look like: The backpack is red and has a small front pocket. The phone is black.\nWhere and when: I left them yesterday around 17:30 on the train to Amsterdam."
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
          "Schrijf wat u terug kunt doen voor Bas (bijvoorbeeld een andere dag extra werken)."
        ],
        bulletsRu: [
          "Напишите, о чём просите Баса.",
          "Напишите причину, почему нужно уйти раньше (придумайте сами).",
          "Напишите, как вы можете отблагодарить / отработать за него в другой день."
        ],
        bulletsEn: [
          "Write what you want to ask Bas.",
          "Explain why you want to leave early (make up a reason yourself).",
          "Write what you can do for Bas in return (for example, work extra hours on another day)."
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
        modelAnswerNl: "Kun je mij donderdag helpen? Ik wil graag om 15.00 uur eerder naar huis gaan, want ik heb een oudergesprek op de school van mijn dochter. Kun jij de laatste twee uur voor mij werken? Dan kan ik zaterdag twee uur extra voor jou werken.\n\n[Uw naam]",
        modelAnswerRu: "Можешь помочь мне в четверг? Я хотел(а) бы уйти пораньше в 15:00, потому что у меня родительское собрание в школе дочери. Сможешь отработать за меня последние два часа? Тогда в субботу я смогу поработать два лишних часа за тебя. [Ваше имя]",
        modelAnswerEn: "Can you help me on Thursday? I would like to leave early at 15:00 because I have a parent-teacher meeting at my daughter's school. Could you work the last two hours for me? Then I can work two extra hours for you on Saturday.\n\n[Your name]"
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
          "Schrijf waarom u goed bent voor dit werk (ervaring of eigenschappen).",
          "Schrijf op welke dagen u kunt werken."
        ],
        bulletsRu: [
          "Напишите, что хотите податься на вакансию в пекарне.",
          "Напишите, почему вы подходите для этой работы (опыт или качества).",
          "Напишите, в какие дни вы можете работать."
        ],
        bulletsEn: [
          "Write that you want to apply for the job at the bakery.",
          "Write why you are a good fit for this job (experience or qualities).",
          "Write which days you are available to work."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "info@bakkerijdezon.nl",
          subject: "Sollicitatie medewerker bakkerij",
          salutation: "Beste meneer Smit,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указан отклик на вакансию в пекарне (vacature / solliciteren / bakkerij)", labelEn: "Mentions applying for the bakery vacancy (vacature / solliciteren / bakkerij)", regex: "vacature|sollicit|bakkerij|baan|werk" },
          { labelRu: "Указан опыт или качества (ervaring / vriendelijk / hard / winkel / klant / vroeg)", labelEn: "Mentions experience or qualities (ervaring / vriendelijk / hard / winkel / klant / vroeg)", regex: "ervaring|gewerkt|vriendelijk|hard|klant|snel|netjes|vroeg|leuk|graag|goed" },
          { labelRu: "Указаны доступные дни (maandag..zaterdag / elke dag / dagen)", labelEn: "Lists available days (maandag..zaterdag / elke dag / dagen)", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|elke\\s+dag|dagen|beschikbaar|uur" }
        ],
        modelAnswerNl: "Ik zag uw vacature en ik wil graag solliciteren op de baan bij bakkerij De Zon. Ik heb twee jaar ervaring in een winkel en ik ben heel vriendelijk voor klanten. Ik kan werken op maandag, dinsdag, donderdag en zaterdag. Ik kom graag langs voor een gesprek.\n\n[Uw naam]",
        modelAnswerRu: "Я увидел(а) Вашу вакансию и хотел(а) бы откликнуться на работу в пекарне De Zon. У меня два года опыта работы в магазине, и я очень дружелюбен/дружелюбна с клиентами. Я могу работать в понедельник, вторник, четверг и субботу. Буду рад(а) прийти на собеседование. [Ваше имя]",
        modelAnswerEn: "I saw your job vacancy and would like to apply for the position at De Zon bakery. I have two years of experience in a store and I am very friendly with customers. I can work on Monday, Tuesday, Thursday, and Saturday. I would be happy to come in for an interview.\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано место отпуска (vakantie / geweest / naar / in ...)", labelEn: "Mentions vacation destination (vakantie / geweest / naar / in ...)", regex: "vakantie|geweest|naar|zee|strand|bergen|spanje|italië|frankrijk|duitsland|texel|zeeland|stad|land" },
          { labelRu: "Указано с кем были (met mijn gezin/familie/vrienden/partner)", labelEn: "States who you went with (met mijn gezin/familie/vrienden/partner)", regex: "met\\s+|gezin|familie|vriend|man|vrouw|partner|kinderen|alleen|samen" },
          { labelRu: "Указано, что делали (gezwommen / gewandeld / gegeten / gefietst / bezocht)", labelEn: "Describes what you did there (gezwommen / gewandeld / gegeten / gefietst / bezocht)", regex: "zwom|gezwommen|wandel|gefiets|fietst|gegeten|eten|bezocht|gekeken|gespeeld|gedaan|zon|museum" }
        ],
        modelAnswerNl: "Vorig jaar ben ik op vakantie geweest op het eiland Texel. Ik was daar één week samen met mijn vrouw en onze twee kinderen. Wij hebben veel gefietst, op het strand gewandeld en lekker gegeten. Het was een fijne vakantie.",
        modelAnswerRu: "В прошлом году я был(а) в отпуске на острове Тексел. Я провёл(а) там одну неделю вместе с женой и двумя детьми. Мы много катались на велосипедах, гуляли по пляжу и вкусно ели. Это был прекрасный отпуск.",
        modelAnswerEn: "Last year I went on vacation to the island of Texel. I stayed there for one week together with my wife and our two children. We cycled a lot, walked on the beach, and ate delicious food. It was a wonderful vacation."
      },
      {
        id: "e3_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Meldingsformulier Gemeente (Problemen in de straat)",
        titleRu: "Заявление в муниципалитет о проблемах на улице (по 2 фото)",
        titleEn: "Municipal Report Form: Street problems (from 2 photos)",
        contextNl: "In uw straat zijn twee problemen. Op de plaatjes ziet u wat er aan de hand is. U meldt dit bij de gemeente met dit formulier. Sommige gegevens moet u zelf bedenken.",
        contextRu: "На вашей улице две проблемы — они показаны на картинках. Сообщите об этом в муниципалитет с помощью этого бланка.",
        contextEn: "There are two problems on your street, as shown in the pictures. Report them to the municipality using this form (make up some details yourself).",
        pictures: ["broken_lamp", "street_trash"],
        instructionNl: "Vul het meldingsformulier in. Kijk naar de twee plaatjes.",
        formTitleNl: "Meldingsformulier Openbare Ruimte — Gemeente",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam", labelRu: "Имя и фамилия", labelEn: "First and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres", labelRu: "Адрес", labelEn: "Address", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "woonplaats", labelNl: "Woonplaats", labelRu: "Город", labelEn: "City", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "email", labelNl: "E-mailadres", labelRu: "E-mail", labelEn: "Email address", kind: "text", placeholder: "", validator: "email" },
          { id: "straat", labelNl: "In welke straat zijn de problemen?", labelRu: "На какой улице проблемы?", labelEn: "Which street are the problems on?", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "problemen", labelNl: "Wat zijn de twee problemen? (Kijk naar de plaatjes)", labelRu: "Какие две проблемы на улице? (Смотрите на картинки)", labelEn: "What are the two problems? (Look at the pictures)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Картинка 1: не горит / сломан уличный фонарь (lantaarnpaal / lamp / licht kapot)", labelEn: "Picture 1: broken / out streetlight (lantaarnpaal / lamp / licht kapot)", regex: "lantaarn|lamp|licht|donker|kapot|werkt\\s+niet|doet\\s+het\\s+niet" },
          { labelRu: "Картинка 2: мусор / мешки рядом с контейнером (afval / vuilnis / zakken / bak)", labelEn: "Picture 2: trash / bags next to container (afval / vuilnis / zakken / bak)", regex: "afval|vuilnis|zak|container|bak|rommel|straat" }
        ],
        modelAnswerNl: "In welke straat: In de Parklaan, naast huisnummer 10.\nWat zijn de problemen: De lantaarnpaal doet het niet, dus het is 's avonds erg donker op straat. Ook liggen er veel vuilniszakken en afval naast de volle vuilnisbak.",
        modelAnswerRu: "На какой улице: На Parklaan, рядом с домом №10.\nКакие проблемы: Уличный фонарь не работает, поэтому вечером на улице очень темно. Также рядом с переполненным контейнером лежит много мешков с мусором.",
        modelAnswerEn: "Which street: On Parklaan, next to house number 10.\nWhat are the problems: The streetlight is not working, so it is very dark on the street in the evening. Also, there are many garbage bags and trash lying next to the full trash container."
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
          "Vertel welke drie dingen Tarik moet doen (kijk naar de plaatjes).",
          "Schrijf in hele zinnen."
        ],
        bulletsRu: [
          "Напишите 3 дела, которые должен сделать Тарик (смотрите на картинки).",
          "Пишите полными предложениями."
        ],
        bulletsEn: [
          "Tell Tarik which three things he needs to do (look at the pictures).",
          "Write in complete sentences."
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
        modelAnswerNl: "Ik ben nu klaar met werken. Kun je straks alle tafels goed schoonmaken? Wil je ook nog verse koffie zetten voor de laatste gasten? En vergeet niet om aan het einde de deur goed op slot te doen.\n\n[Uw naam]",
        modelAnswerRu: "Я закончил(а) работу. Можешь потом хорошо протереть все столы? Свари, пожалуйста, свежий кофе для последних гостей. И не забудь в конце хорошо закрыть дверь на ключ. [Ваше имя]",
        modelAnswerEn: "I am done with work now. Could you clean all the tables thoroughly later? Would you also make fresh coffee for the last guests? And don't forget to lock the door properly at the end.\n\n[Your name]"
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
        contextNl: "U heeft vorige week online een nieuwe stoel gekocht bij winkel MeubelDirect. Vandaag is de stoel bezorgd, maar er is een probleem (kijk naar het plaatje). U schrijft een e-mail naar de klantenservice.",
        contextRu: "На прошлой неделе вы купили стул онлайн в магазине MeubelDirect. Сегодня его доставили, но есть проблема (смотрите на картинку). Напишите письмо в службу поддержки.",
        contextEn: "Last week you bought a new chair online from MeubelDirect. Today the chair was delivered, but there is a problem (look at the picture). Write an email to customer service.",
        pictures: ["broken_chair"],
        bulletsNl: [
          "Schrijf wat u heeft gekocht en wanneer.",
          "Schrijf wat er mis is met de stoel (kijk naar het plaatje).",
          "Schrijf wat u van de winkel wilt (bijvoorbeeld een nieuwe stoel of uw geld terug)."
        ],
        bulletsRu: [
          "Напишите, что и когда вы купили.",
          "Напишите, что не так со стулом (смотрите на картинку).",
          "Напишите, чего вы хотите от магазина (новый стул или возврат денег)."
        ],
        bulletsEn: [
          "Write what you bought and when.",
          "Explain what is wrong with the chair (look at the picture).",
          "State what you want from the store (for example, a new chair or a refund)."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "klantenservice@meubeldirect.nl",
          subject: "Klacht over kapotte stoel",
          salutation: "Geachte heer/mevrouw,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано, что и когда купили (stoel gekocht / besteld / vorige week)", labelEn: "States what was bought and when (stoel gekocht / besteld / vorige week)", regex: "stoel|gekocht|besteld|vorige\\s+week|datum" },
          { labelRu: "Описана поломка (poot / kapot / gebroken / beschadigd)", labelEn: "Describes the damage (poot / kapot / gebroken / beschadigd)", regex: "kapot|gebroken|stuk|poot|beschadigd" },
          { labelRu: "Указано требование (nieuwe stoel / geld terug / ruilen)", labelEn: "States requested resolution (nieuwe stoel / geld terug / ruilen)", regex: "nieuwe\\s+stoel|geld\\s+terug|ruil|oplossing|omruil|terugstuur" }
        ],
        modelAnswerNl: "Vorige week heb ik online een bruine stoel bij u gekocht. Vandaag heb ik de stoel ontvangen, maar één poot van de stoel is gebroken. Ik kan er dus niet op zitten. Ik wil graag een nieuwe stoel ontvangen of mijn geld terugkrijgen.\n\n[Uw naam]",
        modelAnswerRu: "На прошлой неделе я купил(а) у Вас онлайн коричневый стул. Сегодня я получил(а) стул, но одна ножка сломана. Поэтому я не могу на нём сидеть. Я хотел(а) бы получить новый стул или вернуть свои деньги. [Ваше имя]",
        modelAnswerEn: "Last week I bought a brown chair from you online. Today I received the chair, but one leg of the chair is broken. Therefore I cannot sit on it. I would like to receive a new chair or get my money back.\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано, как давно живёте (woon ... jaar / maanden)", labelEn: "States how long you have lived there (woon ... jaar / maanden)", regex: "woon|jaar|maand|sinds" },
          { labelRu: "Указано, что нравится (fijn / leuk / rustig / park / winkels / buren)", labelEn: "States what you like (fijn / leuk / rustig / park / winkels / buren)", regex: "fijn|leuk|mooi|rustig|groen|park|winkel|school|buren|dichtbij|goed" },
          { labelRu: "Указано, что можно улучшить (beter / meer / minder / parkeer / speeltuin / afval)", labelEn: "States what could be improved (beter / meer / minder / parkeer / speeltuin / afval)", regex: "beter|meer|minder|jammer|speeltuin|parkeer|auto|afval|fietspad|bankje|schoon|veilig" }
        ],
        modelAnswerNl: "Ik woon nu twee jaar in deze buurt. Ik vind het hier heel fijn, want de buren zijn vriendelijk en er is een mooi park dichtbij. Ik vind alleen dat er meer speelplekken voor kleine kinderen kunnen komen.",
        modelAnswerRu: "Я живу в этом районе уже два года. Мне здесь очень нравится, потому что соседи дружелюбные, а рядом есть красивый парк. Единственное — было бы хорошо сделать больше игровых площадок для маленьких детей.",
        modelAnswerEn: "I have lived in this neighborhood for two years now. I really like it here because the neighbors are friendly and there is a nice park nearby. I just think there could be more playgrounds for small children."
      },
      {
        id: "e4_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Aanmeldformulier Taalcafé",
        titleRu: "Анкета записи в языковое кафе (Taalcafé)",
        titleEn: "Taalcafé Registration Form",
        contextNl: "U wilt elke week gratis Nederlands oefenen bij het Taalcafé in de bibliotheek. U vult het aanmeldformulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Вы хотите каждую неделю бесплатно практиковать нидерландский в Taalcafé при библиотеке. Заполните анкету.",
        contextEn: "You want to practice Dutch for free every week at the library's Taalcafé. Fill out the registration form (make up some details yourself).",
        instructionNl: "Vul het formulier volledig in.",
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
          { labelRu: "Выбрана группа (радиокнопка)", labelEn: "Group selected (radio button)", regex: "dinsdag|woensdag|vrijdag" },
          { labelRu: "Указана причина изучения языка", labelEn: "Gives reason for practicing Dutch", regex: "beter|sprek|werk|examen|buren|nederland|leren|contact|inburger" },
          { labelRu: "Указаны темы для разговора", labelEn: "Mentions conversation topics", regex: "werk|nieuws|leven|cultuur|eten|school|kinderen|hobby|sport|reizen|boek|wonen" }
        ],
        modelAnswerNl: "Groep: Woensdagavond 19.00 - 20.30 uur.\nWaarom oefenen: Ik wil beter Nederlands leren spreken voor mijn werk en voor mijn inburgeringsexamen.\nOnderwerpen: Ik praat graag over het dagelijks leven in Nederland, werk en koken.",
        modelAnswerRu: "Группа: Среда вечер 19:00–20:30.\nЗачем практиковать: Я хочу научиться лучше говорить по-нидерландски для работы и экзамена inburgering.\nТемы: Я люблю говорить о повседневной жизни в Нидерландах, работе и готовке.",
        modelAnswerEn: "Group: Wednesday evening 19:00 - 20:30.\nWhy practice: I want to learn to speak Dutch better for my work and for my civic integration exam.\nTopics: I like to talk about daily life in the Netherlands, work, and cooking."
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
          { labelRu: "Указаны день, время и адрес/улица", labelEn: "Gives day, time, and address/street", regex: "maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|uur|\\d{1,2}[\\.:]\\d{2}|straat|laan|weg|plein|thuis" },
          { labelRu: "Есть вопрос, сможет ли она прийти (kun je / laat weten / kom je)", labelEn: "Asks whether she can come (kun je / laat weten / kom je)", regex: "kun\\s+je|kunt\\s+komen|kom\\s+je|of\\s+je\\s+(komt|kunt)|laat\\s+(je\\s+)?(me|mij)?\\s*weten|hoor\\s+graag" }
        ],
        modelAnswerNl: "Volgende week ben ik jarig en ik wil je graag uitnodigen voor mijn feestje! Het feest is op zaterdag 18 mei vanaf 15.00 uur bij mij thuis, op de Bloemenlaan 12. Er is lekkere taart en koffie. Laat je mij weten of je kunt komen?\n\n[Uw naam]",
        modelAnswerRu: "На следующей неделе у меня день рождения, и я хочу пригласить тебя на праздник! Он будет в субботу 18 мая с 15:00 у меня дома, на Bloemenlaan 12. Будет вкусный торт и кофе. Напишешь мне, сможешь ли прийти? [Ваше имя]",
        modelAnswerEn: "It's my birthday next week and I would love to invite you to my party! The party is on Saturday, May 18 starting at 15:00 at my house, Bloemenlaan 12. There will be delicious cake and coffee. Will you let me know if you can come?\n\n[Your name]"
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
          "Напишите причину (придумайте сами).",
          "Принесите свои извинения (обязательный пункт!).",
          "Спросите, как вы сможете позже узнать, что обсуждалось."
        ],
        bulletsEn: [
          "Write that you cannot attend the meeting tomorrow.",
          "Give a reason why you cannot come (make up a reason yourself).",
          "Offer your apologies (mandatory point!).",
          "Ask how you can find out later what was discussed."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "m.bakker@bedrijf.nl",
          subject: "Werkoverleg morgen",
          salutation: "Beste mevrouw Bakker,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Указано, что не можете быть на собрании", labelEn: "States you cannot attend the meeting", regex: "overleg|vergadering|niet\\s+(komen|bij\\s+zijn|aanwezig)" },
          { labelRu: "Указана причина", labelEn: "Gives a reason", regex: "want|omdat|ziek|dokter|ziekenhuis|kind|auto|familie|tandarts|moet" },
          { labelRu: "Есть извинения (spijt / excuses / sorry)", labelEn: "Includes an apology (spijt / excuses / sorry)", regex: "spijt|excuses|excuus|sorry" },
          { labelRu: "Есть вопрос, как узнать итоги (besproken / verslag / horen / vertellen)", labelEn: "Asks how to learn what was discussed (besproken / verslag / horen / vertellen)", regex: "besproken|verslag|notulen|horen|vertel|weten|lezen|later" }
        ],
        modelAnswerNl: "Ik kan morgenochtend helaas niet bij het werkoverleg zijn. Mijn kind is ziek en ik moet naar de huisarts. Het spijt mij heel erg dat ik het overleg mis. Kunt u mij misschien het verslag sturen, zodat ik weet wat er is besproken?\n\n[Uw naam]",
        modelAnswerRu: "К сожалению, я не смогу присутствовать завтра утром на рабочем собрании. Мой ребёнок заболел, и мне нужно пойти к врачу. Мне очень жаль, что я пропускаю собрание. Не могли бы Вы прислать мне протокол, чтобы я знал(а), что обсуждалось? [Ваше имя]",
        modelAnswerEn: "Unfortunately, I cannot attend the work meeting tomorrow morning. My child is sick and I have to go to the doctor. I am very sorry to miss the meeting. Could you perhaps send me the minutes so I know what was discussed?\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Названо хобби (hobby / lezen / koken / schilderen / tuinieren / muziek / foto)", labelEn: "Names a hobby (hobby / lezen / koken / schilderen / tuinieren / muziek / foto)", regex: "hobby|lezen|lees|koken|kook|bakken|schilder|teken|tuin|muziek|foto|gitaar|piano|naaien|breien|sport|fietsen|wandelen" },
          { labelRu: "Указано когда занимаетесь (avond / weekend / week / vrije tijd / elke dag)", labelEn: "States when you do it (avond / weekend / week / vrije tijd / elke dag)", regex: "avond|weekend|week|vrije\\s+tijd|dag|zaterdag|zondag|ochtend|middag" },
          { labelRu: "Объяснено почему нравится (want / omdat / ontspannend / leuk / blij / creatief)", labelEn: "Explains why you enjoy it (want / omdat / ontspannend / leuk / blij / creatief)", regex: "want|omdat|leuk|fijn|ontspan|rust|blij|creatief|gezellig|mooi|vind" }
        ],
        modelAnswerNl: "Mijn grootste hobby is fotograferen. Ik doe dit meestal in het weekend als ik door de stad of het park wandel. Ik vind het heel leuk, want ik ben lekker buiten en ik maak mooie herinneringen.",
        modelAnswerRu: "Моё главное хобби — фотография. Я обычно занимаюсь этим на выходных, когда гуляю по городу или парку. Мне это очень нравится, потому что я бываю на свежем воздухе и сохраняю красивые воспоминания.",
        modelAnswerEn: "My biggest hobby is photography. I usually do this on the weekend when I walk through the city or the park. I really enjoy it because I get to be outdoors and capture lovely memories."
      },
      {
        id: "e5_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Reparatieformulier Fietsenmaker",
        titleRu: "Бланк ремонта велосипеда (по фото)",
        titleEn: "Bike Repair Form (from photo)",
        contextNl: "Uw fiets is kapot (kijk naar het plaatje). U brengt uw fiets naar fietsenwinkel FietsSnel en vult het reparatieformulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Ваш велосипед сломался (смотрите на картинку). Вы отдаёте его в веломастерскую FietsSnel — заполните бланк ремонта.",
        contextEn: "Your bicycle is broken (look at the picture). You bring your bike to the FietsSnel bike shop and fill out the repair form (make up some details yourself).",
        pictures: ["broken_bike"],
        instructionNl: "Vul het formulier in. Kijk naar het plaatje.",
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
          { id: "probleem", labelNl: "Wat is er kapot aan uw fiets? (Kijk naar het plaatje)", labelRu: "Что сломано в велосипеде? (Смотрите на картинку)", labelEn: "What is broken on your bicycle? (Look at the picture)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "ophalen", labelNl: "Wanneer wilt u de fiets weer ophalen?", labelRu: "Когда вы хотите забрать велосипед?", labelEn: "When would you like to pick up the bicycle?", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" }
        ],
        bulletChecks: [
          { labelRu: "Выбран способ уведомления (радиокнопка)", labelEn: "Notification method selected (radio button)", regex: "sms|telefoon|e-mail" },
          { labelRu: "Описана проблема по картинке (lekke band / wiel kapot)", labelEn: "Describes the problem from the picture (lekke band / wiel kapot)", regex: "band|lek|wiel|kapot|voorband|achterband|fiets" },
          { labelRu: "Указано, когда заберёте велосипед", labelEn: "States when you want to pick up the bike", regex: "morgen|vandaag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|uur|middag|avond" }
        ],
        modelAnswerNl: "Bericht: Via een sms-bericht.\nWat is er kapot: De voorband van mijn blauwe fiets is lek.\nWanneer ophalen: Ik wil de fiets graag morgenmiddag rond 17.00 uur ophalen.",
        modelAnswerRu: "Уведомление: Через SMS.\nЧто сломано: Проколото переднее колесо моего синего велосипеда.\nКогда забрать: Я хотел(а) бы забрать велосипед завтра днём около 17:00.",
        modelAnswerEn: "Notify via: SMS message.\nWhat is broken: The front tire of my blue bicycle is flat.\nWhen to pick up: I would like to pick up the bicycle tomorrow afternoon around 17:00."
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
          "Vertel welke drie dingen Alex vandaag thuis moet doen (kijk naar de plaatjes).",
          "Schrijf in hele zinnen."
        ],
        bulletsRu: [
          "Напишите 3 дела по дому, которые должен сделать Алекс (смотрите на картинки).",
          "Пишите полными предложениями."
        ],
        bulletsEn: [
          "Tell Alex which three household chores he needs to do today (look at the pictures).",
          "Write in complete sentences."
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
        modelAnswerNl: "Vanavond komen onze vrienden eten! Kun je vandaag de woonkamer stofzuigen? Wil je ook de borden in de keuken afwassen? En kun je de planten even water geven? Dan doe ik straks de boodschappen.\n\n[Uw naam]",
        modelAnswerRu: "Сегодня вечером к нам придут друзья на ужин! Можешь сегодня пропылесосить гостиную? Помой, пожалуйста, посуду на кухне. И полей немного растения. А я потом схожу за продуктами. [Ваше имя]",
        modelAnswerEn: "Our friends are coming over for dinner tonight! Could you vacuum the living room today? Would you also wash the plates in the kitchen? And could you water the plants? Then I'll do the grocery shopping later.\n\n[Your name]"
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
          salutation: "Geachte heer/mevrouw,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Указано расторжение абонемента (abonnement / lidmaatschap opzeggen / stoppen)", labelEn: "Mentions canceling membership (abonnement / lidmaatschap opzeggen / stoppen)", regex: "opzeg|stop|abonnement|lidmaatschap" },
          { labelRu: "Указана дата прекращения (1 juni / 1 juli / volgende maand)", labelEn: "Gives end date (1 juni / 1 juli / volgende maand)", regex: "\\d{1,2}\\s*(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|volgende\\s+maand|\\d{1,2}-\\d{1,2}" },
          { labelRu: "Указана причина (verhuizen / geen tijd / duur / werk / knie)", labelEn: "Gives a reason (verhuizen / geen tijd / duur / werk / knie)", regex: "want|omdat|verhui[sz]|tijd|duur|werk|pijn|blessure|ver\\s+weg" },
          { labelRu: "Просьба прислать подтверждение (bevestiging / e-mail / laten weten)", labelEn: "Requests confirmation (bevestiging / e-mail / laten weten)", regex: "bevestig|e-mail|mail|laten\\s+weten|reactie" }
        ],
        modelAnswerNl: "Ik wil graag mijn abonnement bij FitPlus opzeggen per 1 juli. Ik ga verhuizen naar een andere stad, dus ik kan helaas niet meer bij u sporten. Kunt u mij een bevestiging van de opzegging per e-mail sturen? Alvast bedankt.\n\n[Uw naam]",
        modelAnswerRu: "Я хотел(а) бы расторгнуть свой абонемент в FitPlus с 1 июля. Я переезжаю в другой город, поэтому, к сожалению, больше не смогу у Вас тренироваться. Не могли бы Вы прислать мне подтверждение расторжения по e-mail? Заранее спасибо. [Ваше имя]",
        modelAnswerEn: "I would like to cancel my membership at FitPlus as of July 1. I am moving to another city, so unfortunately I can no longer work out at your gym. Could you send me a confirmation of the cancellation by email? Thank you in advance.\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Названо время года (lente / zomer / herfst / winter)", labelEn: "Names a season (lente / zomer / herfst / winter)", regex: "lente|zomer|herfst|winter|voorjaar|najaar" },
          { labelRu: "Указано занятие в солнечную погоду (zon / buiten / fietsen / strand / park)", labelEn: "States sunny-weather activity (zon / buiten / fietsen / strand / park)", regex: "zon|buiten|fiets|strand|park|wandel|terras|tuin|zwem" },
          { labelRu: "Указано занятие в дождь (regen / binnen / thuis / lezen / film / thee / koken)", labelEn: "States rainy-weather activity (regen / binnen / thuis / lezen / film / thee / koken)", regex: "regen|binnen|thuis|lees|lezen|film|boek|thee|koffie|kook|koken|tv" }
        ],
        modelAnswerNl: "Ik vind de lente het fijnste seizoen in Nederland, want dan bloeien alle bloemen. Als de zon schijnt, ga ik graag fietsen of in het park wandelen. Als het regent, blijf ik lekker thuis en kijk ik een film met warme thee.",
        modelAnswerRu: "Больше всего в Нидерландах мне нравится весна, потому что тогда цветут все цветы. Когда светит солнце, я люблю кататься на велосипеде или гулять в парке. Когда идёт дождь, я уютно остаюсь дома и смотрю фильм с горячим чаем.",
        modelAnswerEn: "I like spring best in the Netherlands because all the flowers bloom then. When the sun shines, I enjoy cycling or walking in the park. When it rains, I stay cozy at home and watch a movie with hot tea."
      },
      {
        id: "e6_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Inschrijfformulier Zwemles / Sportclub",
        titleRu: "Анкета записи в бассейн / спортивный клуб",
        titleEn: "Swimming Lessons / Sports Club Registration Form",
        contextNl: "U wilt sporten bij wijkcentrum De Brug. U vult het inschrijfformulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Вы хотите заниматься спортом в районном центре De Brug. Заполните анкету записи.",
        contextEn: "You want to play sports at the De Brug community center. Fill out the registration form (make up some details yourself).",
        instructionNl: "Vul het formulier volledig in.",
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
        modelAnswerNl: "Sport: Zwemles voor volwassenen (maandagavond).\nErvaring: Nee, ik kan nog niet goed zwemmen en ik ben een beginner.\nWaarom meedoen: Ik wil graag leren zwemmen omdat dat heel belangrijk en gezond is in Nederland.",
        modelAnswerRu: "Спорт: Плавание для взрослых (понедельник вечер).\nОпыт: Нет, я ещё не умею хорошо плавать и только начинаю.\nЗачем участвую: Я хочу научиться плавать, потому что в Нидерландах это очень важно и полезно.",
        modelAnswerEn: "Sport: Adult swimming lessons (Monday evening).\nExperience: No, I cannot swim well yet and I am a beginner.\nWhy join: I would like to learn to swim because that is very important and healthy in the Netherlands."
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
        modelAnswerNl: "Heel erg bedankt voor het gezellige etentje gisteren! Ik vond de pasta en het toetje echt heerlijk. Wil je volgende week vrijdag bij mij komen eten? Dan kook ik graag voor jou!\n\n[Uw naam]",
        modelAnswerRu: "Огромное спасибо за вчерашний уютный ужин! Паста и десерт были просто восхитительными. Хочешь прийти ко мне на ужин в пятницу на следующей неделе? Я с радостью приготовлю для тебя! [Ваше имя]",
        modelAnswerEn: "Thank you so much for the lovely dinner yesterday! I thought the pasta and dessert were really delicious. Would you like to come over for dinner next Friday? I would be happy to cook for you!\n\n[Your name]"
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
        contextNl: "Uw vriend Omar woont sinds kort in Nederland. In zijn eigen land werkte hij als kok, maar hier kan hij nog geen werk vinden. Hij vraagt u om advies. U schrijft hem een e-mail.",
        contextRu: "Ваш друг Омар недавно живёт в Нидерландах. На родине он работал поваром, но здесь пока не может найти работу и просит у вас совета. Напишите ему e-mail.",
        contextEn: "Your friend Omar recently moved to the Netherlands. In his home country he worked as a cook, but he cannot find a job here yet and asks you for advice. Write him an email.",
        bulletsNl: [
          "Schrijf dat u hem graag wilt helpen met een advies.",
          "Geef een concreet advies wat Omar het beste kan doen om werk te vinden.",
          "Leg uit waarom u hem dit advies geeft."
        ],
        bulletsRu: [
          "Напишите, что с радостью дадите ему совет.",
          "Дайте конкретный совет, что лучше сделать, чтобы найти работу.",
          "Объясните, почему вы даёте именно такой совет."
        ],
        bulletsEn: [
          "Write that you are happy to help him with some advice.",
          "Give concrete advice on what Omar can best do to find work.",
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
          { labelRu: "Конкретный совет (cursus / Nederlands / cv / restaurant / uitzendbureau / solliciteren)", labelEn: "Gives concrete advice (cursus / Nederlands / cv / restaurant / uitzendbureau / solliciteren)", regex: "cursus|nederlands|cv|restaurant|uitzendbureau|sollicit|internet|winkel|keuken|langsgaan|beste|kunt" },
          { labelRu: "Объяснение причины совета (want / omdat / belangrijk / helpt / sneller / meer kans)", labelEn: "Explains reason for advice (want / omdat / belangrijk / helpt / sneller / meer kans)", regex: "want|omdat|daarom|belangrijk|helpt|snel|kans|beter|goed|werkgevers" }
        ],
        modelAnswerNl: "Wat vervelend dat je nog geen werk hebt gevonden! Ik geef je graag advies. Ik denk dat je het beste een cursus Nederlands kunt volgen en met je cv bij restaurants in de buurt kunt langsgaan. Ik geef je dit advies, want veel werkgevers vinden Nederlands belangrijk en een persoonlijk gesprek helpt vaak heel goed.\n\n[Uw naam]",
        modelAnswerRu: "Как жаль, что ты ещё не нашёл работу — я с радостью дам тебе совет. Думаю, лучше всего пойти на курс нидерландского и зайти с резюме в рестораны поблизости. Я даю этот совет, потому что для многих работодателей важен нидерландский, а личный разговор часто очень помогает. [Ваше имя]",
        modelAnswerEn: "What a shame that you haven't found work yet — I'm happy to give you some advice. I think your best option is to take a Dutch course and drop by nearby restaurants with your CV. I'm giving you this advice because many employers consider Dutch important and a face-to-face conversation often helps a lot.\n\n[Your name]"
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
        contextRu: "Напишите в районную газету короткий текст об учёбе или курсе, который вы хотели бы пройти.",
        contextEn: "You receive a neighborhood newspaper every week. Everyone in the neighborhood can write something for it. Write about a training program or course you would like to take in the future.",
        bulletsNl: [
          "Welke opleiding of cursus wilt u graag doen?",
          "Waarom vindt u deze opleiding interessant?",
          "Waar gaat u informatie zoeken over deze opleiding?"
        ],
        bulletsRu: [
          "Какую учёбу или курс вы хотите пройти?",
          "Почему вам интересна эта учёба?",
          "Где вы будете искать информацию об этой учёбе?"
        ],
        bulletsEn: [
          "Which training program or course would you like to take?",
          "Why do you find this program interesting?",
          "Where will you look for information about this program?"
        ],
        instructionNl: "Schrijf minimaal drie zinnen op. Schrijf in hele zinnen.",
        leadInNl: "Dit is mijn tekst over de opleiding die ik graag wil doen:",
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Названа выбранная учёба/курс (opleiding / cursus / zorg / techniek / it / koken / leraar)", labelEn: "Names the chosen program/course (opleiding / cursus / zorg / techniek / it / koken / leraar)", regex: "opleiding|cursus|zorg|techniek|computer|it|koken|kapper|chauffeur|leraar|verpleeg|boekhoud|studie|leren" },
          { labelRu: "Объяснено, почему интересно (want / omdat / interessant / leuk / mensen helpen / baan)", labelEn: "Explains why it is interesting (want / omdat / interessant / leuk / mensen helpen / baan)", regex: "want|omdat|interessant|leuk|help|baan|werk|toekomst|fijn|graag" },
          { labelRu: "Указано, где искать информацию (internet / school / bibliotheek / gemeente / website)", labelEn: "States where to look for info (internet / school / bibliotheek / gemeente / website)", regex: "internet|website|school|roc|bibliotheek|gemeente|vriend|docent|zoek|informatie" }
        ],
        modelAnswerNl: "Ik wil volgend jaar graag een opleiding in de zorg doen. Ik vind deze opleiding erg interessant, want ik help graag mensen en ik wil een leuke baan vinden. Ik ga informatie zoeken op internet en bij de school in mijn stad.",
        modelAnswerRu: "В следующем году я хочу пойти учиться в сфере медицины и ухода (zorg). Мне очень интересна эта учёба, потому что я люблю помогать людям и хочу найти хорошую работу. Я буду искать информацию в интернете и в колледже в моём городе.",
        modelAnswerEn: "Next year I would like to take a training program in healthcare. I find this program very interesting because I like helping people and I want to find a nice job. I am going to look for information online and at the college in my city."
      },
      {
        id: "e7_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Schadeformulier Basisschool",
        titleRu: "Страховой бланк ущерба (по фото)",
        titleEn: "Primary School Damage Claim Form (from photo)",
        contextNl: "Uw kind Sami zit in groep 6 van basisschool De Zon. Tijdens de pauze heeft een klasgenoot per ongeluk iets van uw kind laten vallen (kijk naar het plaatje). De school is verzekerd. Vul het schadeformulier volledig in.",
        contextRu: "Ваш ребёнок Сами учится в 6-м классе начальной школы De Zon. На перемене одноклассник случайно уронил вещь вашего ребёнка (см. картинку). Школа застрахована — заполните бланк возмещения ущерба.",
        contextEn: "Your child Sami is in group 6 at De Zon primary school. During recess, a classmate accidentally dropped something belonging to your child (look at the picture). The school is insured — fill out the damage claim form completely.",
        pictures: ["cracked_phone"],
        instructionNl: "Vul het formulier volledig in. Kijk goed naar het plaatje.",
        formTitleNl: "Schadeformulier Basisschool De Zon",
        formFields: [
          { id: "naam", labelNl: "Voor- en achternaam ouder", labelRu: "Имя и фамилия родителя", labelEn: "Parent's first and last name", kind: "text", placeholder: "", validator: "name" },
          { id: "adres", labelNl: "Adres (straat + huisnummer)", labelRu: "Адрес (улица и номер дома)", labelEn: "Address (street + house number)", kind: "text", placeholder: "", validator: "address" },
          { id: "postcode", labelNl: "Postcode", labelRu: "Почтовый индекс", labelEn: "Postal code", kind: "text", placeholder: "", validator: "postcode" },
          { id: "telefoon", labelNl: "Telefoonnummer", labelRu: "Номер телефона", labelEn: "Phone number", kind: "text", placeholder: "", validator: "phone" },
          { id: "kind", labelNl: "Naam en groep van uw kind", labelRu: "Имя и класс ребёнка (Sami, groep 6)", labelEn: "Name and class of your child (Sami, groep 6)", kind: "text", placeholder: "", validator: "nonempty" },
          { id: "bedrag", labelNl: "Hoe hoog is het schadebedrag (in euro's)?", labelRu: "Сумма ущерба в евро (придумайте сами)", labelEn: "Damage amount in euros (make up a figure)", kind: "text", placeholder: "", validator: "amount", includeInChecks: true },
          { id: "wat", labelNl: "Wat is er beschadigd? (Kijk naar het plaatje)", labelRu: "Что именно повреждено? (Смотрите на картинку)", labelEn: "What is damaged? (Look at the picture)", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "gebeurd", labelNl: "Schrijf kort op wat er is gebeurd.", labelRu: "Коротко опишите, что произошло.", labelEn: "Briefly describe what happened.", kind: "textarea", placeholder: "Schrijf uw antwoord in het Nederlands...", validator: "open" },
          { id: "handtekening", labelNl: "Handtekening (uw naam)", labelRu: "Подпись (ваше имя)", labelEn: "Signature (your name)", kind: "text", placeholder: "", validator: "nonempty" }
        ],
        bulletChecks: [
          { labelRu: "Указана сумма ущерба (цифра в евро)", labelEn: "States damage amount (number in euros)", regex: "\\d+" },
          { labelRu: "Назван повреждённый предмет по картинке (telefoon / scherm / glas kapot)", labelEn: "Names damaged item from picture (telefoon / scherm / glas kapot)", regex: "telefoon|mobiel|smartphone|iphone|scherm|glas|kapot|beschadig" },
          { labelRu: "Описано, как это произошло (klasgenoot / gevallen / pauze / school)", labelEn: "Describes how it happened (klasgenoot / gevallen / pauze / school)", regex: "klasgenoot|kind|gevallen|laten\\s+vallen|pauze|school|ongeluk|speel" }
        ],
        modelAnswerNl: "Schadebedrag: 180 euro.\nWat is er beschadigd: De telefoon van mijn kind is beschadigd en het scherm is kapot.\nWat is er gebeurd: Een klasgenoot heeft de telefoon tijdens de pauze op school per ongeluk laten vallen.",
        modelAnswerRu: "Сумма ущерба: 180 евро.\nЧто повреждено: Телефон моего ребёнка повреждён, экран разбит.\nЧто произошло: Одноклассник случайно уронил телефон во время перемены в школе.",
        modelAnswerEn: "Damage amount: 180 euros.\nWhat is damaged: My child's phone is damaged and the screen is broken.\nWhat happened: A classmate accidentally dropped the phone during recess at school."
      },
      {
        id: "e7_t4",
        type: "note",
        tone: "informal",
        maxPoints: 10,
        titleNl: "Briefje voor de oppas",
        titleRu: "Записка соседке-няне (2 дела по картинкам)",
        titleEn: "Note for the babysitter (2 tasks from pictures)",
        contextNl: "U gaat vanavond met uw partner uit eten. Uw buurmeisje Lisa komt oppassen op uw kleine kind. Kijk naar de twee plaatjes en schrijf een briefje voor haar op de keukentafel.",
        contextRu: "Сегодня вечером вы с партнёром идёте на ужин. Соседка Лиза приходит посидеть с вашим маленьким ребёнком. Посмотрите на 2 картинки и напишите ей записку.",
        contextEn: "Tonight you and your partner are going out for dinner. Your young neighbor Lisa is coming to babysit your little child. Look at the two pictures and leave a note for her on the kitchen table.",
        pictures: ["give_dinner", "child_bedtime"],
        bulletsNl: [
          "Bedank Lisa dat zij vanavond wil oppassen.",
          "Schrijf twee dingen die Lisa moet doen (kijk naar de twee plaatjes).",
          "Schrijf hoe laat u weer thuis bent en wat zij kan doen als er iets is."
        ],
        bulletsRu: [
          "Поблагодарите Лизу за то, что она посидит с ребёнком.",
          "Напишите 2 дела, которые нужно сделать (смотрите на 2 картинки).",
          "Напишите, во сколько вы вернётесь и как с вами связаться."
        ],
        bulletsEn: [
          "Thank Lisa for babysitting tonight.",
          "Write two things Lisa needs to do (look at the two pictures).",
          "Write what time you will be back home and what she can do if anything comes up."
        ],
        instructionNl: "Schrijf het briefje voor Lisa. Schrijf in hele zinnen.",
        noteMeta: {
          title: "Briefje op de keukentafel",
          salutation: "Hoi Lisa,",
          closing: "Alvast heel erg bedankt!\nGroetjes,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Есть благодарность за присмотр (bedankt / fijn / oppassen)", labelEn: "Includes thanks for babysitting (bedankt / fijn / oppassen)", regex: "bedank|dank|fijn|super|oppas" },
          { labelRu: "1-я картинка: покормить ребёнка (eten / diner / avondeten / melk geven)", labelEn: "Picture 1: feed the child (eten / diner / avondeten / melk geven)", regex: "eten|bord|warm|diner|melk|drinken|maaltijd|geven" },
          { labelRu: "2-я картинка: уложить спать (naar bed / slapen / pyjama)", labelEn: "Picture 2: put to bed (naar bed / slapen / pyjama)", regex: "bed|slap|slaap|uur" },
          { labelRu: "Указано время возвращения или телефон (thuis / uur / bellen / 06)", labelEn: "States return time or phone number (thuis / uur / bellen / 06)", regex: "thuis|terug|bel|telefoon|06|bericht|app" }
        ],
        modelAnswerNl: "Heel erg bedankt dat je vanavond op ons kind wilt oppassen! Wil je hem om 18.00 uur warm eten en een glas melk geven? Om 20.00 uur moet hij naar bed gaan om te slapen. Wij zijn om 22.30 uur weer thuis en je kunt ons altijd bellen op 06-12345678.\n\n[Uw naam]",
        modelAnswerRu: "Большое спасибо, что согласилась посидеть сегодня вечером с нашим ребёнком! Покорми его, пожалуйста, в 18:00 тёплым ужином и дай стакан молока. В 20:00 ему нужно лечь в кровать спать. Мы вернёмся домой в 22:30, и ты всегда можешь позвонить нам на 06-12345678. [Ваше имя]",
        modelAnswerEn: "Thank you so much for babysitting our child tonight! Would you give him warm dinner and a glass of milk at 18:00? At 20:00 he needs to go to bed to sleep. We will be back home at 22:30 and you can always call us at 06-12345678.\n\n[Your name]"
      }
    ]
  },

  // ==================== PROEFEXAMEN 8 ====================
  {
    id: 8,
    title: "Proefexamen 8 — Cursus, Nieuwe wijk, Sollicitatie & Les missen",
    subtitleRu: "Запрос инфо о курсе (+2 вопроса), переезд в новый район (Wijkkrant), анкета соискателя, пропуск 1-го урока.",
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
          "Vertel kort iets over uzelf (bijvoorbeeld waar u woont of wat uw niveau is).",
          "Stel zelf twee vragen over de cursus (bijvoorbeeld over de kosten, dagen of startdatum)."
        ],
        bulletsRu: [
          "Напишите, почему вы отправляете это письмо (нужна информация о курсе).",
          "Расскажите коротко о себе (где живёте, какой уровень или цель).",
          "Придумайте и задайте 2 вопроса о курсе (цена, дни, дата начала и т. п.)."
        ],
        bulletsEn: [
          "Write why you are sending this email (you want information about the course).",
          "Briefly tell something about yourself (for example, where you live or your level).",
          "Ask two questions of your own about the course (such as cost, days, or start date)."
        ],
        instructionNl: "Schrijf de e-mail. Schrijf in hele zinnen.",
        emailMeta: {
          from: "kandidaat@mail.nl",
          to: "info@taalpunt.nl",
          subject: "Informatie over de cursus Nederlands",
          salutation: "Geachte heer/mevrouw,",
          closing: "Met vriendelijke groet,"
        },
        minSentences: 4,
        bulletChecks: [
          { labelRu: "Указана цель письма (informatie / cursus Nederlands)", labelEn: "States purpose of email (informatie / cursus Nederlands)", regex: "informatie|cursus|vragen|nederlands|avondcursus" },
          { labelRu: "Есть короткая информация о себе (woon / naam / jaar / niveau / werk)", labelEn: "Includes brief info about yourself (woon / naam / jaar / niveau / werk)", regex: "woon|kom\\s+uit|jaar|niveau|a1|a2|werk|inburgering|verbeter" },
          { labelRu: "Заданы вопросы о курсе (wanneer / hoeveel / kost / welke dagen / ?)", labelEn: "Asks questions about the course (wanneer / hoeveel / kost / welke dagen / ?)", regex: "(wanneer|hoeveel|kost|prijs|welke\\s+dag|hoe\\s+laat|hoe\\s+lang|start|begin).*\\?" }
        ],
        modelAnswerNl: "Ik schrijf deze e-mail, want ik wil graag meer informatie over uw avondcursus Nederlands. Ik woon sinds twee jaar in Utrecht en ik wil mijn Nederlands verbeteren naar niveau A2. Wanneer begint de volgende cursus precies? En hoeveel kost de cursus per maand? Ik hoor graag van u.\n\n[Uw naam]",
        modelAnswerRu: "Я пишу это письмо, потому что хотел(а) бы получить больше информации о Вашем вечернем курсе нидерландского. Я живу в Утрехте два года и хочу улучшить нидерландский до уровня A2. Когда точно начинается следующий курс? И сколько стоит курс в месяц? Буду рад(а) Вашему ответу. [Ваше имя]",
        modelAnswerEn: "I am writing this email because I would like more information about your evening Dutch course. I have lived in Utrecht for two years and want to improve my Dutch to level A2. When exactly does the next course start? And how much does the course cost per month? I look forward to hearing from you.\n\n[Your name]"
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
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Указано имя и откуда вы (naam / heet / kom uit)", labelEn: "Gives your name and where you are from (naam / heet / kom uit)", regex: "naam|heet|ik\\s+ben|kom\\s+uit|verhui" },
          { labelRu: "Указано, с кем живёте (woon / vrouw / man / partner / gezin / kinderen / alleen)", labelEn: "States who you live with (woon / vrouw / man / partner / gezin / kinderen / alleen)", regex: "woon|vrouw|man|partner|gezin|kind|zoon|dochter|alleen|samen" },
          { labelRu: "Впечатление о районе или хобби (rustig / groen / leuk / fijn / fietsen / wandelen / buurt)", labelEn: "Mentions impression of neighborhood or hobby (rustig / groen / leuk / fijn / fietsen / wandelen / buurt)", regex: "rustig|groen|fijn|leuk|mooi|gezellig|park|winkel|fiets|wandel|buurt|wijk" }
        ],
        modelAnswerNl: "Hallo buren, mijn naam is Alex en ik kom uit Polen. Ik woon nu in de Parkstraat samen met mijn vrouw en onze zoon. Wij vinden de nieuwe buurt erg rustig en groen, en wij fietsen graag samen in het weekend.",
        modelAnswerRu: "Привет, соседи! Меня зовут Алекс, и я приехал из Польши. Теперь я живу на Паркстрат вместе с женой и нашим сыном. Нам очень нравится новый район — он тихий и зелёный, и мы любим кататься вместе на велосипедах по выходным.",
        modelAnswerEn: "Hello neighbors, my name is Alex and I am from Poland. I now live on Parkstraat together with my wife and our son. We find the new neighborhood very quiet and green, and we like cycling together on weekends."
      },
      {
        id: "e8_t3",
        type: "form",
        tone: "formal",
        maxPoints: 7,
        titleNl: "Sollicitatieformulier Bakkerij",
        titleRu: "Анкета соискателя на работу (пекарня-кафе)",
        titleEn: "Bakery Job Application Form",
        contextNl: "Bakkerij Koorn zoekt nieuwe medewerkers voor de winkel en de lunchroom. U wilt graag solliciteren en vult het sollicitatieformulier in. Sommige gegevens moet u zelf bedenken.",
        contextRu: "Пекарня-кафе Bakkerij Koorn ищет новых сотрудников. Заполните анкету соискателя (часть данных можно придумать).",
        contextEn: "Bakkerij Koorn is looking for new staff for its shop and lunchroom. You want to apply and fill out the application form (make up some details yourself).",
        instructionNl: "Vul het formulier volledig in.",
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
        modelAnswerNl: "Startdatum: 01-05-2026.\nWeekend: Ja, ik kan in het weekend werken.\nVervoer: Met de fiets of lopend.\nWerkervaring: Ik heb twee jaar in een winkel en in een café gewerkt. Ik help graag klanten en ik kan goed samenwerken.",
        modelAnswerRu: "Дата начала: 01-05-2026.\nВыходные: Да, я могу работать по выходным.\nТранспорт: На велосипеде или пешком.\nОпыт работы: Я два года работал(а) в магазине и в кафе. Мне нравится помогать клиентам, и я умею хорошо работать в команде.",
        modelAnswerEn: "Start date: 01-05-2026.\nWeekend: Yes, I can work on weekends.\nTransport: By bicycle or on foot.\nWork experience: I worked for two years in a shop and in a café. I like helping customers and I work well in a team."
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
          closing: "Met vriendelijke groet,"
        },
        minSentences: 3,
        bulletChecks: [
          { labelRu: "Объяснена причина отсутствия на 1-м уроке (eerste les / maandag / want / omdat / werk / kind / arts)", labelEn: "Explains reason for missing the 1st class (eerste les / maandag / want / omdat / werk / kind / arts)", regex: "eerste\\s+les|maandag|niet\\s+komen|want|omdat|werk|kind|dochter|zoon|ziek|arts|afspraak|familie" },
          { labelRu: "Есть вопрос про наверстать урок или задания (inhalen / huiswerk / materiaal / ?)", labelEn: "Asks about making up the lesson or getting homework (inhalen / huiswerk / materiaal / ?)", regex: "(inhal|huiswerk|materiaal|andere\\s+dag|gemist|sturen).*\\?" },
          { labelRu: "Указано, что на остальные занятия сможете ходить (andere maandagen / volgende / wel komen)", labelEn: "States you can attend the remaining classes (andere maandagen / volgende / wel komen)", regex: "andere\\s+maandag|volgende\\s+les|andere\\s+lessen|wel\\s+komen|elke\\s+week|daarna" }
        ],
        modelAnswerNl: "Ik heb mij ingeschreven voor de computercursus, maar ik kan volgende week maandag helaas niet naar de eerste les komen. Mijn dochter heeft die avond een belangrijk optreden op school. Kan ik deze eerste les misschien op een andere dag inhalen of het huiswerk per e-mail krijgen? Op de andere maandagen kan ik wel altijd komen.\n\n[Uw naam]",
        modelAnswerRu: "Я записался(лась) на компьютерный курс, но в следующий понедельник, к сожалению, не смогу прийти на первый урок. У моей дочери в этот вечер важное выступление в школе. Могу ли я наверстать это первое занятие в другой день или получить домашнее задание по e-mail? В остальные понедельники я всегда смогу приходить. [Ваше имя]",
        modelAnswerEn: "I registered for the computer course, but unfortunately I cannot attend the first class next Monday. My daughter has an important performance at school that evening. Could I perhaps make up this first class on another day or receive the homework by email? On all the other Mondays I will always be able to attend.\n\n[Your name]"
      }
    ]
  }
];

// Official DUO Schrijven A2 Scoring Specification & Direct Links to the 3 Official DUO PDFs
window.SCHRIJVEN_DUO_SPEC = {
  durationMinutes: 40,
  tasksPerExam: 4,
  passGrade: 6.0, // Official DUO 1-10 scale
  passRatio: 0.65, // ~65% of max points aligns with >= 6.0
  officialPdfs: [
    { label: "Oefenexamen Schrijven A2 — №1 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #1 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-1.pdf" },
    { label: "Oefenexamen Schrijven A2 — №2 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #2 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-2.pdf" },
    { label: "Oefenexamen Schrijven A2 — №3 (PDF DUO)", labelEn: "Official DUO Schrijven A2 — #3 (PDF)", url: "https://www.inburgeren.nl/images/oefenexamen-schrijven-3.pdf" }
  ],
  extraPdfSources: [
    { label: "PDF-пробники Ad Appel (adappel.nl)", labelEn: "Extra PDF Practice Tests (adappel.nl)", url: "https://www.adappel.nl/oefenexamens" }
  ]
};
