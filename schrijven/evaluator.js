// Schrijven A2 Self-Check & Rubric Engine (DUO Beoordelingsmodel format):
// 1) Offline deterministic checklist (structure, format validation, A2 traps — no auto-scoring)
// 2) Manual self-assessment rubric calculator (7 pts Formulier / 10 pts Text + Preconditie rule)
// 3) Fallback prompt builder for external AI tools (server-side /api/grade handles built-in AI checks)
window.SchrijvenEvaluator = (function () {
  function resolveLang(lang) {
    if (lang === "ru" || lang === "en") return lang;
    try {
      return localStorage.getItem("ih_lang") === "ru" ? "ru" : "en";
    } catch (e) {
      return "en";
    }
  }

  function clamp(v, lo, hi) {
    const n = Number(v);
    if (Number.isNaN(n)) return lo;
    return Math.max(lo, Math.min(hi, Math.round(n)));
  }

  // DUO Preconditie: Adequaatheid = 0 => total = 0. Supports empty/partial self-assessment.
  function computeRubricTotal(taskType, rawScores) {
    const isForm = taskType === "form";
    const max = isForm ? 7 : 10;
    const keys = isForm
      ? ["adequaatheid", "spelling", "woordgebruik"]
      : ["adequaatheid", "grammatica", "spelling", "woordgebruik", "coherentie"];
    const caps = { adequaatheid: 3, grammatica: 2, spelling: 2, woordgebruik: 2, coherentie: 1 };

    const clean = {};
    let filled = 0;
    for (const k of keys) {
      const v = rawScores ? rawScores[k] : null;
      if (v === null || v === undefined || v === "") {
        clean[k] = null;
      } else {
        clean[k] = clamp(v, 0, caps[k]);
        filled++;
      }
    }

    if (clean.adequaatheid === 0) {
      const zeroed = {};
      for (const k of keys) zeroed[k] = 0;
      return {
        graded: true,
        scores: zeroed,
        total: 0,
        max,
        filledCount: keys.length,
        totalCriteria: keys.length,
        zeroedByPreconditie: true
      };
    }

    if (filled < keys.length) {
      return {
        graded: false,
        scores: clean,
        total: null,
        max,
        filledCount: filled,
        totalCriteria: keys.length,
        zeroedByPreconditie: false
      };
    }

    const total = keys.reduce((acc, k) => acc + clean[k], 0);
    return {
      graded: true,
      scores: clean,
      total,
      max,
      filledCount: filled,
      totalCriteria: keys.length,
      zeroedByPreconditie: false
    };
  }

  // Trainer study benchmark helper (DUO does not publish exact cut scores)
  function pointsToDuoGrade(earned, max) {
    if (!max || earned === null || earned === undefined || earned <= 0) {
      return { percent: 0, passed: false };
    }
    const ratio = Math.max(0, Math.min(1, earned / max));
    const percent = Math.round(ratio * 100);
    return { percent, passed: percent >= 65 };
  }

  const DUTCH_VERB_RE = /\b(ben|bent|is|zijn|was|waren|heb|hebt|heeft|hebben|had|hadden|kan|kunt|kunnen|kon|konden|wil|wilt|willen|wilde|wilden|moet|moeten|moest|moesten|mag|mogen|mocht|zal|zult|zullen|zou|zouden|ga|gaat|gaan|ging|gingen|kom|komt|komen|kwam|kwamen|doe|doet|doen|deed|deden|sta|staat|staan|stond|stonden|lig|ligt|liggen|lag|lagen|zit|zitten|zat|zaten|word|wordt|worden|werd|werden|blijf|blijft|blijven|bleef|bleven|leer|leert|leren|leerde|geleerd|oefen|oefent|oefenen|oefende|geoefend|volg|volgt|volgen|volgde|gevolgd|spreek|spreekt|spreken|sprak|gesproken|praat|praten|praatte|gepraat|schrijf|schrijft|schrijven|schreef|geschreven|lees|leest|lezen|las|gelezen|luister|luistert|luisteren|luisterde|vind|vindt|vinden|vond|vonden|gevonden|werk|werkt|werken|werkte|gewerkt|woon|woont|wonen|woonde|gewoond|wacht|wachten|wachtte|gewacht|krijg|krijgt|krijgen|kreeg|gekregen|gebruik|gebruikt|gebruiken|gebruikte|kijk|kijkt|kijken|keek|zie|ziet|zien|zag|zagen|hoor|hoort|horen|hoorde|weet|weten|wist|help|helpt|helpen|hielp|geholpen|koop|koopt|kopen|kocht|gekocht|betaal|betaalt|betalen|betaalde|mis|mist|missen|miste|begin|begint|beginnen|begon|begonnen|stop|stopt|stoppen|stopte|maak|maakt|maken|maakte|gemaakt|neem|neemt|nemen|nam|genomen|hou|houd|houdt|houden|hield|probeer|probeert|proberen|probeerde|studeer|studeert|studeren|studeerde|ken|kent|kennen|kende|bak|bakt|bakken|bakte|bakten|speel|speelt|spelen|speelde|speelden|gespeeld|fiets|fietst|fietsen|fietste|gefietst|wandel|wandelt|wandelen|wandelde|gewandeld|zwem|zwemt|zwemmen|zwom|gezwommen|duik|duikt|duiken|dook|win|wint|winnen|won|gewonnen|verlies|verliest|verliezen|verloor|loop|loopt|lopen|liep|gelopen|ren|rent|rennen|rende|spring|springt|springen|sprong|rij|rijd|rijdt|rijden|reed|gereden|autorijden|vlieg|vliegt|vliegen|vloog|vaar|vaart|varen|voer|eet|eten|at|aten|gegeten|drink|drinkt|drinken|dronk|gedronken|slaap|slaapt|slapen|sliep|geslapen|bel|belt|bellen|belde|gebeld|stuur|stuurt|sturen|stuurde|gestuurd|vraag|vraagt|vragen|vroeg|gevraagd|geef|geeft|geven|gaf|gegeven|val|valt|vallen|viel|gevallen|breek|breekt|breken|brak|gebroken|verstuik|verstuikt|verstuikte|stinkt|lekt|lekken|ontbreekt|ontbreken|kook|kookt|koken|kookte|gekookt|reis|reist|reizen|reisde|gereisd|vier|viert|vieren|vierde|gevierd|draag|draagt|dragen|droeg|gedragen|verhuis|verhuist|verhuizen|verhuisde|verhuisd|schijn|schijnt|schijnen|regen|regent|regenen|waai|waait|waaien|waaide|sneeuw|sneeuwt|sneeuwen|bloei|bloeit|bloeien|nodig|nodigt|nodigen|uitgenodigd|bedank|bedankt|bedanken|feliciteer|feliciteert|feliciteren|gefeliciteerd|solliciteer|solliciteert|solliciteren|verzet|verzetten|ruil|ruilt|ruilen|haal|haalt|halen|haalde|gehaald|inhalen|opzeg|opzeggen|zet|zetten|leg|legt|leggen|legde|gelegd|pak|pakt|pakken|pakte|gepakt|breng|brengt|brengen|bracht|vertrek|vertrekt|vertrekken|vertrok|verzamel|verzamelt|verzamelen|bezoek|bezoekt|bezoeken|bezocht|fotografeer|fotografeert|fotograferen|schilder|schildert|schilderen|teken|tekent|tekenen|tuinier|tuiniert|tuinieren|zing|zingt|zingen|zong|zongen|gezongen|poets|poetst|poetsen|stofzuig|stofzuigt|stofzuigen|wast|wassen|afwassen|sluit|sluiten|sloot|vertel|vertelt|vertellen|vertelde|spijt|bied|biedt|bieden|voel|voelt|voelen|voelde|oppas|oppast|oppassen|past|passen|groei|groeit|groeien|groeide|opgegroeid|herkans|herkanst|herkansen|zoek|zoekt|zoeken|zocht|heet|heten|heette|kost|kosten|duurt|duren|start|starten|repareer|repareert|repareren|opruimen|ruim|ruimt|vergeet|vergeten|vergat|lukt|lukken|zeg|zegt|zeggen|zei|zeiden|laat|laten|liet|denk|denkt|denken|dacht|gym|gymt|gymmen|trouw|trouwt|trouwen|trouwde|bereik|bereikt|bereiken|schikt|omruilen|bevestig|bevestigt|bevestigen|geniet|genieten|genoot|lach|lacht|lachen|lachte|huil|huilt|huilen|huilde|trek|trekt|trekken|trok|aantrekken|droom|droomt|dromen|droomde|verkoop|verkoopt|verkopen|verkocht|huur|huurt|huren|huurde|leen|leent|lenen|leende|hoef|hoeft|hoeven|hoefde)\b/i;

  const DUTCH_SUBJECT_PRON_RE = /\b(ik|jij|je|u|hij|zij|ze|wij|we|jullie|het|er)\b/i;
  const DUTCH_FRAGMENT_LEAD_RE = /^(?:de|het|een|mijn|zijn|haar|ons|onze|uw|jouw|hun|als|in|op|met|voor|naar|bij|van|over|door|aan|te|tot|uit|onder|tussen)\b/i;

  function pluralRu(n, one, few, many) {
    const abs = Math.abs(Number(n) || 0) % 100;
    const mod10 = abs % 10;
    if (abs >= 11 && abs <= 19) return many;
    if (mod10 === 1) return one;
    if (mod10 >= 2 && mod10 <= 4) return few;
    return many;
  }

  function hasDutchVerb(sentence) {
    return DUTCH_VERB_RE.test(sentence) ||
      /\b(?:ik|jij|je|u|hij|zij|ze|wij|we|jullie|het|er)\s+[a-zà-ÿ]{2,}(?:t|en|de|te|den|ten)\b/i.test(sentence);
  }

  function isLikelyVerblessFragment(sentence) {
    const words = String(sentence || "").trim().split(/\s+/).filter(Boolean);
    if (words.length < 2) return true;
    if (hasDutchVerb(sentence)) return false;
    if (DUTCH_SUBJECT_PRON_RE.test(sentence)) return false;
    // Only flag 2-word noun/prepositional phrases without a verb (e.g. "Als kind.", "Mijn oma.", "Een taart.")
    // as proven verbless fragments. Any 3+ word sentence may have a noun subject + valid verb outside our list -> warn, never red err.
    return words.length === 2 && DUTCH_FRAGMENT_LEAD_RE.test(words[0]);
  }

  function analyzeSentences(text) {
    const safeText = String(text || "").replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000");
    const rawSentences = safeText
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter((s) => s.length >= 3);
    const substantiveSentences = rawSentences.filter((s) => s.split(/\s+/).length >= 2);
    const properSentences = rawSentences.filter(
      (s) => /^[A-ZÀ-ÿ]/.test(s) && /[.!?]$/.test(s) && s.split(/\s+/).length >= 2
    );
    const verbLikeSentences = rawSentences.filter(
      (s) => s.split(/\s+/).length >= 2 && hasDutchVerb(s)
    );
    const provenFragments = rawSentences.filter((s) => isLikelyVerblessFragment(s));
    return { rawSentences, substantiveSentences, properSentences, verbLikeSentences, provenFragments };
  }

  function testBulletCheck(bc, targetText) {
    const posRe = new RegExp(bc.regex, "i");
    if (!bc.antiRegex) return posRe.test(targetText);
    const antiRe = new RegExp(bc.antiRegex, "i");
    const clauses = String(targetText || "")
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+|,\s*(?=(?:maar|dus|daarom|want|omdat)\b|(?:ik|wij|we|u|hij|zij|ze)\s+(?:kan|ben|wil|kom|mag|moet)\b)|\s+\b(?:maar|dus|daarom|want|omdat)\b\s+|\s+\ben\b\s+(?=(?:ik|wij|we|u|hij|zij|ze|kan|mag|moet|wil)\b|(?:maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\s+(?:kan|ben|wil)\b)/i)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    return clauses.some((cl) => posRe.test(cl) && !antiRe.test(cl));
  }

  function evaluateDistinctQuestions(text, minQ, isRu) {
    const needed = minQ || 2;
    const rawText = String(text || "").trim();
    if (!rawText) {
      return {
        hit: false,
        suffix: isRu
          ? ` — вопросы не найдены (задайте ${needed} разных вопроса о курсе)`
          : ` — no questions found (ask ${needed} different questions about the course)`
      };
    }

    const qStartRe = /^(hoeveel|wanneer|welke|welk|op\s+welk\w*|hoe\s+(?:laat|lang|vaak|groot|veel|duur)|waar\b|wat\b|wie\b|kan\s+ik|kunt\s+u|mag\s+ik|is\s+er|zijn\s+er|heeft\s+u|hebt\s+u|moet\s+ik|ik\s+wil\s+(?:graag\s+)?weten\s+(?:wanneer|hoeveel|wat|welke|welk|hoe|waar|of))/i;
    const splitCombinedRe = /(?:\s*,\s*|\s+)(?:en|of)\s+(?=(?:hoeveel|wanneer|welke|welk|op\s+welk\w*|hoe\s+(?:laat|lang|vaak|groot|veel|duur)|waar\b|wat\b|wie\b|of\s+(?:ik|er|de|het|u)|kan\s+ik|kunt\s+u|mag\s+ik|is\s+er|zijn\s+er|heeft\s+u|hebt\s+u|moet\s+ik|in\s+welke\s+groep|duurt|kost\w*|begint|start\w*))/i;
    const splitCommaQRe = /,\s+(?=(?:hoeveel|wanneer|welke|welk|op\s+welk\w*|hoe\s+(?:laat|lang|vaak|groot|veel|duur)|waar\b|wat\b|wie\b))/i;
    const smallTalkRe = /^(?:hoe\s+gaat\s+het(?:\s+met\s+(?:u|jou|je))?|alles\s+goed|gaat\s+het\s+goed|hoe\s+is\s+het)\s*\??$/i;

    const chunks = rawText
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);

    const clauses = [];
    for (const chunk of chunks) {
      const isQuestionChunk = /\?/.test(chunk) || qStartRe.test(chunk);
      if (!isQuestionChunk) continue;
      const subParts = chunk.split(splitCombinedRe).flatMap((p) => p.split(splitCommaQRe));
      for (const sp of subParts) {
        const cleaned = sp.trim();
        if (cleaned.split(/\s+/).length >= 2) clauses.push(cleaned);
      }
    }

    if (clauses.length < needed) {
      return {
        hit: false,
        suffix: isRu
          ? (clauses.length === 0
              ? ` — вопросы не найдены (нужно задать ${needed} разных вопроса о курсе)`
              : ` — найден только ${clauses.length} вопрос; по заданию нужно ${needed} разных вопроса (можно двумя предложениями или в одном через «en»)`)
          : (clauses.length === 0
              ? ` — no questions found (ask ${needed} different questions about the course)`
              : ` — only ${clauses.length} question detected; the task asks for ${needed} different questions (two sentences or combined with 'en')`)
      };
    }

    const topicBuckets = [
      ["cost", /\b(kost\w*|prijs|prijzen|hoe\s+duur|betaal\w*|betalen|euro|geld|gratis|tarief)\b/i],
      ["start", /\b(startdatum|begindatum|begin\w*|start\w*)\b/i],
      ["days", /\b(welke\s+dag\w*|op\s+welke\s+dag\w*|hoe\s+vaak|per\s+week|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|weekend|doordeweeks)\b/i],
      ["time", /\b(hoe\s+laat|tijd\w*|lesuren|uur|uren|avond|ochtend|middag|rooster)\b/i],
      ["duration", /\b(hoe\s+lang|duurt|duren|maand\w*|weken|aantal\s+lessen|hoeveel\s+lessen|hoeveel\s+weken)\b/i],
      ["location", /\b(waar\b|adres|locatie|online|in\s+de\s+klas|gebouw|bereikbaar|parker\w*)\b/i],
      ["level", /\b(welk\s+niveau|niveau|a1|a2|b1|b2|beginner\w*|gevorderd\w*|intake|instaptoets)\b/i],
      ["group_size", /\b(hoe\s+groot|groep\w*|hoeveel\s+(?:mensen|personen|cursisten|studenten|deelnemers)|personen|cursisten|deelnemers)\b/i],
      ["exam_cert", /\b(examen|toets|certificaat|diploma|inburgering|proefles)\b/i],
      ["materials", /\b(boek\w*|materiaal|materialen|laptop|huiswerk)\b/i],
      ["registration", /\b(inschrij\w*|aanmeld\w*|plek|plaats|wachtlijst|meedoen)\b/i]
    ];

    const stopWords = new Set([
      "de", "het", "een", "en", "of", "ook", "nog", "precies", "eigenlijk", "graag",
      "alstublieft", "cursus", "avondcursus", "taalcursus", "les", "lessen", "nederlands",
      "van", "over", "voor", "in", "op", "is", "zijn", "kan", "kunt", "ik", "u", "mij", "me",
      "vertellen", "weten", "vragen", "wil", "er", "die", "dat", "wat", "hoe"
    ]);

    function normalizeClause(c) {
      return c
        .toLowerCase()
        .replace(/[^a-zà-ÿ0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w && !stopWords.has(w));
    }

    function jaccard(a, b) {
      if (!a.length || !b.length) return 0;
      const sa = new Set(a);
      const sb = new Set(b);
      let inter = 0;
      for (const x of sa) if (sb.has(x)) inter++;
      return inter / (sa.size + sb.size - inter);
    }

    const distinctClauses = [];
    let courseRelevantCount = 0;

    for (const c of clauses) {
      const tokens = normalizeClause(c);
      const exactKey = c.toLowerCase().replace(/[^a-zà-ÿ0-9]+/g, " ").trim();
      const isSmallTalk = smallTalkRe.test(c);
      const matchedTopics = isSmallTalk ? [] : topicBuckets.filter(([, re]) => re.test(c)).map(([name]) => name);

      let isDup = false;
      for (const prev of distinctClauses) {
        if (prev.exactKey === exactKey) { isDup = true; break; }
        if (tokens.length > 0 && prev.tokens.length > 0 && jaccard(tokens, prev.tokens) >= 0.75) { isDup = true; break; }
        if (matchedTopics.length === 1 && prev.topics.length === 1 && matchedTopics[0] === prev.topics[0]) {
          isDup = true; break;
        }
      }
      if (!isDup) {
        distinctClauses.push({ exactKey, tokens, topics: matchedTopics, isSmallTalk });
        if (matchedTopics.length > 0) {
          courseRelevantCount++;
        }
      }
    }

    if (distinctClauses.length < needed) {
      return {
        hit: false,
        suffix: isRu
          ? " — похоже, повторяется один и тот же вопрос или одна тема; проверьте, что в письме есть два разных вопроса о курсе"
          : " — it looks like the same question or topic is repeated; check that your email asks two different questions about the course"
      };
    }

    if (courseRelevantCount < needed) {
      return {
        hit: false,
        suffix: isRu
          ? (courseRelevantCount === 0
              ? ` — найдено ${distinctClauses.length} вопроса, но тема курса не распознана офлайн; проверьте самостоятельно, что оба вопроса относятся к курсу и отличаются по смыслу`
              : ` — найдено ${distinctClauses.length} вопроса, но только ${courseRelevantCount} распознан как вопрос о курсе; проверьте самостоятельно, что второй вопрос тоже относится к курсу`)
          : (courseRelevantCount === 0
              ? ` — ${distinctClauses.length} questions found, but course topics were not recognized offline; self-check that both questions are about the course and ask different things`
              : ` — ${distinctClauses.length} questions found, but only ${courseRelevantCount} matched a course topic offline; self-check that the second question is also about the course`)
      };
    }

    return {
      hit: true,
      suffix: isRu
        ? ` — найдено ${distinctClauses.length} разных вопроса о курсе (проверьте смысл по эталону)`
        : ` — ${distinctClauses.length} distinct course questions found (verify meaning against model answer)`
    };
  }

  function validateFormField(field, value, lang) {
    const isRu = resolveLang(lang) === "ru";
    const v = String(value || "").trim();
    if (!v) return { ok: false, msg: isRu ? "Поле не заполнено" : "Field is empty" };

    if (field.kind === "radio") {
      if (field.expectedValue && v !== field.expectedValue) {
        return {
          ok: false,
          msg: isRu
            ? (field.expectedHintRu || `По условию нужно выбрать вариант «${field.expectedValue}»`)
            : (field.expectedHintEn || `According to the prompt, select '${field.expectedValue}'`)
        };
      }
      if (field.expectedRegex && !new RegExp(field.expectedRegex, "i").test(v)) {
        return {
          ok: false,
          msg: isRu
            ? (field.expectedHintRu || "Выбранный вариант не соответствует условию задания")
            : (field.expectedHintEn || "The selected option does not match the prompt requirement")
        };
      }
      return { ok: true, msg: isRu ? "Выбор соответствует условию" : "Selection matches prompt" };
    }

    let baseRes;
    switch (field.validator) {
      case "postcode":
        baseRes = /^\d{4}\s?[A-Za-z]{2}$/.test(v)
          ? { ok: true, msg: isRu ? "Формат индекса верный (1234 AB)" : "Postal code format is valid (1234 AB)" }
          : { ok: false, msg: isRu ? "Неверный формат postcode — в NL нужно 4 цифры и 2 буквы (напр. 3511 AB)" : "Invalid postcode format — in NL use 4 digits and 2 letters (e.g. 3511 AB)" };
        break;
      case "phone":
        baseRes = v.replace(/\D/g, "").length >= 8
          ? { ok: true, msg: isRu ? "Телефон заполнен" : "Phone number filled in" }
          : { ok: false, msg: isRu ? "Слишком короткий номер телефона (нужно 8–10 цифр, напр. 0612345678)" : "Phone number is too short (needs 8–10 digits, e.g. 0612345678)" };
        break;
      case "email":
        baseRes = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? { ok: true, msg: isRu ? "E-mail корректный" : "Valid email address" }
          : { ok: false, msg: isRu ? "Проверьте формат e-mail (должен содержать @ и домен)" : "Check the email format (must include @ and a domain)" };
        break;
      case "date":
        baseRes = /^\d{1,2}[-./]\d{1,2}[-./]\d{2,4}$/.test(v) || /\d{1,2}\s+[a-z]{3,}\s+\d{4}/i.test(v)
          ? { ok: true, msg: isRu ? "Дата заполнена" : "Date filled in" }
          : { ok: false, msg: isRu ? "Укажите дату в формате дд-мм-гггг (напр. 14-05-1991)" : "Enter the date as dd-mm-yyyy (e.g. 14-05-1991)" };
        break;
      case "name":
        baseRes = v.split(/\s+/).length >= 2
          ? { ok: true, msg: isRu ? "Имя и фамилия заполнены" : "First and last name filled in" }
          : { ok: false, msg: isRu ? "Укажите и имя, и фамилию (voor- en achternaam)" : "Enter both first and last name (voor- en achternaam)" };
        break;
      case "address":
        baseRes = /[A-Za-zÀ-ÿ]{2,}/.test(v) && /\d+/.test(v)
          ? { ok: true, msg: isRu ? "Улица и номер дома заполнены" : "Street and house number filled in" }
          : { ok: false, msg: isRu ? "Укажите улицу И номер дома (напр. Kerkstraat 14)" : "Enter both street AND house number (e.g. Kerkstraat 14)" };
        break;
      case "amount":
        baseRes = /\d+/.test(v)
          ? { ok: true, msg: isRu ? "Сумма указана" : "Amount entered" }
          : { ok: false, msg: isRu ? "Укажите сумму ущерба цифрами в евро (напр. 180 euro)" : "Enter the damage amount in numbers/euros (e.g. 180 euro)" };
        break;
      case "open":
        baseRes = v.length >= 10
          ? { ok: true, msg: isRu ? "Ответ заполнен" : "Answer filled in" }
          : { ok: false, msg: isRu ? "Слишком короткий ответ — напишите полноценную фразу по-нидерландски" : "Answer is too short — write a complete phrase in Dutch" };
        break;
      default:
        baseRes = { ok: true, msg: isRu ? "Заполнено" : "Filled in" };
    }

    if (!baseRes.ok) return baseRes;

    if (field.minSentences && field.minSentences > 0) {
      const { substantiveSentences, properSentences, verbLikeSentences, provenFragments } = analyzeSentences(v);
      if (substantiveSentences.length < field.minSentences) {
        return {
          ok: false,
          msg: isRu
            ? `В этом поле нужно минимум ${field.minSentences} полных предложения (найдено фраз: ${substantiveSentences.length}; предложения из других полей не засчитываются).`
            : `This field requires at least ${field.minSentences} full sentences (phrases found: ${substantiveSentences.length}; sentences in other fields do not count).`
        };
      }
      if (verbLikeSentences.length < field.minSentences) {
        if (provenFragments.length > 0 && (substantiveSentences.length - provenFragments.length) < field.minSentences) {
          return {
            ok: false,
            msg: isRu
              ? `Найдено ${substantiveSentences.length} ${pluralRu(substantiveSentences.length, "короткая фраза", "короткие фразы", "коротких фраз")}, но не хватает ${field.minSentences} полных предложений с глаголом (подлежащее + глагол, «hele zinnen»).`
              : `Found ${substantiveSentences.length} short phrases, but fewer than ${field.minSentences} full sentences with a verb (subject + verb, 'hele zinnen').`
          };
        }
        return {
          ok: true,
          warn: isRu
            ? "Проверьте, есть ли в каждом предложении глагол (полные предложения «hele zinnen»)."
            : "Check that each sentence has a verb (complete sentences, 'hele zinnen').",
          msg: baseRes.msg
        };
      }
      if (properSentences.length < field.minSentences) {
        return {
          ok: true,
          warn: isRu
            ? `Проверьте заглавные буквы и знаки препинания в конце предложений в этом поле (${properSentences.length}/${substantiveSentences.length}).`
            : `Check capitalization and ending punctuation for each sentence in this field (${properSentences.length}/${substantiveSentences.length}).`,
          msg: baseRes.msg
        };
      }
    }

    return baseRes;
  }

  function evaluateOffline(task, answer, lang) {
    const activeLang = resolveLang(lang);
    const isRu = activeLang === "ru";
    const checks = [];
    const warnings = [];
    const isForm = task.type === "form";

    // ----- FORM EVALUATION (max 7 pts) -----
    if (isForm) {
      const fields = answer?.fields || {};
      let validCount = 0;
      let openTextParts = [];
      let textareaParts = [];
      let formatIssues = 0;

      for (const f of task.formFields) {
        const val = fields[f.id] || "";
        const res = validateFormField(f, val, activeLang);
        if (res.ok) {
          validCount++;
          if (res.warn) {
            checks.push({ level: "warn", text: `${f.labelNl}: ${res.warn}` });
          }
        } else {
          formatIssues++;
          checks.push({ level: "err", text: `${f.labelNl}: ${res.msg}` });
        }
        if (f.kind === "textarea") {
          textareaParts.push(val);
          openTextParts.push(val);
        } else if (f.kind === "radio" || f.id === "straat" || f.includeInChecks) {
          openTextParts.push(val);
        }
      }

      const combinedOpen = openTextParts.join(" ").trim();
      const allFieldText = Object.values(fields).join(" ");
      const hasCyrillic = /[А-Яа-яЁё]/.test(allFieldText);
      if (hasCyrillic) {
        checks.push({
          level: "err",
          text: isRu
            ? "Обнаружена кириллица! На экзамене DUO весь текст должен быть строго на нидерландском."
            : "Cyrillic characters detected! On the DUO exam, all text must be strictly in Dutch."
        });
      }

      let bulletHits = 0;
      for (const bc of (task.bulletChecks || [])) {
        const targetText = bc.fieldId ? String(fields[bc.fieldId] || "").trim() : combinedOpen;
        const hit = testBulletCheck(bc, targetText);
        if (hit) bulletHits++;
        const bcLabel = isRu ? bc.labelRu : (bc.labelEn || bc.labelRu);
        checks.push({
          level: hit ? "ok" : "warn",
          text: `${hit ? "✓" : "?"} ${bcLabel}${hit ? (isRu ? " — совпадение найдено (проверьте смысл по эталону)" : " — match found (verify meaning against model answer)") : (isRu ? " — не найдено подтверждение (проверьте по эталону)" : " — not clearly matched offline (compare with the model answer)")}`
        });
      }

      const totalFields = task.formFields.length;
      const totalBullets = (task.bulletChecks || []).length || 1;
      const emptyRubric = computeRubricTotal("form", {});
      return {
        source: "offline",
        lang: isRu ? "ru" : "en",
        ...emptyRubric,
        checks,
        summaryRu: isRu
          ? `Чек-лист самопроверки: заполнено полей ${validCount}/${totalFields}, совпадений по ключевым словам ${bulletHits}/${totalBullets}. Автопроверка не выставляет баллы — сверьте открытые поля с примером ответа ниже, нажмите «Проверить AI» или скопируйте ответ для своего AI.`
          : `Self-check checklist: valid fields ${validCount}/${totalFields}, keyword matches ${bulletHits}/${totalBullets}. Offline check does not assign points — compare open answers with the sample answer below, click “Check with AI”, or copy for an external AI.`
      };
    }

    // ----- FREE TEXT / EMAIL / WIJKKRANT / NOTE EVALUATION (max 10 pts) -----
    const text = String(answer?.text || "").trim();
    const sig = String(answer?.signature || "").trim();
    const needsSig = task.type === "email" || task.type === "note";
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const hasCyrillic = /[А-Яа-яЁё]/.test(text);

    if (hasCyrillic) {
      checks.push({
        level: "err",
        text: isRu
          ? "Обнаружена кириллица! На экзамене DUO текст должен быть написан полностью на нидерландском."
          : "Cyrillic characters detected! On the DUO exam, the text must be written entirely in Dutch."
      });
    }

    // Evaluate bullet/topic coverage first so non-explicit sentence benchmarks never fire red err when all points are covered
    let bulletHits = 0;
    const totalBullets = (task.bulletChecks || []).length || 1;
    const bulletCheckItems = [];
    for (const bc of (task.bulletChecks || [])) {
      const bcLabel = isRu ? bc.labelRu : (bc.labelEn || bc.labelRu);
      if (bc.checkType === "minDistinctQuestions") {
        const qRes = evaluateDistinctQuestions(text, bc.minQuestions || 2, isRu);
        if (qRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: qRes.hit ? "ok" : "warn",
          text: `${qRes.hit ? "✓" : "?"} ${bcLabel}${qRes.suffix}`
        });
        continue;
      }
      const hit = testBulletCheck(bc, text);
      if (hit) bulletHits++;
      const hitSuffix = task.optionalPrompts
        ? (isRu ? " — тема распознана (ориентиры «Denk aan» необязательны; сверьтесь с примером)" : " — topic recognized ('Denk aan' prompts are optional; compare with sample)")
        : (isRu ? " — ключевые слова найдены (проверьте смысл по эталону)" : " — keywords matched (verify meaning against model answer)");
      const missSuffix = task.optionalPrompts
        ? (isRu ? " — офлайн не распознаны ключевые слова по теме (проверьте самостоятельно, что текст раскрывает тему; пункты «Denk aan» необязательны)" : " — topic keywords not matched offline (self-check that your text covers the topic; 'Denk aan' prompts are optional)")
        : (isRu ? " — проверьте, раскрыт ли этот пункт задания!" : " — check whether you covered this task requirement!");
      bulletCheckItems.push({
        level: hit ? "ok" : "warn",
        text: `${hit ? "✓" : "?"} ${bcLabel}${hit ? hitSuffix : missSuffix}`
      });
    }
    const allBulletsHit = bulletHits >= totalBullets;

    // Sentence structure & completeness check ("Schrijf in hele zinnen"), protecting common Dutch abbreviations
    const { rawSentences, properSentences, verbLikeSentences, provenFragments } = analyzeSentences(text);
    const minS = task.minSentences || 3;
    const explicitMin = /minimaal\s+(?:twee|2|drie|3|vier|4)\s+(?:hele\s+)?zinnen/i.test(task.instructionNl || "");
    const nonFragmentCount = rawSentences.length - provenFragments.length;

    if (explicitMin) {
      if (rawSentences.length < minS) {
        checks.push({
          level: "err",
          text: isRu
            ? `Слишком мало предложений: найдено ${rawSentences.length}, в задании требуется минимум ${minS} полных предложения («Schrijf in hele zinnen»).`
            : `Too few sentences: found ${rawSentences.length}, this task asks for at least ${minS} full sentences ('Schrijf in hele zinnen').`
        });
      } else if (verbLikeSentences.length < minS) {
        if (provenFragments.length > 0 && nonFragmentCount < minS) {
          checks.push({
            level: "err",
            text: isRu
              ? `Найдено ${rawSentences.length} ${pluralRu(rawSentences.length, "короткая фраза", "короткие фразы", "коротких фраз")}, но не хватает ${minS} полных предложений с глаголом (подлежащее + глагол, «Schrijf in hele zinnen»).`
              : `Found ${rawSentences.length} short phrases, but fewer than ${minS} full sentences with a verb (subject + verb, 'Schrijf in hele zinnen').`
          });
        } else {
          checks.push({
            level: "warn",
            text: isRu
              ? "Проверьте, есть ли в каждом предложении глагол (в задании нужны полные предложения «Schrijf in hele zinnen»)."
              : "Check that each sentence has a verb (this task asks for complete sentences, 'Schrijf in hele zinnen')."
          });
        }
      } else {
        checks.push({
          level: "ok",
          text: isRu
            ? `✓ Количество предложений: ${rawSentences.length} (минимум по заданию: ${minS}).`
            : `✓ Sentence count: ${rawSentences.length} (task minimum: ${minS}).`
        });
      }
    } else if (rawSentences.length === 0 || wordCount < 4) {
      checks.push({
        level: "err",
        text: isRu
          ? `Слишком короткий ответ: найдено ${rawSentences.length} предл. (${wordCount} слов). Напишите связный ответ полными предложениями («Schrijf in hele zinnen»).`
          : `Answer is too short: found ${rawSentences.length} sentence(s) (${wordCount} words). Write a complete response in full sentences ('Schrijf in hele zinnen').`
      });
    } else if (verbLikeSentences.length === 0) {
      checks.push({
        level: nonFragmentCount === 0 ? "err" : "warn",
        text: isRu
          ? "Проверьте, есть ли в каждом предложении глагол («Schrijf in hele zinnen»)."
          : "Check that each sentence has a verb ('Schrijf in hele zinnen')."
      });
    } else if (rawSentences.length < minS) {
      checks.push({
        level: allBulletsHit ? "ok" : "warn",
        text: isRu
          ? (allBulletsHit
            ? `✓ Количество предложений: ${rawSentences.length} — все пункты задания отмечены (учебный ориентир тренажёра — около ${minS}, это не жёсткая норма).`
            : `Предложений: ${rawSentences.length} (учебный ориентир тренажёра — около ${minS}, не жёсткая норма; проверьте, все ли пункты задания раскрыты).`)
          : (allBulletsHit
            ? `✓ Sentence count: ${rawSentences.length} — all task points detected (trainer study guideline is around ${minS}, not a strict rule).`
            : `Sentences: ${rawSentences.length} (trainer study guideline is around ${minS}, not a strict rule; check whether all task points are covered).`)
      });
    } else {
      checks.push({
        level: "ok",
        text: isRu
          ? `✓ Количество предложений: ${rawSentences.length} (учебный ориентир: около ${minS}).`
          : `✓ Sentence count: ${rawSentences.length} (study guideline: around ${minS}).`
      });
    }

    if (rawSentences.length > 0 && properSentences.length < rawSentences.length) {
      checks.push({
        level: "warn",
        text: isRu
          ? `Пунктуация/заглавные: ${properSentences.length} из ${rawSentences.length} предложений начинаются с заглавной буквы и заканчиваются точкой/«?»/«!».`
          : `Punctuation/capitalization: ${properSentences.length} of ${rawSentences.length} sentences start with a capital letter and end with '.', '?', or '!'.`
      });
    } else if (rawSentences.length > 0 && properSentences.length === rawSentences.length && nonFragmentCount > 0) {
      checks.push({
        level: "ok",
        text: isRu
          ? "✓ Заглавные буквы и знаки препинания в конце предложений соблюдены."
          : "✓ Capitalization and ending punctuation are properly used."
      });
    }

    if (needsSig) {
      if (sig.length >= 2) {
        checks.push({
          level: "ok",
          text: isRu
            ? `✓ Подпись внизу бланка указана («${sig}»).`
            : `✓ Signature at the bottom is filled in ('${sig}').`
        });
      } else {
        checks.push({
          level: "warn",
          text: isRu
            ? "Не забудьте дописать своё имя в поле подписи под «Groetjes / Vriendelijke groet»!"
            : "Don't forget to write your name in the signature field below 'Groetjes / Vriendelijke groet'!"
        });
      }
    }

    for (const item of bulletCheckItems) checks.push(item);

    // A2 Grammar & Tone Trap Detectors
    let grammarTraps = 0;
    const invBug = text.match(/\b(morgen|gisteren|daarom|straks|meestal|volgende\s+week|vorige\s+week|op\s+(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag))\s+ik\s+(ga|ben|heb|wil|kan|moet|werk|kom|doe|eet|fiets|woon)\b/i);
    if (invBug) {
      grammarTraps++;
      warnings.push(
        isRu
          ? `Порядок слов (инверсия): «${invBug[0]}» → после слова времени глагол должен стоять на 2-м месте перед «ik» (напр. «Morgen ga ik...»).`
          : `Word order (inversion): '${invBug[0]}' → after a time expression, the verb must come in 2nd position before 'ik' (e.g. 'Morgen ga ik...').`
      );
    }

    // Only flag genuine bijzin verb-order errors (e.g. "omdat ik ben ziek", NOT valid modals "omdat ik moet werken" or perfectum "omdat ik heb gewerkt")
    const bijzinBug = text.match(/\b(omdat|als|dat)\s+(ik|hij|zij|wij|we|jij|je|u)\s+(ben|is|zijn|heb|heeft|hebben)\s+(ziek|thuis|niet|geen|een|mijn|op|in|te|erg|heel|blij|boos|druk|vrij|jarig|kapot|weg)\b/i);
    if (bijzinBug) {
      grammarTraps++;
      warnings.push(
        isRu
          ? `Придаточное предложение: «${bijzinBug[0]}» → после «omdat/als/dat» глагол уходит в конец (или замените «omdat» на безопасное «want»!).`
          : `Subordinate clause: '${bijzinBug[0]}' → after 'omdat/als/dat', the verb moves to the end (or replace 'omdat' with the safer 'want'!).`
      );
    }

    const ikVerbBug = text.match(/\bik\s+(werkt|woont|komt|maakt|vraagt|schrijft|speelt|leert|koopt|zoekt|reist)\b/i);
    if (ikVerbBug) {
      grammarTraps++;
      warnings.push(
        isRu
          ? `Форма глагола с «ik»: «${ikVerbBug[0]}» → с «ik» окончание -t не ставится (ik werk, ik kom, ik schrijf).`
          : `Verb form with 'ik': '${ikVerbBug[0]}' → never add -t with 'ik' (ik werk, ik kom, ik schrijf).`
      );
    }

    if (task.tone === "formal" && /\b(hoi|doei|kus|liefs)\b/i.test(text)) {
      grammarTraps++;
      warnings.push(
        isRu
          ? "Тон письма: обнаружено неформальное слово (hoi/doei/kus/liefs) в формальном письме — на A2 лучше использовать нейтрально-вежливый стиль."
          : "Tone of email: informal word detected (hoi/doei/kus/liefs) in a formal email — on A2, use a neutral polite register."
      );
    }

    const capDays = text.match(/(?<!^|[.!?]\s)\b(Maandag|Dinsdag|Woensdag|Donderdag|Vrijdag|Zaterdag|Zondag|Januari|Februari|Maart|April|Mei|Juni|Juli|Augustus|September|Oktober|November|December)\b/);
    if (capDays) {
      warnings.push(
        isRu
          ? `Орфография: «${capDays[0]}» — дни недели и месяцы в нидерландском пишутся с маленькой буквы внутри предложения.`
          : `Spelling: '${capDays[0]}' — days of the week and months are written in lowercase in Dutch unless at the start of a sentence.`
      );
    }

    for (const w of warnings) checks.push({ level: "err", text: w });

    // Coherentie connectors & DUO reference words (en/maar/want/omdat + hij/zij/ze/die/dat)
    const hasConnector = /\b(en|of|maar|want|dus|omdat|daarom|daardoor|ook|als|dan|toen|zodat|hij|zij|ze|die|dat)\b/i.test(text);
    if (hasConnector) {
      checks.push({
        level: "ok",
        text: isRu
          ? "✓ Использованы слова-связки или местоимения-отсылки (en / maar / want / omdat / hij / zij / dat) — помогает связности текста (Coherentie)."
          : "✓ Linking or reference words used (en / maar / want / omdat / hij / zij / dat) — supports text cohesion (Coherentie)."
      });
    } else {
      checks.push({
        level: "warn",
        text: isRu
          ? "Проверьте, понятно ли связаны предложения. Причину или логический переход удобно ввести через want, omdat, maar или dus."
          : "Check that your sentences connect clearly. Linking words like want, omdat, maar, or dus help introduce reasons and transitions."
      });
    }

    const emptyRubric = computeRubricTotal(task.type, {});

    return {
      source: "offline",
      lang: isRu ? "ru" : "en",
      ...emptyRubric,
      checks,
      wordCount,
      sentenceCount: rawSentences.length,
      summaryRu: isRu
        ? `Чек-лист самопроверки: слов — ${wordCount}, предложений — ${rawSentences.length}, совпадений по пунктам — ${bulletHits}/${totalBullets}. Офлайн-проверка не выставляет баллы — сверьте текст с примером ответа ниже, нажмите «Проверить AI» или скопируйте ответ для своего AI.`
        : `Self-check checklist: ${wordCount} words, ${rawSentences.length} sentences, ${bulletHits}/${totalBullets} keyword matches. Offline check does not assign a score — compare your text with the sample answer below, click “Check with AI”, or copy for an external AI.`
    };
  }

  function formatAnswerForPrompt(task, answer, lang) {
    const isRu = resolveLang(lang) === "ru";
    const emptyLabel = isRu ? "(пусто)" : "(empty)";
    const sheetLabel = isRu ? "Бланк" : "Sheet";
    const sigLabel = isRu ? "Подпись под" : "Signature under";
    const missingSig = isRu ? "(не указана)" : "(not provided)";
    if (task.type === "form") {
      const fields = answer?.fields || {};
      return task.formFields.map((f) => `- ${f.labelNl}: ${fields[f.id] || emptyLabel}`).join("\n");
    }
    const parts = [];
    if (task.emailMeta) parts.push(`[${sheetLabel}: ${task.emailMeta.salutation}]`);
    if (task.noteMeta) parts.push(`[${sheetLabel}: ${task.noteMeta.salutation}]`);
    parts.push(String(answer?.text || emptyLabel).trim());
    if (task.emailMeta) parts.push(`[${sigLabel} "${task.emailMeta.closing}"]: ${answer?.signature || missingSig}`);
    if (task.noteMeta) parts.push(`[${sigLabel} "${task.noteMeta.closing}"]: ${answer?.signature || missingSig}`);
    return parts.join("\n");
  }

  function buildFieldConstraintsNote(task, isRu) {
    const notes = [];
    if (task.instructionNl) {
      notes.push(isRu ? `Инструкция задания: ${task.instructionNl}` : `Task instruction: ${task.instructionNl}`);
    }
    if (task.type === "form" && Array.isArray(task.formFields)) {
      for (const f of task.formFields) {
        if (f.expectedValue) {
          notes.push(
            isRu
              ? `Обязательный выбор для поля «${f.labelNl}»: ${f.expectedValue}`
              : `Required selection for field '${f.labelNl}': ${f.expectedValue}`
          );
        }
        if (f.minSentences) {
          notes.push(
            isRu
              ? `Поле «${f.labelNl}»: требуется минимум ${f.minSentences} полных предложения именно в этом поле (предложения из других полей не засчитываются).`
              : `Field '${f.labelNl}': requires at least ${f.minSentences} full sentences specifically inside this field (sentences from other fields do not count).`
          );
        }
      }
    }
    const sheetMeta = task.emailMeta || task.noteMeta;
    if (sheetMeta && (sheetMeta.salutation || sheetMeta.closing)) {
      notes.push(
        isRu
          ? `Приветствие («${sheetMeta.salutation || ""}») и заключительная фраза («${sheetMeta.closing || ""}») УЖЕ напечатаны на бланке — НЕ снижай балл и не делай замечание, что кандидат не написал их заново.`
          : `The salutation ("${sheetMeta.salutation || ""}") and closing ("${sheetMeta.closing || ""}") are ALREADY pre-printed on the exam sheet — do NOT deduct points or advise the candidate to add them.`
      );
    }
    if (task.aiCriteriaNote) {
      notes.push(isRu ? `Дополнительные критерии проверки: ${task.aiCriteriaNote}` : `Specific evaluation criteria: ${task.aiCriteriaNote}`);
    }
    return notes.length ? "\n" + notes.join("\n") : "";
  }

  function buildAiPrompt(task, answer, lang) {
    const activeLang = resolveLang(lang);
    const isRu = activeLang === "ru";
    const isForm = task.type === "form";
    const bullets = (task.bulletsNl || []).map((b) => `• ${b}`).join("\n");
    const extraNotes = buildFieldConstraintsNote(task, isRu);

    const isOptional = !!task.optionalPrompts;
    if (isRu) {
      const rubric = isForm
        ? `Таблица критериев по модели DUO (Beoordelingsmodel) для ФОРМУЛЯРА (макс. 7 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (если 0 -> всё задание = 0 по правилу Preconditie!)
- Spelling: 0–2
- Woordgebruik: 0–2`
        : `Таблица критериев по модели DUO (Beoordelingsmodel) для ПИСЬМА/ТЕКСТА (макс. 10 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (${isOptional ? "раскрыта ли тема и есть ли минимум 3 полных предложения?" : "выполнены ли все пункты задания?"} если 0 -> всё задание = 0!)
- Grammaticale correctheid: 0–2 (уровень A2: базовый порядок слов, глаголы)
- Spelling en interpunctie: 0–2 (орфография, заглавные буквы, точки)
- Woordgebruik: 0–2 (уместные слова A2 и тон)
- Coherentie: 0–1 (связки, логика, подпись)`;

      const picNote = task.pictures?.length ? `\nНа картинках задания изображено: ${task.pictures.join(", ")}.` : "";
      const bulletsSectionRu = bullets
        ? (isOptional
            ? "\nНеобязательные ориентиры («Denk aan» — можно писать по теме и без них):\n" + bullets
            : "\nОбязательные пункты:\n" + bullets)
        : "";
      const item2Ru = isOptional
        ? "2. По теме и объёму (минимум 3 полных предложения): раскрыта ли тема? Не снижай балл, если кандидат написал хороший текст по теме без необязательных примеров из «Denk aan»."
        : "2. По каждому пункту задания: выполнен / частично / пропущен.";

      return `Ты — опытный преподаватель нидерландского языка и проверяющий по формату Inburgeringsexamen Schrijven A2.
Оцени ответ кандидата по критериям Beoordelingsmodel Schrijven A2 (не требуй уровня B1/B2, оценивай честно для A2!).

ЗАДАНИЕ (${task.titleNl}):
${task.contextNl}
${bulletsSectionRu}${picNote}${extraNotes}

${rubric}

ОТВЕТ КАНДИДАТА:
${formatAnswerForPrompt(task, answer, "ru")}

Пожалуйста, выдай на русском языке:
1. Баллы по каждому критерию и итог (${isForm ? "X/7" : "X/10"}), с проверкой правила Preconditie.
${item2Ru}
3. Конкретные исправления ошибок (было → как правильно на A2 → короткое объяснение).
4. Вердикт: соответствует ли ответ уровню Schrijven A2 или нужна доработка.`;
    }

    const rubricEn = isForm
      ? `DUO-style Beoordelingsmodel rubric for a FORM (max 7 points):
- Adequaatheid / begrijpelijkheid: 0–3 (if 0 -> entire task = 0 under the Preconditie rule!)
- Spelling: 0–2
- Woordgebruik: 0–2`
      : `DUO-style Beoordelingsmodel rubric for an EMAIL / TEXT (max 10 points):
- Adequaatheid / begrijpelijkheid: 0–3 (${isOptional ? "is the topic covered in at least 3 full sentences?" : "are all required points covered?"} if 0 -> entire task = 0!)
- Grammaticale correctheid: 0–2 (A2 level: basic word order, verbs)
- Spelling en interpunctie: 0–2 (spelling, capital letters, punctuation)
- Woordgebruik: 0–2 (appropriate A2 vocabulary and tone)
- Coherentie: 0–1 (linking words, logic, signature)`;

    const picNoteEn = task.pictures?.length ? `\nVisuals shown in the task: ${task.pictures.join(", ")}.` : "";
    const bulletsSectionEn = bullets
      ? (isOptional
          ? "\nOptional guiding ideas ('Denk aan' — NOT required; any on-topic answer of at least 3 full sentences is valid):\n" + bullets
          : "\nRequired points:\n" + bullets)
      : "";
    const item2En = isOptional
      ? "2. Topic and length (at least 3 full sentences): is the topic covered? Do not deduct points if the candidate writes a good on-topic story without using the optional 'Denk aan' ideas."
      : "2. For each required point: completed / partial / missing.";

    return `You are an experienced Dutch NT2 teacher evaluating a practice response for the Inburgeringsexamen Schrijven A2.
Grade the candidate's response according to the Beoordelingsmodel Schrijven A2 criteria (do not require B1/B2 — grade fairly at A2 level!).

TASK (${task.titleNl}):
${task.contextNl}
${bulletsSectionEn}${picNoteEn}${extraNotes}

${rubricEn}

CANDIDATE'S ANSWER:
${formatAnswerForPrompt(task, answer, "en")}

Please provide in English:
1. Points for each criterion and total (${isForm ? "X/7" : "X/10"}), checking the Preconditie rule.
${item2En}
3. Specific corrections (original → correct A2 Dutch → brief explanation).
4. Verdict: does this answer meet the Schrijven A2 level or need improvement?`;
  }

  async function evaluateWithServerAi({ task, answer, imageDataUrl, lang, turnstileToken }) {
    const activeLang = resolveLang(lang);
    const isRu = activeLang === "ru";

    const resp = await fetch("/api/grade", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        taskId: task.id,
        lang: activeLang,
        answer,
        imageDataUrl: imageDataUrl || "",
        turnstileToken: turnstileToken || ""
      })
    });

    let data = null;
    try {
      data = await resp.json();
    } catch (e) {
      data = null;
    }

    if (!resp.ok) {
      const code = data?.error || `http_${resp.status}`;
      const apiLimit = typeof data?.limit === "number" ? data.limit : null;
      const limitSuffix = apiLimit !== null ? ` (${apiLimit}/${apiLimit})` : "";
      const err = new Error(
        code === "ip_limit"
          ? (isRu
              ? `Дневной лимит AI-проверок исчерпан${limitSuffix}. Нажмите бесплатную кнопку «Скопировать для AI» — она без ограничений.`
              : `Daily AI limit reached${limitSuffix}. Use the free “Copy for AI” button — it has no limit.`)
          : code === "global_limit"
            ? (isRu
                ? "Общий дневной лимит сайта на AI-проверку исчерпан. Используйте «Скопировать для AI» или попробуйте завтра."
                : "Daily site AI quota reached. Please use “Copy for AI” or try again tomorrow.")
            : code === "turnstile_failed" || code === "turnstile_required"
              ? (isRu
                  ? "Проверка защиты от ботов не пройдена — нажмите «Проверить через AI» ещё раз."
                  : "Bot verification did not complete — please click “Check with AI” again.")
              : code === "ai_not_configured"
                ? (isRu
                    ? "Встроенная AI-проверка ещё активируется — пока воспользуйтесь кнопкой «Скопировать для AI»."
                    : "Built-in AI grading is being activated — please use “Copy for AI” in the meantime.")
                : code === "empty_answer"
                  ? (isRu
                      ? "Сначала напишите ответ или загрузите фото рукописного листа."
                      : "Please write your answer or upload a handwritten sheet photo first.")
                  : (isRu
                      ? `Сервер AI временно недоступен (${code}). Попытка не списана — попробуйте снова или нажмите «Скопировать для AI».`
                      : `AI service temporarily unavailable (${code}). Your daily quota was not used — try again or use “Copy for AI”.`)
      );
      err.code = code;
      err.remaining = typeof data?.remaining === "number" ? data.remaining : null;
      err.limit = apiLimit;
      throw err;
    }

    return {
      source: "ai",
      schemaVersion: 2,
      scores: data.scores || {},
      total: data.total,
      max: data.max,
      graded: true,
      zeroedByPreconditie: !!data.preconditieFailed,
      transcribedText: data.transcribedText || "",
      bulletResults: Array.isArray(data.bulletResults) ? data.bulletResults : [],
      corrections: Array.isArray(data.corrections) ? data.corrections : [],
      summaryRu: data.summaryRu || (isRu ? "AI-проверка завершена." : "AI evaluation complete."),
      remaining: typeof data.remaining === "number" ? data.remaining : null,
      limit: typeof data.limit === "number" ? data.limit : 30
    };
  }

  return {
    computeRubricTotal,
    pointsToDuoGrade,
    evaluateOffline,
    buildAiPrompt,
    evaluateWithServerAi
  };
})();
