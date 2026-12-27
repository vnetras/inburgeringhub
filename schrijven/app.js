// Schrijven A2 Examentrainer — DUO-Style Simulator, Self-Check Checklist, Manual Rubric & Print Booklet
(function () {
  const STORAGE_KEY = "schrijven_a2_trainer_v1";
  const DRAFT_KEY = "schrijven_a2_draft_v1";
  // Bump EDITORIAL_YEAR only after verifying DUO rules/materials for the new year.
  const EDITORIAL_YEAR = 2026;

  function isRuPath() {
    const p = window.location.pathname || "/";
    return p === "/ru/schrijven" || p.startsWith("/ru/schrijven/");
  }

  function getLang() {
    return isRuPath() ? "ru" : "en";
  }

  function langPrefix() {
    return getLang() === "ru" ? "/ru" : "";
  }

  function setLang(lang) {
    const next = lang === "ru" ? "ru" : "en";
    try { localStorage.setItem("ih_lang", next); } catch (e) {}
    if (next !== getLang()) {
      window.location.href = (next === "ru" ? "/ru/schrijven/" : "/schrijven/") + (window.location.hash || "");
      return;
    }
    document.documentElement.lang = next;
    render();
  }

  try { localStorage.setItem("ih_lang", getLang()); } catch (e) {}

  function t(en, ru) {
    return getLang() === "ru" ? ru : en;
  }

  function pickHint(enVal, ruVal) {
    return getLang() === "ru" ? (ruVal || enVal || "") : (enVal || ruVal || "");
  }

  function displayNl(str) {
    const s = String(str || "");
    if (getLang() === "ru") return s;
    return s.replace(/\[Имя Фамилия\]/g, "[Uw naam]").replace(/\[Имя\]/g, "[Uw naam]");
  }

  document.documentElement.lang = getLang();

  const draftKey = id => DRAFT_KEY + "_" + id;

  // Keep the old answers, but old scores may belong to a previous edit.
  try {
    const old = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (old?.answers && window.SCHRIJVEN_EXAMS.some(ex => ex.id === old.examId)) {
      const key = draftKey(old.examId);
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify({ ...old, evals: {} }));
      }
      localStorage.removeItem(DRAFT_KEY);
    }
  } catch (e) {}

  function loadDraft(id) {
    try {
      const d = JSON.parse(localStorage.getItem(draftKey(id)));
      return d?.examId === Number(id) && d.answers ? d : null;
    } catch (e) { return null; }
  }

  function saveDraft() {
    if (!ui.session) return;
    try {
      const strippedAnswers = {};
      const evals = { ...ui.session.evals };
      for (const [k, v] of Object.entries(ui.session.answers)) {
        strippedAnswers[k] = { ...v, photoDataUrl: "" };
        if (v.photoDataUrl) delete evals[k]; // Photos are not persisted.
      }
      localStorage.setItem(draftKey(ui.session.exam.id), JSON.stringify({
        examId: ui.session.exam.id,
        attemptId: ui.session.attemptId,
        finished: ui.session.finished,
        index: ui.session.index,
        answers: strippedAnswers,
        evals,
        remainingSec: secondsLeft(ui.session),
        savedAt: Date.now()
      }));
    } catch (e) {}
  }

  function clearDraft(id) {
    try { localStorage.removeItem(draftKey(id)); } catch (e) {}
  }

  const ownsDraft = r => !!r.attemptId && loadDraft(r.examId)?.attemptId === r.attemptId;

  // Keeps a paid AI result even if a later check fails or the page is closed.
  function saveDraftEval(r, ts) {
    const d = loadDraft(r.examId);
    if (d?.attemptId !== r.attemptId || ts.answer.photoDataUrl) return;
    d.evals = { ...d.evals, [ts.task.id]: ts.eval };
    try { localStorage.setItem(draftKey(r.examId), JSON.stringify(d)); } catch (e) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          showRu: false, // Like the real exam: translation is off on every visit until switched on.
          history: Array.isArray(p.history) ? p.history : [],
          drillSolved: p.drillSolved || {},
          drillPicks: p.drillPicks && typeof p.drillPicks === "object" ? p.drillPicks : {}
        };
      }
    } catch (e) {}
    return {
      showRu: false,
      history: [],
      drillSolved: {},
      drillPicks: {}
    };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  const TURNSTILE_SITEKEY = "0x4AAAAAAGkis6Jmb6_SBa5q";
  let turnstileLoadPromise = null;

  function loadTurnstileScript() {
    if (window.turnstile) return Promise.resolve();
    if (turnstileLoadPromise) return turnstileLoadPromise;
    turnstileLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => {
        turnstileLoadPromise = null;
        reject(new Error(t("Could not load Cloudflare Turnstile verification.", "Не удалось загрузить проверку Cloudflare Turnstile.")));
      };
      document.head.appendChild(s);
    });
    return turnstileLoadPromise;
  }

  function getTurnstileToken() {
    return loadTurnstileScript().then(() => new Promise((resolve, reject) => {
      const existing = document.getElementById("ih-ts-host");
      if (existing) existing.remove();

      const host = document.createElement("div");
      host.id = "ih-ts-host";
      host.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.35);padding:1rem;";
      host.innerHTML = `<div style="background:#fff;border-radius:12px;padding:1rem 1.15rem;box-shadow:0 16px 40px rgba(15,23,42,0.22);display:flex;flex-direction:column;align-items:center;gap:0.65rem;max-width:340px;width:100%;">
        <div style="font-size:0.86rem;font-weight:700;color:#0f172a;">${esc(t("Quick bot check…", "Быстрая проверка…"))}</div>
        <div id="ih-ts-widget"></div>
        <button type="button" id="ih-ts-cancel" style="font:inherit;font-size:0.8rem;padding:0.35rem 0.75rem;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;cursor:pointer;">${esc(t("Cancel", "Отмена"))}</button>
      </div>`;
      document.body.appendChild(host);

      let widgetId = null;
      let done = false;
      const cleanup = () => {
        clearTimeout(timer);
        if (widgetId !== null && window.turnstile) {
          try { window.turnstile.remove(widgetId); } catch (e) {}
        }
        host.remove();
      };
      const finish = (fn, val) => {
        if (done) return;
        done = true;
        cleanup();
        fn(val);
      };

      const timer = setTimeout(() => {
        finish(reject, new Error(t("Verification timed out — please try again.", "Время проверки истекло — попробуйте ещё раз.")));
      }, 45000);

      host.querySelector("#ih-ts-cancel")?.addEventListener("click", () => {
        finish(reject, new Error(t("Verification cancelled.", "Проверка отменена.")));
      });

      try {
        widgetId = window.turnstile.render("#ih-ts-widget", {
          sitekey: TURNSTILE_SITEKEY,
          action: "grade",
          appearance: "always",
          callback: (token) => finish(resolve, token),
          "error-callback": () => finish(reject, new Error(t("Verification error — please retry.", "Ошибка проверки — попробуйте ещё раз."))),
          "expired-callback": () => finish(reject, new Error(t("Verification expired — please retry.", "Проверка устарела — попробуйте ещё раз.")))
        });
      } catch (err) {
        finish(reject, err);
      }
    }));
  }

  function compressHandwritingPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read_failed"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("img_decode_failed"));
        img.onload = () => {
          const maxSide = 1280;
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            const scale = maxSide / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  const ui = {
    view: "home", // home | exam | results | drills | phrases | guide
    modal: null,  // null | sync
    session: null,
    results: null,
    timerId: null,
    aiLoading: false,
    aiError: "",
    aiRemaining: null,
    aiLimit: 30,
    copyFeedback: "",
    phrasesQuery: "",
    phrasesGroup: "",
    phrasesFormat: "",
    phrasesShowTrans: true,
    phrasesRevealed: {},
    audioNotice: ""
  };

  const TAB_VIEWS = new Set(["phrases", "drills", "guide"]);
  const SPIEKBRIEF_PDF_VER = "20261225b";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function stopTimer() {
    if (ui.timerId) {
      clearInterval(ui.timerId);
      ui.timerId = null;
    }
  }

  function getExamById(id) {
    return window.SCHRIJVEN_EXAMS.find((e) => e.id === Number(id)) || window.SCHRIJVEN_EXAMS[0];
  }

  function initTaskAnswer(task) {
    if (task.type === "form") {
      const fields = {};
      for (const f of task.formFields) fields[f.id] = "";
      return { fields, photoDataUrl: "" };
    }
    return { text: "", signature: "", photoDataUrl: "" };
  }

  function secondsLeft(session) {
    return Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  }

  function hasAnswer(ans) {
    return !!(ans.photoDataUrl || ans.text?.trim() ||
      Object.values(ans.fields || {}).some(v => String(v).trim()));
  }

  function syncExamUrl(id, mode = "replace") {
    if (mode === "none") return;
    const url = new URL(location.href);
    const hash = new URLSearchParams(url.hash.slice(1));
    if (url.searchParams.has("exam")) url.searchParams.delete("exam");
    if (id) url.hash = "exam=" + id;
    else if (hash.has("exam")) {
      hash.delete("exam");
      url.hash = hash.toString();
    } else if (TAB_VIEWS.has(url.hash.slice(1))) {
      url.hash = "";
    }
    if (url.href !== location.href) {
      if (mode === "push") history.pushState(history.state, "", url);
      else history.replaceState(history.state, "", url);
    }
  }

  function syncTabUrl(view, mode = "push") {
    if (mode === "none") return;
    const url = new URL(location.href);
    if (url.searchParams.has("exam")) url.searchParams.delete("exam");
    url.hash = TAB_VIEWS.has(view) ? view : "";
    if (url.href !== location.href) {
      if (mode === "push") history.pushState(history.state, "", url);
      else history.replaceState(history.state, "", url);
    }
  }

  function leaveExam(opts = {}) {
    const historyMode = opts.historyMode || "replace";
    stopTimer();
    window.SchrijvenAudio.stop();
    ui.session = null;
    ui.aiLoading = false;
    if (ui.modal === "finish") ui.modal = null;
    document.getElementById("ih-ts-cancel")?.click();
    syncExamUrl(0, historyMode);
  }

  function startExam(examId, opts = {}) {
    const historyMode = opts.historyMode || "push";
    const explicitTaskIndex = Number.isInteger(opts.taskIndex) && opts.taskIndex >= 0 && opts.taskIndex <= 3
      ? opts.taskIndex
      : null;
    if (ui.session && ui.view === "exam") {
      ui.session.remainingSec = secondsLeft(ui.session);
      saveDraft();
    }
    window.SchrijvenAudio.stop();
    stopTimer();
    if (ui.modal === "finish") ui.modal = null;
    const exam = getExamById(examId);
    const resumeDraft = loadDraft(exam.id);
    if (resumeDraft?.finished && finishedResults.has(resumeDraft.attemptId)) {
      leaveExam({ historyMode: "none" });
      syncExamUrl(exam.id, historyMode); // The address must keep pointing here: hashchange and popstate both fire.
      ui.results = finishedResults.get(resumeDraft.attemptId);
      ui.view = "results";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    syncExamUrl(exam.id, historyMode);
    const duration = (exam.durationMin || 40) * 60;
    const remainingSec = Number.isFinite(resumeDraft?.remainingSec)
      ? Math.min(duration, Math.max(0, resumeDraft.remainingSec)) : duration;
    const answers = {};
    for (const tk of exam.tasks) {
      answers[tk.id] = resumeDraft?.answers?.[tk.id]
        ? { ...initTaskAnswer(tk), ...resumeDraft.answers[tk.id] }
        : initTaskAnswer(tk);
    }

    const evals = {};
    const curLang = getLang();
    for (const tk of exam.tasks) {
      const savedEv = resumeDraft?.evals?.[tk.id];
      if (savedEv) {
        if (savedEv.source === "ai") {
          evals[tk.id] = savedEv.schemaVersion >= 2 ? savedEv : { ...savedEv, legacySaved: true };
        } else {
          evals[tk.id] = window.SchrijvenEvaluator.evaluateOffline(tk, answers[tk.id], curLang);
        }
      }
    }

    ui.session = {
      exam,
      attemptId: resumeDraft?.finished ? resumeDraft.attemptId : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      checks: {}, // { [taskId]: promise of a running AI check }
      index: explicitTaskIndex !== null
        ? explicitTaskIndex
        : (resumeDraft ? Math.min(3, Math.max(0, Number(resumeDraft.index) || 0)) : 0),
      answers,
      evals, // { [taskId]: evalResult }
      revisions: {}, // Ignore AI results for an earlier revision of an answer.
      deadline: Date.now() + remainingSec * 1000,
      remainingSec
    };
    if (resumeDraft?.finished) return finishExam(resumeDraft.finished.autoTimeout, { confirmed: true, reopened: true });
    saveDraft();
    if (typeof window.ihTrack === "function") {
      window.ihTrack("exam_start", {
        exam_type: "schrijven",
        mode: resumeDraft ? "resume" : "exam",
        variant: "proefexamen_" + exam.id,
        question_count: exam.tasks.length,
        lang: getLang()
      });
    }
    ui.view = "exam";
    ui.aiLoading = false;
    ui.aiError = "";
    ui.copyFeedback = "";
    document.getElementById("ih-ts-cancel")?.click();

    if (remainingSec === 0) return finishExam(true);
    ui.timerId = setInterval(() => {
      if (!ui.session || ui.view !== "exam") { stopTimer(); return; }
      ui.session.remainingSec = secondsLeft(ui.session);
      const el = document.getElementById("exam-timer");
      if (el) {
        const rem = ui.session.remainingSec;
        el.textContent = "⏱ " + formatTimer(rem);
        el.classList.toggle("warn", rem <= 600 && rem > 180);
        el.classList.toggle("danger", rem <= 180);
      }
      if (ui.session.remainingSec <= 0) finishExam(true);
    }, 1000);

    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const finishedResults = new Map(); // { attemptId: results }, so a finished exam is graded and recorded once

  const isScored = ev => !!(ev && ev.graded && typeof ev.total === "number");

  function uncheckedTasks(s) {
    return s.exam.tasks.filter(task => hasAnswer(s.answers[task.id]) && !isScored(s.evals[task.id]));
  }

  function requestFinish() {
    if (!ui.session) return;
    if (!uncheckedTasks(ui.session).length) return finishExam();
    ui.modal = "finish";
    render();
    document.getElementById("finish-with-ai")?.focus();
  }

  // Bot check, server AI, quota and analytics for one task. Null when the answer is no longer current.
  async function runAiCheck(task, ans, isWanted) {
    const turnstileToken = await getTurnstileToken();
    if (!isWanted()) return null;
    let status = "api_error";
    let quota = null;
    try {
      quota = await window.SchrijvenEvaluator.evaluateWithServerAi({
        task,
        answer: ans,
        imageDataUrl: ans.photoDataUrl || "",
        lang: getLang(),
        turnstileToken
      });
      status = "ok";
      return quota;
    } catch (err) {
      quota = err;
      throw err;
    } finally {
      if (typeof quota?.remaining === "number") ui.aiRemaining = quota.remaining;
      if (typeof quota?.limit === "number") ui.aiLimit = quota.limit;
      if (typeof window.ihTrack === "function") {
        window.ihTrack("ai_grade_submit", {
          exam_type: "schrijven",
          task_id: task.id,
          task_type: task.type,
          has_photo: !!ans.photoDataUrl,
          status,
          lang: getLang()
        });
      }
    }
  }

  function finishExam(autoTimeout = false, { confirmed = false, withAi = false, reopened = false } = {}) {
    if (!ui.session) return;
    const s = ui.session;
    if (!autoTimeout && !confirmed) {
      const empty = s.exam.tasks.filter(task => !hasAnswer(s.answers[task.id])).length;
      const warning = empty ? t(`Unanswered tasks: ${empty}. `, `Без ответа: ${empty}. `) : "";
      if (!window.confirm(warning + t(
        "Finish the exam? Your draft will be deleted and you won’t be able to edit your answers.",
        "Завершить экзамен? Черновик будет удалён, изменить ответы уже не получится."
      ))) return;
    }
    // Unscored answers stay on this device until they are checked; the finished exam can no longer be edited.
    s.finished = { autoTimeout };
    const unscored = uncheckedTasks(s).length;
    if (unscored) saveDraft();
    leaveExam({ historyMode: reopened ? "none" : "replace" });
    const r = ui.results = {
      date: new Date().toISOString(),
      attemptId: s.attemptId,
      checks: s.checks,
      examId: s.exam.id,
      title: s.exam.title,
      durationSec: (s.exam.durationMin || 40) * 60 - secondsLeft(s),
      autoTimeout,
      // Offline checklist for any unchecked tasks (never auto-assign scores!)
      taskSummaries: s.exam.tasks.map((task) => {
        const answer = s.answers[task.id];
        const ev = hasAnswer(answer) ? s.evals[task.id] : null;
        return { task, answer, eval: ev || window.SchrijvenEvaluator.evaluateOffline(task, answer, getLang()) };
      })
    };
    finishedResults.set(r.attemptId, r);
    ui.view = "results";
    scoreResults(r);
    if (!unscored) clearDraft(s.exam.id);
    if (withAi && unscored) {
      gradeResults(r).then(() => trackComplete(r));
    } else {
      if (!reopened) trackComplete(r);
      render();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scoreResults(r) {
    const scored = r.taskSummaries.filter(ts => isScored(ts.eval));
    r.maxTotal = r.taskSummaries.reduce((sum, ts) => sum + ts.eval.max, 0);
    r.gradedCount = scored.length;
    r.allGraded = scored.length === r.taskSummaries.length;
    r.earned = r.allGraded ? scored.reduce((sum, ts) => sum + ts.eval.total, 0) : null;
    const bench = r.allGraded ? window.SchrijvenEvaluator.pointsToDuoGrade(r.earned, r.maxTotal) : { percent: null, passed: null };
    r.percent = bench.percent;
    r.passed = bench.passed;
    if (r.allGraded && !r.recorded && ((ui.results === r && ui.view === "results") || ownsDraft(r))) {
      r.recorded = true;
      const { date, examId, title, earned, maxTotal, gradedCount, allGraded, percent, passed, durationSec, autoTimeout } = r;
      state.history.unshift({ date, examId, title, earned, maxTotal, gradedCount, allGraded, percent, passed, durationSec, autoTimeout });
      state.history = state.history.slice(0, 20);
      saveState();
    }
  }

  function trackComplete(r) {
    if (typeof window.ihTrack !== "function") return;
    window.ihTrack("exam_complete", {
      exam_type: "schrijven",
      variant: "proefexamen_" + r.examId,
      graded_count: r.gradedCount,
      question_count: r.taskSummaries.length,
      score_pct: r.allGraded ? r.percent : undefined,
      duration_sec: r.durationSec,
      lang: getLang()
    });
  }

  const uncheckedResults = r => r.taskSummaries.filter(ts => hasAnswer(ts.answer) && !isScored(ts.eval));

  // Checks the answers left without a score, one by one: every request needs its own bot check.
  async function gradeResults(r) {
    const pending = uncheckedResults(r);
    if (r.grading || !pending.length) return;
    const isOpen = () => ui.results === r && ui.view === "results";
    r.grading = { done: 0, total: pending.length };
    r.gradeError = "";
    try {
      for (const ts of pending) {
        if (!isOpen()) return;
        render();
        // A check started during the exam may still be running: use it instead of paying twice.
        const running = r.checks[ts.task.id];
        delete r.checks[ts.task.id];
        const ev = (running && await running.catch(() => null)) || await runAiCheck(ts.task, ts.answer, isOpen);
        if (!ev) return;
        ts.eval = ev;
        saveDraftEval(r, ts);
        r.grading.done += 1;
      }
    } catch (err) {
      r.gradeError = err.message || String(err);
    } finally {
      r.grading = null;
      scoreResults(r);
      if (!uncheckedResults(r).length && ownsDraft(r)) clearDraft(r.examId);
      if (isOpen()) {
        if (!uncheckedResults(r).length) syncExamUrl(0);
        render();
      }
    }
  }

  function renderPrintBooklet(examId) {
    const exam = getExamById(examId);
    const container = document.getElementById("print-booklet");
    if (!container) return false;

    const footerHtml = (pageNum) =>
      `<div class="print-footer"><span>Independent practice booklet — not an official DUO publication</span><span>inburgeringhub.com/schrijven/ • Pagina ${pageNum}/5</span></div>`;

    const pagesHtml = [
      `<div class="print-page print-cover">
        <h2>Inburgeringsexamen — Oefenboekje Schrijven A2</h2>
        <p><strong>${esc(exam.title)}</strong></p>
        <p>Tijd: <strong>40 minuten</strong> • Aantal opdrachten: <strong>4</strong> • <strong>Pen en papier</strong></p>
        <p>Op iedere bladzijde staat een opgave. Schrijf uw antwoorden met <strong>pen op papier</strong> in hele zinnen.</p>
        <br/>
        <p><strong>Naam kandidaat:</strong> __________________________________________</p>
        <p><strong>Datum:</strong> ________________________</p>
        <div class="print-disclaimer-box">
          <strong>Independent practice booklet — not an official DUO publication.</strong><br/>
          Oefenmateriaal voor zelfstudie (InburgeringHub). Officiële voorbeeldexamens staan op <strong>inburgeren.nl</strong>.<br/>
          Voorbeeldantwoorden (niveau A2) en online oefenmodus: <strong>inburgeringhub.com/guides/schrijven-a2-oefenexamen-pdf</strong>
        </div>
        ${footerHtml(1)}
      </div>`
    ];

    exam.tasks.forEach((tk, idx) => {
      const pics = (tk.pictures && tk.pictures.length) ? `<div class="print-pics">${tk.pictures.map((k) => window.SCHRIJVEN_VISUALS.pics[k] ? window.SCHRIJVEN_VISUALS.pics[k]() : "").join("")}</div>` : "";
      const hasHeleZinnenInstr = /schrijf\s+in\s+hele\s+zinnen/i.test(tk.instructionNl || "");
      const filteredBullets = (tk.bulletsNl || []).filter((b) => !(hasHeleZinnenInstr && /^schrijf\s+in\s+hele\s+zinnen\.?$/i.test(b.trim())));
      const bulletsList = filteredBullets.length ? `<ul>${filteredBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
      let bulletsAndInstrHtml = "";
      if (tk.optionalPrompts && filteredBullets.length) {
        bulletsAndInstrHtml = `<p style="margin:2mm 0 1mm;"><strong>Schrijf minimaal drie zinnen op. Denk aan:</strong></p>${bulletsList}<p style="margin:2mm 0;"><strong>Schrijf in hele zinnen.</strong></p>`;
      } else {
        bulletsAndInstrHtml = `${bulletsList}<p style="margin:2mm 0;"><strong>${esc(tk.instructionNl)}</strong></p>`;
      }
      let body = "";
      if (tk.type === "form") {
        body = `<table class="print-form-table">
          <tr><th colspan="2">${esc(tk.formTitleNl)}</th></tr>
          ${tk.formFields.map((f) => {
            if (f.kind === "radio") {
              return `<tr><td colspan="2"><strong>${esc(f.labelNl)}</strong><br/>${f.options.map((o) => `◯ ${esc(o)}`).join("<br/>")}</td></tr>`;
            }
            if (f.kind === "textarea") {
              const cellCls = (f.printSize === "lg" || f.minSentences >= 3)
                ? "open-cell open-cell-3s"
                : ((f.printSize === "md" || f.minSentences >= 2) ? "open-cell open-cell-2s" : "open-cell");
              return `<tr><td colspan="2" class="${cellCls}"><strong>${esc(f.labelNl)}</strong></td></tr>`;
            }
            return `<tr><td style="width:36%;"><strong>${esc(f.labelNl)}</strong></td><td></td></tr>`;
          }).join("")}
        </table>`;
      } else if (tk.type === "email") {
        body = `<div class="print-box">
          <div class="print-box-top">
            <div style="border-bottom:1px solid #000; padding-bottom:2.5mm; margin-bottom:5mm; font-size:9.8pt;">
              <strong>Van:</strong> ${esc(tk.emailMeta.from)} &nbsp;|&nbsp; <strong>Aan:</strong> ${esc(tk.emailMeta.to)}<br/>
              <strong>Onderwerp:</strong> ${esc(tk.emailMeta.subject)}
            </div>
            <p>${esc(tk.emailMeta.salutation)}</p>
          </div>
          <div class="print-box-bottom">
            <p>${esc(tk.emailMeta.closing)}</p>
            <p>____________________________</p>
          </div>
        </div>`;
      } else if (tk.type === "note") {
        body = `<div class="print-box">
          <div class="print-box-top">
            <p>${esc(tk.noteMeta.salutation)}</p>
          </div>
          <div class="print-box-bottom">
            <p style="white-space:pre-line;">${esc(tk.noteMeta.closing)}</p>
            <p>____________________________</p>
          </div>
        </div>`;
      } else if (tk.type === "advert") {
        body = `<div class="print-box">
          <div class="print-box-top">
            <p style="font-size:11pt; font-weight:700; border-bottom:1px solid #000; padding-bottom:2mm; margin-bottom:4mm;">${esc(tk.leadInNl || "Advertentie")}</p>
          </div>
        </div>`;
      } else {
        body = `<p><strong>${esc(tk.leadInNl || "")}</strong></p><div class="print-box"></div>`;
      }

      pagesHtml.push(`<div class="print-page">
        <div style="font-size:10pt; color:#444; margin-bottom:2mm;">Opdracht ${idx + 1} van 4</div>
        <h3 style="margin:0 0 3mm;">${esc(tk.titleNl)}</h3>
        <p style="margin:0 0 3mm; white-space:pre-line;">${esc(tk.contextNl)}</p>
        ${pics}
        ${bulletsAndInstrHtml}
        ${body}
        ${footerHtml(idx + 2)}
      </div>`);
    });

    container.innerHTML = pagesHtml.join("");
    return true;
  }

  function printBooklet(examId) {
    if (!renderPrintBooklet(examId)) return;
    const imgs = [...document.querySelectorAll("#print-booklet img")];
    if (!imgs.length || imgs.every((img) => img.complete)) {
      window.print();
      return;
    }
    Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener("load", res, { once: true });
              img.addEventListener("error", res, { once: true });
              setTimeout(res, 2500);
            })
      )
    ).then(() => window.print());
  }

  window.SchrijvenBooklet = { render: renderPrintBooklet };

  // ===== RENDERERS =====
  function renderLangSwitch() {
    const lang = getLang();
    return `
      <div class="lang-switch" role="group" aria-label="${esc(t("Interface language", "Язык интерфейса"))}">
        <a class="lang-btn ${lang === "en" ? "active" : ""}" href="/schrijven/" data-action="set-ui-lang" data-lang="en" aria-current="${lang === "en" ? "page" : "false"}" style="text-decoration:none;">EN</a>
        <a class="lang-btn ${lang === "ru" ? "active" : ""}" href="/ru/schrijven/" data-action="set-ui-lang" data-lang="ru" aria-current="${lang === "ru" ? "page" : "false"}" style="text-decoration:none;">RU</a>
      </div>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-top">
            <div>
              <strong>InburgeringHub</strong> — ${t("Free Dutch Inburgering Practice Platform", "Бесплатная платформа подготовки к Inburgering")}
            </div>
            <nav class="footer-links" aria-label="${esc(t("Footer navigation", "Навигация в подвале"))}">
              <a href="${langPrefix()}/">${t("Hub", "Главная")}</a>
              <a href="${langPrefix()}/knm/">KNM ${EDITORIAL_YEAR}</a>
              <a href="${langPrefix()}/guides/schrijven-a2-oefenexamen-pdf" data-guide-cta="schrijven_footer_pdf">${t("Schrijven A2 PDFs & answers", "Буклеты и ответы Schrijven A2 (PDF)")}</a>
              <a href="${langPrefix()}/guides/">${t("Guides", "Гайды")}</a>
              <a href="/about">${t("About", "О проекте")}</a>
              <a href="/privacy">${t("Privacy Policy", "Конфиденциальность")}</a>
              <a href="/contact">${t("Contact", "Контакты")}</a>
            </nav>
          </div>
          <div class="footer-disclaimer">
            ${t(
              `Independent educational resource. Not affiliated with or endorsed by DUO or the Dutch Ministry of Social Affairs and Employment (Ministerie van SZW). Official information: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>. © ${EDITORIAL_YEAR} InburgeringHub.`,
              `Независимый образовательный ресурс. Не связан с DUO и Министерством SZW Нидерландов. Официальная информация: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>. © ${EDITORIAL_YEAR} InburgeringHub.`
            )}
          </div>
        </div>
      </footer>
    `;
  }

  function renderHeader() {
    return `
      <div class="trainer-subbar">
        <div class="trainer-subbar-inner">
          <nav class="nav-tabs" role="tablist" aria-label="${esc(t("Schrijven A2 sections", "Разделы Schrijven A2"))}">
            <button class="nav-tab ${ui.view === "home" || ui.view === "results" ? "active" : ""}" role="tab" aria-selected="${ui.view === "home" || ui.view === "results"}" data-action="nav" data-view="home">${t("Exams", "Экзамены")}</button>
            <button class="nav-tab ${ui.view === "drills" ? "active" : ""}" role="tab" aria-selected="${ui.view === "drills"}" data-action="nav" data-view="drills">${t("A2 Drills", "База A2")}</button>
            <button class="nav-tab ${ui.view === "phrases" ? "active" : ""}" role="tab" aria-selected="${ui.view === "phrases"}" data-action="nav" data-view="phrases">${t("Phrases", "Фразы")}</button>
            <button class="nav-tab ${ui.view === "guide" ? "active" : ""}" role="tab" aria-selected="${ui.view === "guide"}" data-action="nav" data-view="guide">${t("Scoring", "Оценка")}</button>
          </nav>

          <div class="header-tools">
            ${ui.view !== "phrases" ? `
              <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${state.showRu}" title="${esc(t("Show or hide English hints for tasks", "Показать или скрыть русский перевод заданий"))}">
                <span>${t("Hints", "Перевод")}</span>
                <span class="toggle-switch ${state.showRu ? "is-on" : ""}" aria-hidden="true"></span>
              </button>
            ` : ""}
            <button class="lang-pill" data-action="open-sync-modal" title="${esc(t("Transfer progress to another device", "Перенести прогресс на другой компьютер"))}">
              ${t("⇄ Sync", "⇄ Перенос")}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const scoredHistory = state.history.filter((h) => typeof h.percent === "number");
    const passedCount = scoredHistory.filter((h) => h.percent >= 65).length;
    const bestPct = scoredHistory.length ? Math.max(...scoredHistory.map((h) => h.percent)) + "%" : "—";
    const drillsOk = Object.values(state.drillSolved).filter((x) => x === true).length;

    const drafts = window.SCHRIJVEN_EXAMS.map(ex => loadDraft(ex.id))
      .filter(Boolean).sort((a, b) => b.savedAt - a.savedAt);
    const draft = drafts[0];
    const discardButton = id => `<button class="btn btn-outline btn-sm" data-action="discard-draft" data-exam="${id}">${t("✕ Discard", "✕ Сбросить")}</button>`;
    const examCards = window.SCHRIJVEN_EXAMS.map((ex) => {
      const saved = drafts.find(d => d.examId === ex.id);
      const last = scoredHistory.find((h) => h.examId === ex.id);
      const badge = last
        ? `<span class="tag ${last.percent >= 65 ? "tag-green" : "tag-red"}">${last.percent >= 65 ? "≥ 65% ✓" : t("NEEDS WORK", "ПОДТЯНУТЬ")} • ${last.percent}%</span>`
        : "";
      const typesLine = ex.tasks.map((tk, i) => `${i + 1}. ${tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : tk.type === "advert" ? "Advertentie" : "E-mail"}`).join(" • ");
      return `
        <div class="card">
          ${badge || saved ? `<div class="card-meta-row">${badge}<span>${saved ? (saved.finished ? t("Not scored yet", "Ещё не оценено") : t("Draft", "Черновик")) : ""}</span></div>` : ""}
          <div style="font-weight:700; font-size:1.02rem;">${esc(ex.title)}</div>
          <div style="font-size:0.84rem; color:var(--ink-2); flex:1;">${esc(pickHint(ex.subtitleEn, ex.subtitleRu))}</div>
          <div style="font-size:0.75rem; color:var(--ink-3);">${esc(typesLine)}</div>
          ${ex.vocab && ex.vocab.length ? `<details class="exam-vocab" style="font-size:0.84rem;"><summary style="cursor:pointer; font-weight:600; padding:0.35rem 0;">${t(`Useful words (${ex.vocab.length})`, `Полезные слова (${ex.vocab.length})`)}</summary><p style="margin:0.2rem 0 0.4rem; color:var(--ink-2);">${t("Learn them before you start or review them afterwards.", "Выучите до начала или повторите после проверки.")}</p><ul style="margin:0; padding-left:1.1rem;">${ex.vocab.map((w) => `<li><b lang="nl">${esc(w.nl)}</b>: ${esc(pickHint(w.en, w.ru))}</li>`).join("")}</ul></details>` : ""}
          <div class="card-actions">
            <button class="btn btn-outline btn-sm" style="flex:1;" data-action="start-exam" data-exam="${ex.id}">${saved?.finished ? t("Get your score", "Узнать балл") : saved ? t("Resume", "Продолжить") + " " + formatTimer(saved.remainingSec) : t("Start exam", "Начать экзамен")}</button>
            ${saved ? discardButton(ex.id) : ""}
            <button class="btn btn-outline btn-sm print-action" data-action="print-exam" data-exam="${ex.id}" title="${esc(t("Print an A4 paper booklet to practice with pen and paper", "Распечатать бумажный буклет A4 для письма ручкой на бумаге"))}">${t("Print A4", "Бланк")}</button>
          </div>
        </div>
      `;
    }).join("");

    const totalExams = window.SCHRIJVEN_EXAMS.length;

    const pdfLinksHtml = window.SCHRIJVEN_DUO_SPEC.officialPdfs.map((p) => `
      <a class="btn btn-outline btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(pickHint(p.labelEn, p.label))} ↗</a>
    `).join("");

    const ownPdfLibraryHtml = `
      <a class="btn btn-outline btn-sm" href="${langPrefix()}/guides/schrijven-a2-oefenexamen-pdf" data-guide-cta="schrijven_pdf_library">${t(`${totalExams} Schrijven A2 practice exams with answers (PDF) →`, `${totalExams} вариантов Schrijven A2 с ответами (PDF) →`)}</a>
    `;

    const dateLocale = getLang() === "ru" ? "ru-RU" : "en-GB";
    const historyHtml = scoredHistory.length ? `
      <div class="section-head">
        <h2>${t("Exam history", "История результатов")}</h2>
        <span class="sub">${t("Trainer study benchmark: ≥ 65% (DUO does not publish exact cut scores)", "Учебный ориентир тренажёра: ≥ 65% (точную цезуру DUO не публикует)")}</span>
      </div>
      <div class="card" style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
          <thead>
            <tr style="text-align:left; border-bottom:2px solid var(--line); color:var(--ink-2);">
              <th style="padding:0.45rem;">${t("Date", "Дата")}</th>
              <th style="padding:0.45rem;">${t("Exam", "Вариант")}</th>
              <th style="padding:0.45rem;">${t("Rubric Points", "Баллы рубрики")}</th>
              <th style="padding:0.45rem;">${t("Result", "Итог")}</th>
            </tr>
          </thead>
          <tbody>
            ${scoredHistory.slice(0, 8).map((h) => `
              <tr style="border-bottom:1px solid var(--line);">
                <td style="padding:0.45rem;">${new Date(h.date).toLocaleDateString(dateLocale)}</td>
                <td style="padding:0.45rem; font-weight:600;">${esc(h.title)}</td>
                <td style="padding:0.45rem;">${h.earned}/${h.maxTotal} (${h.percent}%)</td>
                <td style="padding:0.45rem;"><span class="tag ${h.percent >= 65 ? "tag-green" : "tag-red"}">${h.percent >= 65 ? t("≥ 65% target ✓", "Ориентир ≥ 65% ✓") : t("Needs work", "Нужна доработка")}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : "";

    const draftBannerHtml = draft ? `
      <div class="paper-notice saved-work">
        <div>
          ${draft.finished ? `<b>${t("Finished, not scored yet ·", "Завершён, ещё не оценён ·")}</b> ${esc(getExamById(draft.examId).title)}.` : `<b>${t("Saved draft ·", "Черновик ·")}</b> ${esc(getExamById(draft.examId).title)} (${t(`${formatTimer(draft.remainingSec)} left`, `осталось ${formatTimer(draft.remainingSec)}`)}).`}
          ${t("Typed answers are saved. Photos are temporary.", "Текст сохраняется автоматически. Фото нужно прикрепить заново.")}
        </div>
        <div class="card-actions" style="margin-top:0;">
          <button class="btn btn-accent btn-sm" data-action="resume-draft" data-exam="${draft.examId}">${draft.finished ? t("Get your score", "Узнать балл") : t("Resume", "Продолжить")}</button>
          ${discardButton(draft.examId)}
        </div>
      </div>
    ` : "";

    return `
      ${renderHeader()}
      <main class="container practice">
        ${draftBannerHtml}
        <section class="practice-intro">
          <div>
            <div class="caption">Inburgering · ${EDITORIAL_YEAR}</div>
            <h1 lang="nl">Schrijven A2</h1>
            <p>${t(
              "Practise writing emails and notes and filling in forms. Compare your answers with examples or get AI feedback on typed or handwritten work.",
              "Тренируйтесь писать письма и записки, заполняйте анкеты. Сравните свой ответ с примером или отправьте текст или фото на проверку ИИ."
            )}</p>
            <div class="hero-actions">
              ${!draft ? `<button class="btn btn-accent" data-action="start-exam" data-exam="1">${t("Start exam 1", "Начать экзамен №1")} →</button>` : ""}
              <button class="btn btn-outline" data-action="nav" data-view="drills">${t("A2 grammar", "Грамматика A2")}</button>
              <button class="btn btn-outline" data-action="nav" data-view="phrases">${t("Useful phrases", "Готовые фразы")}</button>
            </div>
          </div>
          <div class="dashboard">
            <div class="metric"><strong>${t("A2 drills solved", "Решено упражнений A2")}</strong><b>${drillsOk} / ${window.SCHRIJVEN_DRILLS.length}</b></div>
            <progress aria-label="${t("A2 drills solved", "Решено упражнений A2")}" value="${drillsOk}" max="${window.SCHRIJVEN_DRILLS.length}"></progress>
            <div class="metric"><span>${t("Best result", "Лучший результат")}</span><b>${bestPct}</b></div>
            <div class="metric"><span>${t("Practice exams ≥ 65%", "Пробных с результатом ≥ 65%")}</span><b>${passedCount}</b></div>
          </div>
        </section>

        <div class="paper-note">
          ${t(
            `The writing exam is on paper. Download <a href="${langPrefix()}/guides/schrijven-a2-oefenexamen-pdf" data-guide-cta="schrijven_paper_note">${totalExams} Schrijven A2 practice exams with answers (PDF) ↗</a> to practise by hand.`,
            `На экзамене пишут от руки. Для тренировки скачайте <a href="${langPrefix()}/guides/schrijven-a2-oefenexamen-pdf" data-guide-cta="schrijven_paper_note">${totalExams} вариантов Schrijven A2 с ответами (PDF) ↗</a>`
          )}
        </div>
        <div class="section-head">
          <h2><span lang="nl">Schrijven A2 oefenen</span> — ${t(`${totalExams} practice exams`, `${totalExams} пробных экзаменов`)}</h2>
          <span class="sub">${t("4 tasks · 40 minutes", "4 задания · 40 минут")}</span>
        </div>
        <div class="cards-grid writing-options">${examCards}</div>

        <div class="section-head">
          <h2>${t("Official DUO practice PDF booklets (inburgeren.nl)", "Оригинальные официальные PDF-буклеты DUO (inburgeren.nl)")}</h2>
          <span class="sub">${t("Direct download links to public sample exams from Ministerie van SZW / DUO", "Прямые ссылки на скачивание открытых экзаменов от Ministerie van SZW / DUO")}</span>
        </div>
        <div class="card">
          <div style="font-size:0.88rem; color:var(--ink-2);">
            ${t(
              `Before your real exam, be sure to print and complete at least one of the three official DUO booklets with pen and paper — or use our ${totalExams} printable A4 practice booklets and sample answers:`,
              `Перед самим экзаменом обязательно распечатайте и пройдите ручкой на бумаге хотя бы один из трёх оригинальных буклетов DUO — или скачайте наши печатные PDF-бланки A4 (${totalExams} вариантов + эталоны):`
            )}
          </div>
          <div class="card-actions">${pdfLinksHtml}${ownPdfLibraryHtml}</div>
        </div>

        ${historyHtml}
      </main>
    `;
  }

  function renderRubricBox(task, ev, onResults = false) {
    if (!ev) return "";
    const isForm = task.type === "form";
    const isAi = ev.source === "ai";
    const isGraded = !!(isAi && ev.graded && typeof ev.total === "number");
    const passTask = isGraded && (ev.total / ev.max) >= 0.65;
    const boxCls = !isGraded ? "neutral" : (passTask ? "pass" : "fail");

    const criteria = isForm
      ? [
          { key: "adequaatheid", label: "Adequaatheid", max: 3 },
          { key: "spelling", label: "Spelling", max: 2 },
          { key: "woordgebruik", label: "Woordgebruik", max: 2 }
        ]
      : [
          { key: "adequaatheid", label: "Adequaatheid", max: 3 },
          { key: "grammatica", label: "Grammatica", max: 2 },
          { key: "spelling", label: "Spelling", max: 2 },
          { key: "woordgebruik", label: "Woordgebruik", max: 2 },
          { key: "coherentie", label: "Coherentie", max: 1 }
        ];

    const rubricCells = isAi
      ? criteria.map((c) => {
          const val = ev.scores ? ev.scores[c.key] : null;
          const hasVal = val !== null && val !== undefined;
          const zeroed = hasVal && val === 0 && c.key === "adequaatheid";
          return `
            <div class="rubric-cell">
              <div class="rubric-cell-head">
                <span>${c.label}</span>
                <span style="font-weight:800; color:${zeroed ? "var(--err)" : "var(--ink)"};">${hasVal ? `${val}/${c.max}` : `—/${c.max}`}</span>
              </div>
            </div>
          `;
        }).join("")
      : "";

    const aiBulletsHtml = ev.bulletResults && ev.bulletResults.length
      ? `<div class="check-list">${ev.bulletResults.map((b) => {
          const lvl = b.status === "ok" ? "ok" : b.status === "partial" ? "warn" : "err";
          const icon = b.status === "ok" ? "✓" : b.status === "partial" ? "◐" : "✕";
          return `<div class="check-item ${lvl}"><b>${icon} ${esc(b.bullet)}:</b> ${esc(b.noteRu)}</div>`;
        }).join("")}</div>`
      : "";

    const correctionsHtml = ev.corrections && ev.corrections.length
      ? `<div style="display:flex; flex-direction:column; gap:0.4rem;">
          <div style="font-size:0.82rem; font-weight:700; color:var(--ink);">${t("Specific corrections (A2):", "Конкретные исправления (A2):")}</div>
          ${ev.corrections.map((c) => `
            <div class="correction-item">
              <span class="bad">${esc(c.wrong)}</span> → <span class="good">${esc(c.fixed)}</span>
              <div style="color:var(--ink-2); margin-top:0.15rem;">${esc(c.reasonRu)}</div>
            </div>
          `).join("")}
        </div>`
      : "";

    const transcribedHtml = ev.transcribedText
      ? `<div class="model-box" style="border-color:var(--line-strong);">
          <div style="font-size:0.78rem; font-weight:700; color:var(--ink-3); margin-bottom:0.25rem;">${t("Transcribed text from handwritten photo:", "Распознанный текст с фото рукописи:")}</div>
          <div style="white-space:pre-line;">${esc(ev.transcribedText)}</div>
        </div>`
      : "";

    const isLegacySaved = !!(isAi && ev.legacySaved);
    const headTitle = isLegacySaved
      ? `${t("Saved result (re-check with AI for an updated score)", "Сохранённая оценка (проверьте через AI для нового разбора)")}: <span style="color:${passTask ? "var(--ok)" : "var(--err)"};">${ev.total} / ${ev.max} ${t("pts", "баллов")}</span>`
      : isAi
        ? `${t("AI estimate using DUO’s scoring table", "Оценка AI по таблице DUO")}: <span style="color:${passTask ? "var(--ok)" : "var(--err)"};">${ev.total} / ${ev.max} ${t("pts", "баллов")}</span>`
        : t("Sample answer", "Пример ответа");

    const headTag = isGraded
      ? `<span class="tag ${passTask ? "tag-green" : "tag-red"}">${passTask ? t("≥ 65% study target", "Ориентир ≥ 65%") : t("Needs improvement", "Нужна доработка")}</span>`
      : "";

    const duoPdfUrl = isForm
      ? "https://duo.nl/zakelijk/images/beoordelingsmodel-schrijven-a2-formulieren.pdf"
      : "https://duo.nl/zakelijk/images/beoordelingsmodel-vrij-schrijven-en-correspondentie.pdf";
    const duoPdfLabel = isForm
      ? t("DUO Beoordelingsmodel: Formulier (PDF, max 7)", "DUO Beoordelingsmodel: Formulier (PDF, макс. 7)")
      : t("DUO Beoordelingsmodel: Vrij schrijven / Correspondentie (PDF, max 10)", "DUO Beoordelingsmodel: Vrij schrijven / Correspondentie (PDF, макс. 10)");

    return `
      <div class="eval-box ${boxCls}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <div style="font-weight:800; font-size:0.98rem;">${headTitle}</div>
          ${headTag}
        </div>

        ${ev.zeroedByPreconditie ? `<div class="check-item err">${t("<b>Preconditie rule:</b> Adequaatheid = 0 → all other criteria are automatically zeroed!", "<b>Правило Preconditie:</b> Adequaatheid = 0 → остальные критерии автоматически обнулены!")}</div>` : ""}
        ${isAi ? `<div style="font-size:0.88rem; color:var(--ink);">${esc(ev.summaryRu)}</div>` : ""}

        ${isGraded ? `<progress value="${ev.total}" max="${ev.max}" aria-label="${t("Task score", "Баллы за задание")}"></progress>` : ""}
        ${isAi ? `<div class="rubric-grid">${rubricCells}</div>` : ""}
        ${transcribedHtml}
        ${aiBulletsHtml}
        ${correctionsHtml}

        <div class="model-box">
          <div class="model-box-head">
            <span style="font-weight:700; color:var(--accent);">${t("Sample A2 answer (example)", "Пример ответа уровня A2")}</span>
            <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(task.modelAnswerNl)}"><span class="sound-icon" aria-hidden="true"></span>${t("Listen NL", "Слушать NL")}</button>
          </div>
          <div style="white-space:pre-line; font-weight:500;">${esc(task.modelAnswerNl)}</div>
          ${state.showRu ? `<div style="margin-top:0.5rem; padding-top:0.45rem; border-top:1px dashed var(--line-strong); color:var(--ink-2); font-size:0.83rem; white-space:pre-line;">${esc(pickHint(task.modelAnswerEn, task.modelAnswerRu))}</div>` : ""}
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.65rem; flex-wrap:wrap; font-size:0.78rem; color:var(--ink-3);">
          <span>
            ${t("Official rubric reference:", "Официальная модель оценки:")}
            <a href="${duoPdfUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">${duoPdfLabel} ↗</a>
          </span>
          ${onResults ? "" : `<button class="btn btn-outline btn-sm" data-action="copy-ai-prompt">${ui.copyFeedback || t("Copy for external AI", "Скопировать для своего AI")}</button>`}
        </div>
      </div>
    `;
  }

  function renderExam() {
    const s = ui.session;
    const task = s.exam.tasks[s.index];
    const ans = s.answers[task.id];
    const ev = s.evals[task.id];

    const stepperHtml = s.exam.tasks.map((tk, idx) => {
      const te = s.evals[tk.id];
      const hasScore = !!(te && te.graded && typeof te.total === "number");
      const cls = [
        "step-pill",
        idx === s.index ? "current" : "",
        hasAnswer(s.answers[tk.id]) ? "answered" : "",
        hasScore ? ((te.total / te.max) >= 0.65 ? "graded-ok" : "graded-err") : ""
      ].join(" ");
      const typeLabel = tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : tk.type === "advert" ? "Advertentie" : "E-mail";
      const pillTag = hasScore
        ? `<span class="tag ${(te.total / te.max) >= 0.65 ? "tag-green" : "tag-red"}">${te.total}/${te.max}</span>`
        : `<span style="font-size:0.75rem; color:var(--ink-3);">—</span>`;
      return `
        <button class="${cls}" ${idx === s.index ? 'aria-current="step"' : ""} data-action="jump-task" data-idx="${idx}">
          <div>
            <div class="step-pill-title">Opdracht ${idx + 1}</div>
            <div class="step-pill-sub">${typeLabel} • ${t(`max ${tk.maxPoints} pts`, `макс. ${tk.maxPoints} б.`)}</div>
          </div>
          ${pillTag}
        </button>
      `;
    }).join("");

    // Build writing surface matching exact DUO booklet type
    let surfaceHtml = "";
    if (task.type === "form") {
      const rows = task.formFields.map((f) => {
        const val = ans.fields[f.id] || "";
        if (f.kind === "radio") {
          return `
            <div class="duo-form-row">
              <div class="duo-form-label">${esc(f.labelNl)}</div>
              ${state.showRu ? `<div class="duo-form-label-ru">${esc(pickHint(f.labelEn, f.labelRu))}</div>` : ""}
              <div class="duo-radio-list">
                ${f.options.map((opt) => `
                  <label class="duo-radio-opt ${val === opt ? "selected" : ""}">
                    <input type="radio" name="field_${esc(f.id)}" value="${esc(opt)}" data-form-field="${esc(f.id)}" ${val === opt ? "checked" : ""} />
                    <span>${esc(opt)}</span>
                  </label>
                `).join("")}
              </div>
            </div>
          `;
        }
        if (f.kind === "textarea") {
          return `
            <div class="duo-form-row">
              <label class="duo-form-label" for="fld_${esc(f.id)}">${esc(f.labelNl)}</label>
              ${state.showRu ? `<div class="duo-form-label-ru">${esc(pickHint(f.labelEn, f.labelRu))}</div>` : ""}
              <textarea id="fld_${esc(f.id)}" class="write-textarea compact" data-form-field="${esc(f.id)}"
                placeholder="${esc(f.placeholder || "")}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(val)}</textarea>
            </div>
          `;
        }
        return `
          <div class="duo-form-row">
            <label class="duo-form-label" for="fld_${esc(f.id)}">${esc(f.labelNl)}</label>
            ${state.showRu ? `<div class="duo-form-label-ru">${esc(pickHint(f.labelEn, f.labelRu))}</div>` : ""}
            <input id="fld_${esc(f.id)}" type="text" class="write-input" data-form-field="${esc(f.id)}" value="${esc(val)}"
              placeholder="${esc(f.placeholder || "")}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" />
          </div>
        `;
      }).join("");
      surfaceHtml = `
        <div class="duo-form-frame">
          <div class="duo-form-head">${esc(task.formTitleNl)}</div>
          ${rows}
        </div>
      `;
    } else if (task.type === "email") {
      surfaceHtml = `
        <div class="duo-email-frame">
          <div class="duo-email-bar"><span>✉ ${esc(task.emailMeta.subject)}</span><span style="opacity:0.75;">— □ ✕</span></div>
          <div class="duo-email-meta">
            <span class="k">Van</span><span>${esc(task.emailMeta.from)}</span>
            <span class="k">Aan</span><span>${esc(task.emailMeta.to)}</span>
            <span class="k">Onderwerp</span><span>${esc(task.emailMeta.subject)}</span>
          </div>
          <div class="duo-email-body">
            <div class="duo-fixed-line">${esc(task.emailMeta.salutation)}</div>
            <textarea id="main-writer" class="write-textarea" data-main-text="1"
              aria-label="${esc(t("Your Dutch e-mail answer", "Ваш ответ на нидерландском (e-mail)"))}"
              placeholder="${esc(t("Schrijf hier uw e-mail in hele zinnen (browser spellcheck disabled like on the exam)...", "Schrijf hier uw e-mail in hele zinnen (автопроверка браузера отключена как на экзамене)..."))}"
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
            <div class="duo-fixed-line">${esc(task.emailMeta.closing)}</div>
            <div class="sig-row">
              <input type="text" class="write-input" data-sig-input="1" value="${esc(ans.signature)}"
                aria-label="${esc(t("Your name (signature)", "Ваше имя (подпись)"))}"
                placeholder="${esc(t("Uw naam (enter your name)", "Uw naam (допишите имя)"))}" spellcheck="false" autocomplete="off" />
            </div>
          </div>
        </div>
      `;
    } else if (task.type === "note") {
      surfaceHtml = `
        <div class="duo-email-frame">
          <div class="duo-email-bar" style="background:#334155;"><span>📝 Briefje</span><span>Opdracht ${s.index + 1}</span></div>
          <div class="duo-email-body">
            <div class="duo-fixed-line">${esc(task.noteMeta.salutation)}</div>
            <textarea id="main-writer" class="write-textarea" data-main-text="1"
              aria-label="${esc(t("Your Dutch note answer", "Ваш ответ на нидерландском (записка)"))}"
              placeholder="${(task.pictures && task.pictures.length) ? "Schrijf hier drie hele zinnen over de plaatjes..." : "Schrijf hier uw briefje in hele zinnen..."}"
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
            <div class="duo-fixed-line">${esc(task.noteMeta.closing)}</div>
            <div class="sig-row">
              <input type="text" class="write-input" data-sig-input="1" value="${esc(ans.signature)}"
                aria-label="${esc(t("Your name (signature)", "Ваше имя (подпись)"))}"
                placeholder="${esc(t("Uw naam (enter your name)", "Uw naam (допишите имя)"))}" spellcheck="false" autocomplete="off" />
            </div>
          </div>
        </div>
      `;
    } else if (task.type === "advert") {
      surfaceHtml = `
        <div class="duo-email-frame">
          <div class="duo-email-bar" style="background:#b45309;"><span>📌 Advertentie (${task.advertOnline ? "Internet" : "Prikbord"})</span><span>Opdracht ${s.index + 1}</span></div>
          <div class="duo-email-body">
            ${task.leadInNl ? `<div class="duo-fixed-line">${esc(task.leadInNl)}</div>` : ""}
            <textarea id="main-writer" class="write-textarea" data-main-text="1"
              aria-label="${esc(t("Your Dutch advertisement answer", "Ваш ответ на нидерландском (объявление)"))}"
              placeholder="${esc(t("Schrijf hier uw advertentie in hele zinnen (no greeting or signature needed)...", "Schrijf hier uw advertentie in hele zinnen (приветствие и подпись не требуются)..."))}"
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
          </div>
        </div>
      `;
    } else {
      surfaceHtml = `
        <div class="duo-email-frame">
          <div class="duo-email-bar" style="background:#0f766e;"><span>📰 Wijkkrant</span><span>Minimaal 3 zinnen</span></div>
          <div class="duo-email-body">
            <div class="duo-fixed-line">${esc(task.leadInNl || "")}</div>
            <textarea id="main-writer" class="write-textarea" data-main-text="1"
              aria-label="${esc(t("Your Dutch short text answer", "Ваш ответ на нидерландском (короткий текст)"))}"
              placeholder="Schrijf minimaal drie hele zinnen..."
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
          </div>
        </div>
      `;
    }

    const wordsNow = task.type === "form"
      ? Object.values(ans.fields).filter((v) => String(v).trim()).length + "/" + task.formFields.length + " " + t("fields", "полей")
      : (ans.text.trim() ? ans.text.trim().split(/\s+/).length : 0) + " " + t("words", "слов") + " • " +
        ans.text.trim().split(/(?<=[.!?])\s+|\n+/).filter((x) => x.trim().length >= 3).length + " " + t("sentences", "предлож.");

    const photoHtml = ans.photoDataUrl ? `
      <div class="photo-preview">
        <img src="${ans.photoDataUrl}" alt="${esc(t("Handwritten sheet photo", "Фото рукописи"))}" />
        <div style="flex:1; font-size:0.82rem;">
          <b>${t("Handwritten sheet photo uploaded (EXIF stripped)", "Фото рукописного листа загружено (EXIF удалён)")}</b>
          <div style="color:var(--ink-3);">${t("Click “Check with AI” to transcribe handwriting and get A2 feedback. Avoid real personal data.", "Нажмите «Проверить через AI», чтобы распознать почерк и получить разбор A2. Не пишите настоящие личные данные.")}</div>
        </div>
        <button class="btn btn-outline btn-sm" data-action="clear-photo">${t("✕ Remove", "✕ Убрать")}</button>
      </div>
    ` : "";

    return `
      <div class="exam-shell">
        <div class="exam-topbar">
          <div class="exam-left">
            <button class="btn btn-outline btn-sm" data-action="exit-exam">${t("✕ Exit", "✕ Выход")}</button>
            <div style="font-weight:700; font-size:0.94rem;">${esc(s.exam.title)}</div>
          </div>
          <div id="exam-timer" class="timer-box ${s.remainingSec <= 180 ? "danger" : s.remainingSec <= 600 ? "warn" : ""}">⏱ ${formatTimer(s.remainingSec)}</div>
          <div class="exam-controls">
            <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${state.showRu}">
              <span>${t("EN hints", "RU перевод")}</span>
              <span class="toggle-switch ${state.showRu ? "is-on" : ""}"></span>
            </button>
            <button class="btn btn-outline btn-sm" data-action="print-exam" data-exam="${s.exam.id}">${t("Print A4", "Печать A4")}</button>
            <button class="btn btn-success btn-sm" data-action="finish-exam">${t("Finish exam →", "Завершить экзамен →")}</button>
          </div>
        </div>

        <div class="task-stepper">${stepperHtml}</div>

        <main class="exam-main">
          <section class="prompt-panel">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="tag tag-blue">Opdracht ${s.index + 1} van 4 • ${t(`max ${task.maxPoints} pts`, `макс. ${task.maxPoints} б.`)}</span>
              <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc([task.contextNl, task.optionalPrompts && task.bulletsNl?.length ? "Denk aan:" : "", ...(task.bulletsNl || []), task.instructionNl || ""].filter(Boolean).join(" "))}"><span class="sound-icon" aria-hidden="true"></span>${t("Listen NL", "Слушать NL")}</button>
            </div>
            <div id="audio-status-notice" class="audio-notice" role="status" aria-live="polite" style="margin:0;" ${ui.audioNotice ? "" : "hidden"}>${esc(ui.audioNotice)}</div>
            <h2 class="prompt-title">${esc(task.titleNl)}</h2>
            ${state.showRu ? `<div style="font-size:0.86rem; color:var(--ink-3); margin-top:-0.55rem;">${esc(pickHint(task.titleEn, task.titleRu))}</div>` : ""}
            <div class="prompt-context">${esc(task.contextNl)}</div>
            ${state.showRu ? `<div class="prompt-ru">${esc(pickHint(task.contextEn, task.contextRu))}</div>` : ""}

            ${task.pictures ? window.SCHRIJVEN_VISUALS.renderStrip(task.pictures) : ""}

            ${task.bulletsNl && task.bulletsNl.length ? `
              <div class="bullets-box${task.optionalPrompts ? " optional" : ""}">
                <h4>${task.optionalPrompts
                  ? t("Denk aan — optional ideas (not required)", "Denk aan — необязательные ориентиры")
                  : t("Required task points (Adequaatheid)", "Обязательные пункты задания (Adequaatheid)")}</h4>
                <ul>
                  ${task.bulletsNl.map((b, i) => {
                    const bHint = pickHint(task.bulletsEn?.[i], task.bulletsRu?.[i]);
                    return `
                      <li>
                        ${esc(b)}
                        ${state.showRu && bHint ? `<span class="bullet-ru">${esc(bHint)}</span>` : ""}
                      </li>
                    `;
                  }).join("")}
                </ul>
              </div>
            ` : ""}

            <div style="font-size:0.86rem; font-weight:700; color:var(--ink);">${esc(task.instructionNl)}</div>
          </section>

          <section class="sheet-panel">
            <div class="privacy-input-note">
              ${t(
                "Use fictional personal, contact, and medical details when practicing — do not enter real private data.",
                "В тренировке используйте вымышленные личные, контактные и медицинские данные — не вводите реальные."
              )}
            </div>
            ${surfaceHtml}

            <div class="write-statusbar">
              <span id="live-counter">${t("Status", "Статус")}: <b>${wordsNow}</b></span>
              <span>${t("Browser spellcheck disabled (just like on the DUO paper exam)", "Автопроверка орфографии отключена (как на бумаге DUO)")}</span>
            </div>

            ${photoHtml}

            <div class="check-actions">
              <button class="btn btn-accent btn-sm" data-action="check-ai" ${ui.aiLoading ? "disabled" : ""}>
                ${ui.aiLoading
                  ? t("Checking…", "Проверяю…")
                  : (ui.aiRemaining !== null
                      ? t(`Check with AI (${ui.aiRemaining}/${ui.aiLimit})`, `Проверить AI (${ui.aiRemaining}/${ui.aiLimit})`)
                      : t("Check with AI", "Проверить AI"))}
              </button>
              <button class="btn btn-outline btn-sm" data-action="check-offline">${t("Show sample", "Пример ответа")}</button>
              <label class="photo-upload-label" title="${esc(t("Upload a photo of your handwritten sheet for AI checking", "Загрузите фото рукописного листа для проверки через AI"))}">
                ${t("Photo", "Фото бланка")}
                <input type="file" accept="image/*" capture="environment" data-photo-input="1" style="display:none;" />
              </label>
            </div>
            <div style="font-size:0.76rem; color:var(--ink-3); margin-top:-0.25rem;">
              ${t(
                "AI estimate using DUO’s A2 scoring table. Not an official DUO result.",
                "Оценка AI по таблице DUO для A2. Это не официальный результат DUO."
              )}
            </div>

            ${ui.aiError ? `
              <div class="check-item err" style="display:flex; align-items:center; justify-content:space-between; gap:0.6rem; flex-wrap:wrap;">
                <span>${esc(ui.aiError)}</span>
                ${!ev ? `<button class="btn btn-outline btn-sm" style="background:#fff;" data-action="copy-ai-prompt">${ui.copyFeedback || t("Copy for AI", "Скопировать для AI")}</button>` : ""}
              </div>
            ` : ""}

            ${renderRubricBox(task, ev)}

            <div style="display:flex; justify-content:space-between; gap:0.6rem; padding-top:0.4rem; border-top:1px solid var(--line);">
              <button class="btn btn-outline btn-sm" data-action="prev-task" ${s.index === 0 ? "disabled" : ""}>${t("← Previous", "← Назад")}</button>
              ${s.index < 3
                ? `<button class="btn btn-primary btn-sm" data-action="next-task">${t(`Next task (${s.index + 2}/4) →`, `Следующее задание (${s.index + 2}/4) →`)}</button>`
                : `<button class="btn btn-success btn-sm" data-action="finish-exam">${t("Finish & view score →", "Подвести итог экзамена →")}</button>`}
            </div>
          </section>
        </main>
      </div>
    `;
  }

  function ownAnswerHtml(task, answer) {
    const photo = answer.photoDataUrl
      ? `<img src="${answer.photoDataUrl}" alt="${esc(t("Handwritten sheet photo", "Фото рукописи"))}" style="max-width:100%; border-radius:8px;" />`
      : "";
    const text = task.type === "form"
      ? task.formFields.map((f) => `<div><b>${esc(f.labelNl)}</b><br/>${esc(answer.fields[f.id]?.trim() || "—")}</div>`).join("")
      : esc([answer.text?.trim(), answer.signature?.trim()].filter(Boolean).join("\n"));
    return `<div class="own-answer" lang="nl">${photo}${text}</div>`;
  }

  function renderResults() {
    const r = ui.results;
    if (!r) return renderHome();
    const bannerCls = !r.allGraded ? "neutral" : (r.passed ? "passed" : "failed");
    const pending = uncheckedResults(r).length;
    const unanswered = r.taskSummaries.filter((ts) => !hasAnswer(ts.answer)).length;
    const bannerTitle = r.grading
      ? t("Checking your answers with AI…", "Проверяем ответы через AI…")
      : !r.allGraded
      ? (pending
          ? t("Exam completed — no score yet", "Экзамен завершён — балл ещё не посчитан")
          : t("Exam completed — not all tasks were answered", "Экзамен завершён — ответы есть не на все задания"))
      : (r.passed
          ? t("Study benchmark reached (≥ 65%)", "Учебный ориентир достигнут (≥ 65%)")
          : t("Below 65% study target — More practice needed", "Ниже ориентира 65% — Нужна ещё практика"));
    const hasLegacySaved = !!(r.taskSummaries && r.taskSummaries.some((ts) => ts.eval.legacySaved));
    const bannerSub = r.allGraded
      ? t(
          `${hasLegacySaved ? "Saved rubric score" : "AI rubric estimate"}: <b>${r.earned} of ${r.maxTotal} points</b> (${r.percent}%) • Trainer target: <b>≥ 65%</b> (DUO does not publish exact cut scores) • Time: <b>${formatTimer(r.durationSec)}</b>`,
          `${hasLegacySaved ? "Сохранённый итог по рубрике" : "Оценка AI по рубрике"}: <b>${r.earned} из ${r.maxTotal} баллов</b> (${r.percent}%) • Учебный ориентир: <b>≥ 65%</b> (точную цезуру DUO не публикует) • Время: <b>${formatTimer(r.durationSec)}</b>`
        )
      : r.grading
      ? t(
          `Checked: <b>${r.grading.done} of ${r.grading.total}</b>. Please keep this page open.`,
          `Проверено: <b>${r.grading.done} из ${r.grading.total}</b>. Не закрывайте страницу.`
        )
      : t(
          `Time: <b>${formatTimer(r.durationSec)}</b>${pending ? ` • Tasks to check: <b>${pending}</b>` : ""}${unanswered ? ` • Unanswered: <b>${unanswered}</b>. The total score needs an answer to every task.` : ""}`,
          `Время: <b>${formatTimer(r.durationSec)}</b>${pending ? ` • Осталось проверить заданий: <b>${pending}</b>` : ""}${unanswered ? ` • Без ответа: <b>${unanswered}</b>. Общий балл считается, только если есть ответ на каждое задание.` : ""}`
        );
    return `
      ${renderHeader()}
      <main class="container">
        <section class="result-banner ${bannerCls}">
          <div>
            <div style="font-size:0.85rem; margin-bottom:0.25rem;">${esc(r.title)} ${r.autoTimeout ? t("• Time is up", "• Время вышло") : ""}</div>
            <h1 style="margin:0 0 0.35rem;">${bannerTitle}</h1>
            <div style="font-size:0.92rem;">${bannerSub}</div>
          </div>
          <div style="text-align:right;">
            <div class="big-grade">${r.allGraded ? `${r.percent}%` : r.grading ? `${r.grading.done}/${r.grading.total}` : r.gradedCount ? `${r.gradedCount}/4` : "—"}</div>
            <div style="font-size:0.9rem; font-weight:700;">${r.allGraded ? `${r.earned}/${r.maxTotal} ${t("pts", "баллов")}` : r.grading ? t("checked", "проверено") : r.gradedCount ? t("tasks scored", "оценено заданий") : t("not scored yet", "ещё не оценено")}</div>
            <progress aria-label="${t("Exam result", "Результат экзамена")}" value="${r.allGraded ? r.percent : r.grading ? r.grading.done : r.gradedCount}" max="${r.allGraded ? 100 : r.grading ? r.grading.total : r.taskSummaries.length}"></progress>
          </div>
        </section>

        ${r.gradeError ? `<div class="check-item err" role="alert" style="margin-bottom:1rem;">${esc(r.gradeError)}</div>` : ""}

        ${r.grading ? "" : `<div class="card-actions" style="margin-bottom:1.5rem;">
          ${pending ? `<button class="btn btn-accent" data-action="check-results-ai">${t("Check with AI", "Проверить через AI")} (${pending})</button>` : ""}
          <button class="btn btn-primary" data-action="nav" data-view="home">${t("← All exams", "← Ко всем экзаменам")}</button>
          <button class="btn btn-outline" data-action="retake-exam">${t("Retake this exam", "Пройти этот вариант заново")}</button>
          <button class="btn btn-outline" data-action="print-exam" data-exam="${r.examId}">${t("Print A4 booklet", "Распечатать бланк A4")}</button>
          <a class="btn btn-outline" href="${langPrefix()}/guides/inburgering-exam-results" data-guide-cta="results_schrijven">${t("DUO results & retake guide →", "Сроки результатов DUO и пересдача →")}</a>
        </div>`}

        <div class="cards-grid" style="align-items:start;">
          ${r.taskSummaries.map((ts, i) => {
            const answered = hasAnswer(ts.answer);
            const graded = !!(ts.eval.graded && typeof ts.eval.total === "number");
            const ok = graded && (ts.eval.total / ts.eval.max) >= 0.65;
            const borderCol = !graded ? "var(--accent)" : (ok ? "var(--ok)" : "var(--err)");
            const tagHtml = graded
              ? `<span class="tag ${ok ? "tag-green" : "tag-red"}">Opdracht ${i + 1}: ${ts.eval.total}/${ts.eval.max}</span>`
              : `<span class="tag tag-blue">Opdracht ${i + 1}</span>`;
            const srcLabel = ts.eval.source === "ai" ? "AI" : (answered ? t("Not scored yet", "Ещё не оценено") : t("No answer", "Нет ответа"));
            return `
              <div class="card" style="border-left:4px solid ${borderCol};">
                <div class="card-meta-row">
                  ${tagHtml}
                  <span>${srcLabel}</span>
                </div>
                <div style="font-weight:700;">${esc(ts.task.titleNl)}</div>
                ${graded ? `<div style="font-size:0.84rem; color:var(--ink-2);">${esc(ts.eval.summaryRu)}</div>` : ""}
                ${answered && !graded && !r.grading ? `<div class="card-actions" style="margin-top:0.2rem;">
                  <button class="btn btn-outline btn-sm" data-action="copy-result-ai" data-idx="${i}">${t("Copy for AI", "Скопировать для AI")}</button>
                </div>` : ""}
                ${answered ? `
                <details class="result-feedback">
                  <summary>${t("Your answer", "Ваш ответ")}</summary>
                  ${ownAnswerHtml(ts.task, ts.answer)}
                </details>` : ""}
                ${ts.eval.source === "ai" ? `
                <details class="result-feedback ai-feedback">
                  <summary>${t("Mistakes and corrections", "Ошибки и исправления")}</summary>
                  ${renderRubricBox(ts.task, ts.eval, true)}
                </details>` : `
                <div class="model-box" style="margin-top:0.25rem;">
                  <div style="font-size:0.75rem; font-weight:700; color:var(--accent); margin-bottom:0.2rem;">${t("Model A2 answer:", "Эталон A2:")}</div>
                  <div style="font-size:0.82rem; white-space:pre-line;">${esc(ts.task.modelAnswerNl)}</div>
                </div>`}
              </div>
            `;
          }).join("")}
        </div>
      </main>
    `;
  }

  function renderDrills() {
    const solvedCount = window.SCHRIJVEN_DRILLS.filter((d) => state.drillSolved[d.id] === true).length;
    const answeredCount = window.SCHRIJVEN_DRILLS.filter((d) => state.drillPicks[d.id] !== undefined || state.drillSolved[d.id] === true).length;

    const drillsHtml = window.SCHRIJVEN_DRILLS.map((d, idx) => {
      const savedPick = state.drillPicks[d.id];
      const chosen = savedPick !== undefined ? savedPick : (state.drillSolved[d.id] === true ? d.correct : undefined);
      const answered = chosen !== undefined;
      return `
        <div class="card">
          <div class="card-meta-row">
            <span class="tag tag-blue">${esc(pickHint(d.catEn, d.cat))}</span>
            <span>#${idx + 1}</span>
          </div>
          <div style="font-weight:700; font-size:0.95rem;">${esc(pickHint(d.promptEn, d.promptRu))}</div>
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${d.options.map((opt, oi) => {
              let cls = "drill-option";
              if (answered) {
                if (oi === d.correct) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return `<button class="${cls}" data-action="pick-drill" data-id="${d.id}" data-idx="${oi}">${esc(displayNl(opt))}</button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div class="check-item ${chosen === d.correct ? "ok" : "err"}" style="margin-top:0.25rem;">
              <b>${chosen === d.correct ? t("✓ Correct!", "✓ Верно!") : t("✕ Incorrect.", "✕ Неверно.")}</b> ${esc(pickHint(d.explainEn, d.explainRu))}
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    return `
      ${renderHeader()}
      <main class="container">
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2>${t("A2 Grammar Drills: common Schrijven traps", "Тренажёр базы A2: главные ловушки Schrijven")}</h2>
            <span class="sub">${t("Inversion, want vs omdat, email tone, Perfectum, capitalization, and form formats", "Инверсия, want vs omdat, тон письма, Perfectum, заглавные буквы и формат формуляров")}</span>
          </div>
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span class="tag ${solvedCount === window.SCHRIJVEN_DRILLS.length ? "tag-green" : "tag-blue"}">${solvedCount}/${window.SCHRIJVEN_DRILLS.length} ${t("correct", "верно")}</span>
            ${answeredCount > 0 ? `<button class="btn btn-outline btn-sm" data-action="reset-drills">${t("↺ Reset", "↺ Сбросить")}</button>` : ""}
          </div>
        </div>
        <div class="cards-grid">${drillsHtml}</div>
      </main>
    `;
  }

  function formatLabel(fmt) {
    const map = {
      email: t("Email", "Письмо"),
      note: t("Note", "Записка"),
      form: t("Form", "Анкета"),
      wijkkrant: t("Wijkkrant", "Газета"),
      advert: t("Advert", "Объявление")
    };
    return map[fmt] || fmt;
  }

  function toneBadgeHtml(tone) {
    if (tone === "u") {
      return `<span class="phrase-badge tone-u" title="${esc(t("Formal register (u / uw)", "Официально-вежливый стиль (u / uw)"))}">u</span>`;
    }
    if (tone === "je") {
      return `<span class="phrase-badge tone-je" title="${esc(t("Informal register (je)", "Неформальный стиль (je)"))}">je</span>`;
    }
    return "";
  }

  function getFilteredPhraseGroups() {
    const q = (ui.phrasesQuery || "").trim().toLowerCase();
    const isExactTaskQuery = /^(?:[1-9]|[1-9]\d)\.[1-4]$/.test(q);
    const grp = ui.phrasesGroup || "";
    const fmt = ui.phrasesFormat || "";
    let totalAll = 0;
    let totalShown = 0;
    const filtered = [];

    for (const g of window.SCHRIJVEN_PHRASES) {
      totalAll += g.items.length;
      if (grp && g.id !== grp) continue;
      const gTitle = pickHint(g.groupEn, g.group).toLowerCase();
      const items = g.items.filter((it) => {
        if (fmt && !(it.formats || []).includes(fmt)) return false;
        if (!q) return true;
        if (isExactTaskQuery) return (it.tasks || []).includes(q);
        const hay = [
          it.nl,
          it.speakNl,
          it.ru,
          it.en,
          it.noteRu,
          it.noteEn,
          gTitle,
          (it.tasks || []).join(" "),
          (it.formats || []).map(formatLabel).join(" ")
        ].filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (items.length) {
        totalShown += items.length;
        filtered.push({ ...g, items });
      }
    }
    return { filtered, totalAll, totalShown };
  }

  function renderPhrasesResultsHtml() {
    const { filtered } = getFilteredPhraseGroups();
    if (!filtered.length) {
      return `
        <div class="card phrases-empty">
          <div style="font-weight:700;">${t("No matching phrases found", "Подходящих фраз не найдено")}</div>
          <div style="font-size:0.86rem; color:var(--ink-2);">${t("Try another Dutch or English keyword, or reset the filters.", "Попробуйте другое слово на нидерландском или русском либо сбросьте фильтры.")}</div>
          <div><button class="btn btn-outline btn-sm" data-action="phrases-reset">${t("Reset filters", "Сбросить фильтры")}</button></div>
        </div>
      `;
    }

    return `<div class="cards-grid phrases-grid">${filtered.map((g) => `
      <section class="card phrase-group-card">
        <h3 class="phrase-group-title">${esc(pickHint(g.groupEn, g.group))}</h3>
        ${g.items.map((it) => {
          const speakText = it.speakNl || displayNl(it.nl);
          const trans = pickHint(it.en, it.ru);
          const note = pickHint(it.noteEn, it.noteRu);
          const showRowTrans = ui.phrasesShowTrans || !!ui.phrasesRevealed[it.id];
          const fmtChips = (it.formats || []).map((f) => `<span class="phrase-badge fmt">${esc(formatLabel(f))}</span>`).join("");
          const taskLinks = (it.tasks || []).map((tk) => {
            const parts = String(tk).split(".");
            const exId = Number(parts[0]);
            const tkNum = Number(parts[1] || 1);
            return `<a class="phrase-task-link" href="${langPrefix()}/schrijven/#exam=${exId}&task=${tkNum}" data-action="jump-phrase-task" data-exam="${exId}" data-task="${tkNum}" title="${esc(t(`Open Proefexamen ${exId}, Task ${tkNum}`, `Открыть Proefexamen ${exId}, задание ${tkNum}`))}">${esc(tk)} →</a>`;
          }).join("");
          return `
            <div class="phrase-row">
              <div class="phrase-body">
                <div class="phrase-nl" lang="nl">${esc(displayNl(it.nl))}</div>
                ${showRowTrans ? `
                  <div class="phrase-trans">${esc(trans)}</div>
                  ${note ? `<div class="phrase-note">${esc(note)}</div>` : ""}
                ` : `
                  <button type="button" class="phrase-reveal-btn" data-action="reveal-phrase" data-id="${esc(it.id)}">${t("Show translation", "Показать перевод")}</button>
                `}
                <div class="phrase-meta">
                  ${toneBadgeHtml(it.tone)}
                  ${fmtChips}
                  ${taskLinks}
                </div>
              </div>
              <button type="button" class="btn btn-outline btn-sm phrase-listen-btn" data-action="speak-text" aria-label="${esc(t(`Listen: ${speakText}`, `Слушать: ${speakText}`))}" data-text="${esc(speakText)}" title="${esc(t(`Listen: ${speakText}`, `Слушать: ${speakText}`))}"><span class="sound-icon" aria-hidden="true"></span></button>
            </div>
          `;
        }).join("")}
      </section>
    `).join("")}</div>`;
  }

  function updatePhrasesResultsDom() {
    const resEl = document.getElementById("phrases-results");
    const cntEl = document.getElementById("phrases-count");
    const rstEl = document.getElementById("phrases-reset-btn");
    const { totalAll, totalShown } = getFilteredPhraseGroups();
    if (resEl) resEl.innerHTML = renderPhrasesResultsHtml();
    if (cntEl) cntEl.textContent = t(`Showing ${totalShown} of ${totalAll} phrases`, `Показано ${totalShown} из ${totalAll} фраз`);
    if (rstEl) rstEl.disabled = !(ui.phrasesQuery || ui.phrasesGroup || ui.phrasesFormat);
  }

  function updateAudioNoticeDom() {
    const el = document.getElementById("audio-status-notice");
    if (!el) return;
    if (ui.audioNotice) {
      el.textContent = ui.audioNotice;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  function renderPhrases() {
    const { totalAll, totalShown } = getFilteredPhraseGroups();
    const hasFilters = !!(ui.phrasesQuery || ui.phrasesGroup || ui.phrasesFormat);
    const pdfHref = getLang() === "ru"
      ? `/schrijven/pdf/schrijven-a2-spiekbrief-ru.pdf?v=${SPIEKBRIEF_PDF_VER}`
      : `/schrijven/pdf/schrijven-a2-spiekbrief-en.pdf?v=${SPIEKBRIEF_PDF_VER}`;
    const formatOpts = [
      { id: "", label: t("All formats", "Все форматы") },
      { id: "email", label: t("Email", "Письмо") },
      { id: "note", label: t("Note", "Записка") },
      { id: "form", label: t("Form", "Анкета") },
      { id: "wijkkrant", label: t("Wijkkrant", "Газета") },
      { id: "advert", label: t("Advert", "Объявление") }
    ];

    return `
      ${renderHeader()}
      <main class="container phrases-page">
        <div class="phrases-head">
          <div>
            <h1 class="phrases-title">${t("Useful phrases for Schrijven A2", "Полезные фразы для Schrijven A2")}</h1>
            <p class="phrases-lead">${t(
              "Read the task first. Choose a phrase, adapt the details and check each required point. If the greeting and closing are already printed, write the body of your message and put your name in the signature field.",
              "Сначала прочитайте задание. Выберите подходящий пример, замените детали и проверьте каждый обязательный пункт. Если приветствие и прощание уже напечатаны, впишите только основной текст и имя в поле подписи."
            )}</p>
          </div>
          <div class="phrases-head-actions">
            <a class="btn btn-outline btn-sm" href="${pdfHref}" target="_blank" rel="noopener noreferrer">${t("A4 Cheat Sheet (PDF) ↓", "Шпаргалка A4 (PDF) ↓")}</a>
          </div>
        </div>

        <details class="phrases-guide">
          <summary>${t("Sheet layout, tone (u / je) & task formats", "Памятка по бланку: тон (u / je), приветствия и форматы")}</summary>
          <div class="phrases-guide-grid">
            <div>
              <strong>${t("Pre-printed greetings & closings (emails & notes)", "Приветствие и прощание на бланке (письма и записки)")}</strong>
              <p>${t(
                "All 24 emails and 8 notes in the trainer already print the greeting (e.g. <span lang=\"nl\">Beste mevrouw De Vries,</span> / <span lang=\"nl\">Beste meneer/mevrouw,</span> / <span lang=\"nl\">Beste buren,</span> / <span lang=\"nl\">Hoi Sanne,</span>) and closing (<span lang=\"nl\">Met vriendelijke groet,</span> / <span lang=\"nl\">Groetjes,</span>). Write only the body text and put your name on a new line in the signature field.",
                "Во всех 24 письмах и 8 записках тренажёра приветствие (<span lang=\"nl\">Beste mevrouw De Vries,</span> / <span lang=\"nl\">Beste meneer/mevrouw,</span> / <span lang=\"nl\">Beste buren,</span> / <span lang=\"nl\">Hoi Sanne,</span>) и прощание (<span lang=\"nl\">Met vriendelijke groet,</span> / <span lang=\"nl\">Groetjes,</span> — это именно прощание, не приветствие) уже напечатаны. Впишите основной текст, а имя — с новой строки в поле подписи."
              )}</p>
            </div>
            <div>
              <strong>${t("Tone: u, je and jouw", "Тон обращения: u, je и jouw")}</strong>
              <p>${t(
                "Match the greeting printed on the sheet. Use <span lang=\"nl\">u / uw</span> for formal emails and politely when addressing a group of neighbors (<span lang=\"nl\">Beste buren,</span>). For informal messages, plain <span lang=\"nl\">je</span> is normal for possessive; use <span lang=\"nl\">jouw</span> / <span lang=\"nl\">jou</span> when emphasizing contrast.",
                "Ориентируйтесь на обращение в шапке бланка. Используйте <span lang=\"nl\">u / uw</span> в официальных письмах и вежливо для группы соседей (<span lang=\"nl\">Beste buren,</span>). В неформальных сообщениях для обычного притяжательного достаточно <span lang=\"nl\">je</span>, а <span lang=\"nl\">jouw</span> / <span lang=\"nl\">jou</span> подходят при смысловом акценте."
              )}</p>
            </div>
            <div>
              <strong>${t("Forms (14), Wijkkrant (12) & Adverts (2)", "Формуляры (14), Wijkkrant (12) и Объявления (2)")}</strong>
              <p>${t(
                "In forms (Formulier), answer each field separately (personal details, checkbox/radio, short description, number format); forms have no separate Coherentie score. In Wijkkrant, write at least 3 full sentences on the topic — the <span lang=\"nl\">Denk aan</span> questions are optional ideas. In an advert (Advertentie), no email greeting or signature is needed.",
                "В формулярах заполняйте каждое поле отдельно (данные, выбор, короткое описание, сумма в формате бланка); отдельного критерия Coherentie у формуляров нет. В Wijkkrant напишите минимум 3 полных предложения по теме — вопросы под <span lang=\"nl\">Denk aan</span> необязательны. В объявлении (Advertentie) приветствие и подпись как в письме не нужны."
              )}</p>
            </div>
          </div>
        </details>

        <section class="phrases-toolbar" aria-label="${esc(t("Filter phrases", "Фильтры фраз"))}">
          <div class="phrases-toolbar-row">
            <input id="phrases-search" class="phrases-search" type="search" data-phrases-search="1" value="${esc(ui.phrasesQuery)}" placeholder="${esc(t("Search NL, EN, or task (e.g. 12.3, toets, ladder)", "Поиск по NL, переводу или заданию (напр. 12.3, toets, выходной)"))}" aria-label="${esc(t("Search phrases", "Поиск по фразам"))}" />
            <select id="phrases-group" class="phrases-select" data-phrases-group="1" aria-label="${esc(t("Filter by situation", "Фильтр по ситуации"))}">
              <option value="">${t("All situations", "Все ситуации")}</option>
              ${window.SCHRIJVEN_PHRASES.map((g) => `<option value="${esc(g.id)}" ${ui.phrasesGroup === g.id ? "selected" : ""}>${esc(pickHint(g.groupEn, g.group))}</option>`).join("")}
            </select>
            <button type="button" class="lang-pill phrases-trans-toggle" data-action="toggle-phrases-trans" role="switch" aria-checked="${ui.phrasesShowTrans}" title="${esc(t("Show or hide translations in Phrases only (does not affect exams)", "Показать или скрыть переводы только во вкладке «Фразы» (не влияет на экзамены)"))}">
              <span>${t("Translations", "Перевод")}</span>
              <span class="toggle-switch ${ui.phrasesShowTrans ? "is-on" : ""}" aria-hidden="true"></span>
            </button>
            <button id="phrases-reset-btn" type="button" class="btn btn-outline btn-sm" data-action="phrases-reset" ${hasFilters ? "" : "disabled"}>${t("Reset", "Сбросить")}</button>
          </div>
          <div class="phrases-toolbar-sub">
            <div class="phrases-format-chips" role="group" aria-label="${esc(t("Filter by task format", "Фильтр по формату задания"))}">
              ${formatOpts.map((f) => `<button type="button" class="format-chip ${ui.phrasesFormat === f.id ? "active" : ""}" data-action="phrases-format" data-format="${esc(f.id)}" aria-pressed="${ui.phrasesFormat === f.id}">${esc(f.label)}</button>`).join("")}
            </div>
            <div id="phrases-count" class="phrases-count" aria-live="polite">${t(`Showing ${totalShown} of ${totalAll} phrases`, `Показано ${totalShown} из ${totalAll} фраз`)}</div>
          </div>
        </section>

        <div id="audio-status-notice" class="audio-notice" role="status" aria-live="polite" ${ui.audioNotice ? "" : "hidden"}>${esc(ui.audioNotice)}</div>

        <div id="phrases-results">${renderPhrasesResultsHtml()}</div>

        <div class="card" style="margin-top:1.15rem; background:var(--sapphire-mist); border-color:var(--accent-border);">
          <h3 style="margin:0 0 0.35rem; font-size:0.98rem; color:var(--accent);">${t("Basic A2 Word-Order Patterns", "Базовые модели порядка слов на A2")}</h3>
          <ol style="margin:0; padding-left:1.2rem; font-size:0.88rem; color:var(--ink); display:flex; flex-direction:column; gap:0.28rem;">
            <li>${t("<b>Declarative main clause:</b> the finite verb normally takes 2nd position (1st position can be more than one word) — <i lang=\"nl\">Volgende week <b>kan</b> ik komen.</i> Compare with a yes/no question (verb in 1st position): <i lang=\"nl\"><b>Kan</b> ik morgen komen?</i>", "<b>Повествовательное главное предложение:</b> личная форма глагола обычно стоит на 2-й позиции (1-я позиция может включать несколько слов) — <i lang=\"nl\">Volgende week <b>kan</b> ik komen.</i> Сравните с вопросом (глагол на 1-м месте): <i lang=\"nl\"><b>Kan</b> ik morgen komen?</i>")}</li>
            <li>${t("<b><i lang=\"nl\">want / maar / en</i> vs simple subordinate clauses (<i lang=\"nl\">omdat / dat / als</i>):</b> word order stays normal after <i lang=\"nl\">want / maar / en</i>; in a simple <i lang=\"nl\">omdat</i> clause the verb moves to the end — <i lang=\"nl\">..., omdat ik ziek <b>ben</b>.</i>", "<b><i lang=\"nl\">want / maar / en</i> и простые придаточные (<i lang=\"nl\">omdat / dat / als</i>):</b> после <i lang=\"nl\">want / maar / en</i> порядок слов обычный; в простом придаточном после <i lang=\"nl\">omdat</i> глагол уходит в конец — <i lang=\"nl\">..., omdat ik ziek <b>ben</b>.</i>")}</li>
            <li>${t("<b>Modal verb (<i lang=\"nl\">wil / kan / moet</i>):</b> basic A2 pattern puts the second verb at the end as an infinitive — <i lang=\"nl\">Ik <b>wil</b> de afspraak <b>verzetten</b>.</i>", "<b>Модальный глагол (<i lang=\"nl\">wil / kan / moet</i>):</b> базовая модель A2 ставит второй глагол в конец в инфинитиве — <i lang=\"nl\">Ik <b>wil</b> de afspraak <b>verzetten</b>.</i>")}</li>
          </ol>
        </div>
      </main>
    `;
  }

  function renderGuide() {
    return `
      ${renderHeader()}
      <main class="container">
        <div class="section-head" style="margin-top:0;">
          <h2>${t(`DUO-Style Scoring Guide — Beoordelingsmodel Schrijven A2 (${EDITORIAL_YEAR})`, `Критерии оценки — Beoordelingsmodel Schrijven A2 (${EDITORIAL_YEAR})`)}</h2>
          <span class="sub">${t("Aligned with public DUO sample exam booklets and grading criteria", "По материалам открытых экзаменационных буклетов и критериев DUO")}</span>
        </div>

        <div class="cards-grid">
          <div class="card">
            <span class="tag tag-orange" style="align-self:flex-start;">${t("Critical DUO rule", "Критическое правило DUO")}</span>
            <h3 style="margin:0;">${t("Preconditie: the 'Zero Rule'", "Preconditie: «Правило нуля»")}</h3>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-2);">
              ${t(
                "If <b>Adequaatheid</b> receives <b>0 points</b> (the text is unreadable, off-topic, or misses the core task), then <b>ALL other criteria automatically drop to 0</b> (0/10 or 0/7). Cover every required point in emails, notes, adverts, and forms. In <b>Wijkkrant</b>, write at least three complete sentences on the topic — the questions under <i>Denk aan</i> are suggestions, and you can use your own ideas.",
                "Если критерий <b>Adequaatheid</b> получает <b>0 баллов</b> (текст нечитаем, написан не по теме или не выполняет суть задания), то <b>ВСЕ остальные критерии автоматически обнуляются</b> (0/10 или 0/7). Закрывайте каждый обязательный пункт в письмах, записках, объявлениях и анкетах. В <b>Wijkkrant</b> напишите по теме минимум три полных предложения: вопросы под <i>Denk aan</i> дают идеи, можно выбрать свои примеры."
              )}
            </p>
          </div>

          <div class="card">
            <span class="tag tag-blue" style="align-self:flex-start;">${t("Email / Wijkkrant / Note / Advertentie", "Письмо / Wijkkrant / Записка / Advertentie")}</span>
            <h3 style="margin:0;">${t("Maximum 10 points", "Максимум 10 баллов")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>Adequaatheid/begrijpelijkheid (0–3):</b> required points or topic covered clearly (in Wijkkrant, <i>Denk aan</i> prompts are optional ideas)", "<b>Adequaatheid/begrijpelijkheid (0–3):</b> раскрыты обязательные пункты или тема (в Wijkkrant вопросы <i>Denk aan</i> — ориентиры)")}</li>
              <li>${t("<b>Grammatica (0–2):</b> A2 word order (verb in 2nd position), basic verbs", "<b>Grammatica (0–2):</b> порядок слов A2 (глагол на 2-м месте), базовые глаголы")}</li>
              <li>${t("<b>Spelling (0–2):</b> basic spelling, capital letters, periods", "<b>Spelling (0–2):</b> базовая орфография, заглавные буквы, точки")}</li>
              <li>${t("<b>Woordgebruik (0–2):</b> appropriate A2 vocabulary and register", "<b>Woordgebruik (0–2):</b> уместные слова A2 и тон")}</li>
              <li>${t("<b>Coherentie (0–1):</b> linking words (<i>en, maar, want, omdat</i>) and reference words (<i>hij, zij, die, dat</i>)", "<b>Coherentie (0–1):</b> связки (<i>en, maar, want, omdat</i>) и указательные/личные местоимения (<i>hij, zij, die, dat</i>)")}</li>
            </ul>
            <div style="margin-top:auto; padding-top:0.35rem; font-size:0.82rem;">
              <a href="https://duo.nl/zakelijk/images/beoordelingsmodel-vrij-schrijven-en-correspondentie.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:700;">${t("Official DUO PDF (Vrij schrijven / Correspondentie) ↗", "Официальный PDF DUO (Vrij schrijven / Correspondentie) ↗")}</a>
            </div>
          </div>

          <div class="card">
            <span class="tag tag-green" style="align-self:flex-start;">${t("Form (Formulier)", "Формуляр (Formulier)")}</span>
            <h3 style="margin:0;">${t("Maximum 7 points", "Максимум 7 баллов")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>Adequaatheid/begrijpelijkheid (0–3):</b> all fields and picture items completed accurately", "<b>Adequaatheid/begrijpelijkheid (0–3):</b> все поля и картинки заполнены правильно")}</li>
              <li>${t("<b>Spelling (0–2):</b> personal details spelled correctly, postcode <code>1234 AB</code>, everyday words", "<b>Spelling (0–2):</b> личные данные без ошибок, postcode <code>1234 AB</code>, бытовые слова")}</li>
              <li>${t("<b>Woordgebruik (0–2):</b> accurate words describing the pictures/reason", "<b>Woordgebruik (0–2):</b> точные слова для описания картинок/причины")}</li>
              <li>${t("<i>Grammatica and Coherentie are not graded separately in the official Formulier model.</i>", "<i>В официальной модели Formulier грамматика и связность отдельно не оцениваются.</i>")}</li>
            </ul>
            <div style="margin-top:auto; padding-top:0.35rem; font-size:0.82rem;">
              <a href="https://duo.nl/zakelijk/images/beoordelingsmodel-schrijven-a2-formulieren.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:700;">${t("Official DUO PDF (Formulier) ↗", "Официальный PDF DUO (Formulier) ↗")}</a>
            </div>
          </div>

          <div class="card">
            <span class="tag tag-blue" style="align-self:flex-start;">${t("Exam rules", "Регламент экзамена")}</span>
            <h3 style="margin:0;">${t("How exam day works", "Как проходит день экзамена")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>40 minutes</b> for <b>4 tasks</b> (~10 minutes per task).", "<b>40 минут</b> на <b>4 задания</b> (по ~10 минут на каждое).")}</li>
              <li>${t("Taken <b>with pen and paper</b> (per <code>inburgeren.nl</code>).", "Пишут <b>ручкой на бумаге</b> (по данным <code>inburgeren.nl</code>).")}</li>
              <li>${t("<b>Official DUO rubric page:</b> <a href=\"https://duo.nl/zakelijk/inburgering-ketenpartners/examens/inburgeringsexamen/beoordelingsmodellen-en-eindtermen.jsp\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--accent);\">Beoordelingsmodellen en eindtermen (duo.nl) ↗</a> (DUO does not publish task-specific 2-point criteria, total exam points, or pass cut scores).", "<b>Официальная страница DUO:</b> <a href=\"https://duo.nl/zakelijk/inburgering-ketenpartners/examens/inburgeringsexamen/beoordelingsmodellen-en-eindtermen.jsp\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--accent);\">Beoordelingsmodellen en eindtermen (duo.nl) ↗</a> (DUO не публикует критерии «2 балла» для отдельных заданий, общую сумму за экзамен и проходную цезуру).")}</li>
              <li>${t("<b>Study benchmark:</b> this trainer uses <b>≥ 65%</b> of rubric points as a practice target.", "<b>Учебный ориентир:</b> в этом тренажёре для самооценки взято <b>≥ 65%</b> баллов рубрики.")}</li>
              <li>${t("If you make a mistake on paper, neatly cross it out with a single line and write next to it.", "Если ошиблись на бумаге — аккуратно зачеркните одной линией и напишите рядом.")}</li>
            </ul>
          </div>
        </div>
      </main>
    `;
  }

  function renderFinishModal() {
    if (ui.modal !== "finish" || !ui.session) return "";
    const s = ui.session;
    const nums = uncheckedTasks(s).map(task => s.exam.tasks.indexOf(task) + 1);
    const empty = s.exam.tasks.filter(task => !hasAnswer(s.answers[task.id])).map(task => s.exam.tasks.indexOf(task) + 1);
    const one = nums.length === 1;
    const formTask = s.exam.tasks.find(task => task.type === "form" && nums.includes(s.exam.tasks.indexOf(task) + 1) && !s.answers[task.id].photoDataUrl);
    const blank = formTask ? formTask.formFields.filter(f => !String(s.answers[formTask.id].fields[f.id] || "").trim()).length : 0;
    const low = typeof ui.aiRemaining === "number" && ui.aiRemaining < nums.length;
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="finish-title">
          <div class="modal-head">
            <h3 id="finish-title">${t("Finish the exam?", "Завершить экзамен?")}</h3>
            <button class="btn btn-outline btn-sm" data-action="close-modal" aria-label="${t("Back to the exam", "Вернуться к экзамену")}">✕</button>
          </div>
          ${nums.length ? `<p style="margin:0 0 0.6rem;">${t(
            `Not checked by AI yet: <b>task${one ? "" : "s"} ${nums.join(", ")}</b>. Without the check there will be no score.`,
            `Ещё не ${one ? "проверено" : "проверены"} через AI: <b>${one ? "задание" : "задания"} ${nums.join(", ")}</b>. Без проверки балла не будет.`)}</p>` : ""}
          ${empty.length ? `<p style="margin:0 0 0.6rem;">${t(
            `No answer yet: <b>task${empty.length === 1 ? "" : "s"} ${empty.join(", ")}</b>. Only the other tasks will be scored, without a total score.`,
            `Нет ответа: <b>${empty.length === 1 ? "задание" : "задания"} ${empty.join(", ")}</b>. Оценим только остальные, общего балла не будет.`)}</p>` : ""}
          ${blank ? `<p style="margin:0 0 0.6rem;">${t(`Empty fields in the form: <b>${blank}</b>.`, `Пустых полей в бланке: <b>${blank}</b>.`)}</p>` : ""}
          ${low ? `<p style="margin:0 0 0.6rem;">${t(`AI checks left today: <b>${ui.aiRemaining}</b>.`, `Проверок через AI на сегодня осталось: <b>${ui.aiRemaining}</b>.`)}</p>` : ""}
          <p style="margin:0 0 1rem; font-size:0.85rem; color:var(--ink-2);">${t("You won’t be able to edit your answers afterwards. For the check, your answers are sent to Google Gemini.", "Изменить ответы потом не получится. Для проверки ответы отправляются в Google Gemini.")}</p>
          <div style="display:flex; flex-direction:column; gap:0.55rem;">
            <button class="btn btn-accent" id="finish-with-ai" data-action="finish-with-ai">${t("Check with AI and finish", "Проверить через AI и подвести итог")}</button>
            <button class="btn btn-outline" data-action="finish-without-ai">${t("Finish without a score", "Завершить без оценки")}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSyncModal() {
    if (ui.modal !== "sync") return "";
    const exportObj = { history: state.history, drillSolved: state.drillSolved, drillPicks: state.drillPicks };
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(exportObj))));
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card">
          <div class="modal-head">
            <h3>${t("⇄ Transfer progress to another device", "⇄ Перенос прогресса на другой компьютер")}</h3>
            <button class="btn btn-outline btn-sm" data-action="close-modal">✕</button>
          </div>
          <p style="font-size:0.85rem; color:var(--ink-2); margin-top:0;">
            ${t(
              "Copy the code below and paste it on another computer or phone to restore your exam history and A2 drills.",
              "Скопируйте код ниже и вставьте его на другом компьютере или телефоне, чтобы перенести историю экзаменов и тесты базы A2."
            )}
          </p>
          <div style="display:flex; flex-direction:column; gap:0.65rem;">
            <label class="duo-form-label">${t("Your export code:", "Ваш код экспорта:")}</label>
            <textarea id="sync-export" class="write-textarea compact" readonly>${esc(code)}</textarea>
            <button class="btn btn-outline btn-sm" style="align-self:flex-start;" data-action="copy-sync">${t("Copy code", "Скопировать код")}</button>
            <label class="duo-form-label" style="margin-top:0.35rem;">${t("Paste a code from another device to import:", "Вставьте код с другого устройства для импорта:")}</label>
            <textarea id="sync-import" class="write-textarea compact" placeholder="${esc(t("Paste code here...", "Вставьте код сюда..."))}"></textarea>
            <div class="card-actions" style="justify-content:flex-end;">
              <button class="btn btn-accent btn-sm" data-action="apply-sync">${t("Import progress", "Импортировать прогресс")}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    document.body.classList.toggle("exam-active", ui.view === "exam");
    let html = "";
    if (ui.view === "home") html = renderHome();
    else if (ui.view === "exam") html = renderExam();
    else if (ui.view === "results") html = renderResults();
    else if (ui.view === "drills") html = renderDrills();
    else if (ui.view === "phrases") html = renderPhrases();
    else if (ui.view === "guide") html = renderGuide();
    const footerHtml = ui.view !== "exam" ? renderFooter() : "";
    app.innerHTML = html + footerHtml + renderSyncModal() + renderFinishModal();
  }

  // An AI result may arrive while another task is being typed.
  function renderKeepingFocus() {
    const el = document.activeElement;
    const id = el?.matches?.("textarea, input[type=text]") ? el.id : "";
    const range = id ? [el.selectionStart, el.selectionEnd] : null;
    render();
    const next = id && document.getElementById(id);
    if (next) {
      next.focus({ preventScroll: true });
      next.setSelectionRange(...range);
    }
  }

  function updateLiveCounterDom() {
    if (!ui.session) return;
    const el = document.getElementById("live-counter");
    if (!el) return;
    const task = ui.session.exam.tasks[ui.session.index];
    const ans = ui.session.answers[task.id];
    const label = task.type === "form"
      ? Object.values(ans.fields).filter((v) => String(v).trim()).length + "/" + task.formFields.length + " " + t("fields", "полей")
      : (ans.text.trim() ? ans.text.trim().split(/\s+/).length : 0) + " " + t("words", "слов") + " • " +
        ans.text.trim().split(/(?<=[.!?])\s+|\n+/).filter((x) => x.trim().length >= 3).length + " " + t("sentences", "предлож.");
    el.innerHTML = `${t("Status", "Статус")}: <b>${label}</b>`;
  }

  document.addEventListener("visibilitychange", () => {
    if (ui.view === "exam" && document.hidden) saveDraft();
  });

  window.addEventListener("beforeunload", (e) => {
    if (ui.view === "exam" && ui.session) {
      saveDraft();
      e.preventDefault();
      e.returnValue = "";
    } else if (ui.view === "results" && ui.results && (ui.results.grading || uncheckedResults(ui.results).some(ts => ts.answer.photoDataUrl))) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  function answerChanged(task) {
    const s = ui.session;
    const idx = s.exam.tasks.indexOf(task);
    document.querySelector(`.step-pill[data-idx="${idx}"]`)?.classList.toggle("answered", hasAnswer(s.answers[task.id]));
    s.revisions[task.id] = (s.revisions[task.id] || 0) + 1;
    delete s.checks[task.id];
    if (s.evals[task.id]) {
      delete s.evals[task.id];
      // Keep focus, selection and the mobile keyboard while typing.
      if (s.exam.tasks[s.index] === task) {
        document.querySelector(".eval-box")?.remove();
        const pill = document.querySelector(".step-pill.current");
        pill?.classList.remove("graded-ok", "graded-err");
        const tag = pill?.querySelector(".tag");
        if (tag) tag.replaceWith("—");
      }
    }
    saveDraft();
  }

  // ===== EVENT DELEGATION =====
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (ui.view === "phrases" && el.dataset.phrasesSearch) {
      ui.phrasesQuery = el.value;
      updatePhrasesResultsDom();
      return;
    }
    if (!ui.session || ui.view !== "exam") return;
    const task = ui.session.exam.tasks[ui.session.index];
    const ans = ui.session.answers[task.id];
    if (el.dataset.mainText) {
      ans.text = el.value;
    } else if (el.dataset.sigInput) {
      ans.signature = el.value;
    } else if (el.dataset.formField) {
      ans.fields[el.dataset.formField] = el.value;
      if (el.type === "radio") {
        el.closest(".duo-radio-list").querySelectorAll(".duo-radio-opt").forEach(option => {
          option.classList.toggle("selected", option.contains(el));
        });
      }
    } else return;
    answerChanged(task);
    updateLiveCounterDom();
  });

  document.addEventListener("change", async (e) => {
    const el = e.target;
    if (ui.view === "phrases" && el.dataset.phrasesGroup) {
      ui.phrasesGroup = el.value;
      updatePhrasesResultsDom();
      return;
    }
    if (!ui.session || ui.view !== "exam") return;
    const task = ui.session.exam.tasks[ui.session.index];
    const ans = ui.session.answers[task.id];
    if (el.dataset.photoInput && el.files && el.files[0]) {
      const session = ui.session;
      try {
        const photo = await compressHandwritingPhoto(el.files[0]);
        if (session !== ui.session) return;
        ans.photoDataUrl = photo;
        answerChanged(task);
        ui.aiError = "";
      } catch (err) {
        if (session !== ui.session) return;
        ui.aiError = t("Could not process image — please try a JPG or PNG photo.", "Не удалось обработать фото — попробуйте JPG или PNG.");
      }
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && ui.modal) {
      ui.modal = null;
      render();
    }
  });

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    if (btn.classList.contains("modal-backdrop") && e.target !== btn) return;

    const act = btn.dataset.action;
    if (act === "nav") {
      const nextView = btn.dataset.view;
      if (ui.view === "exam" && ui.session) {
        ui.session.remainingSec = secondsLeft(ui.session);
        saveDraft();
        leaveExam({ historyMode: "none" });
      } else {
        stopTimer();
        window.SchrijvenAudio.stop();
      }
      ui.view = nextView;
      ui.audioNotice = "";
      syncTabUrl(nextView, "push");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (act === "phrases-format") {
      ui.phrasesFormat = btn.dataset.format || "";
      render();
    } else if (act === "phrases-reset") {
      ui.phrasesQuery = "";
      ui.phrasesGroup = "";
      ui.phrasesFormat = "";
      render();
    } else if (act === "toggle-phrases-trans") {
      ui.phrasesShowTrans = !ui.phrasesShowTrans;
      if (ui.phrasesShowTrans) ui.phrasesRevealed = {};
      render();
    } else if (act === "reveal-phrase") {
      const pid = btn.dataset.id;
      if (pid) ui.phrasesRevealed[pid] = true;
      updatePhrasesResultsDom();
    } else if (act === "jump-phrase-task") {
      e.preventDefault();
      const examId = Number(btn.dataset.exam);
      const taskIdx = Math.max(0, Math.min(3, Number(btn.dataset.task || 1) - 1));
      if (examId) startExam(examId, { historyMode: "push", taskIndex: taskIdx });
    } else if (act === "set-ui-lang") {
      e.preventDefault();
      setLang(btn.dataset.lang);
    } else if (act === "toggle-ru") {
      state.showRu = !state.showRu;
      saveState();
      render();
    } else if (act === "open-sync-modal") {
      ui.modal = "sync";
      render();
    } else if (act === "copy-sync") {
      const val = document.getElementById("sync-export")?.value || "";
      try { await navigator.clipboard.writeText(val); alert(t("Progress code copied!", "Код прогресса скопирован!")); } catch (err) {}
    } else if (act === "apply-sync") {
      const raw = (document.getElementById("sync-import")?.value || "").trim();
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
        if (Array.isArray(parsed.history)) state.history = parsed.history;
        if (parsed.drillSolved) state.drillSolved = parsed.drillSolved;
        if (parsed.drillPicks && typeof parsed.drillPicks === "object") state.drillPicks = parsed.drillPicks;
        saveState();
        ui.modal = null;
        render();
        alert(t("Progress imported successfully!", "Прогресс успешно перенесён!"));
      } catch (err) {
        alert(t("Invalid sync code — please make sure you copied it completely.", "Неверный код переноса — проверьте, что скопировали его полностью."));
      }
    } else if (act === "discard-draft") {
      const exam = getExamById(btn.dataset.exam);
      if (!window.confirm(t(`Delete all saved answers for ${exam.title}?`, `Удалить все сохранённые ответы для ${exam.title}?`))) return;
      clearDraft(exam.id);
      render();
    } else if (act === "close-modal") {
      ui.modal = null;
      render();
    } else if (act === "start-exam" || act === "resume-draft") {
      startExam(btn.dataset.exam, { historyMode: "push" });
    } else if (act === "print-exam") {
      printBooklet(btn.dataset.exam);
    } else if (act === "exit-exam") {
      saveDraft();
      leaveExam({ historyMode: "push" });
      ui.view = "home";
      render();
    } else if (act === "jump-task") {
      if (!ui.session) return;
      ui.session.index = Number(btn.dataset.idx);
      saveDraft();
      ui.aiError = "";
      ui.copyFeedback = "";
      render();
    } else if (act === "prev-task") {
      if (ui.session && ui.session.index > 0) {
        ui.session.index -= 1;
        saveDraft();
        ui.aiError = "";
        ui.copyFeedback = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (act === "next-task") {
      if (ui.session && ui.session.index < 3) {
        ui.session.index += 1;
        saveDraft();
        ui.aiError = "";
        ui.copyFeedback = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (act === "clear-photo") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      ui.session.answers[task.id].photoDataUrl = "";
      answerChanged(task);
      render();
    } else if (act === "check-offline") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      const existing = ui.session.evals[task.id];
      if (!existing || existing.source !== "ai") {
        ui.session.evals[task.id] = window.SchrijvenEvaluator.evaluateOffline(task, ui.session.answers[task.id], getLang());
      }
      saveDraft();
      ui.aiError = "";
      render();
    } else if (act === "copy-result-ai") {
      if (!ui.results) return;
      const ts = ui.results.taskSummaries?.[Number(btn.dataset.idx)];
      if (!ts) return;
      const prompt = window.SchrijvenEvaluator.buildAiPrompt(ts.task, ts.answer, getLang());
      try {
        await navigator.clipboard.writeText(prompt);
        btn.textContent = "✓ " + t("Copied!", "Скопировано!");
      } catch (err) {
        window.prompt(t("Copy this text for AI grading (Ctrl+C):", "Скопируйте текст для AI-проверки (Ctrl+C):"), prompt);
      }
    } else if (act === "copy-ai-prompt") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      const prompt = window.SchrijvenEvaluator.buildAiPrompt(task, ui.session.answers[task.id], getLang());
      try {
        await navigator.clipboard.writeText(prompt);
        ui.copyFeedback = t("Copied! Paste into an AI chat", "Скопировано! Вставьте в AI-чат");
      } catch (err) {
        window.prompt(t("Copy this text for AI grading (Ctrl+C):", "Скопируйте текст для AI-проверки (Ctrl+C):"), prompt);
        ui.copyFeedback = t("Done", "Готово");
      }
      render();
      setTimeout(() => { ui.copyFeedback = ""; if (ui.view === "exam") render(); }, 3000);
    } else if (act === "check-ai") {
      if (!ui.session || ui.aiLoading) return;
      const task = ui.session.exam.tasks[ui.session.index];
      const ans = ui.session.answers[task.id];
      if (!hasAnswer(ans)) {
        ui.aiError = t(
          "Please write your answer or upload a handwritten sheet photo first.",
          "Сначала напишите ответ или загрузите фото рукописного листа."
        );
        render();
        return;
      }
      const session = ui.session;
      const revision = session.revisions[task.id];
      const isCurrent = () => ui.session === session && session.revisions[task.id] === revision;
      ui.aiLoading = true;
      ui.aiError = "";
      render();
      try {
        const res = await (session.checks[task.id] = runAiCheck(task, ans, isCurrent));
        if (res && isCurrent()) {
          session.evals[task.id] = res;
          saveDraft();
        }
      } catch (err) {
        if (isCurrent()) {
          const n = session.exam.tasks.indexOf(task);
          ui.aiError = (session.index === n ? "" : t(`Task ${n + 1}: `, `Задание ${n + 1}: `)) + (err.message || String(err));
        }
      } finally {
        if (ui.session === session) {
          ui.aiLoading = false;
          renderKeepingFocus();
        }
      }
    } else if (act === "finish-exam") {
      requestFinish();
    } else if (act === "finish-with-ai") {
      finishExam(false, { confirmed: true, withAi: true });
    } else if (act === "finish-without-ai") {
      finishExam(false, { confirmed: true });
    } else if (act === "retake-exam") {
      if (!ui.results) return;
      if (ownsDraft(ui.results)) {
        if (!window.confirm(t("Start again? Your answers without a score will be deleted.", "Начать заново? Ответы без оценки будут удалены."))) return;
        clearDraft(ui.results.examId);
      }
      startExam(ui.results.examId);
    } else if (act === "check-results-ai") {
      if (ui.results) gradeResults(ui.results);
    } else if (act === "speak-text") {
      const res = window.SchrijvenAudio.speak(btn.dataset.text || "", {
        onError: () => {
          ui.audioNotice = t(
            "Dutch speech playback failed in this browser. Try Chrome, Edge, or Safari with a Dutch (nl-NL) voice.",
            "Не удалось воспроизвести озвучку в этом браузере. Попробуйте Chrome, Edge или Safari с голосом Nederlands (nl-NL)."
          );
          updateAudioNoticeDom();
        }
      });
      if (res && !res.ok && res.reason === "unsupported") {
        ui.audioNotice = t(
          "Dutch speech playback is unavailable in this browser. Try Chrome, Edge, or Safari with a Dutch (nl-NL) voice.",
          "Озвучка недоступна в этом браузере. Попробуйте Chrome, Edge или Safari с голосом Nederlands (nl-NL)."
        );
      } else if (res && res.ok && res.voicesLoaded && !res.hasNlVoice) {
        ui.audioNotice = t(
          "No Dutch (nl-NL) voice was detected on this device — playback may use a fallback voice or remain silent.",
          "В системе не найден нидерландский голос (nl-NL) — браузер может использовать другой голос или не воспроизвести звук."
        );
      } else {
        ui.audioNotice = "";
      }
      updateAudioNoticeDom();
    } else if (act === "pick-drill") {
      const id = btn.dataset.id;
      const idx = Number(btn.dataset.idx);
      const drill = window.SCHRIJVEN_DRILLS.find((d) => d.id === id);
      if (!drill) return;
      state.drillPicks[id] = idx;
      state.drillSolved[id] = idx === drill.correct;
      saveState();
      render();
    } else if (act === "reset-drills") {
      state.drillPicks = {};
      state.drillSolved = {};
      saveState();
      render();
    }
  });

  function readUrlRoute() {
    const hashRaw = (window.location.hash || "").replace(/^#/, "");
    if (TAB_VIEWS.has(hashRaw)) return { view: hashRaw, examId: 0, taskIndex: null };
    const hashParams = new URLSearchParams(hashRaw);
    const fromHash = Number(hashParams.get("exam"));
    if (fromHash && window.SCHRIJVEN_EXAMS.some((e) => e.id === fromHash)) {
      const tRaw = Number(hashParams.get("task"));
      const taskIndex = tRaw >= 1 && tRaw <= 4 ? tRaw - 1 : null;
      return { view: "exam", examId: fromHash, taskIndex };
    }
    const fromSearch = Number(new URLSearchParams(window.location.search).get("exam"));
    if (fromSearch && window.SCHRIJVEN_EXAMS.some((e) => e.id === fromSearch)) {
      return { view: "exam", examId: fromSearch, taskIndex: null };
    }
    return { view: "home", examId: 0, taskIndex: null };
  }

  function syncFromUrl() {
    const route = readUrlRoute();
    if (route.view === "exam") {
      if (
        ui.view === "exam" &&
        ui.session &&
        ui.session.exam.id === route.examId &&
        (route.taskIndex === null || ui.session.index === route.taskIndex)
      ) {
        return;
      }
      startExam(route.examId, { historyMode: "none", taskIndex: route.taskIndex });
      return;
    }
    if (ui.view === "exam") {
      if (ui.session) {
        ui.session.remainingSec = secondsLeft(ui.session);
        saveDraft();
      }
      leaveExam({ historyMode: "none" });
    }
    if (ui.view !== route.view) {
      ui.view = route.view;
      ui.audioNotice = "";
      render();
    }
  }

  window.addEventListener("hashchange", syncFromUrl);
  window.addEventListener("popstate", syncFromUrl);

  const initRoute = readUrlRoute();
  if (initRoute.view === "exam") {
    startExam(initRoute.examId, { historyMode: "replace", taskIndex: initRoute.taskIndex });
  } else {
    ui.view = initRoute.view;
    render();
  }
})();
