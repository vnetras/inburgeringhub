// Schrijven A2 Examentrainer — DUO-Style Simulator, Self-Check Checklist, Manual Rubric & Print Booklet
(function () {
  const STORAGE_KEY = "schrijven_a2_trainer_v1";
  const DRAFT_KEY = "schrijven_a2_draft_v1";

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

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          showRu: p.showRu !== undefined ? p.showRu : true,
          history: Array.isArray(p.history) ? p.history : [],
          drillSolved: p.drillSolved || {},
          drillPicks: p.drillPicks && typeof p.drillPicks === "object" ? p.drillPicks : {}
        };
      }
    } catch (e) {}
    return {
      showRu: true,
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
    aiLimit: 8,
    copyFeedback: ""
  };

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

  function leaveExam() {
    stopTimer();
    window.SchrijvenAudio.stop();
    ui.session = null;
    ui.aiLoading = false;
    const url = new URL(location.href);
    if (url.searchParams.has("exam")) {
      url.searchParams.delete("exam");
      history.replaceState(history.state, "", url);
    }
  }

  function startExam(examId) {
    window.SchrijvenAudio.stop();
    stopTimer();
    const exam = getExamById(examId);
    const resumeDraft = loadDraft(exam.id);
    const duration = (exam.durationMin || 40) * 60;
    const remainingSec = Number.isFinite(resumeDraft?.remainingSec)
      ? Math.min(duration, Math.max(0, resumeDraft.remainingSec)) : duration;
    const answers = {};
    for (const tk of exam.tasks) {
      answers[tk.id] = resumeDraft?.answers?.[tk.id]
        ? { ...initTaskAnswer(tk), ...resumeDraft.answers[tk.id] }
        : initTaskAnswer(tk);
    }

    ui.session = {
      exam,
      index: resumeDraft ? Math.min(3, Math.max(0, Number(resumeDraft.index) || 0)) : 0,
      answers,
      evals: resumeDraft?.evals || {}, // { [taskId]: evalResult }
      revisions: {}, // Ignore AI results for an earlier revision of an answer.
      deadline: Date.now() + remainingSec * 1000,
      remainingSec
    };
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
    ui.aiError = "";
    ui.copyFeedback = "";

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

  function finishExam(autoTimeout = false) {
    if (!ui.session) return;
    const s = ui.session;
    if (!autoTimeout) {
      const empty = s.exam.tasks.filter(task => !hasAnswer(s.answers[task.id])).length;
      const warning = empty ? t(`Unanswered tasks: ${empty}. `, `Без ответа: ${empty}. `) : "";
      if (!window.confirm(warning + t(
        "Finish the exam? Your draft will be deleted and you won’t be able to edit your answers.",
        "Завершить экзамен? Черновик будет удалён, изменить ответы уже не получится."
      ))) return;
    }
    leaveExam();
    // Generate offline checklist for any unchecked tasks (never auto-assign scores!)
    let earned = 0;
    let maxTotal = 0;
    let gradedCount = 0;
    const taskSummaries = s.exam.tasks.map((task) => {
      let ev = hasAnswer(s.answers[task.id]) ? s.evals[task.id] : null;
      if (!ev) {
        ev = window.SchrijvenEvaluator.evaluateOffline(task, s.answers[task.id], getLang());
        s.evals[task.id] = ev;
      }
      maxTotal += ev.max;
      if (ev.graded && typeof ev.total === "number") {
        earned += ev.total;
        gradedCount += 1;
      }
      return { task, answer: s.answers[task.id], eval: ev };
    });

    const allGraded = gradedCount === s.exam.tasks.length;
    const bench = allGraded ? window.SchrijvenEvaluator.pointsToDuoGrade(earned, maxTotal) : { percent: null, passed: null };
    const durationSec = (s.exam.durationMin || 40) * 60 - secondsLeft(s);

    const record = {
      date: new Date().toISOString(),
      examId: s.exam.id,
      title: s.exam.title,
      earned: allGraded ? earned : null,
      maxTotal,
      gradedCount,
      allGraded,
      percent: bench.percent,
      passed: bench.passed,
      durationSec,
      autoTimeout
    };
    if (allGraded) {
      state.history.unshift(record);
      if (state.history.length > 20) state.history = state.history.slice(0, 20);
      saveState();
    }
    clearDraft(s.exam.id);

    if (typeof window.ihTrack === "function") {
      window.ihTrack("exam_complete", {
        exam_type: "schrijven",
        variant: "proefexamen_" + s.exam.id,
        graded_count: gradedCount,
        question_count: s.exam.tasks.length,
        score_pct: allGraded ? bench.percent : undefined,
        duration_sec: durationSec,
        lang: getLang()
      });
    }

    ui.results = { ...record, taskSummaries };
    ui.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      const pics = tk.pictures ? `<div class="print-pics">${tk.pictures.map((k) => window.SCHRIJVEN_VISUALS.pics[k] ? window.SCHRIJVEN_VISUALS.pics[k]() : "").join("")}</div>` : "";
      const hasHeleZinnenInstr = /schrijf\s+in\s+hele\s+zinnen/i.test(tk.instructionNl || "");
      const filteredBullets = (tk.bulletsNl || []).filter((b) => !(hasHeleZinnenInstr && /^schrijf\s+in\s+hele\s+zinnen\.?$/i.test(b.trim())));
      const bullets = filteredBullets.length ? `<ul>${filteredBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
      let body = "";
      if (tk.type === "form") {
        body = `<table class="print-form-table">
          <tr><th colspan="2">${esc(tk.formTitleNl)}</th></tr>
          ${tk.formFields.map((f) => {
            if (f.kind === "radio") {
              return `<tr><td colspan="2"><strong>${esc(f.labelNl)}</strong><br/>${f.options.map((o) => `◯ ${esc(o)}`).join("<br/>")}</td></tr>`;
            }
            if (f.kind === "textarea") {
              return `<tr><td colspan="2" class="open-cell"><strong>${esc(f.labelNl)}</strong></td></tr>`;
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
      } else {
        body = `<p><strong>${esc(tk.leadInNl || "")}</strong></p><div class="print-box"></div>`;
      }

      pagesHtml.push(`<div class="print-page">
        <div style="font-size:10pt; color:#444; margin-bottom:2mm;">Opdracht ${idx + 1} van 4</div>
        <h3 style="margin:0 0 3mm;">${esc(tk.titleNl)}</h3>
        <p style="margin:0 0 3mm;">${esc(tk.contextNl)}</p>
        ${pics}
        ${bullets}
        <p style="margin:2mm 0;"><strong>${esc(tk.instructionNl)}</strong></p>
        ${body}
        ${footerHtml(idx + 2)}
      </div>`);
    });

    container.innerHTML = pagesHtml.join("");
    return true;
  }

  function printBooklet(examId) {
    if (!renderPrintBooklet(examId)) return;
    window.print();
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
              <a href="${langPrefix()}/knm/">KNM 2026</a>
              <a href="${langPrefix()}/guides/">${t("Guides", "Гайды")}</a>
              <a href="/about">${t("About", "О проекте")}</a>
              <a href="/privacy">${t("Privacy Policy", "Конфиденциальность")}</a>
              <a href="/contact">${t("Contact", "Контакты")}</a>
            </nav>
          </div>
          <div class="footer-disclaimer">
            ${t(
              'Independent educational resource. Not affiliated with or endorsed by DUO or the Dutch Ministry of Social Affairs and Employment (Ministerie van SZW). Official information: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>. © 2026 InburgeringHub.',
              'Независимый образовательный ресурс. Не связан с DUO и Министерством SZW Нидерландов. Официальная информация: <a href="https://www.inburgeren.nl/" target="_blank" rel="noopener noreferrer">inburgeren.nl</a>. © 2026 InburgeringHub.'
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
            <button class="nav-tab ${ui.view === "home" || ui.view === "results" ? "active" : ""}" role="tab" aria-selected="${ui.view === "home" || ui.view === "results"}" data-action="nav" data-view="home">${t(`Exams (${window.SCHRIJVEN_EXAMS.length})`, `Экзамены (${window.SCHRIJVEN_EXAMS.length})`)}</button>
            <button class="nav-tab ${ui.view === "drills" ? "active" : ""}" role="tab" aria-selected="${ui.view === "drills"}" data-action="nav" data-view="drills">${t("A2 Drills", "База A2")}</button>
            <button class="nav-tab ${ui.view === "phrases" ? "active" : ""}" role="tab" aria-selected="${ui.view === "phrases"}" data-action="nav" data-view="phrases">${t("Phrases & Templates", "Фразы и шаблоны")}</button>
            <button class="nav-tab ${ui.view === "guide" ? "active" : ""}" role="tab" aria-selected="${ui.view === "guide"}" data-action="nav" data-view="guide">${t("DUO Scoring", "Оценка DUO")}</button>
          </nav>

          <div class="header-tools">
            <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${state.showRu}" title="${esc(t("Show or hide English hints for tasks", "Показать или скрыть русский перевод заданий"))}">
              <span>${t("EN hints", "RU перевод")}</span>
              <span class="toggle-switch ${state.showRu ? "is-on" : ""}" aria-hidden="true"></span>
            </button>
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
        : `<span class="tag tag-blue">${t("4 tasks • 40 min", "4 задания • 40 мин")}</span>`;
      const typesLine = ex.tasks.map((tk, i) => `${i + 1}. ${tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : "E-mail"}`).join(" • ");
      return `
        <div class="card">
          <div class="card-meta-row">
            ${badge}
            <span>${t("4 tasks", "4 задания")}</span>
          </div>
          <div style="font-weight:700; font-size:1.02rem;">${esc(ex.title)}</div>
          <div style="font-size:0.84rem; color:var(--ink-2); flex:1;">${esc(pickHint(ex.subtitleEn, ex.subtitleRu))}</div>
          <div style="font-size:0.75rem; color:var(--ink-3);">${esc(typesLine)}</div>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" style="flex:1;" data-action="start-exam" data-exam="${ex.id}">${saved ? t("▶ Resume", "▶ Продолжить") + " " + formatTimer(saved.remainingSec) : t("▶ Start exam", "▶ Начать экзамен")}</button>
            ${saved ? discardButton(ex.id) : ""}
            <button class="btn btn-outline btn-sm" data-action="print-exam" data-exam="${ex.id}" title="${esc(t("Print an A4 paper booklet to practice with pen and paper", "Распечатать бумажный буклет A4 для письма ручкой на бумаге"))}">${t("🖨 Print A4", "🖨 Бланк")}</button>
          </div>
        </div>
      `;
    }).join("");

    const totalExams = window.SCHRIJVEN_EXAMS.length;
    const totalTasks = window.SCHRIJVEN_EXAMS.reduce((acc, ex) => acc + ex.tasks.length, 0);

    const pdfLinksHtml = window.SCHRIJVEN_DUO_SPEC.officialPdfs.map((p) => `
      <a class="btn btn-outline btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">📄 ${esc(pickHint(p.labelEn, p.label))} ↗</a>
    `).join("");

    const extraLinksHtml = (window.SCHRIJVEN_DUO_SPEC.extraPdfSources || []).map((p) => `
      <a class="btn btn-outline btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">📚 ${esc(pickHint(p.labelEn, p.label))} ↗</a>
    `).join("");

    const dateLocale = getLang() === "ru" ? "ru-RU" : "en-GB";
    const historyHtml = scoredHistory.length ? `
      <div class="section-head">
        <h2>${t("Your self-assessed / AI-graded exam history", "История оценённых экзаменов (самооценка / AI)")}</h2>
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
      <div class="paper-notice" style="background:var(--sapphire-mist); border-color:var(--accent-border); border-left-color:var(--accent);">
        <div>
          <b>${t("You have a saved draft:", "У вас есть сохранённый черновик:")}</b> ${esc(getExamById(draft.examId).title)} (${t(`${formatTimer(draft.remainingSec)} left`, `осталось ${formatTimer(draft.remainingSec)}`)}).
          ${t("All typed answers are saved automatically.", "Все напечатанные тексты сохранены автоматически.")}
        </div>
        <div class="card-actions" style="margin-top:0;">
          <button class="btn btn-accent btn-sm" data-action="resume-draft" data-exam="${draft.examId}">${t("▶ Resume", "▶ Продолжить")}</button>
          ${discardButton(draft.examId)}
        </div>
      </div>
    ` : "";

    return `
      ${renderHeader()}
      <main class="container">
        ${draftBannerHtml}
        <section class="hero-card">
          <div>
            <div class="hero-badge">${t("Updated for Schrijven A2 (2026) • DUO-style 7 / 10 rubric & self-check", "Актуально для Schrijven A2 (2026) • Рубрика формата DUO (7 / 10 б.) и самопроверка")}</div>
            <h1>${t("Inburgering Exam Trainer — Schrijven A2", "Тренажёр экзамена Inburgering — Schrijven A2")}</h1>
            <p>
              ${t(
                "Practice in the DUO Schrijven A2 exam format: <b>4 tasks in 40 minutes</b> (E-mail, <i>Wijkkrant</i> column, picture-based form, and a note), browser spellcheck disabled, printable A4 paper booklets, <b>free built-in AI checking</b> (text &amp; handwritten photo), sample A2 answers, and a manual <b>Beoordelingsmodel</b> rubric calculator.",
                "Тренировка в формате экзамена DUO Schrijven A2: <b>4 задания за 40 минут</b> (E-mail, колонка <i>Wijkkrant</i>, формуляр по картинкам и записка-поручение), отключённая автопроверка орфографии, печать бумажных бланков A4, <b>встроенная бесплатная AI-проверка</b> (текста и фото бланка), краткие примеры ответов A2 и ручной калькулятор рубрики <b>Beoordelingsmodel</b>."
              )}
            </p>
            <div class="hero-actions">
              <button class="btn btn-accent" data-action="start-exam" data-exam="1">${drafts.some(d => d.examId === 1) ? t("▶ Resume Proefexamen 1", "▶ Продолжить Proefexamen 1") : t("▶ Start Proefexamen 1 (40 min)", "▶ Начать Proefexamen 1 (40 мин)")}</button>
              <button class="btn btn-outline" data-action="nav" data-view="drills">${t("🧩 A2 Grammar Drills", "🧩 Тренажёр базы A2")}</button>
              <button class="btn btn-outline" data-action="nav" data-view="phrases">${t("💬 Ready-made A2 Phrases", "💬 Готовые фразы A2")}</button>
            </div>
          </div>
          <div class="hero-stats-grid">
            <div class="stat-tile">
              <div class="val">${totalExams} × 4</div>
              <div class="lbl">${totalTasks} ${t("exam tasks", "экзаменационных задания")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${bestPct}</div>
              <div class="lbl">${t("Best self/AI score", "Лучший итог (самооценка/AI)")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${passedCount}</div>
              <div class="lbl">${t("Scored exams ≥ 65%", "Оценённых экзаменов ≥ 65%")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${drillsOk}/${window.SCHRIJVEN_DRILLS.length}</div>
              <div class="lbl">${t("A2 drills completed", "Пройдено тестов базы A2")}</div>
            </div>
          </div>
        </section>

        <div class="paper-notice">
          <div>
            ${t(
              '<b>Important about the real DUO Schrijven A2 exam:</b> per <code>inburgeren.nl</code>, it is taken <b>with pen and paper</b> (4 writing tasks, 40 minutes). Click <b>“🖨 Print A4”</b> on any exam or download all 8 ready-to-print A4 booklets on the <a href="/guides/schrijven-a2-oefenexamen-pdf" style="color:inherit; text-decoration:underline; font-weight:700;">Schrijven A2 PDF booklets page</a>.',
              '<b>Важно про реальный экзамен DUO Schrijven A2:</b> по данным <code>inburgeren.nl</code>, его сдают <b>ручкой на бумаге</b> (4 задания, 40 минут). Нажмите <b>«🖨 Бланк»</b> на любом варианте или скачайте все 8 готовых A4-буклетов на <a href="/ru/guides/schrijven-a2-oefenexamen-pdf" style="color:inherit; text-decoration:underline; font-weight:700;">странице PDF-буклетов Schrijven A2</a>.'
            )}
          </div>
        </div>

        <div class="section-head">
          <h2>${t(`${totalExams} complete practice exams (DUO format: 40 min / 4 tasks)`, `${totalExams} полных вариантов экзамена (формат DUO: 40 минут / 4 задания)`)}</h2>
          <span class="sub">${t("Formulier + 3 writing tasks • Self-check checklist, model answer & Copy for AI", "Formulier + 3 текстовых задания • Чек-лист, эталон и копирование для AI")}</span>
        </div>
        <div class="cards-grid">${examCards}</div>

        <div class="section-head">
          <h2>${t("Official DUO practice PDF booklets (inburgeren.nl)", "Оригинальные официальные PDF-буклеты DUO (inburgeren.nl)")}</h2>
          <span class="sub">${t("Direct download links to public sample exams from Ministerie van SZW / DUO", "Прямые ссылки на скачивание открытых экзаменов от Ministerie van SZW / DUO")}</span>
        </div>
        <div class="card">
          <div style="font-size:0.88rem; color:var(--ink-2);">
            ${t(
              "Before your real exam, be sure to print and complete at least one of the three official DUO booklets with pen and paper (you can also grab extra free PDFs from Ad Appel):",
              "Перед самим экзаменом обязательно распечатайте и пройдите ручкой на бумаге хотя бы один из трёх оригинальных буклетов DUO (плюс можно взять дополнительные бесплатные PDF у Ad Appel):"
            )}
          </div>
          <div class="card-actions">${pdfLinksHtml}${extraLinksHtml}</div>
        </div>

        ${historyHtml}
      </main>
    `;
  }

  function renderRubricBox(task, ev) {
    if (!ev) return "";
    const isForm = task.type === "form";
    const isGraded = !!(ev.graded && typeof ev.total === "number");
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

    const rubricCells = criteria.map((c) => {
      const val = ev.scores ? ev.scores[c.key] : null;
      const hasVal = val !== null && val !== undefined;
      const btns = [];
      for (let p = 0; p <= c.max; p++) {
        const cls = hasVal && p === val ? (p === 0 && c.key === "adequaatheid" ? "active zero" : "active") : "";
        btns.push(`<button class="rubric-pt-btn ${cls}" data-action="set-rubric" data-key="${c.key}" data-val="${p}">${p}</button>`);
      }
      return `
        <div class="rubric-cell">
          <div class="rubric-cell-head"><span>${c.label}</span><span>${hasVal ? `${val}/${c.max}` : `—/${c.max}`}</span></div>
          <div class="rubric-btns">${btns.join("")}</div>
        </div>
      `;
    }).join("");

    const checksHtml = ev.checks && ev.checks.length
      ? `<div class="check-list">${ev.checks.map((c) => `<div class="check-item ${c.level}">${esc(c.text)}</div>`).join("")}</div>`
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

    const headTitle = ev.source === "ai"
      ? `${t("🤖 AI Estimate (A2 criteria, not DUO)", "🤖 Оценка AI по критериям A2 (не DUO)")}: <span style="color:${passTask ? "var(--ok)" : "var(--err)"};">${ev.total} / ${ev.max} ${t("pts", "баллов")}</span>`
      : isGraded
        ? `${t("✍ Self-Assessment Score", "✍ Ваша самооценка по рубрике")}: <span style="color:${passTask ? "var(--ok)" : "var(--err)"};">${ev.total} / ${ev.max} ${t("pts", "баллов")}</span>`
        : t("✓ Self-Check Checklist (no auto-score)", "✓ Чек-лист самопроверки (без авто-баллов)");

    const headTag = isGraded
      ? `<span class="tag ${passTask ? "tag-green" : "tag-red"}">${passTask ? t("≥ 65% study target", "Ориентир ≥ 65%") : t("Needs improvement", "Нужна доработка")}</span>`
      : `<span class="tag tag-blue">${t("Compare with model or AI", "Сверьте с эталоном или AI")}</span>`;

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
        <div style="font-size:0.88rem; color:var(--ink);">${esc(ev.summaryRu)}</div>

        ${transcribedHtml}
        ${aiBulletsHtml}
        ${checksHtml}
        ${correctionsHtml}
        ${ev.source === "ai" ? `
          <div style="font-size:0.78rem; color:var(--ink-3);">
            ${t("Official rubric reference:", "Официальная модель оценки:")}
            <a href="${duoPdfUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">${duoPdfLabel} ↗</a>
          </div>
        ` : ""}

        <div class="model-box">
          <div class="model-box-head">
            <span style="font-weight:700; color:var(--accent);">${t("Sample A2 answer (example)", "Пример ответа уровня A2")}</span>
            <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(task.modelAnswerNl)}">${t("🔊 Listen NL", "🔊 Слушать NL")}</button>
          </div>
          <div style="white-space:pre-line; font-weight:500;">${esc(task.modelAnswerNl)}</div>
          ${state.showRu ? `<div style="margin-top:0.5rem; padding-top:0.45rem; border-top:1px dashed var(--line-strong); color:var(--ink-2); font-size:0.83rem; white-space:pre-line;">${esc(pickHint(task.modelAnswerEn, task.modelAnswerRu))}</div>` : ""}
        </div>

        <div>
          <div style="font-size:0.78rem; color:var(--ink-2); margin-bottom:0.35rem;">
            ${t(
              `Self-assessment calculator based on <a href="${duoPdfUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">${duoPdfLabel} ↗</a>: compare with the sample answer or AI feedback, then click points below.`,
              `Калькулятор самооценки по <a href="${duoPdfUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">${duoPdfLabel} ↗</a>: сверьтесь с примером ответа или разбором AI и проставьте баллы ниже.`
            )}
          </div>
          ${hasAnswer(ui.session.answers[task.id])
            ? `<div class="rubric-grid">${rubricCells}</div>`
            : `<p>${t("Write an answer or add a photo to score this task.", "Для самооценки напишите ответ или добавьте фото.")}</p>`}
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
        hasScore ? ((te.total / te.max) >= 0.65 ? "graded-ok" : "graded-err") : ""
      ].join(" ");
      const typeLabel = tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : "E-mail";
      const pillTag = hasScore
        ? `<span class="tag ${(te.total / te.max) >= 0.65 ? "tag-green" : "tag-red"}">${te.total}/${te.max}</span>`
        : te
          ? `<span class="tag tag-blue">✓</span>`
          : `<span style="font-size:0.75rem; color:var(--ink-3);">—</span>`;
      return `
        <button class="${cls}" data-action="jump-task" data-idx="${idx}">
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
              placeholder="Schrijf hier drie hele zinnen over de plaatjes..."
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
          <div style="color:var(--ink-3);">${t("Click “🤖 Check with AI” to transcribe handwriting and get A2 feedback. Avoid real personal data.", "Нажмите «🤖 Проверить через AI», чтобы распознать почерк и получить разбор A2. Не пишите настоящие личные данные.")}</div>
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
            ${renderLangSwitch()}
            <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${state.showRu}">
              <span>${t("EN hints", "RU перевод")}</span>
              <span class="toggle-switch ${state.showRu ? "is-on" : ""}"></span>
            </button>
            <button class="btn btn-outline btn-sm" data-action="print-exam" data-exam="${s.exam.id}">${t("🖨 Print A4", "🖨 Печать A4")}</button>
            <button class="btn btn-success btn-sm" data-action="finish-exam">${t("Finish exam →", "Завершить экзамен →")}</button>
          </div>
        </div>

        <div class="task-stepper">${stepperHtml}</div>

        <main class="exam-main">
          <section class="prompt-panel">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="tag tag-blue">Opdracht ${s.index + 1} van 4 • ${t(`max ${task.maxPoints} pts`, `макс. ${task.maxPoints} б.`)}</span>
              <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(task.contextNl + " " + (task.bulletsNl || []).join(" "))}">${t("🔊 Listen NL", "🔊 Слушать NL")}</button>
            </div>
            <h2 class="prompt-title">${esc(task.titleNl)}</h2>
            ${state.showRu ? `<div style="font-size:0.86rem; color:var(--ink-3); margin-top:-0.55rem;">${esc(pickHint(task.titleEn, task.titleRu))}</div>` : ""}
            <div class="prompt-context">${esc(task.contextNl)}</div>
            ${state.showRu ? `<div class="prompt-ru">${esc(pickHint(task.contextEn, task.contextRu))}</div>` : ""}

            ${task.pictures ? window.SCHRIJVEN_VISUALS.renderStrip(task.pictures) : ""}

            ${task.bulletsNl ? `
              <div class="bullets-box">
                <h4>${t("Required task points (Adequaatheid)", "Обязательные пункты задания (Adequaatheid)")}</h4>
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
            ${surfaceHtml}

            <div class="write-statusbar">
              <span id="live-counter">${t("Status", "Статус")}: <b>${wordsNow}</b></span>
              <span>${t("Browser spellcheck disabled (just like on the DUO paper exam)", "Автопроверка орфографии отключена (как на бумаге DUO)")}</span>
            </div>

            ${photoHtml}

            <div class="check-actions">
              <button class="btn btn-accent btn-sm" data-action="check-ai" ${ui.aiLoading ? "disabled" : ""}>
                ${ui.aiLoading
                  ? t("⏳ Checking…", "⏳ Проверяю…")
                  : (ui.aiRemaining !== null
                      ? t(`🤖 Check with AI (${ui.aiRemaining}/${ui.aiLimit})`, `🤖 Проверить AI (${ui.aiRemaining}/${ui.aiLimit})`)
                      : t("🤖 Check with AI", "🤖 Проверить AI"))}
              </button>
              <button class="btn btn-outline btn-sm" data-action="check-offline">${t("Show sample", "Пример ответа")}</button>
              <label class="photo-upload-label" title="${esc(t("Upload a photo of your handwritten sheet for AI checking", "Загрузите фото рукописного листа для проверки через AI"))}">
                ${t("📷 Photo", "📷 Фото бланка")}
                <input type="file" accept="image/*" capture="environment" data-photo-input="1" style="display:none;" />
              </label>
            </div>
            <div style="font-size:0.76rem; color:var(--ink-3); margin-top:-0.25rem;">
              ${t(
                "AI estimate by A2 criteria, not a DUO grade.",
                "Оценка AI по критериям A2, не оценка DUO."
              )}
            </div>

            ${ui.aiError ? `
              <div class="check-item err" style="display:flex; align-items:center; justify-content:space-between; gap:0.6rem; flex-wrap:wrap;">
                <span>${esc(ui.aiError)}</span>
                <button class="btn btn-outline btn-sm" style="background:#fff;" data-action="copy-ai-prompt">📋 ${ui.copyFeedback || t("Copy for AI", "Скопировать для AI")}</button>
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

  function renderResults() {
    const r = ui.results;
    if (!r) return renderHome();
    const bannerCls = !r.allGraded ? "neutral" : (r.passed ? "passed" : "failed");
    const bannerTitle = !r.allGraded
      ? t("Exam completed — review model answers or grade with AI", "Экзамен завершён — сверьте ответы с эталоном или через AI")
      : (r.passed
          ? t("🎉 Study benchmark reached (≥ 65%)", "🎉 Учебный ориентир достигнут (≥ 65%)")
          : t("Below 65% study target — More practice needed", "Ниже ориентира 65% — Нужна ещё практика"));
    const bannerSub = r.allGraded
      ? t(
          `Self/AI rubric score: <b>${r.earned} of ${r.maxTotal} points</b> (${r.percent}%) • Trainer target: <b>≥ 65%</b> (DUO does not publish exact cut scores) • Time: <b>${formatTimer(r.durationSec)}</b>`,
          `Оценка (самооценка / AI): <b>${r.earned} из ${r.maxTotal} баллов</b> (${r.percent}%) • Учебный ориентир: <b>≥ 65%</b> (точную цезуру DUO не публикует) • Время: <b>${formatTimer(r.durationSec)}</b>`
        )
      : t(
          `Time: <b>${formatTimer(r.durationSec)}</b> • Offline checklist does not calculate exam scores automatically. Compare each task against the model answer or use <b>Copy for AI</b> below.`,
          `Время: <b>${formatTimer(r.durationSec)}</b> • Офлайн-проверка не выставляет экзаменационные баллы автоматически. Сверьте каждое задание с эталоном или нажмите <b>«Скопировать для AI»</b> ниже.`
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
            <div class="big-grade">${r.allGraded ? `${r.percent}%` : `${r.gradedCount}/4`}</div>
            <div style="font-size:0.9rem; font-weight:700;">${r.allGraded ? `${r.earned}/${r.maxTotal} ${t("pts", "баллов")}` : t("tasks scored", "оценено заданий")}</div>
          </div>
        </section>

        <div class="card-actions" style="margin-bottom:1.5rem;">
          <button class="btn btn-primary" data-action="nav" data-view="home">${t("← All exams", "← Ко всем экзаменам")}</button>
          <button class="btn btn-outline" data-action="start-exam" data-exam="${r.examId}">${t("🔁 Retake this exam", "🔁 Пройти этот вариант заново")}</button>
          <button class="btn btn-outline" data-action="print-exam" data-exam="${r.examId}">${t("🖨 Print A4 booklet", "🖨 Распечатать бланк A4")}</button>
          <a class="btn btn-outline" href="${langPrefix()}/guides/inburgering-exam-results" data-guide-cta="results_schrijven">${t("DUO results & retake guide →", "Сроки результатов DUO и пересдача →")}</a>
        </div>

        <div class="cards-grid">
          ${r.taskSummaries.map((ts, i) => {
            const graded = !!(ts.eval.graded && typeof ts.eval.total === "number");
            const ok = graded && (ts.eval.total / ts.eval.max) >= 0.65;
            const borderCol = !graded ? "var(--accent)" : (ok ? "var(--ok)" : "var(--err)");
            const tagHtml = graded
              ? `<span class="tag ${ok ? "tag-green" : "tag-red"}">Opdracht ${i + 1}: ${ts.eval.total}/${ts.eval.max}</span>`
              : `<span class="tag tag-blue">Opdracht ${i + 1}: ${t("Checklist", "Чек-лист")}</span>`;
            const srcLabel = ts.eval.source === "ai" ? "🤖 AI" : (graded ? t("Self-scored", "Самооценка") : t("Not scored", "Без оценки"));
            return `
              <div class="card" style="border-left:4px solid ${borderCol};">
                <div class="card-meta-row">
                  ${tagHtml}
                  <span>${srcLabel}</span>
                </div>
                <div style="font-weight:700;">${esc(ts.task.titleNl)}</div>
                <div style="font-size:0.84rem; color:var(--ink-2);">${esc(ts.eval.summaryRu)}</div>
                <div class="card-actions" style="margin-top:0.2rem;">
                  <button class="btn btn-accent btn-sm" data-action="copy-result-ai" data-idx="${i}">📋 ${t("Copy for AI", "Скопировать для AI")}</button>
                </div>
                <div class="model-box" style="margin-top:0.25rem;">
                  <div style="font-size:0.75rem; font-weight:700; color:var(--accent); margin-bottom:0.2rem;">${t("Model A2 answer:", "Эталон A2:")}</div>
                  <div style="font-size:0.82rem; white-space:pre-line;">${esc(ts.task.modelAnswerNl)}</div>
                </div>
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

  function renderPhrases() {
    const groupsHtml = window.SCHRIJVEN_PHRASES.map((g) => `
      <div class="card">
        <h3 style="margin:0 0 0.35rem; font-size:1.02rem; color:var(--accent);">${esc(pickHint(g.groupEn, g.group))}</h3>
        ${g.items.map((it) => `
          <div class="phrase-row">
            <div>
              <div style="font-weight:700; font-size:0.92rem;">${esc(displayNl(it.nl))}</div>
              <div style="font-size:0.82rem; color:var(--ink-2);">${esc(pickHint(it.en, it.ru))}</div>
            </div>
            <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(displayNl(it.nl))}" title="${esc(t("Listen to pronunciation", "Прослушать произношение"))}">🔊</button>
          </div>
        `).join("")}
      </div>
    `).join("");

    return `
      ${renderHeader()}
      <main class="container">
        <div class="section-head" style="margin-top:0;">
          <h2>${t("Ready-to-use A2 Phrase Bank (Spiekbrief)", "Готовые беспроигрышные фразы A2 (Spiekbrief)")}</h2>
          <span class="sub">${t("Replace words in [brackets] with details from your task — memorizing 15–20 blocks covers almost every DUO A2 exam prompt", "Заменяйте слова в [скобках] на данные из вашего задания — 15–20 этих кирпичиков закрывают почти любой билет DUO A2")}</span>
        </div>
        <div class="cards-grid">${groupsHtml}</div>
        <div class="card" style="margin-top:1.15rem; background:var(--sapphire-mist); border-color:var(--accent-border);">
          <h3 style="margin:0 0 0.35rem; font-size:0.98rem; color:var(--accent);">${t("3 Golden Word-Order Rules at A2", "3 главных правила порядка слов на A2")}</h3>
          <ol style="margin:0; padding-left:1.2rem; font-size:0.88rem; color:var(--ink); display:flex; flex-direction:column; gap:0.28rem;">
            <li>${t("<b>Verb always in 2nd position:</b> after time, place, or <i>daarom / daarna</i>, invert verb and subject — <i>Morgen <b>kan</b> ik niet komen.</i>", "<b>Глагол всегда на 2-м месте:</b> после времени, места или <i>daarom / daarna</i> идёт инверсия — <i>Morgen <b>kan</b> ik niet komen.</i>")}</li>
            <li>${t("<b><i>want / maar / en</i> vs <i>omdat / dat / als</i>:</b> keep normal order after <i>want / maar / en</i>; move the verb to the end after <i>omdat / dat / als</i> — <i>..., omdat ik ziek <b>ben</b>.</i>", "<b><i>want / maar / en</i> против <i>omdat / dat / als</i>:</b> после <i>want / maar / en</i> порядок обычный; после <i>omdat / dat / als</i> глагол уходит в конец — <i>..., omdat ik ziek <b>ben</b>.</i>")}</li>
            <li>${t("<b>Modal verb (<i>kan / wil / moet</i>):</b> the second verb always moves to the very end as an infinitive — <i>Ik <b>wil</b> de afspraak <b>verzetten</b>.</i>", "<b>Модальный глагол (<i>kan / wil / moet</i>):</b> второй глагол всегда уходит в конец в инфинитиве — <i>Ik <b>wil</b> de afspraak <b>verzetten</b>.</i>")}</li>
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
          <h2>${t("DUO-Style Scoring Guide — Beoordelingsmodel Schrijven A2 (2026)", "Критерии оценки — Beoordelingsmodel Schrijven A2 (2026)")}</h2>
          <span class="sub">${t("Aligned with public DUO sample exam booklets and grading criteria", "По материалам открытых экзаменационных буклетов и критериев DUO")}</span>
        </div>

        <div class="cards-grid">
          <div class="card">
            <span class="tag tag-orange" style="align-self:flex-start;">${t("Critical DUO rule", "Критическое правило DUO")}</span>
            <h3 style="margin:0;">${t("Preconditie: the 'Zero Rule'", "Preconditie: «Правило нуля»")}</h3>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-2);">
              ${t(
                "If <b>Adequaatheid</b> receives <b>0 points</b> (the text is unreadable, off-topic, or fails to answer the task bullets), then <b>ALL other criteria automatically drop to 0</b> (0/10 or 0/7). That is why your #1 goal at A2 is to cover <b>every single bullet</b> using clear, simple sentences!",
                "Если критерий <b>Adequaatheid</b> получает <b>0 баллов</b> (текст нечитаем, написан не по теме или не отвечает на буллиты задания), то <b>ВСЕ остальные критерии автоматически обнуляются</b> (0/10 или 0/7). Поэтому главная задача на A2 — закрыть <b>каждый буллит</b> простыми понятными фразами!"
              )}
            </p>
          </div>

          <div class="card">
            <span class="tag tag-blue" style="align-self:flex-start;">${t("Email / Wijkkrant / Note", "Письмо / Wijkkrant / Записка")}</span>
            <h3 style="margin:0;">${t("Maximum 10 points", "Максимум 10 баллов")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>Adequaatheid/begrijpelijkheid (0–3):</b> all required points covered and message is clear", "<b>Adequaatheid/begrijpelijkheid (0–3):</b> выполнены все пункты и текст понятен")}</li>
              <li>${t("<b>Grammatica (0–2):</b> A2 word order (verb in 2nd position), basic verbs", "<b>Grammatica (0–2):</b> порядок слов A2 (глагол на 2-м месте), базовые глаголы")}</li>
              <li>${t("<b>Spelling (0–2):</b> basic spelling, capital letters, periods", "<b>Spelling (0–2):</b> базовая орфография, заглавные буквы, точки")}</li>
              <li>${t("<b>Woordgebruik (0–2):</b> appropriate A2 vocabulary and register", "<b>Woordgebruik (0–2):</b> уместные слова A2 и тон")}</li>
              <li>${t("<b>Coherentie (0–1):</b> linking words (<i>en, maar, want, omdat</i>) and reference words (<i>hij, zij, die, dat</i>)", "<b>Coherentie (0–1):</b> связки (<i>en, maar, want, omdat</i>) и указательные/личные местоимения (<i>hij, zij, die, dat</i>)")}</li>
            </ul>
            <div style="margin-top:auto; padding-top:0.35rem; font-size:0.82rem;">
              <a href="https://duo.nl/zakelijk/images/beoordelingsmodel-vrij-schrijven-en-correspondentie.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:700;">📄 ${t("Official DUO PDF (Vrij schrijven / Correspondentie) ↗", "Официальный PDF DUO (Vrij schrijven / Correspondentie) ↗")}</a>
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
              <a href="https://duo.nl/zakelijk/images/beoordelingsmodel-schrijven-a2-formulieren.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:700;">📄 ${t("Official DUO PDF (Formulier) ↗", "Официальный PDF DUO (Formulier) ↗")}</a>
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

  function renderSyncModal() {
    if (ui.modal !== "sync") return "";
    const exportObj = { showRu: state.showRu, history: state.history, drillSolved: state.drillSolved, drillPicks: state.drillPicks };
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
            <button class="btn btn-outline btn-sm" style="align-self:flex-start;" data-action="copy-sync">${t("📋 Copy code", "📋 Скопировать код")}</button>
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
    app.innerHTML = html + footerHtml + renderSyncModal();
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
    }
  });

  function answerChanged(task) {
    const s = ui.session;
    s.revisions[task.id] = (s.revisions[task.id] || 0) + 1;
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
    if (!ui.session || ui.view !== "exam") return;
    const el = e.target;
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
    if (!ui.session || ui.view !== "exam") return;
    const el = e.target;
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
      stopTimer();
      window.SchrijvenAudio.stop();
      ui.view = btn.dataset.view;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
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
        if (parsed.showRu !== undefined) state.showRu = !!parsed.showRu;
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
      startExam(btn.dataset.exam);
    } else if (act === "print-exam") {
      printBooklet(btn.dataset.exam);
    } else if (act === "exit-exam") {
      saveDraft();
      leaveExam();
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
      ui.session.evals[task.id] ??= window.SchrijvenEvaluator.evaluateOffline(task, ui.session.answers[task.id], getLang());
      saveDraft();
      ui.aiError = "";
      render();
    } else if (act === "set-rubric") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      const ev = ui.session.evals[task.id];
      if (!ev || !hasAnswer(ui.session.answers[task.id])) return;
      const key = btn.dataset.key;
      const val = Number(btn.dataset.val);
      const nextRaw = { ...(ev.scores || {}), [key]: val };
      const recomputed = window.SchrijvenEvaluator.computeRubricTotal(task.type, nextRaw);
      ui.session.evals[task.id] = {
        ...ev,
        ...recomputed,
        source: ev.source === "ai" ? "ai" : (recomputed.graded ? "self" : "offline")
      };
      saveDraft();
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
      let apiCalled = false;
      try {
        const turnstileToken = await getTurnstileToken();
        if (!isCurrent()) return;
        apiCalled = true;
        const res = await window.SchrijvenEvaluator.evaluateWithServerAi({
          task,
          answer: ans,
          imageDataUrl: ans.photoDataUrl || "",
          lang: getLang(),
          turnstileToken
        });
        if (typeof res.remaining === "number") ui.aiRemaining = res.remaining;
        if (typeof res.limit === "number") ui.aiLimit = res.limit;
        if (isCurrent()) {
          session.evals[task.id] = res;
          saveDraft();
        }
        if (typeof window.ihTrack === "function") {
          window.ihTrack("ai_grade_submit", {
            exam_type: "schrijven",
            task_id: task.id,
            task_type: task.type,
            has_photo: !!ans.photoDataUrl,
            status: "ok",
            lang: getLang()
          });
        }
      } catch (err) {
        if (isCurrent() && session.exam.tasks[session.index] === task) ui.aiError = err.message || String(err);
        if (typeof err.remaining === "number") ui.aiRemaining = err.remaining;
        if (apiCalled && typeof window.ihTrack === "function") {
          window.ihTrack("ai_grade_submit", {
            exam_type: "schrijven",
            task_id: task.id,
            task_type: task.type,
            has_photo: !!ans.photoDataUrl,
            status: "api_error",
            lang: getLang()
          });
        }
      } finally {
        if (ui.session === session) {
          ui.aiLoading = false;
          render();
        }
      }
    } else if (act === "finish-exam") {
      finishExam(false);
    } else if (act === "speak-text") {
      window.SchrijvenAudio.speak(btn.dataset.text || "");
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

  function readInitExam() {
    const hashRaw = (window.location.hash || "").replace(/^#/, "");
    const fromHash = Number(new URLSearchParams(hashRaw).get("exam"));
    if (fromHash && window.SCHRIJVEN_EXAMS.some((e) => e.id === fromHash)) return fromHash;
    const fromSearch = Number(new URLSearchParams(window.location.search).get("exam"));
    return fromSearch && window.SCHRIJVEN_EXAMS.some((e) => e.id === fromSearch) ? fromSearch : 0;
  }
  const initExamParam = readInitExam();
  if (initExamParam) {
    if (window.location.search) {
      try { history.replaceState(null, "", window.location.pathname + "#exam=" + initExamParam); } catch (e) {}
    }
    startExam(initExamParam);
  } else {
    render();
  }
})();
