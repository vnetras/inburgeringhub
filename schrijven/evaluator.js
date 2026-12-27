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

  const DUTCH_VERB_RE = /\b(ben|bent|is|zijn|was|waren|heb|hebt|heeft|hebben|had|hadden|kan|kunt|kunnen|kon|konden|wil|wilt|willen|wilde|wilden|moet|moeten|moest|moesten|mag|mogen|mocht|zal|zult|zullen|zou|zouden|ga|gaat|gaan|ging|gingen|kom|komt|komen|kwam|kwamen|doe|doet|doen|deed|deden|sta|staat|staan|stond|stonden|lig|ligt|liggen|lag|lagen|zit|zitten|zat|zaten|word|wordt|worden|werd|werden|blijf|blijft|blijven|bleef|bleven|leer|leert|leren|leerde|geleerd|oefen|oefent|oefenen|oefende|geoefend|volg|volgt|volgen|volgde|gevolgd|spreek|spreekt|spreken|sprak|gesproken|praat|praten|praatte|gepraat|schrijf|schrijft|schrijven|schreef|geschreven|lees|leest|lezen|las|lazen|gelezen|luister|luistert|luisteren|luisterde|vind|vindt|vinden|vond|vonden|gevonden|werk|werkt|werken|werkte|gewerkt|woon|woont|wonen|woonde|gewoond|wacht|wachten|wachtte|gewacht|krijg|krijgt|krijgen|kreeg|gekregen|gebruik|gebruikt|gebruiken|gebruikte|kijk|kijkt|kijken|keek|bekijk|bekijkt|bekijken|bekeek|nakijk|nakijkt|nakijken|zie|ziet|zien|zag|zagen|hoor|hoort|horen|hoorde|weet|weten|wist|help|helpt|helpen|hielp|geholpen|koop|koopt|kopen|kocht|gekocht|betaal|betaalt|betalen|betaalde|mis|mist|missen|miste|begin|begint|beginnen|begon|begonnen|stop|stopt|stoppen|stopte|maak|maakt|maken|maakte|gemaakt|schoonmaak|schoonmaakt|schoonmaken|neem|neemt|nemen|nam|genomen|overnemen|overneemt|hou|houd|houdt|houden|hield|hielden|probeer|probeert|proberen|probeerde|studeer|studeert|studeren|studeerde|ken|kent|kennen|kende|bak|bakt|bakken|bakte|bakten|speel|speelt|spelen|speelde|speelden|gespeeld|dans|danst|dansen|danste|gedanst|fiets|fietst|fietsen|fietste|gefietst|wandel|wandelt|wandelen|wandelde|gewandeld|zwem|zwemt|zwemmen|zwom|zwommen|gezwommen|duik|duikt|duiken|dook|win|wint|winnen|won|gewonnen|verlies|verliest|verliezen|verloor|loop|loopt|lopen|liep|gelopen|ren|rent|rennen|rende|spring|springt|springen|sprong|rij|rijd|rijdt|rijden|reed|gereden|autorijden|meerijd|meerijdt|meerijden|vlieg|vliegt|vliegen|vloog|vaar|vaart|varen|voer|eet|eten|at|aten|gegeten|drink|drinkt|drinken|dronk|gedronken|slaap|slaapt|slapen|sliep|geslapen|bel|belt|bellen|belde|gebeld|stuur|stuurt|sturen|stuurde|gestuurd|vraag|vraagt|vragen|vroeg|gevraagd|geef|geeft|geven|gaf|gegeven|val|valt|vallen|viel|gevallen|inval|invalt|invallen|breek|breekt|breken|brak|gebroken|verstuik|verstuikt|verstuikte|stinkt|lekt|lekken|ontbreekt|ontbreken|kook|kookt|koken|kookte|gekookt|reis|reist|reizen|reisde|gereisd|vier|viert|vieren|vierde|gevierd|draag|draagt|dragen|droeg|gedragen|verhuis|verhuist|verhuizen|verhuisde|verhuisd|schijn|schijnt|schijnen|regen|regent|regenen|waai|waait|waaien|waaide|sneeuw|sneeuwt|sneeuwen|bloei|bloeit|bloeien|nodig|nodigt|nodigen|uitgenodigd|bedank|bedankt|bedanken|feliciteer|feliciteert|feliciteren|gefeliciteerd|solliciteer|solliciteert|solliciteren|verzet|verzetten|ruil|ruilt|ruilen|haal|haalt|halen|haalde|gehaald|inhalen|ophalen|opzeg|opzeggen|zet|zetten|leg|legt|leggen|legde|gelegd|pak|pakt|pakken|pakte|gepakt|breng|brengt|brengen|bracht|terugbreng|terugbrengt|terugbrengen|vertrek|vertrekt|vertrekken|vertrok|verzamel|verzamelt|verzamelen|bezoek|bezoekt|bezoeken|bezocht|fotografeer|fotografeert|fotograferen|schilder|schildert|schilderen|geschilderd|teken|tekent|tekenen|tuinier|tuiniert|tuinieren|zing|zingt|zingen|zong|zongen|gezongen|poets|poetst|poetsen|stofzuig|stofzuigt|stofzuigen|dweil|dweilt|dweilen|strijk|strijkt|strijken|was|wast|wassen|afwassen|sluit|sluiten|sloot|vertel|vertelt|vertellen|vertelde|spijt|bied|biedt|bieden|aanbied|aanbiedt|aanbieden|voel|voelt|voelen|voelde|oppas|oppast|oppassen|past|passen|groei|groeit|groeien|groeide|opgegroeid|herkans|herkanst|herkansen|zoek|zoekt|zoeken|zocht|heet|heten|heette|kost|kosten|kostte|duurt|duren|start|starten|repareer|repareert|repareren|opruimen|ruim|ruimt|vergeet|vergeten|vergat|lukt|lukken|zeg|zegt|zeggen|zei|zeiden|laat|laten|liet|denk|denkt|denken|dacht|gym|gymt|gymmen|trouw|trouwt|trouwen|trouwde|bereik|bereikt|bereiken|schikt|omruilen|bevestig|bevestigt|bevestigen|geniet|genieten|genoot|lach|lacht|lachen|lachte|huil|huilt|huilen|huilde|trek|trekt|trekken|trok|aantrekken|droom|droomt|dromen|droomde|verkoop|verkoopt|verkopen|verkocht|huur|huurt|huren|huurde|leen|leent|lenen|leende|geleend|hoef|hoeft|hoeven|hoefde|hang|hangt|hangen|ophangen|opgehangen|steel|steelt|stelen|stal|gestolen|klopt|kloppen|controleer|controleert|controleren|vervang|vervangt|vervangen|schenk|schenkt|schenken|mail|mailt|mailen|reageer|reageert|reageren|reageerde|langskom|langskomt|langskomen|sport|sporten|sportte|gesport|voetbal|voetbalt|voetballen|voetbalde|gevoetbald|tennis|tennist|tennissen|tenniste|getennist|turn|turnt|turnen|turnde|geturnd|hardloop|hardloopt|hardlopen|hardliep)\b/i;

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
    if (Array.isArray(bc.allRegex) && bc.allRegex.length) {
      return bc.allRegex.every((pat) => new RegExp(pat, "i").test(targetText));
    }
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

  function hasNamedColleagueCover(text, excludeNames) {
    const coverCueRe = /\b(overnem\w*|neemt[^.!?]{0,30}\bover\b|vervang\w*|inval\w*|valt[^.!?]{0,25}\bin\b|werkt[^.!?]{0,25}\bvoor\s+mij\b|voor\s+mij\s+(?:werk\w*|inval\w*)|mijn\s+(?:werk|dienst|taken|shift))\b/i;
    const askManagerRe = /\b(kunt\s+u|kan\s+u|wilt\s+u|wil\s+u|zou\s+u|zoek\w*|regel\w*|iemand|een\s+(?:andere\s+)?collega|wie\s+kan)\b/i;
    const negCoverRe = /\b(niet|geen\s+tijd|lukt\s+(?:hem|haar|mij|me)?\s*niet|is\s+ziek|op\s+vakantie)\b/i;
    const nonNames = new Set([
      "ik", "mijn", "uw", "u", "collega", "meneer", "mevrouw", "beste", "vriendelijke", "groet", "groetjes",
      "hallo", "hoi", "op", "in", "de", "het", "een", "maar", "en", "want", "omdat", "dus", "dan", "ook",
      "zij", "ze", "hij", "we", "wij", "jij", "je", "kunt", "kan", "mag", "wil", "moet", "misschien", "hopelijk",
      "alvast", "bedankt", "volgende", "deze", "morgen", "vandaag", "overmorgen", "helaas", "graag", "werk",
      "dienst", "taken", "shift", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag",
      "januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december",
      ...(excludeNames || []).map((n) => String(n).toLowerCase())
    ]);
    const clauses = String(text || "")
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+|,\s*(?=(?:maar|dus|daarom|want|omdat)\b)|\s+\b(?:maar|dus|daarom|want|omdat)\b\s+|\s+\ben\b\s+(?=(?:mijn\s+collega\b|[A-ZÀ-Ÿ][a-zà-ÿ]{1,}\s+(?:kan|neemt|werkt|valt|vervangt|wil)\b))/i)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    return clauses.some((cl) => {
      if (!coverCueRe.test(cl) || askManagerRe.test(cl) || negCoverRe.test(cl)) return false;
      const capWords = cl.match(/\b[A-ZÀ-Ÿ][a-zà-ÿ]{1,}\b/g) || [];
      return capWords.some((w) => !nonNames.has(w.toLowerCase()));
    });
  }

  function evaluateBothItemsDescribed(text, isRu) {
    const raw = String(text || "").trim();
    const item1Re = /\b(rugzak|tas|sporttas|schooltas)\b/i;
    const item2Re = /\b(jas|jack|vest|trainingsjas|sportjas|winterjas|hoodie)\b/i;
    const pluralRe = /\b(ze|zij|allebei|beide|spullen|dingen)\b/i;
    const attrRe = /\b(blauw\w*|rood|rode|groen\w*|geel|gele|bruin\w*|oranje|wit\w*|zwart\w*|grijs|grijze|donker\w*|licht\w*|streep|strepen|gestreept\w*|capuchon|rits|voorvak|zijvak|vak\w*|zak\w*|groot|grote|klein\w*|sportief|sportieve|lang\w*|kort\w*|nieuw\w*|oud\w*|dik\w*|dun\w*|mooi\w*)\b/gi;
    const attrs = (raw.match(attrRe) || []).map((w) => w.toLowerCase());
    const uniqueAttrs = new Set(attrs);

    if (attrs.length === 0) {
      return {
        hit: false,
        suffix: isRu
          ? " — опишите обе вещи (цвет или детали для ч/б печати: полоски, капюшон, молния, размер)"
          : " — describe both items (color or non-color details like stripes, hood, zipper, size)"
      };
    }

    const clauses = raw
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+|;\s*|,\s*|\s+\ben\b\s+(?=(?:mijn|de|het|een)\s+(?:rugzak|tas|sporttas|schooltas|jas|jack|vest|trainingsjas|sportjas|winterjas|hoodie)\s+(?:is|was|heeft|had)\b)/i)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);

    let item1Described = false;
    let item2Described = false;
    let pluralDescribed = false;
    let anyItem1 = false;
    let anyItem2 = false;
    let lastItem = 0;

    for (const cl of clauses) {
      const c1 = item1Re.test(cl);
      const c2 = item2Re.test(cl);
      const cPl = pluralRe.test(cl);
      const cAttr = (cl.match(attrRe) || []).length > 0;
      if (c1) anyItem1 = true;
      if (c2) anyItem2 = true;
      if (c1 && c2) {
        if (cAttr) {
          item1Described = true;
          item2Described = true;
        }
        lastItem = 0;
      } else if (c1) {
        if (cAttr) item1Described = true;
        lastItem = 1;
      } else if (c2) {
        if (cAttr) item2Described = true;
        lastItem = 2;
      } else if (cPl) {
        if (cAttr) pluralDescribed = true;
        lastItem = 0;
      } else if (cAttr && lastItem === 1) {
        item1Described = true;
      } else if (cAttr && lastItem === 2) {
        item2Described = true;
      }
    }

    if (item1Described && item2Described) {
      return {
        hit: true,
        suffix: isRu
          ? " — совпадения найдены для обеих вещей (проверьте смысл по эталону)"
          : " — appearance details matched for both items (verify meaning against model answer)"
      };
    }
    if (pluralDescribed) {
      return {
        hit: true,
        suffix: isRu
          ? " — общие признаки найдены (проверьте, понятно ли описание обеих вещей)"
          : " — shared appearance details matched (verify both items are clearly described)"
      };
    }
    if (!anyItem1 && !anyItem2 && uniqueAttrs.size >= 2) {
      return {
        hit: true,
        suffix: isRu
          ? " — общие признаки найдены (проверьте, понятно ли описание обеих вещей)"
          : " — shared appearance details matched (verify both items are clearly described)"
      };
    }
    if (anyItem1 || anyItem2) {
      return {
        hit: false,
        suffix: isRu
          ? " — признаки указаны не для обеих вещей; проверьте, описаны ли и рюкзак, и куртка (цвет или детали: полоски, капюшон, размер)"
          : " — appearance details were not matched for both items; check that you describe both the backpack and the jacket (color or details like stripes, hood, size)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — найден признак только для одной вещи; проверьте, описаны ли и рюкзак, и куртка"
        : " — only one appearance detail found; check that you describe both the backpack and the jacket"
    };
  }

  function evaluatePickupTime(text, isRu) {
    const normalized = String(text || "").replace(/\b(\d{1,2})\.(\d{2})\b/g, "$1:$2");
    const timeRe = /\b(om\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|half|kwart|\d{1,2})|\d{1,2}[.:]\d{2}|\d{1,2}\s*uur|(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)\s+uur|half\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|\d{1,2})|kwart\s+(?:voor|over))\b/i;
    const pickupRe = /\b(ophal\w*|haal\b[^.!?]{0,40}\bop\b|kom\w*[^.!?]{0,30}\b(?:ophal\w*|bij\s+(?:jullie|jou|u)|langs|voor\s+de\s+deur)|staan\s+we\s+voor)\b/i;
    const sentences = normalized
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    const linked = sentences.some((s) => timeRe.test(s) && pickupRe.test(s));
    if (linked) {
      return {
        hit: true,
        suffix: isRu
          ? " — время забора Сары распознано (проверьте смысл по эталону)"
          : " — pickup time matched (verify meaning against model answer)"
      };
    }
    const anyTime = sentences.some((s) => timeRe.test(s));
    if (anyTime) {
      return {
        hit: false,
        suffix: isRu
          ? " — время указано, но не рядом с фразой о заборе Сары; проверьте, понятно ли, во сколько именно вы её заберёте"
          : " — a time was found, but not clearly linked to picking Sara up; check that the pickup time itself is clear"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — проверьте, указано ли время, когда вы заберёте Сару!"
        : " — check whether you stated what time you can pick Sara up!"
    };
  }

  function evaluateDayTimeAddress(text, isRu) {
    const normalized = String(text || "").replace(/\b(\d{1,2})\.(\d{2})\b/g, "$1:$2");
    const dayRe = /\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|overmorgen|\d{1,2}\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)|\d{1,2}[-/]\d{1,2})\b/i;
    const timeRe = /\b(om\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|half|kwart|\d{1,2})|\d{1,2}:\d{2}|\d{1,2}\s*uur|(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)\s+uur|half\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|\d{1,2})|kwart\s+(?:voor|over))\b/i;

    const hasTime = timeRe.test(normalized);

    // Strip explicit dates (dd maand, dd/mm, dd-mm-yyyy), clock times, and standalone postcodes
    // Keep hyphenated house numbers like "Kerkstraat 8-2" intact while rejecting dates via nonStreetWords
    const addrText = normalized
      .replace(/\b\d{1,2}\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)(?:\s+\d{4})?\b/gi, " ")
      .replace(/\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/g, " ")
      .replace(/\b\d{1,2}-\d{1,2}-\d{2,4}\b/g, " ")
      .replace(/\b\d{1,2}:\d{2}\b/g, " ")
      .replace(/\b\d{1,2}\s*uur\b/gi, " ")
      .replace(/\b\d{4}\s?[A-Za-z]{2}\b/g, " ");

    const suffixStreetRe = /\b[a-zà-ÿ]{2,}(?:straat|laan|weg|plein|gracht|singel|dreef|kade|hof|pad|dijk|steeg|boulevard|baan|markt|oord|veld|wal|plaats|park)\s+\d{1,4}(?:-\d{1,3}|[a-z])?\b/gi;
    const nonStreetWords = new Set([
      "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag",
      "januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december",
      "om", "op", "in", "aan", "van", "tot", "voor", "na", "met", "bij", "de", "het", "een", "mijn", "onze", "ons",
      "ik", "jij", "je", "u", "hij", "zij", "ze", "wij", "we", "dit", "dat",
      "ben", "was", "word", "wordt", "heb", "heeft", "ga", "kom", "zie",
      "feest", "feestje", "verjaardag", "thuis", "huis", "tuin", "achtertuin", "voortuin", "kamer", "adres",
      "groep", "nummer", "nr", "euro", "jaar", "weken", "dagen", "uur", "minuten", "mensen", "vrienden", "personen"
    ]);
    const matchedAddresses = [];
    let sm;
    while ((sm = suffixStreetRe.exec(addrText)) !== null) {
      matchedAddresses.push(sm[0]);
    }
    const capStreetRe = /\b([A-ZÀ-Ÿ][a-zà-ÿ]{2,}(?:\s+[A-ZÀ-Ÿ][a-zà-ÿ]{2,})?)\s+(\d{1,4}(?:-\d{1,3}|[a-z])?)(?!\s*(?:uur|euro|jaar|weken|dagen|minuten|graden|procent|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\b)\b/g;
    let cm;
    while ((cm = capStreetRe.exec(addrText)) !== null) {
      const words = cm[1].toLowerCase().split(/\s+/);
      if (words.every((w) => !nonStreetWords.has(w))) {
        matchedAddresses.push(cm[0]);
      }
    }
    const hasAddr = matchedAddresses.length > 0;

    // Exclude matched street+house numbers (e.g. "Kerkstraat 8-2") before checking day/date so "8-2" is never treated as a date
    let dayText = normalized;
    for (const addrSpan of matchedAddresses) {
      dayText = dayText.replace(addrSpan, " ");
    }
    const hasDay = dayRe.test(dayText);

    if (hasDay && hasTime && hasAddr) {
      return {
        hit: true,
        suffix: isRu
          ? " — день, время и адрес распознаны (проверьте смысл по эталону)"
          : " — day, time, and address matched (verify meaning against model answer)"
      };
    }

    const missing = [];
    if (!hasDay) missing.push(isRu ? "день/дата" : "day/date");
    if (!hasTime) missing.push(isRu ? "время" : "time");
    if (!hasAddr) missing.push(isRu ? "адрес (улица и номер дома)" : "address (street and house number)");
    return {
      hit: false,
      suffix: isRu
        ? ` — не распознано: ${missing.join(", ")} (проверьте, указаны ли все три части; одного «bij mij thuis», индекса или улицы без номера недостаточно)`
        : ` — not clearly matched: ${missing.join(", ")} (check all three parts; 'bij mij thuis', a postcode alone, or a street without a house number is not enough)`
    };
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

  function evaluateAdvertCleanerTask(text, isRu) {
    const raw = String(text || "").trim();
    const selfOfferRe = /\b(ik\s+ben\s+(?:een\s+)?schoonmaak\w*|ik\s+zoek\s+(?:schoonmaak)?werk\b|ik\s+bied\s+mij(?:zelf)?\s+aan\b|ik\s+(?:kan|wil|maak)\b[^.!?]{0,25}\buw\s+huis\b)/i;
    if (selfOfferRe.test(raw)) {
      return {
        hit: false,
        suffix: isRu
          ? " — похоже, вы предлагаете свои услуги, а по заданию нужно искать помощника для своего дома (проверьте роль в объявлении)"
          : " — this reads like offering your own cleaning services, whereas the task asks you to look for someone to clean your home (check the perspective)"
      };
    }
    const seekRe = /\b(zoek\w*|gezocht|nodig|wil\s+graag|vraag\w*)\b/i;
    const personRe = /\b(schoonmaak\w*|huishoud\w*|hulp|iemand|persoon|interieurverzorg\w*)\b/i;
    const cleanActRe = /\b(schoonmak\w*|schoonmaak(?:t|te|ten)?|schoon\s+te\s+maken|poets\w*|stofzuig\w*|dweil\w*|opruim\w*|strijk\w*|afwas\w*|afwas\s+(?:te\s+)?doen|ramen\s+(?:te\s+)?(?:was\w*|lap\w*|zemen)|huishoudelijk\w*\s+werk|huishouden\s+(?:doen|helpen|bijhouden))\b|\bmaak\w*\b[^.!?]{0,35}\bschoon\b|\bhoud\w*\b[^.!?]{0,30}\bschoon\b|\bruim\w*\b[^.!?]{0,25}\bop\b|\bwas\w*\b[^.!?]{0,25}\bramen\b/i;
    if (seekRe.test(raw) && personRe.test(raw) && cleanActRe.test(raw)) {
      return {
        hit: true,
        suffix: isRu
          ? " — поиск помощника и задача по уборке распознаны (проверьте смысл по эталону)"
          : " — helper request and cleaning task matched (verify meaning against model answer)"
      };
    }
    if (seekRe.test(raw) && personRe.test(raw)) {
      return {
        hit: false,
        suffix: isRu
          ? " — укажите конкретную задачу по уборке (например: huis schoonmaken, wc schoonmaken, ramen wassen, stofzuigen)"
          : " — specify the cleaning task itself (e.g. huis schoonmaken, wc schoonmaken, ramen wassen, stofzuigen)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — проверьте, написано ли, кого вы ищете и что нужно делать по уборке"
        : " — check that you state who you are looking for and what cleaning tasks they should do"
    };
  }

  function evaluateAdvertDayTime(text, isRu) {
    const normalized = String(text || "").replace(/\b(\d{1,2})\.(\d{2})\b/g, "$1:$2");
    const sentences = normalized
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    const dayRe = /\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)/i;
    const vagueDayRe = /\b(weekend|doordeweeks)\b/i;
    const clockTimeRe = /(?:\b\d{1,2}:\d{2}\b|\b(?:om|vanaf|rond|na|voor|tot)\s+(?:\d{1,2}|een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)(?:\s*uur)?\b|\bhalf\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|\d{1,2})\b|\bkwart\s+(?:voor|over)\b|\bvan\s+(?:\d{1,2}(?::\d{2})?|een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)\s+tot\s+(?:\d{1,2}(?::\d{2})?|een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)\b|\btussen\s+\d{1,2}\s+en\s+\d{1,2}\b)/i;
    const durationOnlyRe = /\b(?:een|één|twee|drie|vier|vijf|zes|paar|\d{1,2})\s+uur\b/i;
    const isContactOnly = (cl) =>
      /\b(bel\w*|mail\w*|e-?mail\w*|bereik\w*|contact\w*|app\w*|whatsapp|sms|bericht\w*)\b/i.test(cl)
      && !/\b(hulp|schoon\w*|kom\w*|werk\w*|poets\w*|stofzuig\w*|dweil\w*|ramen|keuken|badkamer|wc)\b/i.test(cl);

    const workClauses = sentences.filter((cl) => !isContactOnly(cl));
    const hasDayWork = workClauses.some((cl) => dayRe.test(cl));
    const hasClockWork = workClauses.some((cl) => clockTimeRe.test(cl));
    if (hasDayWork && hasClockWork) {
      return {
        hit: true,
        suffix: isRu
          ? " — день и время начала распознаны (проверьте смысл по эталону)"
          : " — day and start time matched (verify meaning against model answer)"
      };
    }
    if (!hasDayWork && hasClockWork && workClauses.some((cl) => vagueDayRe.test(cl))) {
      return {
        hit: false,
        suffix: isRu
          ? " — вместо общих слов («weekend / doordeweeks») укажите конкретный день недели (напр. op vrijdag om 10.00 uur)"
          : " — instead of general 'weekend / doordeweeks', specify a concrete day of the week (e.g. op vrijdag om 10.00 uur)"
      };
    }
    const contactHasSchedule = sentences.some((cl) => isContactOnly(cl) && (dayRe.test(cl) || clockTimeRe.test(cl)));
    if (contactHasSchedule) {
      return {
        hit: false,
        suffix: isRu
          ? " — день/время указаны рядом со звонком или контактом; проверьте, понятно ли, в какой день и во сколько нужна сама уборка"
          : " — day/time appears only in the contact sentence; check that it is clear which day and start time you want the cleaning help"
      };
    }
    if (hasDayWork && workClauses.some((cl) => durationOnlyRe.test(cl))) {
      return {
        hit: false,
        suffix: isRu
          ? " — найдена длительность («… uur»), уточните время начала (например: om 10.00 uur или van 9 tot 12)"
          : " — a duration ('… uur') was found; check whether you stated the start time (e.g. om 10.00 uur or van 9 tot 12)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — проверьте, указаны ли и день недели, и время начала (напр. op vrijdag om 10.00 uur)"
        : " — check that you stated both the day and start time (e.g. op vrijdag om 10.00 uur)"
    };
  }

  function evaluateWijkkrantBooksSportPast(text, isRu) {
    const raw = String(text || "").trim();
    const booksRe = /\b(boek\w*|las|lazen|lezen|gelezen|lees\w*|strip\w*|roman\w*|detectiv\w*|thriller\w*|verha\w*|sprookje\w*|bibliotheek|bieb|tijdschrift\w*|krant\w*|po[eë]zie|gedicht\w*|fictie|literatuur|prentenboek\w*|kinderboek\w*)\b/i;
    const sportRe = /\b(sport\w*|gesport|voetbal\w*|gevoetbald|zwem\w*|zwom|zwommen|gezwommen|tennis\w*|getennist|badminton|tafeltennis|handbal\w*|honkbal|softbal|rugby|korfbal|fiets\w*|gefietst|wielren\w*|dans\w*|gedanst|ballet|turn\w*|geturnd|hardloop\w*|hardliep|hardlopen|jog\w*|renn\w*|rende|basketbal\w*|volleybal\w*|hockey\w*|judo|karate|taekwondo|boks\w*|kickboks\w*|worstel\w*|scherm\w*|golf|bowling|paardrij\w*|klim\w*|roei\w*|zeil\w*|surf\w*|ski[eë]\w*|snowboard\w*|schaats\w*|skat\w*|skeeler\w*|yoga|fitness|pilates|schaak\w*|schaken|gym\w*|atletiek|bewegen)\b/i;
    const pastOrChildhoodRe = /\b(als\s+kind|toen\s+ik\s+(?:kind|jong|klein|op\s+school)\s+was|in\s+mijn\s+jeugd|vroeger|op\s+de\s+basisschool|toen|destijds|jaren\s+geleden|las|lazen|deed|deden|speelde|speelden|zwom|zwommen|hield|hielden|vond|vonden|ging|gingen|was|waren|had|hadden|fietste|fietsten|danste|dansten|rende|renden|liep|liepen|sportte|sportten|voetbalde|tenniste|turnde|schaatste|oefende|leerde|keek|keken|mocht|mochten|kon|konden|wilde|wilden|maakte|werkte|woonde)\b|\b(?:heb|hebt|heeft|hebben|ben|bent|is|zijn)\b[^.!?]{0,45}\bge[a-zà-ÿ]{3,}\b/i;
    const hasBooks = booksRe.test(raw);
    const hasSport = sportRe.test(raw);
    const hasPast = pastOrChildhoodRe.test(raw);
    if (hasBooks && hasSport && hasPast) {
      return {
        hit: true,
        suffix: isRu
          ? " — темы книг, спорта и детского опыта распознаны (ориентиры «Denk aan» необязательны; сверьтесь с примером)"
          : " — books, sport, and childhood/past context matched ('Denk aan' prompts are optional; compare with sample)"
      };
    }
    if (hasBooks && hasSport && !hasPast) {
      return {
        hit: false,
        suffix: isRu
          ? " — упомянуты книги и спорт, но не видно связи с детством/прошлым; проверьте, что рассказываете именно о своём детстве (напр. Als kind / Vroeger / прошедшее время)"
          : " — books and sport appear, but childhood/past context was not matched; check that you are writing about your childhood (e.g. Als kind / Vroeger / past tense)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — офлайн не распознаны обе части темы (книги и спорт в детстве); проверьте текст самостоятельно — ориентиры «Denk aan» необязательны"
        : " — both parts of the theme (childhood books and sport) were not matched offline; self-check your text — 'Denk aan' prompts are optional"
    };
  }

  function evaluateLibraryBooksPositive(text, isRu) {
    const clauses = String(text || "").split(/(?<=[.!?])\s+|\n+|,\s*|\s+\b(?:maar|want|omdat)\b\s+/i).map((s) => s.trim()).filter(Boolean);
    const bookGenreRe = /\b(boek\w*|roman\w*|detectiv\w*|thriller\w*|fantas\w*|biografi\w*|po[eë]zie|gedicht\w*|verha\w*|strip\w*|kinderboek\w*|kookboek\w*|studieboek\w*|leerboek\w*|reisboek\w*|prentenboek\w*|tijdschrift\w*|krant\w*|nederlands\w*|makkelijk\w*|geschiedenis\w*|dieren|reizen|natuur|wetenschap|cultuur|taal|woordenboek\w*|leesboek\w*|luisterboek\w*)\b/i;
    const negBooksRe = /\b(geen\s+(?:boek\w*|roman\w*|verha\w*|strip\w*|tijdschrift\w*|krant\w*)|wil\s+geen\b|wil\s+niet\s+lenen|hoef\s+geen\b|leen\s+geen\b|niet\s+lenen\b|niets|niks|nooit)\b/i;
    const hit = clauses.some((cl) => bookGenreRe.test(cl) && !negBooksRe.test(cl));
    if (hit) {
      return {
        hit: true,
        suffix: isRu
          ? " — совпадение найдено (проверьте смысл по эталону)"
          : " — match found (verify meaning against model answer)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — укажите, какие именно книги вы хотите брать (отрицание «geen boeken» не отвечает на вопрос)"
        : " — state which books or genres you want to borrow (negating with 'geen boeken' does not answer the question)"
    };
  }

  function evaluateLibrarySatAndReason(text, isRu) {
    const clauses = String(text || "")
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+|,\s*(?=(?:want|omdat|maar|dus)\b)|\s+\b(?=(?:want|omdat|maar)\b)/i)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    const negSatRe = /\b(niet|geen|nooit)\b/i;
    const hasSat = clauses.some((cl) => /\bzaterdag\w*\b/i.test(cl) && !negSatRe.test(cl));
    const reasonCueRe = /\b(want|omdat|daarom|om\s+te)\b|\b(lees|leest|lezen|gelezen|leer|leert|leren|oefen\w*|studer\w*|huiswerk|lenen|boeken|nederlands|taal|goedkoop|goedkoper|duur|rustig|kinderen|zoon|dochter|familie|interessant|hobby|beter|nieuwe\s+woorden|kennis|plezier)\b|\bvind\w*[^.!?]{0,25}\bleuk\b|\bhoud?\s+van\b/i;
    const hasReason = clauses.some((cl) => reasonCueRe.test(cl));
    if (hasSat && hasReason) {
      return {
        hit: true,
        suffix: isRu
          ? " — суббота и причина записи распознаны (проверьте смысл по эталону)"
          : " — Saturday and reason for joining matched (verify meaning against model answer)"
      };
    }
    if (!hasSat && hasReason) {
      return {
        hit: false,
        suffix: isRu
          ? " — проверьте день: по условию вы хотите приходить именно в субботу (op zaterdag), а не «в выходные» или с отказом"
          : " — check the day: the prompt asks for Saturday ('op zaterdag'), not general 'weekend' or a refusal"
      };
    }
    if (hasSat && !hasReason) {
      return {
        hit: false,
        suffix: isRu
          ? " — день указан, но добавьте короткую причину, почему хотите стать читателем (одного «graag» недостаточно)"
          : " — the day is stated, but add a short reason why you want to join ('graag' alone does not explain why)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — проверьте, что в этом поле указаны и суббота (zaterdag), и причина записи в библиотеку"
        : " — check that this field states both Saturday ('zaterdag') and your reason for joining"
    };
  }

  function evaluateAdvertInterestPositive(text, isRu) {
    const raw = String(text || "").trim();
    const hasBike = /\b(fiets|damesfiets|advertentie|hij|hem)\b/i.test(raw);
    const clauses = raw.split(/(?<=[.!?])\s+|\n+|,\s*|\s+\b(?:maar|want|omdat)\b\s+/i).map((s) => s.trim()).filter(Boolean);
    const interestRe = /\b(interesse\w*|ge[iï]nteresseerd|kopen|overnemen|reageer\w*|reageren)\b/i;
    const negInterestRe = /\b(geen\s+interesse|niet\s+ge[iï]nteresseerd|geen\b|niet\s+(?:kopen|overnemen)|hoef\b[^.!?]{0,20}\bniet)\b/i;
    const hit = hasBike && clauses.some((cl) => interestRe.test(cl) && !negInterestRe.test(cl));
    if (hit) {
      return {
        hit: true,
        suffix: isRu
          ? " — интерес к велосипеду распознан (проверьте смысл по эталону)"
          : " — interest in the bicycle matched (verify meaning against model answer)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — напишите утвердительно, что велосипед вас интересует или вы хотите его купить (отрицание «geen interesse» не подходит)"
        : " — state positively that you are interested in or want to buy the bicycle ('geen interesse' does not fit)"
    };
  }

  function evaluateAdvertViewingTime(text, isRu) {
    const sentences = String(text || "")
      .replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000")
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter(Boolean);
    const qFrameRe = /\?|\b(wanneer|welke\s+dag|hoe\s+laat|kan\s+ik|mag\s+ik|schikt|komt\s+het|past\s+het|kunt\s+u|wilt\s+u|is\s+het\s+mogelijk)\b/i;
    const whenCueRe = /(?:\b(?:wanneer|welke\s+dag|hoe\s+laat|schikt|komt\s+het\s+(?:u\s+)?uit|past\s+het|tijd|afspraak|bent\s+u\s+thuis|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|morgen|overmorgen|vanochtend|vanmorgen|vanmiddag|vanavond|vandaag|straks|ochtend|middag|avond|deze\s+week|volgende\s+week|weekend)\b|\bom\s+(?:\d{1,2}(?:[.:]\d{2})?|een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)(?:\s*uur)?\b|\b\d{1,2}[.:]\d{2}\b|\bhalf\s+(?:een|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|\d{1,2})\b)/i;
    const buyerViewRe = /\b(kijk\w*|bekijk\w*|zien|proefrit|afspraak)\b|\b(?:kan|mag|zou|wil)\s+(?:ik|wij|we)\b[^.!?]{0,40}\b(?:kom\w*|langs\w*)\b|\b(?:ik|wij|we)\b[^.!?]{0,30}\b(?:kom\w*|langs\w*)\b/i;
    const sellerInviteOnly = (s) => /\bkomt\s+u\b/i.test(s) && !/\b(kijk\w*|bekijk\w*|zien|proefrit|kan\s+ik|mag\s+ik|ik\s+kom)\b/i.test(s);
    const hit = sentences.some((s) => qFrameRe.test(s) && whenCueRe.test(s) && buyerViewRe.test(s) && !sellerInviteOnly(s));
    if (hit) {
      return {
        hit: true,
        suffix: isRu
          ? " — вопрос о времени просмотра распознан (проверьте смысл по эталону)"
          : " — viewing-time question matched (verify meaning against model answer)"
      };
    }
    const askedViewWithoutTime = sentences.some((s) => qFrameRe.test(s) && buyerViewRe.test(s) && !whenCueRe.test(s) && !sellerInviteOnly(s));
    if (askedViewWithoutTime) {
      return {
        hit: false,
        suffix: isRu
          ? " — добавьте вопрос о времени/дне просмотра (напр. Wanneer kan ik komen kijken? / Kan ik zaterdag langskomen?)"
          : " — also ask WHEN you can come look (e.g. Wanneer kan ik komen kijken? / Kan ik zaterdag langskomen?)"
      };
    }
    return {
      hit: false,
      suffix: isRu
        ? " — проверьте, спросили ли вы, когда можно прийти посмотреть велосипед"
        : " — check whether you asked when you can come look at the bicycle"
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
      case "shortOpen":
        baseRes = v.length >= 4
          ? { ok: true, msg: isRu ? "Ответ заполнен" : "Answer filled in" }
          : { ok: false, msg: isRu ? "Слишком короткий ответ — напишите ответ по-нидерландски" : "Answer is too short — write an answer in Dutch" };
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
        const bcLabel = isRu ? bc.labelRu : (bc.labelEn || bc.labelRu);
        if (bc.checkType === "bothItemsDescribed") {
          const bRes = evaluateBothItemsDescribed(targetText, isRu);
          if (bRes.hit) bulletHits++;
          checks.push({
            level: bRes.hit ? "ok" : "warn",
            text: `${bRes.hit ? "✓" : "?"} ${bcLabel}${bRes.suffix}`
          });
          continue;
        }
        if (bc.checkType === "libraryBooksPositive") {
          const bRes = evaluateLibraryBooksPositive(targetText, isRu);
          if (bRes.hit) bulletHits++;
          checks.push({
            level: bRes.hit ? "ok" : "warn",
            text: `${bRes.hit ? "✓" : "?"} ${bcLabel}${bRes.suffix}`
          });
          continue;
        }
        if (bc.checkType === "librarySatAndReason") {
          const bRes = evaluateLibrarySatAndReason(targetText, isRu);
          if (bRes.hit) bulletHits++;
          checks.push({
            level: bRes.hit ? "ok" : "warn",
            text: `${bRes.hit ? "✓" : "?"} ${bcLabel}${bRes.suffix}`
          });
          continue;
        }
        const hit = testBulletCheck(bc, targetText);
        if (hit) bulletHits++;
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
      if (bc.checkType === "namedColleague") {
        const hit = hasNamedColleagueCover(text, bc.excludeNames || []);
        if (hit) bulletHits++;
        bulletCheckItems.push({
          level: hit ? "ok" : "warn",
          text: `${hit ? "✓" : "?"} ${bcLabel}${
            hit
              ? (isRu ? " — имя коллеги и замена распознаны (проверьте смысл по эталону)" : " — named colleague and cover matched (verify meaning against model answer)")
              : (isRu ? " — укажите имя конкретного коллеги, который подменит вас (просьба «найти кого-нибудь» или отказ замены не засчитывается)" : " — name a specific colleague who can cover for you (asking the manager to find someone or saying they cannot cover is not enough)")
          }`
        });
        continue;
      }
      if (bc.checkType === "pickupTime") {
        const pRes = evaluatePickupTime(text, isRu);
        if (pRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: pRes.hit ? "ok" : "warn",
          text: `${pRes.hit ? "✓" : "?"} ${bcLabel}${pRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "dayTimeAddress") {
        const dRes = evaluateDayTimeAddress(text, isRu);
        if (dRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: dRes.hit ? "ok" : "warn",
          text: `${dRes.hit ? "✓" : "?"} ${bcLabel}${dRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "advertCleanerTask") {
        const aRes = evaluateAdvertCleanerTask(text, isRu);
        if (aRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: aRes.hit ? "ok" : "warn",
          text: `${aRes.hit ? "✓" : "?"} ${bcLabel}${aRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "advertDayTime") {
        const aRes = evaluateAdvertDayTime(text, isRu);
        if (aRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: aRes.hit ? "ok" : "warn",
          text: `${aRes.hit ? "✓" : "?"} ${bcLabel}${aRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "wijkkrantBooksSportPast") {
        const wRes = evaluateWijkkrantBooksSportPast(text, isRu);
        if (wRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: wRes.hit ? "ok" : "warn",
          text: `${wRes.hit ? "✓" : "?"} ${bcLabel}${wRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "advertInterestPositive") {
        const iRes = evaluateAdvertInterestPositive(text, isRu);
        if (iRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: iRes.hit ? "ok" : "warn",
          text: `${iRes.hit ? "✓" : "?"} ${bcLabel}${iRes.suffix}`
        });
        continue;
      }
      if (bc.checkType === "advertViewingTime") {
        const vRes = evaluateAdvertViewingTime(text, isRu);
        if (vRes.hit) bulletHits++;
        bulletCheckItems.push({
          level: vRes.hit ? "ok" : "warn",
          text: `${vRes.hit ? "✓" : "?"} ${bcLabel}${vRes.suffix}`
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

    // Soft register-consistency reminder when one email/note mixes both formal (u/uw) and informal (je/jij/jou/jouw)
    if (task.type === "email" || task.type === "note") {
      const hasFormal2 = /\b(u|uw)\b/i.test(text);
      const hasInformal2 = /\b(je|jij|jou|jouw)\b/i.test(text);
      if (hasFormal2 && hasInformal2) {
        checks.push({
          level: "warn",
          text: isRu
            ? "Тон обращения: в одном сообщении встречаются и «u/uw», и «je/jij/jouw» — сверьтесь с приветствием на бланке и старайтесь держаться одного стиля."
            : "Register reminder: both 'u/uw' and 'je/jij/jouw' appear in the same message — check the greeting printed on the sheet and keep one consistent tone."
        });
      }
    }

    // Coherentie connectors & DUO reference words (en/maar/want/omdat + hij/zij/ze/hem/haar/die/dat/daar)
    const hasConnector = /\b(en|of|maar|want|dus|omdat|daarom|daardoor|ook|als|dan|toen|zodat|hij|zij|ze|hem|haar|die|dat|daar|daarna)\b/i.test(text);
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
    if (answer?.photoDataUrl) return isRu ? "(ответ на фото — приложите фото к этому сообщению)" : "(the answer is on a photo — attach the photo to this message)";
    if (task.type === "form") {
      const fields = answer?.fields || {};
      return task.formFields.map((f) => `- ${f.labelNl}: ${fields[f.id] || emptyLabel}`).join("\n");
    }
    const parts = [];
    if (task.emailMeta) parts.push(`[${sheetLabel}: ${task.emailMeta.salutation}]`);
    if (task.noteMeta) parts.push(`[${sheetLabel}: ${task.noteMeta.salutation}]`);
    if (task.type === "advert" && task.leadInNl) parts.push(`[${sheetLabel}: ${task.leadInNl}]`);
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
    } else if (task.type === "advert") {
      notes.push(
        isRu
          ? `Формат: короткое объявление ${task.advertOnline ? "в интернете" : "на доску объявлений"} (Advertentie)${task.leadInNl ? ` с напечатанным заголовком «${task.leadInNl}»` : ""}. Приветствие, прощание и подпись как в письме НЕ требуются — не снижай балл за их отсутствие.`
          : `Format: short ${task.advertOnline ? "online" : "bulletin-board"} advertisement (Advertentie)${task.leadInNl ? ` with pre-printed heading "${task.leadInNl}"` : ""}. An email greeting, closing, or formal signature is NOT required — do not deduct points for omitting them.`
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
    const isAdvert = task.type === "advert";
    const isWijk = task.type === "wijkkrant";
    if (isRu) {
      const cohNoteRu = isAdvert
        ? "связки и логика текста; приветствие, прощание и подпись НЕ требуются"
        : (isWijk ? "связки и логика текста" : "связки, логика, подпись");
      const textLabelRu = isAdvert ? "ОБЪЯВЛЕНИЯ" : "ПИСЬМА/ТЕКСТА";
      const rubric = isForm
        ? `Таблица критериев по модели DUO (Beoordelingsmodel) для ФОРМУЛЯРА (макс. 7 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (если 0 -> всё задание = 0 по правилу Preconditie!)
- Spelling: 0–2
- Woordgebruik: 0–2`
        : `Таблица критериев по модели DUO (Beoordelingsmodel) для ${textLabelRu} (макс. 10 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (${isOptional ? "раскрыта ли тема и есть ли минимум 3 полных предложения?" : "выполнены ли все пункты задания?"} если 0 -> всё задание = 0!)
- Grammaticale correctheid: 0–2 (уровень A2: базовый порядок слов, глаголы)
- Spelling en interpunctie: 0–2 (орфография, заглавные буквы, точки)
- Woordgebruik: 0–2 (уместные слова A2 и тон)
- Coherentie: 0–1 (${cohNoteRu})`;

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

    const cohNoteEn = isAdvert
      ? "linking words and text logic; greeting, closing, and signature are NOT required"
      : (isWijk ? "linking words and text logic" : "linking words, logic, signature");
    const textLabelEn = isAdvert ? "ADVERTISEMENT" : "EMAIL / TEXT";
    const rubricEn = isForm
      ? `DUO-style Beoordelingsmodel rubric for a FORM (max 7 points):
- Adequaatheid / begrijpelijkheid: 0–3 (if 0 -> entire task = 0 under the Preconditie rule!)
- Spelling: 0–2
- Woordgebruik: 0–2`
      : `DUO-style Beoordelingsmodel rubric for an ${textLabelEn} (max 10 points):
- Adequaatheid / begrijpelijkheid: 0–3 (${isOptional ? "is the topic covered in at least 3 full sentences?" : "are all required points covered?"} if 0 -> entire task = 0!)
- Grammaticale correctheid: 0–2 (A2 level: basic word order, verbs)
- Spelling en interpunctie: 0–2 (spelling, capital letters, punctuation)
- Woordgebruik: 0–2 (appropriate A2 vocabulary and tone)
- Coherentie: 0–1 (${cohNoteEn})`;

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
        answer: { ...answer, photoDataUrl: "" }, // The photo is sent once, as imageDataUrl.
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
                : code === "answer_too_long"
                  ? (isRu ? "Ответ слишком длинный для проверки — сократите текст." : "Your answer is too long to check — please shorten it.")
                : code === "image_too_large" || code === "payload_too_large"
                  ? (isRu ? "Фото слишком большое — обрежьте его до листа с ответом или загрузите фото поменьше." : "The photo is too large — crop it to the answer sheet or upload a smaller one.")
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
