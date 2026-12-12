// KNM 2026 Inburgering Exam Trainer — Core SPA & DUO-Style Facet Simulator
(function () {
  const STORAGE_KEY = "knm2026_trainer_state_v1";
  const ACTIVE_SESSION_KEY = "knm2026_active_session_v1";
  const LANG_KEY = "ih_lang";
  const THEME_SLUGS = {
    1: "werk-en-inkomen",
    2: "omgangsvormen-waarden-en-normen",
    3: "wonen",
    4: "gezondheid-en-gezondheidszorg",
    5: "geschiedenis-en-geografie",
    6: "instanties",
    7: "staatsinrichting-en-rechtsstaat",
    8: "onderwijs-en-opvoeding"
  };

  function isRuPath() {
    const p = window.location.pathname || "/";
    return p === "/ru/knm" || p.startsWith("/ru/knm/");
  }

  function getLang() {
    return isRuPath() ? "ru" : "en";
  }

  function langPrefix() {
    return getLang() === "ru" ? "/ru" : "";
  }

  function setLang(lang) {
    const safe = lang === "ru" ? "ru" : "en";
    try {
      localStorage.setItem(LANG_KEY, safe);
    } catch (e) {}
    if (safe !== getLang()) {
      const target = (safe === "ru" ? "/ru/knm/" : "/knm/") + (window.location.hash || "");
      window.location.href = target;
      return;
    }
    document.documentElement.lang = safe;
    document.documentElement.setAttribute("data-ui-lang", safe);
    render();
  }

  try { localStorage.setItem(LANG_KEY, getLang()); } catch (e) {}

  function t(en, ru) {
    return getLang() === "ru" ? ru : en;
  }

  function pickLang(enVal, ruVal) {
    return getLang() === "ru" ? (ruVal || enVal || "") : (enVal || ruVal || "");
  }

  function pickCheatPoints(th) {
    if (!th) return [];
    return getLang() === "ru"
      ? (th.cheatPoints || th.cheatPointsEn || [])
      : (th.cheatPointsEn || th.cheatPoints || []);
  }

  // On-demand lazy loader for heavy KNM data bundles (~590 KB uncompressed)
  const ASSET_VER = window.KNM_BANK_META?.assetVersion || "20261207p";
  const scriptPromises = {};
  const loadedScripts = new Set();

  function loadScriptOnce(url) {
    if (loadedScripts.has(url)) return Promise.resolve();
    if (scriptPromises[url]) return scriptPromises[url];
    const p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = () => {
        loadedScripts.add(url);
        resolve();
      };
      s.onerror = () => {
        s.remove();
        delete scriptPromises[url];
        reject(new Error("Failed to load " + url));
      };
      document.head.appendChild(s);
    });
    scriptPromises[url] = p;
    return p;
  }

  function ensureData(kind) {
    const v = ASSET_VER;
    const files = [];
    if (kind === "glossary" || kind === "all") {
      if (!Array.isArray(window.KNM_GLOSSARY)) files.push(`/knm/data/glossary.js?v=${v}`);
    }
    if (kind === "theme14" || kind === "questions" || kind === "all") {
      if (!Array.isArray(window.KNM_QUESTIONS_1_4)) files.push(`/knm/data/questions_1_4.js?v=${v}`);
    }
    if (kind === "theme58" || kind === "questions" || kind === "all") {
      if (!Array.isArray(window.KNM_QUESTIONS_5_8)) files.push(`/knm/data/questions_5_8.js?v=${v}`);
    }
    if (kind === "theme14" || kind === "theme58" || kind === "questions" || kind === "all") {
      if (!Array.isArray(window.KNM_QUESTIONS_VIDEO_EXTRA)) files.push(`/knm/data/questions_video_extra.js?v=${v}`);
      if (!window.KNMVisuals) files.push(`/knm/visuals.js?v=${v}`);
    }
    return Promise.all(files.map(loadScriptOnce));
  }

  // Combine loaded question banks
  function getAllQuestions() {
    const q1 = Array.isArray(window.KNM_QUESTIONS_1_4) ? window.KNM_QUESTIONS_1_4 : [];
    const q2 = Array.isArray(window.KNM_QUESTIONS_5_8) ? window.KNM_QUESTIONS_5_8 : [];
    const q3 = Array.isArray(window.KNM_QUESTIONS_VIDEO_EXTRA) ? window.KNM_QUESTIONS_VIDEO_EXTRA : [];
    return [...q1, ...q2, ...q3];
  }

  function getQuestionThemeById(qId) {
    const ov = window.KNM_BANK_META?.themeOverrides;
    if (ov && ov[qId]) return ov[qId];
    const m = /^[tvk](\d+)_/.exec(String(qId || ""));
    return m ? Number(m[1]) : 0;
  }

  function getTotalQuestionCount() {
    const loaded = getAllQuestions().length;
    return loaded > 0 ? loaded : (window.KNM_BANK_META?.totalQuestions || 220);
  }

  function getThemeQuestionCount(thId) {
    const loaded = getAllQuestions().filter((q) => q.theme === thId).length;
    if (loaded > 0 && Array.isArray(window.KNM_QUESTIONS_VIDEO_EXTRA) && (thId <= 4 ? Array.isArray(window.KNM_QUESTIONS_1_4) : Array.isArray(window.KNM_QUESTIONS_5_8))) {
      return loaded;
    }
    return window.KNM_BANK_META?.themeCounts?.[thId] || 0;
  }

  function getThemeDoneCount(thId) {
    return Object.entries(userState.answered).filter(([qId, st]) => st?.lastCorrect && getQuestionThemeById(qId) === thId).length;
  }

  function getNew2025Count() {
    if (Array.isArray(window.KNM_QUESTIONS_1_4) && Array.isArray(window.KNM_QUESTIONS_5_8) && Array.isArray(window.KNM_QUESTIONS_VIDEO_EXTRA)) {
      return getAllQuestions().filter((q) => q.isNew2025).length;
    }
    return window.KNM_BANK_META?.new2025Count || 21;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answered: parsed.answered || {},      // { [qId]: { correct: n, wrong: n, lastCorrect: bool } }
          mistakes: parsed.mistakes || [],      // [qId]
          examHistory: parsed.examHistory || [],// [{ date, title, score, total, passed, durationSec }]
          knownVocab: parsed.knownVocab || [],  // [wordNl]
          showRu: parsed.showRu !== undefined ? parsed.showRu : true,
          instantCheck: parsed.instantCheck !== undefined ? parsed.instantCheck : true,
          fontScale: parsed.fontScale || 1,
          autoRead: !!parsed.autoRead,
        };
      }
    } catch (e) {}
    return {
      answered: {},
      mistakes: [],
      examHistory: [],
      knownVocab: [],
      showRu: true,
      instantCheck: true,
      fontScale: 1,
      autoRead: false,
    };
  }

  let userState = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (e) {}
  }

  function saveActiveSession() {
    try {
      const s = ui.session;
      if (!s || ui.view !== "facet") return;
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify({
        mode: s.mode,
        title: s.title,
        trackKey: s.trackKey,
        questions: s.questions,
        index: s.index,
        answers: s.answers,
        checked: s.checked,
        flagged: s.flagged,
        startedAt: s.startedAt,
        totalSec: s.totalSec,
        instantCheck: s.instantCheck,
        studyShowRu: s.studyShowRu,
      }));
    } catch (e) {}
  }

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !Array.isArray(d.questions) || !d.questions.length) return null;
      // Expire drafts older than 24h
      if (d.startedAt && Date.now() - d.startedAt > 24 * 60 * 60 * 1000) {
        clearActiveSession();
        return null;
      }
      return d;
    } catch (e) {
      return null;
    }
  }

  function clearActiveSession() {
    try {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } catch (e) {}
  }

  // Runtime UI state
  const ui = {
    view: "home", // home | facet | results | flashcards | cheatsheet
    modal: null,  // null | overview | finish | sync
    session: null,
    results: null,
    resultsFilter: "all", // all | wrong | flagged
    flashTheme: 0,
    flashSearch: "",
    flashIdx: 0,
    flashFlipped: false,
    flashOnlyUnknown: false,
    timerId: null,
    loading: false,
    loadError: null,
    pendingRetry: null,
  };

  async function runWithData(kind, onReady) {
    if (ui.loading) return;
    ui.loading = true;
    ui.loadError = null;
    ui.pendingRetry = () => runWithData(kind, onReady);
    render();
    try {
      await ensureData(kind);
      ui.loading = false;
      ui.loadError = null;
      ui.pendingRetry = null;
      onReady();
    } catch (err) {
      ui.loading = false;
      ui.loadError = t(
        "Could not load exam questions. Check your internet connection and try again.",
        "Не удалось загрузить базу вопросов. Проверьте интернет-соединение и попробуйте снова."
      );
      render();
    }
  }

  function applyFontScale() {
    document.documentElement.style.setProperty("--exam-font-scale", String(userState.fontScale));
  }
  applyFontScale();
  document.documentElement.lang = getLang();
  document.documentElement.setAttribute("data-ui-lang", getLang());

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function seededShuffle(arr, seed) {
    const a = arr.slice();
    let s = (Number(seed) || 1) >>> 0;
    function nextRand() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTheme(id) {
    return window.KNM_THEMES.find((th) => th.id === id) || window.KNM_THEMES[0];
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  // Build deterministic distinct mock exams (40 questions each, 5 per theme across all 8 themes, deterministically shuffled)
  function buildExamVariant(variantIndex) {
    const all = getAllQuestions();
    const byTheme = {};
    for (let t = 1; t <= 8; t++) byTheme[t] = all.filter((q) => q.theme === t);

    // Target 40 questions across 8 themes: exactly 5 per theme (8 x 5 = 40)
    const targetCount = window.KNM_EXAM_SPEC?.totalQuestions || 40;
    const selected = [];
    const usedIds = new Set();

    if (variantIndex === "new2025") {
      const newQs = all.filter((q) => q.isNew2025);
      return shuffle(newQs);
    }

    if (variantIndex === "smart") {
      // Prioritize mistakes & unseen questions, balanced across all 8 themes
      for (let t = 1; t <= 8; t++) {
        const pool = byTheme[t].slice().sort((a, b) => {
          const sa = userState.answered[a.id];
          const sb = userState.answered[b.id];
          const pa = userState.mistakes.includes(a.id) ? 0 : !sa ? 1 : sa.lastCorrect ? 3 : 2;
          const pb = userState.mistakes.includes(b.id) ? 0 : !sb ? 1 : sb.lastCorrect ? 3 : 2;
          return pa - pb || Math.random() - 0.5;
        });
        const take = 5; // 8 * 5 = 40
        for (const q of pool.slice(0, take)) {
          selected.push(q);
          usedIds.add(q.id);
        }
      }
      return shuffle(selected);
    }

    // Fixed Oefenexamen 1..6:
    // Variants 1..5 take disjoint slices 0..4, 5..9, 10..14, 15..19, 20..24 per theme (200 unique questions).
    // Variant 6 takes all remaining questions (idx >= 25) from every theme, then tops each theme up to 5 deterministically
    // so 100% of all questions in the bank appear in at least one Oefenexamen 1..6!
    const vNum = Math.max(1, Number(variantIndex) || 1);
    const take = 5; // 8 * 5 = 40
    for (let t = 1; t <= 8; t++) {
      const pool = byTheme[t];
      if (!pool.length) continue;
      if (vNum <= 5) {
        const start = (vNum - 1) * take;
        for (let k = 0; k < take; k++) {
          const q = pool[(start + k) % pool.length];
          if (q && !usedIds.has(q.id)) {
            selected.push(q);
            usedIds.add(q.id);
          }
        }
      } else {
        const picked = [];
        for (let i = 25; i < pool.length && picked.length < take; i++) {
          if (!usedIds.has(pool[i].id)) {
            picked.push(pool[i]);
            usedIds.add(pool[i].id);
          }
        }
        // Top up this theme to 5 using deterministic offset per theme
        let offset = (t * 3) % Math.min(25, pool.length);
        let guard = 0;
        while (picked.length < take && guard < pool.length) {
          const cand = pool[offset % pool.length];
          if (cand && !usedIds.has(cand.id)) {
            picked.push(cand);
            usedIds.add(cand.id);
          }
          offset++;
          guard++;
        }
        selected.push(...picked);
      }
    }
    // Fill up to targetCount if any theme had fewer items
    if (selected.length < targetCount) {
      for (const q of all) {
        if (selected.length >= targetCount) break;
        if (!usedIds.has(q.id)) {
          selected.push(q);
          usedIds.add(q.id);
        }
      }
    }
    return seededShuffle(selected, 202601 + (vNum - 1) * 1009);
  }

  function stopTimer() {
    if (ui.timerId) {
      clearInterval(ui.timerId);
      ui.timerId = null;
    }
  }

  function startSession({ mode, title, questions, durationMin, trackKey }) {
    window.KNMAudio.stop();
    stopTimer();
    if (!questions.length) {
      alert(t("No questions available for the selected mode.", "Нет вопросов для выбранного режима."));
      return;
    }
    if (typeof window.ihTrack === "function") {
      window.ihTrack("exam_start", {
        exam_type: "knm",
        mode: mode || "study",
        variant: String(trackKey || title || "custom").slice(0, 64),
        question_count: questions.length,
        lang: getLang()
      });
    }
    // Shuffle answer options per session so A/B/C are never memorizable by position
    const preparedQuestions = questions.map((q) => {
      const tagged = q.options.map((opt, idx) => ({ opt, isRight: idx === q.correct }));
      const mixed = shuffle(tagged);
      return {
        ...q,
        options: mixed.map((x) => x.opt),
        correct: mixed.findIndex((x) => x.isRight),
      };
    });

    ui.session = {
      mode, // "exam" | "study"
      title,
      trackKey: trackKey || title,
      questions: preparedQuestions,
      index: 0,
      answers: {},  // { [qId]: optionIndex }
      checked: {},  // { [qId]: true }
      flagged: {},  // { [qId]: true }
      startedAt: Date.now(),
      remainingSec: (durationMin || 45) * 60,
      totalSec: (durationMin || 45) * 60,
      instantCheck: mode === "study" ? true : userState.instantCheck,
      studyShowRu: userState.showRu,
    };
    ui.modal = null;
    ui.view = "facet";
    saveActiveSession();

    if (mode === "exam") {
      ui.timerId = setInterval(() => {
        if (!ui.session || ui.view !== "facet") {
          stopTimer();
          return;
        }
        ui.session.remainingSec = Math.max(0, ui.session.totalSec - Math.floor((Date.now() - ui.session.startedAt) / 1000));
        updateTimerDom();
        if (ui.session.remainingSec <= 0) {
          finishSession(true);
        }
      }, 1000);
    }

    render();
    if (userState.autoRead) {
      setTimeout(() => window.KNMAudio.speakQuestion(questions[0], false), 200);
    }
  }

  function resumeSavedSession() {
    const saved = loadActiveSession();
    if (!saved) { render(); return; }
    window.KNMAudio.stop();
    stopTimer();
    const elapsed = Math.max(0, Math.floor((Date.now() - (saved.startedAt || Date.now())) / 1000));
    const remainingSec = saved.mode === "exam" ? Math.max(60, (saved.totalSec || 2700) - elapsed) : (saved.totalSec || 2700);
    ui.session = {
      ...saved,
      remainingSec,
    };
    ui.modal = null;
    ui.view = "facet";
    if (saved.mode === "exam") {
      ui.timerId = setInterval(() => {
        if (!ui.session || ui.view !== "facet") { stopTimer(); return; }
        ui.session.remainingSec -= 1;
        updateTimerDom();
        if (ui.session.remainingSec <= 0) finishSession(true);
      }, 1000);
    }
    render();
  }

  function updateTimerDom() {
    const el = document.getElementById("facet-timer");
    if (!el || !ui.session) return;
    const rem = ui.session.remainingSec;
    el.textContent = "⏱ " + formatTimer(rem);
    el.classList.toggle("warn", rem <= 600 && rem > 180);
    el.classList.toggle("danger", rem <= 180);
  }

  function recordAnswerStat(q, chosenIdx) {
    const isCorrect = chosenIdx === q.correct;
    const prev = userState.answered[q.id] || { correct: 0, wrong: 0, lastCorrect: false };
    if (isCorrect) {
      prev.correct += 1;
      prev.lastCorrect = true;
      userState.mistakes = userState.mistakes.filter((id) => id !== q.id);
    } else {
      prev.wrong += 1;
      prev.lastCorrect = false;
      if (!userState.mistakes.includes(q.id)) userState.mistakes.push(q.id);
    }
    userState.answered[q.id] = prev;
    saveState();
  }

  function selectOption(optIdx) {
    const s = ui.session;
    if (!s) return;
    const q = s.questions[s.index];
    if (s.checked[q.id]) return; // already checked

    s.answers[q.id] = optIdx;
    if (s.instantCheck) {
      s.checked[q.id] = true;
      recordAnswerStat(q, optIdx);
    }
    saveActiveSession();
    render();
  }

  function clearAnswer() {
    const s = ui.session;
    if (!s) return;
    const q = s.questions[s.index];
    if (s.checked[q.id]) return;
    delete s.answers[q.id];
    saveActiveSession();
    render();
  }

  function toggleFlag() {
    const s = ui.session;
    if (!s) return;
    const q = s.questions[s.index];
    if (s.flagged[q.id]) delete s.flagged[q.id];
    else s.flagged[q.id] = true;
    saveActiveSession();
    render();
  }

  function goToQuestion(idx) {
    const s = ui.session;
    if (!s) return;
    if (idx < 0 || idx >= s.questions.length) return;
    window.KNMAudio.stop();
    s.index = idx;
    ui.modal = null;
    saveActiveSession();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (userState.autoRead) {
      setTimeout(() => window.KNMAudio.speakQuestion(s.questions[s.index], false), 150);
    }
  }

  function finishSession(autoTimeout = false) {
    const s = ui.session;
    if (!s) return;
    window.KNMAudio.stop();
    stopTimer();

    let correctCount = 0;
    const themeStats = {};
    for (let t = 1; t <= 8; t++) themeStats[t] = { total: 0, correct: 0 };
    let new2025Total = 0;
    let new2025Correct = 0;

    s.questions.forEach((q) => {
      const chosen = s.answers[q.id];
      const ok = chosen === q.correct;
      if (ok) correctCount += 1;
      themeStats[q.theme].total += 1;
      if (ok) themeStats[q.theme].correct += 1;
      if (q.isNew2025) {
        new2025Total += 1;
        if (ok) new2025Correct += 1;
      }
      if (!s.checked[q.id]) {
        if (chosen !== undefined) {
          recordAnswerStat(q, chosen);
        } else if (s.mode === "exam") {
          if (!userState.mistakes.includes(q.id)) userState.mistakes.push(q.id);
        }
      }
    });

    const total = s.questions.length;
    const percent = Math.round((correctCount / Math.max(total, 1)) * 100);
    const passed = percent >= window.KNM_EXAM_SPEC.passPercent;
    const durationSec = Math.round((Date.now() - s.startedAt) / 1000);

    if (s.mode === "exam") {
      userState.examHistory.unshift({
        date: new Date().toISOString(),
        title: s.title,
        score: correctCount,
        total,
        percent,
        passed,
        durationSec,
      });
      userState.examHistory = userState.examHistory.slice(0, 30);
    }
    saveState();

    if (typeof window.ihTrack === "function") {
      window.ihTrack("exam_complete", {
        exam_type: "knm",
        mode: s.mode || "study",
        variant: String(s.trackKey || s.title || "custom").slice(0, 64),
        score_pct: percent,
        correct_count: correctCount,
        question_count: total,
        duration_sec: durationSec,
        lang: getLang()
      });
    }

    ui.results = {
      mode: s.mode,
      title: s.title,
      questions: s.questions,
      answers: s.answers,
      flagged: s.flagged,
      correctCount,
      total,
      percent,
      passed,
      durationSec,
      autoTimeout,
      themeStats,
      new2025Total,
      new2025Correct,
    };
    ui.resultsFilter = "all";
    ui.modal = null;
    ui.session = null;
    clearActiveSession();
    ui.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== RENDERING =====
  function renderHeader() {
    return `
      <div class="trainer-subbar">
        <div class="trainer-subbar-inner">
          <nav class="nav-tabs" role="tablist" aria-label="${esc(t("KNM trainer sections", "Разделы тренажёра KNM"))}">
            <button class="nav-tab ${ui.view === "home" || ui.view === "results" ? "active" : ""}" role="tab" aria-selected="${ui.view === "home" || ui.view === "results"}" data-action="nav" data-view="home">${t("Exams & Themes", "Экзамены и темы")}</button>
            <button class="nav-tab ${ui.view === "flashcards" ? "active" : ""}" role="tab" aria-selected="${ui.view === "flashcards"}" data-action="nav" data-view="flashcards">${t("Glossary (NL↔EN)", "Словарь (NL↔RU)")}</button>
            <button class="nav-tab ${ui.view === "cheatsheet" ? "active" : ""}" role="tab" aria-selected="${ui.view === "cheatsheet"}" data-action="nav" data-view="cheatsheet">${t("Cheat Sheet 2026", "Шпаргалка 2026")}</button>
          </nav>
          <div class="header-tools">
            <button class="lang-pill" data-action="toggle-instant" role="switch" aria-checked="${userState.instantCheck}" title="${t("Click to switch between instant feedback and checking at the end of the exam", "Нажмите, чтобы переключить: проверять ответ сразу или только в конце экзамена")}">
              <span>${t("Check", "Проверка")}: ${userState.instantCheck ? t("instant", "сразу") : t("at end", "в конце")}</span>
              <span class="toggle-switch ${userState.instantCheck ? "is-on" : ""}" aria-hidden="true"></span>
            </button>
            <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${userState.showRu}" title="${t("Click to show or hide English translation hints", "Нажмите, чтобы показать или скрыть русский перевод")}">
              <span>${t("EN hints", "RU перевод")}</span>
              <span class="toggle-switch ${userState.showRu ? "is-on" : ""}" aria-hidden="true"></span>
            </button>
            <button class="lang-pill" data-action="open-sync" title="${t("Transfer progress to another device", "Перенести прогресс на другое устройство")}">
              ⇄ ${t("Sync", "Перенос")}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSiteFooter() {
    return `
      <footer class="site-footer">
        <div class="site-footer-inner">
          <div class="site-footer-brand">
            <strong>InburgeringHub</strong> — ${t("Free Dutch Inburgering Practice", "Бесплатная подготовка к Inburgering")}
          </div>
          <nav class="site-footer-links" aria-label="${t("Footer links", "Ссылки подвала")}">
            <a href="${langPrefix()}/">${t("Hub", "Главная")}</a>
            <a href="${langPrefix()}/schrijven/">Schrijven A2</a>
            <a href="${langPrefix()}/guides/knm-oefenen-pdf" data-guide-cta="knm_footer_pdf">${t("KNM PDF", "KNM PDF")}</a>
            <a href="${langPrefix()}/guides/">${t("Guides", "Гайды")}</a>
            <a href="/about">${t("About", "О проекте")}</a>
            <a href="/privacy">${t("Privacy", "Конфиденциальность")}</a>
            <a href="/contact">${t("Contact", "Контакты")}</a>
          </nav>
          <div class="site-footer-note">
            ${t(
              'Independent educational resource, not affiliated with DUO. Official info: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>.',
              'Независимый образовательный ресурс, не связан с DUO. Официальная информация: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>.'
            )}
          </div>
        </div>
      </footer>
    `;
  }

  function renderHome() {
    const totalQuestionsCount = getTotalQuestionCount();
    const solvedCount = Object.keys(userState.answered).length;
    const totalAttempts = Object.values(userState.answered).reduce((s, x) => s + x.correct + x.wrong, 0);
    const totalCorrect = Object.values(userState.answered).reduce((s, x) => s + x.correct, 0);
    const acc = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const passedExams = userState.examHistory.filter((e) => e.passed).length;
    const new2025Count = getNew2025Count();

    const themeCardsHtml = window.KNM_THEMES.map((th) => {
      const qCount = getThemeQuestionCount(th.id);
      const done = getThemeDoneCount(th.id);
      const pct = qCount ? Math.round((done / qCount) * 100) : 0;
      const barCls = pct >= 70 ? "good" : pct >= 35 ? "warn" : "";
      return `
        <div class="card theme-card" data-action="start-theme" data-theme="${th.id}" role="button" tabindex="0">
          <div class="theme-card-top">
            <div class="theme-num">${th.icon}</div>
            <div>
              <div class="theme-title">${th.id}. ${esc(th.nl)}</div>
              <div class="theme-ru">${esc(pickLang(th.en, th.ru))}</div>
            </div>
          </div>
          <div style="font-size:0.84rem; color:var(--text-muted); flex:1;">${esc(pickLang(th.descEn, th.descRu))}</div>
          <div class="card-meta-row">
            <span>${qCount} ${t("questions", "вопросов")}</span>
            <span>${t("Mastered", "Освоено")}: <b>${done}/${qCount}</b> (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${barCls}" style="width:${pct}%"></div></div>
          <div class="theme-card-cta">
            <span>${t("Practice theme", "Тренировать тему")} →</span>
            <a href="${langPrefix()}/knm/themes/${THEME_SLUGS[th.id]}" data-theme-guide-link="1" style="font-size:0.78rem; color:var(--text-muted); text-decoration:underline;">${t("Topic guide", "Разбор темы")}</a>
          </div>
        </div>
      `;
    }).join("");

    const dateLocale = getLang() === "ru" ? "ru-RU" : "en-GB";
    const historyHtml = userState.examHistory.length
      ? `
        <div class="section-head">
          <h2>${t("Mock Exam History", "История пробных экзаменов")}</h2>
          <span class="sub">${t("Recent attempts in DUO Facet mode", "Последние попытки в режиме DUO Facet")}</span>
        </div>
        <div class="card" style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
            <thead>
              <tr style="text-align:left; border-bottom:2px solid var(--border); color:var(--text-muted);">
                <th style="padding:0.5rem;">${t("Date", "Дата")}</th>
                <th style="padding:0.5rem;">${t("Exam", "Экзамен")}</th>
                <th style="padding:0.5rem;">${t("Score", "Балл")}</th>
                <th style="padding:0.5rem;">${t("Time", "Время")}</th>
                <th style="padding:0.5rem;">${t("Result", "Итог")}</th>
              </tr>
            </thead>
            <tbody>
              ${userState.examHistory.slice(0, 8).map((h) => `
                <tr style="border-bottom:1px solid var(--border);">
                  <td style="padding:0.5rem;">${new Date(h.date).toLocaleDateString(dateLocale)}</td>
                  <td style="padding:0.5rem; font-weight:600;">${esc(h.title)}</td>
                  <td style="padding:0.5rem;">${h.score}/${h.total} (${h.percent}%)</td>
                  <td style="padding:0.5rem;">${formatTimer(h.durationSec)}</td>
                  <td style="padding:0.5rem;">
                    <span class="tag ${h.passed ? "tag-green" : "tag-red"}">${h.passed ? "≥ 60% ✓" : "< 60%"}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

    const savedSession = loadActiveSession();
    const resumeBannerHtml = savedSession
      ? `
        <div class="card" style="display:flex; align-items:center; justify-content:space-between; gap:0.85rem; flex-wrap:wrap; margin-bottom:1.15rem; border-left:4px solid var(--accent); background:var(--sapphire-mist);">
          <div>
            <div style="font-weight:700; color:var(--ink);">${t("Unfinished session saved", "Сохранена незавершённая сессия")}: ${esc(savedSession.title)}</div>
            <div style="font-size:0.84rem; color:var(--ink-2);">${t("Answered", "Отвечено")}: ${Object.keys(savedSession.answers || {}).length}/${savedSession.questions.length}</div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" data-action="resume-session">${t("Resume", "Продолжить")} →</button>
            <button class="btn btn-outline btn-sm" data-action="discard-session">${t("Discard", "Сбросить")}</button>
          </div>
        </div>
      `
      : "";

    return `
      ${renderHeader()}
      <main class="container">
        ${resumeBannerHtml}
        <section class="hero-card">
          <div>
            <div class="hero-badge">${t("✓ Updated for KNM 2025/2026 (new eindtermen since 1 July 2025)", "✓ Актуально для KNM 2025/2026 (новые eindtermen с 1 июля 2025)")}</div>
            <h1>${t("Inburgering Exam Trainer — KNM", "Тренажёр экзамена Inburgering — KNM")}</h1>
            <p>
              ${t(
                "Realistic simulation of the computer-based <b>KNM</b> exam (DUO Facet style): <b>40 questions in 45 minutes</b> (based on courses and candidates; DUO does not publish exact question counts), 3 answer choices (A/B/C), Dutch audio read-aloud, <i>Markeren</i> flags, <i>Vragenoverzicht</i> grid, all 8 KNM themes + explanations in English.",
                "Реалистичная симуляция компьютерного экзамена <b>KNM</b> (в формате DUO Facet): <b>40 вопросов за 45 минут</b> (по данным курсов и сдающих; DUO не публикует точное число вопросов), 3 варианта ответа (A/B/C), озвучка на нидерландском, флажки <i>Markeren</i>, сетка <i>Vragenoverzicht</i>, все 8 тем программы KNM + разбор ошибок на русском."
              )}
            </p>
            <div class="hero-actions">
              <button class="btn btn-orange" data-action="start-exam" data-variant="1">${t("▶ Start Mock Exam #1 (45 min)", "▶ Начать пробный экзамен №1 (45 мин)")}</button>
              <button class="btn btn-white" data-action="start-exam" data-variant="smart">${t("⚡ Smart Mix (weak spots)", "⚡ Умный микс (слабые места)")}</button>
              ${userState.mistakes.length > 0
                ? `<button class="btn btn-outline" data-action="start-mistakes">${t("🔁 My Mistakes", "🔁 Мои ошибки")} (${userState.mistakes.length})</button>`
                : ""}
            </div>
          </div>
          <div class="hero-stats-grid">
            <div class="stat-tile">
              <div class="val">${totalQuestionsCount}</div>
              <div class="lbl">${t("Questions in KNM 2026 bank", "Вопросов в базе KNM 2026")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${solvedCount}/${totalQuestionsCount}</div>
              <div class="lbl">${t("Questions practiced", "Изучено вопросов")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${acc}%</div>
              <div class="lbl">${t("Overall answer accuracy", "Общая точность ответов")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${passedExams}</div>
              <div class="lbl">${t("Mock exams ≥60% (study target)", "Пробных ≥60% (ориентир)")}</div>
            </div>
          </div>
        </section>

        <div class="section-head">
          <h2>${t("Practice Exams in DUO-Style Computer Format", "Пробные экзамены в формате компьютерного теста DUO")}</h2>
          <span class="sub">${t("40 questions • 45 minutes • Mixed across all 8 themes • Check:", "40 вопросов • 45 минут • Вперемешку по всем 8 темам • Проверка:")} <b>${userState.instantCheck ? t("instantly after each question", "сразу после каждого вопроса") : t("at the end of the exam", "в конце экзамена")}</b></span>
        </div>
        <div class="cards-grid">
          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 1</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 1", "Пробный экзамен KNM — Вариант 1")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Balanced shuffled set across all 8 KNM themes, including practical scenarios and updated 2025/2026 topics.", "Сбалансированный перемешанный набор по всем 8 темам KNM, включая практические сценарии и темы 2025/2026.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="1">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 2</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 2", "Пробный экзамен KNM — Вариант 2")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("A second independent set of 40 questions to verify consistent readiness before your exam.", "Второй независимый комплект из 40 вопросов для проверки стабильности результата перед экзаменом.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="2">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 3</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 3", "Пробный экзамен KNM — Вариант 3")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Extra focus on common KNM exam traps: tenant rights, UWV/bijstand, healthcare, and the Constitution.", "Повышенное внимание к частым ловушкам KNM: права арендаторов, UWV/bijstand, медицина и конституция.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="3">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 4</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 4", "Пробный экзамен KNM — Вариант 4")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Fourth full independent set covering healthcare rules, taxes, voting rights, and Dutch civic duties.", "Четвёртый независимый комплект: медицина, налоги, избирательные права и гражданские обязанности.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="4">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 5</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 5", "Пробный экзамен KNM — Вариант 5")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Extended 2026 set covering Texel, Keti Koti, medical triage, ombudsman, BBL/ISK, and tenant deposits.", "Пятый комплект 2026: Тексел, Keti Koti, медицинская сортировка (triage), омбудсмен, BBL/ISK и залог жилья.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="5">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-blue">Oefenexamen 6</span>
              <span>${t("40 questions • 45 min", "40 вопросов • 45 мин")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("KNM Practice Exam — Variant 6", "Пробный экзамен KNM — Вариант 6")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Newest 2026 topics: Participatieverklaring, bedrijfsarts, ZZP, zorgtoeslag, OVpay, notaris, 1848 & vmbo→mbo.", "Новые темы 2026: Participatieverklaring, bedrijfsarts, ZZP, zorgtoeslag, OVpay, нотариус, 1848 и vmbo→mbo.")}</div>
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-variant="6">${t("Start Exam", "Запустить экзамен")}</button>
          </div>

          <div class="card exam-variant-card new2025">
            <div class="card-meta-row">
              <span class="tag tag-orange">Nieuw 1 juli 2025</span>
              <span>${new2025Count} ${t("questions • Study", "вопросов • Учебный")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("Special Focus: New 2025/2026 Topics", "Спецблок: Новые темы 2025/2026")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Holocaust & antisemitism, women's self-determination, Dutch law above religion/culture, DigiD & phishing.", "Холокост и антисемитизм, самоопределение женщин, закон выше религии/культуры, DigiD и фишинг.")}</div>
            <button class="btn btn-orange btn-sm" data-action="start-new2025">${t("Practice New Topics", "Тренировать новые темы")}</button>
          </div>

          <div class="card exam-variant-card">
            <div class="card-meta-row">
              <span class="tag tag-green">inburgeren.nl</span>
              <span>${t("Official DUO", "Оригинал DUO")}</span>
            </div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--duo-navy);">${t("Official DUO Practice Exams", "Официальные пробники DUO")}</div>
            <div style="font-size:0.86rem; color:var(--text-muted); flex:1;">${t("Public official DUO KNM sample exams (Oefenexamen 1 and 2) on the Dutch government portal.", "Открытые оригинальные экзамены DUO KNM (Oefenexamen 1 и 2) на государственном портале Нидерландов.")}</div>
            <a class="btn btn-outline btn-sm" href="https://www.inburgeren.nl/examen-doen/oefenen.jsp" target="_blank" rel="noopener noreferrer" style="text-align:center;">${t("Open inburgeren.nl ↗", "Открыть inburgeren.nl ↗")}</a>
          </div>
        </div>

        <div class="section-head">
          <h2>${t("Practice by 8 KNM Syllabus Themes (with explanations)", "Тренировка по 8 темам программы KNM (с объяснениями)")}</h2>
          <span class="sub">${t("Instant answer check, Dutch audio, key vocabulary, and explanations in English", "Мгновенная проверка ответа, озвучка, ключевые слова и пояснение на русском")}</span>
        </div>
        <div class="cards-grid">
          ${themeCardsHtml}
        </div>

        ${historyHtml}
      </main>
      ${renderSiteFooter()}
    `;
  }

  function renderFacet() {
    const s = ui.session;
    const q = s.questions[s.index];
    const th = getTheme(q.theme);
    const chosen = s.answers[q.id];
    const isChecked = !!s.checked[q.id];
    const isFlagged = !!s.flagged[q.id];
    const answeredCount = Object.keys(s.answers).length;
    const progressPct = Math.round(((s.index + 1) / s.questions.length) * 100);
    const letters = ["A", "B", "C"];
    const showRuNow = s.studyShowRu;
    const audioSt = window.KNMAudio.getStatus();
    const rate = window.KNMAudio.getRate();

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = "option-card";
      if (isChecked) {
        cls += " locked";
        if (idx === q.correct) cls += " correct";
        else if (idx === chosen) cls += " wrong";
      } else if (idx === chosen) {
        cls += " selected";
      }
      const optTrans = pickLang(opt.en, opt.ru);
      return `
        <div class="${cls}" data-action="pick-option" data-idx="${idx}" role="button" tabindex="0">
          <div class="option-letter">${letters[idx]}</div>
          <div class="option-body">
            <div class="option-nl">${esc(opt.nl)}</div>
            ${showRuNow && optTrans ? `<div class="option-ru">${esc(optTrans)}</div>` : ""}
          </div>
          <button type="button" class="option-speak" data-action="speak-option" data-idx="${idx}" aria-label="${esc(t(`Listen to option ${letters[idx]}`, `Прослушать вариант ${letters[idx]}`))}" title="${t(`Listen to option ${letters[idx]}`, `Прослушать вариант ${letters[idx]}`)}">🔊</button>
        </div>
      `;
    }).join("");

    let explainHtml = "";
    if (isChecked) {
      const ok = chosen === q.correct;
      const vocabHtml = Array.isArray(q.vocab) && q.vocab.length
        ? `<div class="vocab-chips">
            ${q.vocab.map((v) => `<button class="vocab-chip" data-action="speak-text" data-text="${esc(v.nl)}" title="${t("Click to hear pronunciation", "Нажмите, чтобы услышать произношение")}">🔊 <b>${esc(v.nl)}</b> — ${esc(pickLang(v.en, v.ru))}</button>`).join("")}
          </div>`
        : "";
      explainHtml = `
        <div class="explain-box ${ok ? "is-correct" : "is-wrong"}">
          <div class="explain-title">${ok ? t("✅ Goed! Correct answer", "✅ Goed! Правильный ответ") : t(`❌ Fout! Correct answer: ${letters[q.correct]}`, `❌ Fout! Правильный ответ: ${letters[q.correct]}`)}</div>
          <div class="explain-nl"><b>NL:</b> ${esc(q.explainNl)}</div>
          <div class="explain-ru"><b>${t("EN:", "RU:")}</b> ${esc(pickLang(q.explainEn, q.explainRu))}</div>
          ${vocabHtml}
        </div>
      `;
    }

    const ctxTrans = pickLang(q.contextEn, q.contextRu);
    const qTrans = pickLang(q.questionEn, q.questionRu);

    return `
      <div class="facet-shell">
        <div class="facet-topbar">
          <div class="facet-left">
            <button class="facet-btn" data-action="exit-facet">✕ ${t("Exit", "Выход")}</button>
            <div class="facet-exam-label">${esc(s.title)}</div>
            <div class="facet-q-counter">Vraag ${s.index + 1} van ${s.questions.length}</div>
          </div>
          <div class="facet-center">
            ${s.mode === "exam"
              ? `<div id="facet-timer" class="timer-box ${s.remainingSec <= 180 ? "danger" : s.remainingSec <= 600 ? "warn" : ""}">⏱ ${formatTimer(s.remainingSec)}</div>`
              : `<span class="tag tag-orange">Oefenmodus • ${t("Answered", "Отвечено")}: ${answeredCount}/${s.questions.length}</span>`}
          </div>
          <div class="facet-controls">
            <button class="facet-btn" data-action="font-minus" title="${t("Decrease font size", "Уменьшить шрифт")}">A-</button>
            <button class="facet-btn" data-action="font-plus" title="${t("Increase font size", "Увеличить шрифт")}">A+</button>
            <button class="facet-btn ${userState.autoRead ? "active" : ""}" data-action="toggle-autoread" title="${t("Automatically read each question aloud", "Автоматически зачитывать каждый вопрос")}"><span class="facet-dot"></span>🔊 ${t("Auto", "Авто")}</button>
            ${s.mode === "exam"
              ? `<button class="facet-btn ${s.instantCheck ? "active" : ""}" data-action="toggle-session-instant" title="${t("Click to switch between instant feedback and checking at the end", "Нажмите, чтобы переключить: проверять ответ сразу или в конце")}"><span class="facet-dot"></span>${t("Check", "Проверка")}: ${s.instantCheck ? t("instant", "сразу") : t("at end", "в конце")}</button>`
              : ""}
            <button class="facet-btn ${s.studyShowRu ? "active" : ""}" data-action="toggle-study-ru" title="${t("Click to show or hide translation hints", "Нажмите, чтобы показать или скрыть перевод")}"><span class="facet-dot"></span>${t("EN", "RU")}: ${s.studyShowRu ? t("ON", "ВКЛ") : t("OFF", "ВЫКЛ")}</button>
            <button class="facet-btn" data-action="open-overview">☰ Overzicht (${answeredCount}/${s.questions.length})</button>
          </div>
        </div>
        <div class="facet-progress-strip">
          <div class="facet-progress-strip-inner" style="width:${progressPct}%"></div>
        </div>

        <main class="facet-main">
          <div class="facet-card">
            <section class="facet-context-col">
              <div class="scene-visual-box">
                ${window.KNMVisuals.render(q.visual, q.theme)}
              </div>

              <div class="audio-bar">
                <div class="audio-bar-left">
                  <button class="audio-play-btn ${audioSt.speaking ? "playing" : ""}" data-action="speak-q">
                    ${audioSt.speaking ? "⏹ Stop" : "🔊 Beluister vraag"}
                  </button>
                  <button class="audio-speed-btn" data-action="speak-all" title="${t("Listen to the question and all 3 answer options", "Прослушать вопрос и все 3 варианта ответа")}">
                    🔊 + A/B/C
                  </button>
                </div>
                <div style="display:flex; gap:0.25rem; align-items:center;">
                  <button class="audio-speed-btn ${rate <= 0.85 ? "active" : ""}" data-action="set-rate" data-rate="0.8">0.8x</button>
                  <button class="audio-speed-btn ${rate > 0.85 && rate < 1.0 ? "active" : ""}" data-action="set-rate" data-rate="0.92">0.9x</button>
                  <button class="audio-speed-btn ${rate >= 1.0 ? "active" : ""}" data-action="set-rate" data-rate="1.05">1.0x</button>
                </div>
              </div>

              ${q.contextNl ? `
                <div class="scenario-text">
                  <div>${esc(q.contextNl)}</div>
                  ${showRuNow && ctxTrans ? `<div class="scenario-ru">${esc(ctxTrans)}</div>` : ""}
                </div>
              ` : ""}
            </section>

            <section class="facet-question-col">
              <div class="q-badges">
                <span class="tag tag-blue">Thema ${th.id}: ${esc(th.nl)}</span>
                ${q.isNew2025 ? `<span class="tag tag-orange">★ Nieuw 2025/2026</span>` : ""}
                ${isFlagged ? `<span class="tag tag-orange">⚑ Gemarkeerd</span>` : ""}
              </div>

              <h2 class="question-prompt">${esc(q.questionNl)}</h2>
              ${showRuNow && qTrans ? `<div class="question-prompt-ru">${esc(qTrans)}</div>` : ""}

              ${!isChecked ? `<div class="options-hint">${t("Click one of the options (A, B, or C):", "Нажмите на один из вариантов (A, B или C):")}</div>` : ""}
              <div class="options-list">
                ${optionsHtml}
              </div>

              <div class="q-inline-actions">
                ${chosen !== undefined && !isChecked
                  ? `<button class="btn btn-ghost btn-sm" data-action="clear-answer">↺ Antwoord wissen</button>`
                  : `<span style="font-size:0.8rem; color:var(--text-light);">${t("Keys: 1/2/3 — select, ←/→ — navigate, F — flag", "Клавиши: 1/2/3 — выбор, ←/→ — навигация, F — флажок")}</span>`}
              </div>

              ${explainHtml}
            </section>
          </div>
        </main>

        <footer class="facet-footer">
          <div class="facet-footer-inner">
            <button class="btn btn-outline" data-action="prev-q" ${s.index === 0 ? "disabled" : ""}>← Vorige</button>
            <div class="facet-footer-center">
              <button class="btn btn-outline btn-flag ${isFlagged ? "flagged" : ""}" data-action="toggle-flag">
                ⚑ ${isFlagged ? "Markering verwijderen" : "Vraag markeren"}
              </button>
              <button class="btn btn-outline facet-overview-btn" data-action="open-overview">Vragenoverzicht</button>
            </div>
            ${s.index < s.questions.length - 1
              ? `<button class="btn btn-primary" data-action="next-q">Volgende →</button>`
              : `<button class="btn btn-success" data-action="open-finish">Examen afronden ✓</button>`}
          </div>
        </footer>
      </div>
    `;
  }

  function renderResults() {
    const r = ui.results;
    const letters = ["A", "B", "C"];
    const wrongIds = r.questions.filter((q) => r.answers[q.id] !== q.correct).map((q) => q.id);

    const breakdownHtml = window.KNM_THEMES.map((th) => {
      const st = r.themeStats[th.id];
      if (!st || !st.total) return "";
      const pct = Math.round((st.correct / st.total) * 100);
      const cls = pct >= 70 ? "good" : pct >= 50 ? "warn" : "bad";
      return `
        <div class="card" style="padding:0.9rem 1rem;">
          <div class="card-meta-row">
            <b>${th.icon} ${th.id}. ${esc(th.nl)}</b>
            <span><b>${st.correct}/${st.total}</b> (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${cls}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const filteredQs = r.questions.filter((q) => {
      if (ui.resultsFilter === "wrong") return r.answers[q.id] !== q.correct;
      if (ui.resultsFilter === "flagged") return !!r.flagged[q.id];
      return true;
    });

    const reviewHtml = filteredQs.map((q) => {
      const chosen = r.answers[q.id];
      const ok = chosen === q.correct;
      const th = getTheme(q.theme);
      return `
        <div class="review-item ${ok ? "ok" : "err"}">
          <div class="card-meta-row" style="margin-bottom:0.45rem;">
            <div>
              <span class="tag ${ok ? "tag-green" : "tag-red"}">${ok ? "✓ Goed" : "✕ Fout"}</span>
              <span class="tag tag-blue">Thema ${th.id}: ${esc(th.nl)}</span>
              ${q.isNew2025 ? `<span class="tag tag-orange">★ Nieuw 2025/2026</span>` : ""}
              ${r.flagged[q.id] ? `<span class="tag tag-orange">⚑ Gemarkeerd</span>` : ""}
            </div>
            <button class="btn btn-ghost btn-sm" data-action="speak-text" data-text="${esc((q.contextNl || "") + " " + q.questionNl)}">🔊 ${t("Listen", "Слушать")}</button>
          </div>
          ${q.contextNl ? `<div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0.35rem;">${esc(q.contextNl)}</div>` : ""}
          <div style="font-weight:700; color:var(--duo-navy); margin-bottom:0.45rem;">${esc(q.questionNl)}</div>
          <div style="font-size:0.9rem; margin-bottom:0.5rem;">
            <div>${t("Your answer", "Ваш ответ")}: <b style="color:${ok ? "var(--duo-green)" : "var(--duo-red)"};">${chosen !== undefined ? `${letters[chosen]}. ${esc(q.options[chosen].nl)}` : t("Not answered", "Не выбран")}</b></div>
            ${!ok ? `<div>${t("Correct answer", "Правильный ответ")}: <b style="color:var(--duo-green);">${letters[q.correct]}. ${esc(q.options[q.correct].nl)}</b></div>` : ""}
          </div>
          <div class="explain-box" style="padding:0.7rem 0.9rem;">
            <div class="explain-nl"><b>NL:</b> ${esc(q.explainNl)}</div>
            <div class="explain-ru"><b>${t("EN:", "RU:")}</b> ${esc(pickLang(q.explainEn, q.explainRu))}</div>
          </div>
        </div>
      `;
    }).join("");

    return `
      ${renderHeader()}
      <main class="container">
        <section class="result-banner ${r.passed ? "passed" : "failed"}">
          <div>
            <div style="font-size:0.85rem; opacity:0.9; margin-bottom:0.25rem;">
              ${esc(r.title)} ${r.autoTimeout ? t("• Time is up (auto-submitted)", "• Время вышло (автосдача)") : ""}
            </div>
            <h1 style="margin:0 0 0.35rem; font-size:1.75rem;">
              ${r.passed ? t("🎉 Study benchmark reached (≥ 60%)", "🎉 Учебный ориентир достигнут (≥ 60%)") : t("Below 60% target — More practice needed", "Ниже ориентира 60% — Нужна ещё практика")}
            </h1>
            <div style="opacity:0.94;">
              ${t("Trainer study benchmark: at least 60%", "Учебный ориентир тренажёра: минимум 60%")} (${Math.ceil(r.total * 0.6)} ${t("of", "из")} ${r.total}; ${t("DUO does not publish exact cut scores", "точную цезуру DUO не публикует")}).
              ${t("Time", "Время")}: <b>${formatTimer(r.durationSec)}</b>.
              ${r.new2025Total ? ` • ${t("New 2025/2026 topics", "Новые темы 2025/2026")}: <b>${r.new2025Correct}/${r.new2025Total}</b>` : ""}
            </div>
          </div>
          <div style="text-align:right;">
            <div class="result-score-big">${r.correctCount}/${r.total}</div>
            <div style="font-size:1.15rem; font-weight:700;">${r.percent}%</div>
          </div>
        </section>

        <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-bottom:1.5rem;">
          <button class="btn btn-primary" data-action="nav" data-view="home">← ${t("Back to Home", "На главную")}</button>
          ${wrongIds.length
            ? `<button class="btn btn-orange" data-action="drill-result-wrong">🔁 ${t("Practice mistakes from this test", "Отработать ошибки из этого теста")} (${wrongIds.length})</button>`
            : ""}
          <a class="btn btn-outline" href="${langPrefix()}/guides/inburgering-exam-results" data-guide-cta="results_knm">${t("DUO results & retake guide →", "Сроки результатов DUO и пересдача →")}</a>
        </div>

        <div class="section-head">
          <h2>${t("Breakdown by 8 KNM Themes", "Разбивка по 8 темам KNM")}</h2>
          <span class="sub">${t("Check which themes scored below 70%", "Смотрите, какие темы просели ниже 70%")}</span>
        </div>
        <div class="breakdown-grid">${breakdownHtml}</div>

        <div class="section-head">
          <h2>${t("Review All Questions", "Разбор всех вопросов")}</h2>
          <div style="display:flex; gap:0.4rem;">
            <button class="btn btn-sm ${ui.resultsFilter === "all" ? "btn-primary" : "btn-outline"}" data-action="res-filter" data-filter="all">${t("All", "Все")} (${r.total})</button>
            <button class="btn btn-sm ${ui.resultsFilter === "wrong" ? "btn-danger" : "btn-outline"}" data-action="res-filter" data-filter="wrong">${t("Mistakes", "Ошибки")} (${wrongIds.length})</button>
            <button class="btn btn-sm ${ui.resultsFilter === "flagged" ? "btn-orange" : "btn-outline"}" data-action="res-filter" data-filter="flagged">${t("Flagged", "С флажком")} (${Object.keys(r.flagged).length})</button>
          </div>
        </div>
        ${reviewHtml || `<div class="card">${t("No questions match the selected filter.", "Нет вопросов в выбранном фильтре.")}</div>`}
      </main>
      ${renderSiteFooter()}
    `;
  }

  function getFilteredGlossary() {
    const list = Array.isArray(window.KNM_GLOSSARY) ? window.KNM_GLOSSARY : [];
    const q = ui.flashSearch.trim().toLowerCase();
    return list.filter((item) => {
      if (ui.flashTheme && item.theme !== ui.flashTheme) return false;
      if (ui.flashOnlyUnknown && userState.knownVocab.includes(item.nl)) return false;
      if (
        q &&
        !(
          (item.nl || "").toLowerCase().includes(q) ||
          (item.en || "").toLowerCase().includes(q) ||
          (item.ru || "").toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }

  function renderFlashcards() {
    const items = getFilteredGlossary();
    if (ui.flashIdx >= items.length) ui.flashIdx = 0;
    const cur = items[ui.flashIdx];
    const knownCount = userState.knownVocab.length;
    const totalVocab = (window.KNM_GLOSSARY || []).length;

    return `
      ${renderHeader()}
      <main class="container">
        <div class="section-head">
          <h2>${t("KNM 2026 Woordenlijst — Vocabulary Flashcards", "KNM 2026 Woordenlijst — Карточки терминов")}</h2>
          <span class="sub">${t("Mastered", "Выучено")}: <b>${knownCount}/${totalVocab}</b> ${t("key exam terms", "ключевых слов экзамена")}</span>
        </div>

        <div class="filter-bar">
          <select id="flash-theme-select">
            <option value="0" ${ui.flashTheme === 0 ? "selected" : ""}>${t("All 8 themes", "Все 8 тем")} (${totalVocab})</option>
            ${window.KNM_THEMES.map((th) => `<option value="${th.id}" ${ui.flashTheme === th.id ? "selected" : ""}>${th.id}. ${esc(th.nl)} (${esc(pickLang(th.en, th.ru))})</option>`).join("")}
          </select>
          <input id="flash-search-input" type="search" placeholder="${t("Search term (NL or EN)...", "Поиск слова (NL или RU)...")}" value="${esc(ui.flashSearch)}" style="min-width:220px;" />
          <label style="display:inline-flex; align-items:center; gap:0.35rem; font-size:0.88rem; cursor:pointer;">
            <input type="checkbox" id="flash-only-unknown" ${ui.flashOnlyUnknown ? "checked" : ""} />
            ${t("Unknown terms only", "Только невыученные")}
          </label>
        </div>

        ${cur ? `
          <div class="flashcard-wrap">
            <div class="card-meta-row" style="margin-bottom:0.5rem;">
              <span class="tag tag-blue">Thema ${cur.theme}: ${esc(getTheme(cur.theme).nl)}</span>
              <span>${t("Card", "Карточка")} <b>${ui.flashIdx + 1}</b> ${t("of", "из")} <b>${items.length}</b></span>
            </div>
            <div class="flashcard" data-action="flip-card">
              <div class="flashcard-term">${esc(cur.nl)}</div>
              <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(cur.nl)}">🔊 ${t("Pronunciation", "Произношение")}</button>
              ${ui.flashFlipped ? `
                <div class="flashcard-ru">${esc(pickLang(cur.en, cur.ru))}</div>
                <div class="flashcard-example">${esc(cur.exNl)}<br/><span style="color:var(--text-light);">${esc(pickLang(cur.exEn, cur.exRu))}</span></div>
              ` : `<div style="color:var(--text-light); font-size:0.9rem;">${t("Click the card to reveal translation and example", "Нажмите на карточку, чтобы увидеть перевод и пример")}</div>`}
            </div>
            <div style="display:flex; justify-content:space-between; gap:0.6rem; margin-top:1rem; flex-wrap:wrap;">
              <button class="btn btn-outline" data-action="flash-prev">← ${t("Previous", "Назад")}</button>
              <div style="display:flex; gap:0.5rem;">
                <button class="btn ${userState.knownVocab.includes(cur.nl) ? "btn-success" : "btn-outline"}" data-action="flash-toggle-known">
                  ${userState.knownVocab.includes(cur.nl) ? t("✓ I know this term", "✓ Знаю это слово") : t("Mark as Known", "Отметить «Знаю»")}
                </button>
              </div>
              <button class="btn btn-primary" data-action="flash-next">${t("Next", "Дальше")} →</button>
            </div>
          </div>
        ` : `<div class="card">${t("No terms match your filter. Clear the search or uncheck 'Unknown terms only'.", "Нет слов по выбранному фильтру. Сбросьте поиск или снимите галочку «Только невыученные».")}</div>`}

        <div class="section-head" style="margin-top:2rem;">
          <h2>${t("Complete Glossary List", "Полный список терминов")} (${items.length})</h2>
        </div>
        <div class="card" style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
            <thead>
              <tr style="text-align:left; border-bottom:2px solid var(--border); color:var(--text-muted);">
                <th style="padding:0.45rem;">${t("Term (NL)", "Термин (NL)")}</th>
                <th style="padding:0.45rem;">${t("Translation (EN)", "Перевод (RU)")}</th>
                <th style="padding:0.45rem;">${t("Example", "Пример")}</th>
                <th style="padding:0.45rem;">${t("Theme", "Тема")}</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((it) => `
                <tr style="border-bottom:1px solid var(--border);">
                  <td style="padding:0.45rem; font-weight:700; color:var(--duo-navy); white-space:nowrap;">
                    <button class="option-speak" data-action="speak-text" data-text="${esc(it.nl)}" style="margin-right:0.35rem;">🔊</button>
                    ${esc(it.nl)}
                  </td>
                  <td style="padding:0.45rem;">${esc(pickLang(it.en, it.ru))}</td>
                  <td style="padding:0.45rem; color:var(--text-muted);">${esc(it.exNl)}</td>
                  <td style="padding:0.45rem;"><span class="tag tag-blue">T${it.theme}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </main>
      ${renderSiteFooter()}
    `;
  }

  function renderCheatSheet() {
    return `
      ${renderHeader()}
      <main class="container">
        <div class="card" style="background:var(--sapphire-mist); border-color:var(--accent-border); margin-bottom:1.25rem;">
          <div style="font-weight:700; color:var(--accent); font-size:1.05rem;">${t("★ Key Updates to the KNM Exam from 1 July 2025 (current in 2026)", "★ Главное об обновлении экзамена KNM с 1 июля 2025 (актуально в 2026)")}</div>
          <ul class="cheat-list" style="margin-top:0.45rem;">
            <li>${t("<b>40 questions in 45 minutes</b> on a computer (45 min per DUO; ~40 questions based on courses and candidates — DUO does not publish exact question counts or cut scores; trainer study target: <b>≥ 60%, 24/40</b>).", "<b>40 вопросов за 45 минут</b> на компьютере (45 минут по данным DUO; ~40 вопросов по данным курсов и сдающих — DUO не публикует точное число вопросов и цезуру; учебный ориентир тренажёра: <b>≥ 60%, 24/40</b>).")}</li>
            <li>${t("<b>More facts, less 'politeness':</b> the exam tests knowledge of Dutch laws, rights, obligations, and which official institution handles each issue.", "<b>Больше фактов, меньше «вежливости»:</b> проверяют знание законов, прав и обязанностей и того, какое учреждение за что отвечает.")}</li>
            <li>${t("<b>4 new mandatory 2025/2026 focus areas:</b> (1) <b>The Holocaust</b> and prohibition of antisemitism; (2) <b>Women's self-determination</b> (<i>zelfbeschikkingsrecht</i>); (3) <b>Dutch law ALWAYS prevails over religious and cultural rules</b>; (4) <b>Digital skills</b> (DigiD, MijnOverheid, privacy, phishing).", "<b>4 новых обязательных блока 2025/2026:</b> (1) <b>Холокост</b> и запрет антисемитизма; (2) <b>Самоопределение женщин</b> (<i>zelfbeschikkingsrecht</i>); (3) <b>Нидерландский закон ВСЕГДА выше религиозных и культурных правил</b>; (4) <b>Цифровые навыки</b> (DigiD, MijnOverheid, приватность, фишинг).")}</li>
          </ul>
          <div style="margin-top:0.85rem;">
            <a class="btn btn-outline btn-sm" href="${langPrefix()}/guides/knm-oefenen-pdf" data-guide-cta="knm_cheatsheet_pdf">${t("📄 Printable A4 PDF Summary & Practice Set →", "📄 Печатный PDF-конспект A4 и вариант на 40 вопросов →")}</a>
          </div>
        </div>

        <div class="cheat-grid">
          ${window.KNM_THEMES.map((th) => `
            <div class="cheat-card">
              <h3>${th.icon} ${th.id}. ${esc(th.nl)} <span style="font-weight:400; color:var(--text-muted);">(${esc(pickLang(th.en, th.ru))})</span></h3>
              <ul class="cheat-list">
                ${pickCheatPoints(th).map((pt) => `<li>${pt}</li>`).join("")}
              </ul>
              <div style="margin-top:0.75rem;">
                <button class="btn btn-outline btn-sm" data-action="start-theme" data-theme="${th.id}">${t(`Practice Theme ${th.id} →`, `Тренировать тему ${th.id} →`)}</button>
              </div>
            </div>
          `).join("")}
        </div>
      </main>
      ${renderSiteFooter()}
    `;
  }

  function renderModal() {
    if (!ui.modal) return "";
    if (ui.modal === "overview" && ui.session) {
      const s = ui.session;
      const answered = Object.keys(s.answers).length;
      const flagged = Object.keys(s.flagged).length;
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Vragenoverzicht (${answered}/${s.questions.length} beantwoord)</h3>
              <button class="btn btn-ghost btn-sm" data-action="close-modal">✕</button>
            </div>
            <div class="legend-row">
              <span>⬜ Nog niet beantwoord (${s.questions.length - answered})</span>
              <span style="color:var(--duo-blue); font-weight:700;">🟦 Beantwoord (${answered})</span>
              <span style="color:#a85000; font-weight:700;">⚑ Gemarkeerd (${flagged})</span>
            </div>
            <div class="q-grid">
              ${s.questions.map((q, i) => {
                const ans = s.answers[q.id];
                let ansCls = "";
                if (ans !== undefined) {
                  if (s.checked[q.id]) ansCls = ans === q.correct ? "answered-ok" : "answered-err";
                  else ansCls = "answered";
                }
                const cls = [
                  "q-dot",
                  ansCls,
                  i === s.index ? "current" : "",
                  s.flagged[q.id] ? "flagged" : "",
                ].join(" ");
                return `<button class="${cls}" data-action="jump-q" data-idx="${i}">${i + 1}</button>`;
              }).join("")}
            </div>
            <div style="display:flex; justify-content:space-between; gap:0.75rem; margin-top:1rem;">
              <button class="btn btn-outline" data-action="close-modal">Verder met examen</button>
              <button class="btn btn-success" data-action="open-finish">Examen afronden ✓</button>
            </div>
          </div>
        </div>
      `;
    }
    if (ui.modal === "finish" && ui.session) {
      const s = ui.session;
      const unanswered = s.questions.length - Object.keys(s.answers).length;
      const flagged = Object.keys(s.flagged).length;
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-card" style="max-width:500px;">
            <div class="modal-head">
              <h3>Examen definitief afronden?</h3>
              <button class="btn btn-ghost btn-sm" data-action="close-modal">✕</button>
            </div>
            <p style="margin-top:0;">
              ${t(
                `You have answered <b>${Object.keys(s.answers).length}</b> of <b>${s.questions.length}</b> questions.`,
                `Вы ответили на <b>${Object.keys(s.answers).length}</b> из <b>${s.questions.length}</b> вопросов.`
              )}
              ${unanswered > 0 ? `<br/><span style="color:var(--duo-red); font-weight:700;">${t(`⚠ Unanswered questions remaining: ${unanswered}.`, `⚠ Осталось без ответа: ${unanswered}.`)}</span>` : ""}
              ${flagged > 0 ? `<br/><span style="color:#a85000; font-weight:700;">${t(`⚑ Flagged for review: ${flagged}.`, `⚑ Отмечено флажком для проверки: ${flagged}.`)}</span>` : ""}
            </p>
            <div style="display:flex; justify-content:flex-end; gap:0.6rem; margin-top:1.25rem;">
              <button class="btn btn-outline" data-action="close-modal">${t("Back to Questions", "Вернуться к вопросам")}</button>
              <button class="btn btn-success" data-action="confirm-finish">${t("Yes, finish and score", "Да, завершить и проверить")}</button>
            </div>
          </div>
        </div>
      `;
    }
    if (ui.modal === "sync") {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(userState))));
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-card" style="max-width:580px;">
            <div class="modal-head">
              <h3>${t("Transfer Progress Between Devices", "Перенос прогресса между устройствами")}</h3>
              <button class="btn btn-ghost btn-sm" data-action="close-modal">✕</button>
            </div>
            <p style="font-size:0.9rem; color:var(--text-muted); margin-top:0;">
              ${t(
                "Your statistics are saved locally in this browser. To continue from the same spot on another computer or phone, copy the code below and paste it there.",
                "Тренажёр сохраняет вашу статистику локально в браузере. Чтобы продолжить с того же места на другом компьютере или телефоне, скопируйте код ниже и вставьте его там."
              )}
            </p>
            <label style="font-weight:700; font-size:0.86rem;">${t("Your progress code (export):", "Ваш код прогресса (экспорт):")}</label>
            <textarea id="sync-export-box" readonly rows="3" style="width:100%; margin:0.35rem 0 0.75rem; font-family:monospace; font-size:0.78rem; padding:0.5rem;">${esc(code)}</textarea>
            <div style="margin-bottom:1rem;">
              <button class="btn btn-primary btn-sm" data-action="copy-sync">📋 ${t("Copy Code", "Скопировать код")}</button>
            </div>
            <label style="font-weight:700; font-size:0.86rem;">${t("Paste code from another device (import):", "Вставить код с другого устройства (импорт):")}</label>
            <textarea id="sync-import-box" rows="3" placeholder="${t("Paste your progress code here...", "Вставьте сюда код прогресса...")}" style="width:100%; margin:0.35rem 0 0.75rem; font-family:monospace; font-size:0.78rem; padding:0.5rem;"></textarea>
            <div style="display:flex; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
              <button class="btn btn-danger btn-sm" data-action="reset-progress">🗑 ${t("Reset All Progress", "Сбросить весь прогресс")}</button>
              <button class="btn btn-success btn-sm" data-action="import-sync">${t("Import", "Импортировать")}</button>
            </div>
          </div>
        </div>
      `;
    }
    return "";
  }

  function renderLoadOverlay() {
    if (ui.loading) {
      return `<div class="modal-backdrop" role="status" aria-live="polite"><div class="modal" style="max-width:360px; text-align:center;"><div style="font-weight:700; font-size:1rem; color:var(--ink);">${t("Loading practice set…", "Загружаем задания…")}</div><p style="margin:0.45rem 0 0; font-size:0.86rem; color:var(--text-muted);">${t("Just a moment.", "Секунду.")}</p></div></div>`;
    }
    if (ui.loadError) {
      return `<div class="modal-backdrop" role="alertdialog" aria-modal="true"><div class="modal" style="max-width:420px; text-align:center;"><div style="font-weight:700; font-size:1.02rem; color:var(--err); margin-bottom:0.45rem;">${t("Loading error", "Ошибка загрузки")}</div><p style="margin:0 0 1rem; font-size:0.88rem; color:var(--text-muted);">${esc(ui.loadError)}</p><div style="display:flex; gap:0.5rem; justify-content:center;"><button class="btn btn-primary btn-sm" data-action="retry-load">${t("Retry", "Повторить")}</button><button class="btn btn-outline btn-sm" data-action="dismiss-load-error">${t("Close", "Закрыть")}</button></div></div></div>`;
    }
    return "";
  }

  function render() {
    const root = document.getElementById("app");
    if (!root) return;
    document.body.classList.toggle("exam-active", ui.view === "facet");
    let html = "";
    if (ui.view === "home") html = renderHome();
    else if (ui.view === "facet") html = renderFacet();
    else if (ui.view === "results") html = renderResults();
    else if (ui.view === "flashcards") html = renderFlashcards();
    else if (ui.view === "cheatsheet") html = renderCheatSheet();
    root.innerHTML = html + renderModal() + renderLoadOverlay();
    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    const thSel = document.getElementById("flash-theme-select");
    if (thSel) {
      thSel.onchange = (e) => {
        ui.flashTheme = Number(e.target.value);
        ui.flashIdx = 0;
        ui.flashFlipped = false;
        render();
      };
    }
    const searchEl = document.getElementById("flash-search-input");
    if (searchEl) {
      searchEl.oninput = (e) => {
        ui.flashSearch = e.target.value;
        ui.flashIdx = 0;
        ui.flashFlipped = false;
        render();
        const again = document.getElementById("flash-search-input");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      };
    }
    const unkEl = document.getElementById("flash-only-unknown");
    if (unkEl) {
      unkEl.onchange = (e) => {
        ui.flashOnlyUnknown = e.target.checked;
        ui.flashIdx = 0;
        ui.flashFlipped = false;
        render();
      };
    }
  }

  // Event delegation
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-theme-guide-link]")) return;
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "speak-option" || action === "speak-text") {
      e.stopPropagation();
    }
    if (action === "set-ui-lang") {
      e.preventDefault();
    }

    switch (action) {
      case "nav": {
        const targetView = btn.dataset.view;
        window.KNMAudio.stop();
        stopTimer();
        ui.modal = null;
        if (targetView === "flashcards") {
          runWithData("glossary", () => {
            ui.view = "flashcards";
            render();
            window.scrollTo({ top: 0 });
          });
        } else {
          ui.view = targetView;
          render();
          window.scrollTo({ top: 0 });
        }
        break;
      }
      case "retry-load":
        if (typeof ui.pendingRetry === "function") ui.pendingRetry();
        break;
      case "dismiss-load-error":
        ui.loadError = null;
        ui.pendingRetry = null;
        render();
        break;
      case "set-ui-lang":
        setLang(btn.dataset.lang);
        break;
      case "toggle-ru":
        userState.showRu = !userState.showRu;
        saveState();
        render();
        break;
      case "toggle-instant":
        userState.instantCheck = !userState.instantCheck;
        saveState();
        render();
        break;
      case "toggle-session-instant":
        if (ui.session) {
          ui.session.instantCheck = !ui.session.instantCheck;
          userState.instantCheck = ui.session.instantCheck;
          saveState();
          render();
        }
        break;
      case "open-sync":
        ui.modal = "sync";
        render();
        break;
      case "close-modal":
        if (btn.classList.contains("modal-backdrop") && e.target !== btn) break;
        ui.modal = null;
        render();
        break;
      case "start-exam": {
        const v = btn.dataset.variant;
        runWithData("questions", () => {
          const qs = buildExamVariant(v);
          const title = v === "smart" ? "KNM 2026 — Smart Mix Oefenexamen" : `KNM 2026 — Oefenexamen ${v}`;
          startSession({ mode: "exam", title, trackKey: `oefenexamen_${v}`, questions: qs, durationMin: 45 });
        });
        break;
      }
      case "start-new2025": {
        runWithData("questions", () => {
          const qs = buildExamVariant("new2025");
          startSession({ mode: "study", title: "Nieuw per 1 juli 2025 (2026 Focus)", trackKey: "new2025", questions: qs, durationMin: 45 });
        });
        break;
      }
      case "start-theme": {
        const thId = Number(btn.dataset.theme);
        const th = getTheme(thId);
        runWithData(thId <= 4 ? "theme14" : "theme58", () => {
          const qs = getAllQuestions().filter((q) => q.theme === thId);
          startSession({ mode: "study", title: `Thema ${th.id}: ${th.nl}`, trackKey: `theme_${th.id}`, questions: qs, durationMin: 45 });
        });
        break;
      }
      case "start-mistakes": {
        runWithData("questions", () => {
          const all = getAllQuestions();
          const qs = all.filter((q) => userState.mistakes.includes(q.id));
          startSession({ mode: "study", title: t("Fouten herhalen (My Mistakes)", "Fouten herhalen (Мои ошибки)"), trackKey: "mistakes", questions: shuffle(qs), durationMin: 45 });
        });
        break;
      }
      case "drill-result-wrong": {
        if (!ui.results) break;
        const qs = ui.results.questions.filter((q) => ui.results.answers[q.id] !== q.correct);
        startSession({ mode: "study", title: t("Test Mistakes Review", "Разбор ошибок теста"), questions: qs, durationMin: 45 });
        break;
      }
      case "exit-facet":
        if (ui.session?.mode === "exam" && !confirm(t("Abort mock exam? Your current attempt will not be saved.", "Прервать пробный экзамен? Текущая попытка не сохранится."))) break;
        window.KNMAudio.stop();
        stopTimer();
        ui.session = null;
        clearActiveSession();
        ui.modal = null;
        ui.view = "home";
        render();
        break;
      case "resume-session":
        runWithData("questions", () => resumeSavedSession());
        break;
      case "discard-session":
        clearActiveSession();
        render();
        break;
      case "pick-option":
        selectOption(Number(btn.dataset.idx));
        break;
      case "clear-answer":
        clearAnswer();
        break;
      case "toggle-flag":
        toggleFlag();
        break;
      case "prev-q":
        goToQuestion(ui.session.index - 1);
        break;
      case "next-q":
        goToQuestion(ui.session.index + 1);
        break;
      case "jump-q":
        goToQuestion(Number(btn.dataset.idx));
        break;
      case "open-overview":
        ui.modal = "overview";
        render();
        break;
      case "open-finish":
        ui.modal = "finish";
        render();
        break;
      case "confirm-finish":
        finishSession(false);
        break;
      case "font-plus":
        userState.fontScale = Math.min(1.3, +(userState.fontScale + 0.1).toFixed(2));
        applyFontScale();
        saveState();
        break;
      case "font-minus":
        userState.fontScale = Math.max(0.85, +(userState.fontScale - 0.1).toFixed(2));
        applyFontScale();
        saveState();
        break;
      case "toggle-autoread":
        userState.autoRead = !userState.autoRead;
        saveState();
        render();
        break;
      case "toggle-study-ru":
        if (ui.session) {
          ui.session.studyShowRu = !ui.session.studyShowRu;
          userState.showRu = ui.session.studyShowRu;
          saveState();
          render();
        }
        break;
      case "speak-q": {
        const st = window.KNMAudio.getStatus();
        if (st.speaking) window.KNMAudio.stop();
        else if (ui.session) window.KNMAudio.speakQuestion(ui.session.questions[ui.session.index], false);
        break;
      }
      case "speak-all":
        if (ui.session) window.KNMAudio.speakQuestion(ui.session.questions[ui.session.index], true);
        break;
      case "speak-option":
        if (ui.session) {
          const q = ui.session.questions[ui.session.index];
          const opt = q.options[Number(btn.dataset.idx)];
          if (opt) window.KNMAudio.speak(opt.nl);
        }
        break;
      case "speak-text":
        window.KNMAudio.speak(btn.dataset.text);
        break;
      case "set-rate":
        window.KNMAudio.setRate(Number(btn.dataset.rate));
        render();
        break;
      case "res-filter":
        ui.resultsFilter = btn.dataset.filter;
        render();
        break;
      case "flip-card":
        ui.flashFlipped = !ui.flashFlipped;
        render();
        break;
      case "flash-next": {
        const items = getFilteredGlossary();
        if (items.length) ui.flashIdx = (ui.flashIdx + 1) % items.length;
        ui.flashFlipped = false;
        render();
        break;
      }
      case "flash-prev": {
        const items = getFilteredGlossary();
        if (items.length) ui.flashIdx = (ui.flashIdx - 1 + items.length) % items.length;
        ui.flashFlipped = false;
        render();
        break;
      }
      case "flash-toggle-known": {
        const items = getFilteredGlossary();
        const cur = items[ui.flashIdx];
        if (cur) {
          if (userState.knownVocab.includes(cur.nl)) {
            userState.knownVocab = userState.knownVocab.filter((w) => w !== cur.nl);
          } else {
            userState.knownVocab.push(cur.nl);
          }
          saveState();
          render();
        }
        break;
      }
      case "copy-sync": {
        const box = document.getElementById("sync-export-box");
        if (box) {
          box.select();
          navigator.clipboard?.writeText(box.value);
          btn.textContent = t("✓ Copied!", "✓ Скопировано!");
        }
        break;
      }
      case "import-sync": {
        const box = document.getElementById("sync-import-box");
        if (!box || !box.value.trim()) break;
        try {
          const decoded = JSON.parse(decodeURIComponent(escape(atob(box.value.trim()))));
          if (decoded && typeof decoded === "object") {
            userState = { ...userState, ...decoded };
            saveState();
            ui.modal = null;
            render();
            alert(t("Progress imported successfully!", "Прогресс успешно импортирован!"));
          }
        } catch (err) {
          alert(t("Invalid progress code. Please make sure you copied the entire string.", "Неверный код прогресса. Проверьте, что скопировали строку полностью."));
        }
        break;
      }
      case "reset-progress":
        if (confirm(t("Delete all statistics, exam history, and your mistakes list?", "Удалить всю статистику, историю экзаменов и список ошибок?"))) {
          localStorage.removeItem(STORAGE_KEY);
          userState = loadState();
          ui.modal = null;
          render();
        }
        break;
    }
  });

  // Keyboard shortcuts during Facet exam/study, Escape to close modals & Enter/Space for role="button"
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && document.activeElement?.getAttribute("role") === "button") {
      e.preventDefault();
      document.activeElement.click();
      return;
    }
    if (e.key === "Escape" && ui.modal) {
      ui.modal = null;
      render();
      return;
    }
    if (ui.view !== "facet" || !ui.session || ui.modal) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === "1" || k === "a") selectOption(0);
    else if (k === "2" || k === "b") selectOption(1);
    else if (k === "3" || k === "c") selectOption(2);
    else if (k === "arrowright") goToQuestion(ui.session.index + 1);
    else if (k === "arrowleft") goToQuestion(ui.session.index - 1);
    else if (k === "f") toggleFlag();
    else if (k === "l") window.KNMAudio.speakQuestion(ui.session.questions[ui.session.index], false);
  });

  window.KNMAudio.subscribe(() => {
    if (ui.view === "facet") {
      const btn = document.querySelector('[data-action="speak-q"]');
      if (btn) {
        const speaking = window.KNMAudio.getStatus().speaking;
        btn.classList.toggle("playing", speaking);
        btn.textContent = speaking ? "⏹ Stop" : "🔊 Beluister vraag";
      }
    }
  });

  window.addEventListener("beforeunload", (e) => {
    if (ui.view === "facet" && ui.session && ui.session.mode === "exam") {
      saveActiveSession();
      e.preventDefault();
      e.returnValue = "";
    }
  });

  window.KNMBuildExamVariant = buildExamVariant;
  window.KNMEnsureDataLoaded = ensureData;

  // Auto-open a specific theme if launched via #theme=1..8 (or legacy ?theme=1..8)
  function readInitTheme() {
    const hashRaw = (window.location.hash || "").replace(/^#/, "");
    const fromHash = Number(new URLSearchParams(hashRaw).get("theme"));
    if (fromHash >= 1 && fromHash <= 8) return fromHash;
    const fromSearch = Number(new URLSearchParams(window.location.search).get("theme"));
    return fromSearch >= 1 && fromSearch <= 8 ? fromSearch : 0;
  }
  const initThemeParam = readInitTheme();
  if (initThemeParam >= 1 && initThemeParam <= 8) {
    if (window.location.search) {
      try { history.replaceState(null, "", window.location.pathname + "#theme=" + initThemeParam); } catch (e) {}
    }
    const th = getTheme(initThemeParam);
    runWithData(initThemeParam <= 4 ? "theme14" : "theme58", () => {
      const qs = getAllQuestions().filter((q) => q.theme === initThemeParam);
      if (qs.length) {
        startSession({ mode: "study", title: `Thema ${th.id}: ${th.nl}`, trackKey: `theme_${th.id}`, questions: qs, durationMin: 45 });
      } else {
        render();
      }
    });
  } else {
    render();
  }
})();
