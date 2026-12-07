// Schrijven A2 Self-Check & Rubric Engine (DUO Beoordelingsmodel format):
// 1) Offline deterministic checklist (structure, format validation, A2 traps — no auto-scoring)
// 2) Manual self-assessment rubric calculator (7 pts Formulier / 10 pts Text + Preconditie rule)
// 3) 1-Click AI Examiner Prompt Generator + optional direct Gemini / OpenAI API Examiner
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

  function validateFormField(field, value, lang) {
    const isRu = resolveLang(lang) === "ru";
    const v = String(value || "").trim();
    if (!v) return { ok: false, msg: isRu ? "Поле не заполнено" : "Field is empty" };
    switch (field.validator) {
      case "postcode":
        return /^\d{4}\s?[A-Za-z]{2}$/.test(v)
          ? { ok: true, msg: isRu ? "Формат индекса верный (1234 AB)" : "Postal code format is valid (1234 AB)" }
          : { ok: false, msg: isRu ? "Неверный формат postcode — в NL нужно 4 цифры и 2 буквы (напр. 3511 AB)" : "Invalid postcode format — in NL use 4 digits and 2 letters (e.g. 3511 AB)" };
      case "phone":
        return v.replace(/\D/g, "").length >= 8
          ? { ok: true, msg: isRu ? "Телефон заполнен" : "Phone number filled in" }
          : { ok: false, msg: isRu ? "Слишком короткий номер телефона (нужно 8–10 цифр, напр. 0612345678)" : "Phone number is too short (needs 8–10 digits, e.g. 0612345678)" };
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? { ok: true, msg: isRu ? "E-mail корректный" : "Valid email address" }
          : { ok: false, msg: isRu ? "Проверьте формат e-mail (должен содержать @ и домен)" : "Check the email format (must include @ and a domain)" };
      case "date":
        return /^\d{1,2}[-./]\d{1,2}[-./]\d{2,4}$/.test(v) || /\d{1,2}\s+[a-z]{3,}\s+\d{4}/i.test(v)
          ? { ok: true, msg: isRu ? "Дата заполнена" : "Date filled in" }
          : { ok: false, msg: isRu ? "Укажите дату в формате дд-мм-гггг (напр. 14-05-1991)" : "Enter the date as dd-mm-yyyy (e.g. 14-05-1991)" };
      case "name":
        return v.split(/\s+/).length >= 2
          ? { ok: true, msg: isRu ? "Имя и фамилия заполнены" : "First and last name filled in" }
          : { ok: false, msg: isRu ? "Укажите и имя, и фамилию (voor- en achternaam)" : "Enter both first and last name (voor- en achternaam)" };
      case "address":
        return /[A-Za-zÀ-ÿ]{2,}/.test(v) && /\d+/.test(v)
          ? { ok: true, msg: isRu ? "Улица и номер дома заполнены" : "Street and house number filled in" }
          : { ok: false, msg: isRu ? "Укажите улицу И номер дома (напр. Kerkstraat 14)" : "Enter both street AND house number (e.g. Kerkstraat 14)" };
      case "amount":
        return /\d+/.test(v)
          ? { ok: true, msg: isRu ? "Сумма указана" : "Amount entered" }
          : { ok: false, msg: isRu ? "Укажите сумму ущерба цифрами в евро (напр. 180 euro)" : "Enter the damage amount in numbers/euros (e.g. 180 euro)" };
      case "open":
        return v.length >= 10
          ? { ok: true, msg: isRu ? "Ответ заполнен" : "Answer filled in" }
          : { ok: false, msg: isRu ? "Слишком короткий ответ — напишите полноценную фразу по-нидерландски" : "Answer is too short — write a complete phrase in Dutch" };
      default:
        return { ok: true, msg: isRu ? "Заполнено" : "Filled in" };
    }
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
      const combinedTextarea = textareaParts.join(" ").trim();
      const hasCyrillic = /[А-Яа-яЁё]/.test(combinedOpen);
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
        const re = new RegExp(bc.regex, "i");
        const hit = re.test(combinedOpen);
        if (hit) bulletHits++;
        const bcLabel = isRu ? bc.labelRu : (bc.labelEn || bc.labelRu);
        checks.push({
          level: hit ? "ok" : "warn",
          text: `${hit ? "✓" : "?"} ${bcLabel}${hit ? "" : (isRu ? " — не найдены ключевые слова (проверьте по эталону)" : " — keywords not found (compare with the model answer)")}`
        });
      }

      const totalFields = task.formFields.length;
      const totalBullets = (task.bulletChecks || []).length || 1;
      const emptyRubric = computeRubricTotal("form", {});
      return {
        source: "offline",
        ...emptyRubric,
        checks,
        summaryRu: isRu
          ? `Чек-лист самопроверки: заполнено полей ${validCount}/${totalFields}, совпадений по ключевым словам ${bulletHits}/${totalBullets}. Автопроверка не выставляет баллы и не оценивает смысл — сверьте открытые поля с эталоном ниже, нажмите «Скопировать для AI» или оцените себя вручную в таблице.`
          : `Self-check checklist: valid fields ${validCount}/${totalFields}, keyword matches ${bulletHits}/${totalBullets}. Offline check does not assign points or judge meaning — compare open answers with the model answer below, click “Copy for AI”, or score yourself manually in the rubric.`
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

    // Sentence structure check ("Schrijf in hele zinnen"), protecting common Dutch abbreviations
    const safeText = text.replace(/\b(mevr|dhr|mr|dr|bijv|ca|nr|a\.u\.b)\./gi, "$1\u0000");
    const rawSentences = safeText
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.replace(/\u0000/g, ".").trim())
      .filter((s) => s.length >= 3);
    const properSentences = rawSentences.filter((s) => /^[A-ZÀ-ÿ]/.test(s) && /[.!?]$/.test(s) && s.split(/\s+/).length >= 2);
    const minS = task.minSentences || 3;

    if (rawSentences.length < minS) {
      checks.push({
        level: "err",
        text: isRu
          ? `Слишком мало предложений: найдено ${rawSentences.length}, требуется минимум ${minS} полных предложения («Schrijf in hele zinnen»).`
          : `Too few sentences: found ${rawSentences.length}, minimum required is ${minS} full sentences ('Schrijf in hele zinnen').`
      });
    } else {
      checks.push({
        level: "ok",
        text: isRu
          ? `✓ Количество предложений: ${rawSentences.length} (норма DUO: от ${minS}).`
          : `✓ Sentence count: ${rawSentences.length} (DUO minimum: ${minS}).`
      });
    }

    if (rawSentences.length > 0 && properSentences.length < rawSentences.length) {
      checks.push({
        level: "warn",
        text: isRu
          ? `Пунктуация/заглавные: ${properSentences.length} из ${rawSentences.length} предложений начинаются с заглавной буквы и заканчиваются точкой/«?»/«!».`
          : `Punctuation/capitalization: ${properSentences.length} of ${rawSentences.length} sentences start with a capital letter and end with '.', '?', or '!'.`
      });
    } else if (properSentences.length >= minS) {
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
            ? "Не забудьте дописать своё имя в поле подписи под «Groetjes / Met vriendelijke groet»!"
            : "Don't forget to write your name in the signature field below 'Groetjes / Met vriendelijke groet'!"
        });
      }
    }

    // Bullet coverage
    let bulletHits = 0;
    const totalBullets = (task.bulletChecks || []).length || 1;
    for (const bc of (task.bulletChecks || [])) {
      const re = new RegExp(bc.regex, "i");
      const hit = re.test(text);
      if (hit) bulletHits++;
      const bcLabel = isRu ? bc.labelRu : (bc.labelEn || bc.labelRu);
      checks.push({
        level: hit ? "ok" : "warn",
        text: `${hit ? "✓" : "?"} ${bcLabel}${hit ? (isRu ? " — ключевые слова найдены (проверьте смысл по эталону)" : " — keywords matched (verify meaning against model answer)") : (isRu ? " — проверьте, раскрыт ли этот пункт задания!" : " — check whether you covered this task requirement!")}`
      });
    }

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

    // Coherentie connectors
    const hasConnector = /\b(en|maar|want|dus|omdat|daarom|ook|als|dan|toen|zodat)\b/i.test(text);
    if (hasConnector) {
      checks.push({
        level: "ok",
        text: isRu
          ? "✓ Использованы слова-связки (en / maar / want / omdat / ook / dus) — хорошо для Coherentie."
          : "✓ Linking words used (en / maar / want / omdat / ook / dus) — good for Coherentie."
      });
    } else {
      checks.push({
        level: "warn",
        text: isRu
          ? "Добавьте хотя бы одну связку (want, maar, en, ook, dus), чтобы гарантированно получить 1/1 за Coherentie."
          : "Add at least one linking word (want, maar, en, ook, dus) to secure 1/1 for Coherentie."
      });
    }

    const emptyRubric = computeRubricTotal(task.type, {});

    return {
      source: "offline",
      ...emptyRubric,
      checks,
      wordCount,
      sentenceCount: rawSentences.length,
      summaryRu: isRu
        ? `Чек-лист самопроверки: слов — ${wordCount}, предложений — ${rawSentences.length}, совпадений по пунктам — ${bulletHits}/${totalBullets}. Офлайн-проверка не выставляет баллы и не оценивает смысл или грамматику целиком — сверьте текст с эталоном ниже, нажмите «Скопировать для AI» или выставьте баллы самооценки вручную.`
        : `Self-check checklist: ${wordCount} words, ${rawSentences.length} sentences, ${bulletHits}/${totalBullets} keyword matches. Offline check does not assign a score or evaluate full grammar and meaning — compare your text with the model answer below, click “Copy for AI”, or score yourself manually in the rubric.`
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

  function buildAiPrompt(task, answer, lang) {
    const activeLang = resolveLang(lang);
    const isRu = activeLang === "ru";
    const isForm = task.type === "form";
    const bullets = (task.bulletsNl || []).map((b) => `• ${b}`).join("\n");

    if (isRu) {
      const rubric = isForm
        ? `Таблица критериев по модели DUO (Beoordelingsmodel) для ФОРМУЛЯРА (макс. 7 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (если 0 -> всё задание = 0 по правилу Preconditie!)
- Spelling: 0–2
- Woordgebruik: 0–2`
        : `Таблица критериев по модели DUO (Beoordelingsmodel) для ПИСЬМА/ТЕКСТА (макс. 10 баллов):
- Adequaatheid / begrijpelijkheid: 0–3 (выполнены ли все буллиты? если 0 -> всё задание = 0!)
- Grammaticale correctheid: 0–2 (уровень A2: базовый порядок слов, глаголы)
- Spelling en interpunctie: 0–2 (орфография, заглавные буквы, точки)
- Woordgebruik: 0–2 (уместные слова A2 и тон)
- Coherentie: 0–1 (связки, логика, подпись)`;

      const picNote = task.pictures?.length ? `\nНа картинках задания изображено: ${task.pictures.join(", ")}.` : "";

      return `Ты — опытный преподаватель нидерландского языка и проверяющий по формату Inburgeringsexamen Schrijven A2.
Оцени ответ кандидата по критериям Beoordelingsmodel Schrijven A2 (не требуй уровня B1/B2, оценивай честно для A2!).

ЗАДАНИЕ (${task.titleNl}):
${task.contextNl}
${bullets ? "\nОбязательные пункты:\n" + bullets : ""}${picNote}

${rubric}

ОТВЕТ КАНДИДАТА:
${formatAnswerForPrompt(task, answer, "ru")}

Пожалуйста, выдай на русском языке:
1. Баллы по каждому критерию и итог (${isForm ? "X/7" : "X/10"}), с проверкой правила Preconditie.
2. По каждому пункту задания: выполнен / частично / пропущен.
3. Конкретные исправления ошибок (было → как правильно на A2 → короткое объяснение).
4. Вердикт: соответствует ли ответ уровню Schrijven A2 или нужна доработка.`;
    }

    const rubricEn = isForm
      ? `DUO-style Beoordelingsmodel rubric for a FORM (max 7 points):
- Adequaatheid / begrijpelijkheid: 0–3 (if 0 -> entire task = 0 under the Preconditie rule!)
- Spelling: 0–2
- Woordgebruik: 0–2`
      : `DUO-style Beoordelingsmodel rubric for an EMAIL / TEXT (max 10 points):
- Adequaatheid / begrijpelijkheid: 0–3 (are all bullets covered? if 0 -> entire task = 0!)
- Grammaticale correctheid: 0–2 (A2 level: basic word order, verbs)
- Spelling en interpunctie: 0–2 (spelling, capital letters, punctuation)
- Woordgebruik: 0–2 (appropriate A2 vocabulary and tone)
- Coherentie: 0–1 (linking words, logic, signature)`;

    const picNoteEn = task.pictures?.length ? `\nVisuals shown in the task: ${task.pictures.join(", ")}.` : "";

    return `You are an experienced Dutch NT2 teacher evaluating a practice response for the Inburgeringsexamen Schrijven A2.
Grade the candidate's response according to the Beoordelingsmodel Schrijven A2 criteria (do not require B1/B2 — grade fairly at A2 level!).

TASK (${task.titleNl}):
${task.contextNl}
${bullets ? "\nRequired points:\n" + bullets : ""}${picNoteEn}

${rubricEn}

CANDIDATE'S ANSWER:
${formatAnswerForPrompt(task, answer, "en")}

Please provide in English:
1. Points for each criterion and total (${isForm ? "X/7" : "X/10"}), checking the Preconditie rule.
2. For each required point: completed / partial / missing.
3. Specific corrections (original → correct A2 Dutch → brief explanation).
4. Verdict: does this answer meet the Schrijven A2 level or need improvement?`;
  }

  async function evaluateWithAi({ provider, apiKey, model, task, answer, imageDataUrl, lang }) {
    const activeLang = resolveLang(lang);
    const isRu = activeLang === "ru";
    const feedbackLangName = isRu ? "Russian" : "English";

    if (!apiKey || !apiKey.trim()) {
      throw new Error(isRu ? "Укажите API-ключ в настройках AI-проверки." : "Please enter an API key in the AI Examiner settings.");
    }
    const isForm = task.type === "form";
    const picHints = task.pictures?.length ? `Visuals shown to candidate: ${task.pictures.join(", ")}.` : "";
    const bulletsText = (task.bulletsNl || []).map((b) => `- ${b}`).join("\n");
    const studentBlock = imageDataUrl
      ? "The candidate uploaded a PHOTO of their handwritten Dutch answer sheet. First transcribe the Dutch handwriting accurately, then grade it strictly by the DUO A2 rubric."
      : `Candidate typed answer:\n${formatAnswerForPrompt(task, answer, activeLang)}`;

    const sysPrompt = `You are an experienced Dutch NT2 teacher evaluating a practice response for Inburgeringsexamen Schrijven A2.
Grade according to the Beoordelingsmodel Schrijven A2 criteria (A2 level, NOT B2; minor errors allowed if communication is clear).
CRITICAL DUO RULE: If adequaatheid is 0 (off-topic, unreadable, or fails the task), all other scores MUST be 0.
Write all feedback strings (noteRu, reasonRu, summaryRu) in ${feedbackLangName}.
Return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "transcribedText": "string (only if photo was provided, else empty string)",
  "scores": ${isForm
    ? '{"adequaatheid": 0-3, "spelling": 0-2, "woordgebruik": 0-2}'
    : '{"adequaatheid": 0-3, "grammatica": 0-2, "spelling": 0-2, "woordgebruik": 0-2, "coherentie": 0-1}'},
  "bulletResults": [{"bullet": "string", "status": "ok|partial|missing", "noteRu": "string (in ${feedbackLangName})"}],
  "corrections": [{"wrong": "string", "fixed": "string", "reasonRu": "string (in ${feedbackLangName})"}],
  "summaryRu": "string (2-3 clear sentences in ${feedbackLangName} explaining the score and main tip)"
}`;

    const userPrompt = `Task: ${task.titleNl}
Context: ${task.contextNl}
${bulletsText ? "Required points:\n" + bulletsText : ""}
${picHints}
Reference A2 model answer (just one valid example): ${task.modelAnswerNl}

${studentBlock}`;

    let rawJsonText = "";

    if (provider === "gemini") {
      const m = (model && model.trim()) || "gemini-4-hydrogen";
      const parts = [{ text: sysPrompt + "\n\n" + userPrompt }];
      if (imageDataUrl) {
        const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
        if (match) {
          parts.push({ inline_data: { mime_type: match[1], data: match[2] } });
        }
      }
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
        })
      });
      if (!resp.ok) {
        const errTxt = await resp.text();
        throw new Error(`Gemini API ${resp.status}: ${errTxt.slice(0, 180)}`);
      }
      const data = await resp.json();
      rawJsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else if (provider === "anthropic") {
      const m = (model && model.trim()) || "claude-sonnet-5-5";
      const content = [{ type: "text", text: userPrompt }];
      if (imageDataUrl) {
        const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
        if (match) {
          content.push({
            type: "image",
            source: { type: "base64", media_type: match[1], data: match[2] }
          });
        }
      }
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey.trim(),
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: m,
          max_tokens: 1500,
          system: sysPrompt,
          messages: [{ role: "user", content }]
        })
      });
      if (!resp.ok) {
        const errTxt = await resp.text();
        throw new Error(`Anthropic API ${resp.status}: ${errTxt.slice(0, 180)}`);
      }
      const data = await resp.json();
      rawJsonText = (data?.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    } else {
      const m = (model && model.trim()) || "gpt-6.2-sol";
      const content = [{ type: "text", text: userPrompt }];
      if (imageDataUrl) {
        content.push({ type: "image_url", image_url: { url: imageDataUrl } });
      }
      const payload = {
        model: m,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content }
        ]
      };
      if (!/^(gpt-[56]|o[134])/i.test(m)) {
        payload.temperature = 0.2;
      }
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey.trim()}`
        },
        body: JSON.stringify(payload)
      });
      if (!resp.ok) {
        const errTxt = await resp.text();
        throw new Error(`OpenAI API ${resp.status}: ${errTxt.slice(0, 180)}`);
      }
      const data = await resp.json();
      rawJsonText = data?.choices?.[0]?.message?.content || "";
    }

    let cleaned = rawJsonText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
    if (!cleaned.startsWith("{")) {
      const s = cleaned.indexOf("{");
      const e = cleaned.lastIndexOf("}");
      if (s !== -1 && e > s) cleaned = cleaned.slice(s, e + 1);
    }
    const parsed = JSON.parse(cleaned);
    const scored = computeRubricTotal(task.type, parsed.scores || {});
    return {
      source: "ai",
      provider,
      ...scored,
      transcribedText: parsed.transcribedText || "",
      bulletResults: Array.isArray(parsed.bulletResults) ? parsed.bulletResults : [],
      corrections: Array.isArray(parsed.corrections) ? parsed.corrections : [],
      summaryRu: parsed.summaryRu || (isRu ? "AI-проверка завершена." : "AI evaluation complete.")
    };
  }

  return {
    computeRubricTotal,
    pointsToDuoGrade,
    evaluateOffline,
    buildAiPrompt,
    evaluateWithAi
  };
})();
