// Schrijven A2 Examentrainer — Full DUO A2 Simulator, Offline & AI Rubric Grader, Print Booklet
(function () {
  const STORAGE_KEY = "schrijven_a2_trainer_v1";
  const DRAFT_KEY = "schrijven_a2_draft_v1";

  function getLang() {
    try {
      return localStorage.getItem("ih_lang") === "ru" ? "ru" : "en";
    } catch (e) {
      return "en";
    }
  }

  function setLang(lang) {
    const next = lang === "ru" ? "ru" : "en";
    try { localStorage.setItem("ih_lang", next); } catch (e) {}
    document.documentElement.lang = next;
    if (ui.session) {
      for (const task of ui.session.exam.tasks) {
        const ev = ui.session.evals[task.id];
        if (ev && ev.source === "offline") {
          const fresh = window.SchrijvenEvaluator.evaluateOffline(task, ui.session.answers[task.id], next);
          ui.session.evals[task.id] = {
            ...fresh,
            scores: ev.scores,
            total: ev.total,
            max: ev.max,
            zeroedByPreconditie: ev.zeroedByPreconditie
          };
        }
      }
    }
    if (ui.results && Array.isArray(ui.results.taskSummaries)) {
      for (const ts of ui.results.taskSummaries) {
        if (ts.eval && ts.eval.source === "offline") {
          const fresh = window.SchrijvenEvaluator.evaluateOffline(ts.task, ts.answer, next);
          ts.eval = {
            ...fresh,
            scores: ts.eval.scores,
            total: ts.eval.total,
            max: ts.eval.max,
            zeroedByPreconditie: ts.eval.zeroedByPreconditie
          };
        }
      }
    }
    render();
  }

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

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      return d && d.examId && d.answers ? d : null;
    } catch (e) { return null; }
  }

  function saveDraft() {
    if (!ui.session) return;
    try {
      const strippedAnswers = {};
      for (const [k, v] of Object.entries(ui.session.answers)) {
        strippedAnswers[k] = { ...v, photoDataUrl: "" }; // keep localStorage compact
      }
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        examId: ui.session.exam.id,
        index: ui.session.index,
        answers: strippedAnswers,
        evals: ui.session.evals,
        remainingSec: ui.session.remainingSec,
        savedAt: Date.now()
      }));
    } catch (e) {}
  }

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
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
          drillPicks: p.drillPicks && typeof p.drillPicks === "object" ? p.drillPicks : {},
          aiProvider: p.aiProvider || "gemini",
          aiModel: p.aiModel || "",
          aiKey: p.aiKey || ""
        };
      }
    } catch (e) {}
    return {
      showRu: true,
      history: [],
      drillSolved: {},
      drillPicks: {},
      aiProvider: "gemini",
      aiModel: "",
      aiKey: ""
    };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  const ui = {
    view: "home", // home | exam | results | drills | phrases | guide
    modal: null,  // null | ai
    session: null,
    results: null,
    timerId: null,
    aiLoading: false,
    aiError: "",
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

  function startExam(examId, resumeDraft = null) {
    window.SchrijvenAudio.stop();
    stopTimer();
    const exam = getExamById(resumeDraft ? resumeDraft.examId : examId);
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
      showModel: {}, // { [taskId]: bool }
      startedAt: Date.now(),
      remainingSec: resumeDraft?.remainingSec > 30 ? resumeDraft.remainingSec : (exam.durationMin || 40) * 60
    };
    saveDraft();
    ui.view = "exam";
    ui.aiError = "";
    ui.copyFeedback = "";

    ui.timerId = setInterval(() => {
      if (!ui.session || ui.view !== "exam") { stopTimer(); return; }
      ui.session.remainingSec -= 1;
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
    stopTimer();
    const s = ui.session;
    // Auto-evaluate any ungraded tasks offline so final score is always complete
    let earned = 0;
    let maxTotal = 0;
    const taskSummaries = s.exam.tasks.map((task) => {
      let ev = s.evals[task.id];
      if (!ev) {
        ev = window.SchrijvenEvaluator.evaluateOffline(task, s.answers[task.id], getLang());
        s.evals[task.id] = ev;
      }
      earned += ev.total;
      maxTotal += ev.max;
      return { task, answer: s.answers[task.id], eval: ev };
    });

    const duo = window.SchrijvenEvaluator.pointsToDuoGrade(earned, maxTotal);
    const durationSec = Math.round((Date.now() - s.startedAt) / 1000);

    const record = {
      date: new Date().toISOString(),
      examId: s.exam.id,
      title: s.exam.title,
      earned,
      maxTotal,
      grade: duo.grade,
      percent: duo.percent,
      passed: duo.passed,
      durationSec,
      autoTimeout
    };
    state.history.unshift(record);
    if (state.history.length > 20) state.history = state.history.slice(0, 20);
    saveState();
    clearDraft();

    ui.results = { ...record, taskSummaries };
    ui.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function printBooklet(examId) {
    const exam = getExamById(examId);
    const container = document.getElementById("print-booklet");
    if (!container) return;

    const pagesHtml = [
      `<div class="print-page print-cover">
        <h2>Inburgeringsexamen — Oefenboekje Schrijven A2</h2>
        <p><strong>${esc(exam.title)}</strong></p>
        <p>Tijd: <strong>40 minuten</strong> • Aantal opdrachten: <strong>4</strong> • Geen woordenboek toegestaan.</p>
        <p>Op iedere bladzijde staat een opgave. Schrijf uw antwoorden met een <strong>blauwe pen</strong> in hele zinnen.</p>
        <br/><br/>
        <p><strong>Naam kandidaat:</strong> __________________________________________</p>
        <p><strong>Datum:</strong> ________________________</p>
      </div>`
    ];

    exam.tasks.forEach((tk, idx) => {
      const pics = tk.pictures ? `<div class="print-pics">${tk.pictures.map((k) => window.SCHRIJVEN_VISUALS.pics[k] ? window.SCHRIJVEN_VISUALS.pics[k]() : "").join("")}</div>` : "";
      const bullets = tk.bulletsNl ? `<ul>${tk.bulletsNl.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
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
        <div style="font-size:10pt; color:#444; margin-bottom:2mm;">Opdracht ${idx + 1} van 4 (${tk.maxPoints} punten)</div>
        <h3 style="margin:0 0 3mm;">${esc(tk.titleNl)}</h3>
        <p style="margin:0 0 3mm;">${esc(tk.contextNl)}</p>
        ${pics}
        ${bullets}
        <p style="margin:2mm 0;"><strong>${esc(tk.instructionNl)}</strong></p>
        ${body}
      </div>`);
    });

    container.innerHTML = pagesHtml.join("");
    window.print();
  }

  // ===== RENDERERS =====
  function renderLangSwitch() {
    const lang = getLang();
    return `
      <div class="lang-switch" role="group" aria-label="${esc(t("Interface language", "Язык интерфейса"))}">
        <button class="lang-btn ${lang === "en" ? "active" : ""}" type="button" data-action="set-ui-lang" data-lang="en">EN</button>
        <button class="lang-btn ${lang === "ru" ? "active" : ""}" type="button" data-action="set-ui-lang" data-lang="ru">RU</button>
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
              <a href="/">${t("Hub", "Главная")}</a>
              <a href="/knm/">KNM 2026</a>
              <a href="/guides/">${t("Guides", "Гайды")}</a>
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
    const aiReady = !!(state.aiKey && state.aiKey.trim());
    return `
      <header class="site-header">
        <div class="header-inner">
          <div class="brand" data-action="nav" data-view="home">
            <div class="brand-flag" aria-hidden="true">
              <span class="f-red"></span><span class="f-white"></span><span class="f-blue"></span>
            </div>
            <div>
              <div class="brand-title">Schrijven A2 Examentrainer</div>
              <div class="brand-sub">Inburgeringsexamen • DUO Beoordelingsmodel 2026</div>
            </div>
          </div>

          <nav class="nav-tabs" aria-label="${esc(t("Sections", "Разделы"))}">
            <button class="nav-tab ${ui.view === "home" || ui.view === "results" ? "active" : ""}" data-action="nav" data-view="home">${t(`Exams (${window.SCHRIJVEN_EXAMS.length})`, `Экзамены (${window.SCHRIJVEN_EXAMS.length})`)}</button>
            <button class="nav-tab ${ui.view === "drills" ? "active" : ""}" data-action="nav" data-view="drills">${t("A2 Drills", "База A2")}</button>
            <button class="nav-tab ${ui.view === "phrases" ? "active" : ""}" data-action="nav" data-view="phrases">${t("Phrases & Templates", "Фразы и шаблоны")}</button>
            <button class="nav-tab ${ui.view === "guide" ? "active" : ""}" data-action="nav" data-view="guide">${t("DUO Scoring", "Оценка DUO")}</button>
          </nav>

          <div class="header-tools">
            ${renderLangSwitch()}
            <button class="lang-pill" data-action="toggle-ru" role="switch" aria-checked="${state.showRu}" title="${esc(t("Show or hide English hints for tasks", "Показать или скрыть русский перевод заданий"))}">
              <span>${t("EN hints", "RU перевод")}</span>
              <span class="toggle-switch ${state.showRu ? "is-on" : ""}" aria-hidden="true"></span>
            </button>
            <button class="lang-pill" data-action="open-ai-modal" title="${esc(t("Configure optional AI grading (typed text & handwritten photos)", "Настроить опциональную AI-проверку (текст и фото рукописи)"))}">
              <span>🤖 AI: ${aiReady ? t("on ✓", "вкл ✓") : t("setup", "настроить")}</span>
            </button>
            <button class="lang-pill" data-action="open-sync-modal" title="${esc(t("Transfer progress to another device", "Перенести прогресс на другой компьютер"))}">
              ${t("⇄ Sync", "⇄ Перенос")}
            </button>
            <a class="lang-pill" href="/" title="${esc(t("Back to InburgeringHub home", "На главную InburgeringHub"))}">
              ${t("← Hub", "← Главная")}
            </a>
            <a class="lang-pill" href="/knm/" title="${esc(t("Go to KNM 2026 trainer", "Перейти к тренажёру KNM 2026"))}">
              KNM 2026
            </a>
          </div>
        </div>
      </header>
    `;
  }

  function renderHome() {
    const passedCount = state.history.filter((h) => h.passed).length;
    const bestGrade = state.history.length ? Math.max(...state.history.map((h) => h.grade)).toFixed(1) : "—";
    const drillsOk = Object.values(state.drillSolved).filter((x) => x === true).length;

    const examCards = window.SCHRIJVEN_EXAMS.map((ex) => {
      const last = state.history.find((h) => h.examId === ex.id);
      const badge = last
        ? `<span class="tag ${last.passed ? "tag-green" : "tag-red"}">${last.passed ? "GESLAAGD" : t("NEEDS WORK", "ПОДТЯНУТЬ")} • ${last.grade.toFixed(1)}</span>`
        : `<span class="tag tag-blue">${t("4 tasks • 40 min", "4 задания • 40 мин")}</span>`;
      const typesLine = ex.tasks.map((tk, i) => `${i + 1}. ${tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : "E-mail"}`).join(" • ");
      return `
        <div class="card">
          <div class="card-meta-row">
            ${badge}
            <span>${t("37 pts max", "37 б. макс.")}</span>
          </div>
          <div style="font-weight:700; font-size:1.02rem;">${esc(ex.title)}</div>
          <div style="font-size:0.84rem; color:var(--ink-2); flex:1;">${esc(pickHint(ex.subtitleEn, ex.subtitleRu))}</div>
          <div style="font-size:0.75rem; color:var(--ink-3);">${esc(typesLine)}</div>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" style="flex:1;" data-action="start-exam" data-exam="${ex.id}">${t("▶ Start exam", "▶ Начать экзамен")}</button>
            <button class="btn btn-outline btn-sm" data-action="print-exam" data-exam="${ex.id}" title="${esc(t("Print an A4 paper booklet to practice with a blue pen", "Распечатать бумажный буклет A4 для письма синей ручкой"))}">${t("🖨 Print A4", "🖨 Бланк")}</button>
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
    const historyHtml = state.history.length ? `
      <div class="section-head">
        <h2>${t("Your practice exam history", "История ваших пробных экзаменов")}</h2>
        <span class="sub">${t("DUO pass threshold: ≥ 6.0 out of 10", "Проходной балл DUO: ≥ 6,0 из 10")}</span>
      </div>
      <div class="card" style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
          <thead>
            <tr style="text-align:left; border-bottom:2px solid var(--line); color:var(--ink-2);">
              <th style="padding:0.45rem;">${t("Date", "Дата")}</th>
              <th style="padding:0.45rem;">${t("Exam", "Вариант")}</th>
              <th style="padding:0.45rem;">${t("DUO Points", "Баллы DUO")}</th>
              <th style="padding:0.45rem;">${t("Grade", "Оценка")}</th>
              <th style="padding:0.45rem;">${t("Result", "Итог")}</th>
            </tr>
          </thead>
          <tbody>
            ${state.history.slice(0, 8).map((h) => `
              <tr style="border-bottom:1px solid var(--line);">
                <td style="padding:0.45rem;">${new Date(h.date).toLocaleDateString(dateLocale)}</td>
                <td style="padding:0.45rem; font-weight:600;">${esc(h.title)}</td>
                <td style="padding:0.45rem;">${h.earned}/${h.maxTotal} (${h.percent}%)</td>
                <td style="padding:0.45rem; font-weight:700;">${h.grade.toFixed(1)} / 10</td>
                <td style="padding:0.45rem;"><span class="tag ${h.passed ? "tag-green" : "tag-red"}">${h.passed ? "GESLAAGD ✓" : "NIET GESLAAGD"}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : "";

    const draft = loadDraft();
    const draftBannerHtml = draft ? `
      <div class="paper-notice" style="background:var(--sapphire-mist); border-color:var(--accent-border); border-left-color:var(--accent);">
        <div>
          <b>${t("You have a saved draft:", "У вас есть сохранённый черновик:")}</b> ${esc(getExamById(draft.examId).title)} (${t(`${formatTimer(draft.remainingSec)} left`, `осталось ${formatTimer(draft.remainingSec)}`)}).
          ${t("All typed answers are saved automatically.", "Все напечатанные тексты сохранены автоматически.")}
        </div>
        <div class="card-actions" style="margin-top:0;">
          <button class="btn btn-accent btn-sm" data-action="resume-draft">${t("▶ Resume", "▶ Продолжить")}</button>
          <button class="btn btn-outline btn-sm" data-action="discard-draft">${t("✕ Discard", "✕ Сбросить")}</button>
        </div>
      </div>
    ` : "";

    return `
      ${renderHeader()}
      <main class="container">
        ${draftBannerHtml}
        <section class="hero-card">
          <div>
            <div class="hero-badge">${t("Updated for DUO Schrijven A2 (2026) • Official 7 / 10 point rubric", "Актуально для DUO Schrijven A2 (2026) • Официальная система 7 / 10 баллов")}</div>
            <h1>${t("Inburgering Exam Trainer — Schrijven A2", "Тренажёр экзамена Inburgering — Schrijven A2")}</h1>
            <p>
              ${t(
                "An authentic model of the official DUO writing exam: <b>4 tasks in 40 minutes</b> (E-mail, <i>Wijkkrant</i> column, picture-based form, and a note), browser spellcheck disabled, printable A4 paper booklets, and grading strictly based on the <b>DUO Beoordelingsmodel</b> with a pass threshold of <b>6.0 / 10</b>.",
                "Точная модель официального экзамена DUO: <b>4 задания за 40 минут</b> (E-mail, колонка <i>Wijkkrant</i>, формуляр по картинкам и записка-поручение), отключённая автопроверка орфографии, распечатка бумажного бланка и оценка строго по <b>Beoordelingsmodel DUO</b> с порогом прохода <b>6,0 / 10</b>."
              )}
            </p>
            <div class="hero-actions">
              <button class="btn btn-accent" data-action="start-exam" data-exam="1">${t("▶ Start Proefexamen 1 (40 min)", "▶ Начать Proefexamen 1 (40 мин)")}</button>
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
              <div class="val">${bestGrade}</div>
              <div class="lbl">${t("Best grade (pass ≥ 6.0)", "Лучшая оценка (порог 6,0)")}</div>
            </div>
            <div class="stat-tile">
              <div class="val">${passedCount}</div>
              <div class="lbl">${t("Mock exams passed", "Сдано пробных экзаменов")}</div>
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
              '<b>Important about the real DUO Schrijven A2 exam:</b> it is taken <b>with a blue pen on paper</b> (no computer and <b>no dictionary</b>). Click <b>“🖨 Print A4”</b> on any exam to print an A4 booklet, write by hand in 40 minutes, and check a photo via AI or against the model answer!',
              '<b>Важно про реальный экзамен DUO Schrijven A2:</b> его сдают <b>синей ручкой на бумаге</b> (без компьютера и <b>без словаря</b>). Нажмите <b>«🖨 Бланк»</b> на любом варианте, чтобы распечатать лист А4, написать от руки за 40 минут и проверить фото через AI или по эталону!'
            )}
          </div>
        </div>

        <div class="section-head">
          <h2>${t(`${totalExams} complete practice exams (DUO format: 40 min / 4 tasks)`, `${totalExams} полных вариантов экзамена (формат DUO: 40 минут / 4 задания)`)}</h2>
          <span class="sub">${t("1 Formulier (7 pts) + 3 texts (10 pts each) = 37 points • Instant feedback after each task", "1 Formulier (7 б.) + 3 текста (по 10 б.) = 37 баллов • Проверка сразу после каждого задания")}</span>
        </div>
        <div class="cards-grid">${examCards}</div>

        <div class="section-head">
          <h2>${t("Official DUO practice PDF booklets (inburgeren.nl)", "Оригинальные официальные PDF-буклеты DUO (inburgeren.nl)")}</h2>
          <span class="sub">${t("Direct download links to public sample exams from Ministerie van SZW / DUO", "Прямые ссылки на скачивание открытых экзаменов от Ministerie van SZW / DUO")}</span>
        </div>
        <div class="card">
          <div style="font-size:0.88rem; color:var(--ink-2);">
            ${t(
              "Before your real exam, be sure to print and complete at least one of the three official DUO booklets with a blue pen (you can also grab extra free PDFs from Ad Appel):",
              "Перед самим экзаменом обязательно распечатайте и пройдите синей ручкой хотя бы один из трёх оригинальных буклетов DUO (плюс можно взять дополнительные бесплатные PDF у Ad Appel):"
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
    const passTask = (ev.total / ev.max) >= 0.65;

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
      const val = ev.scores[c.key] ?? 0;
      const btns = [];
      for (let p = 0; p <= c.max; p++) {
        const cls = p === val ? (p === 0 && c.key === "adequaatheid" ? "active zero" : "active") : "";
        btns.push(`<button class="rubric-pt-btn ${cls}" data-action="set-rubric" data-key="${c.key}" data-val="${p}">${p}</button>`);
      }
      return `
        <div class="rubric-cell">
          <div class="rubric-cell-head"><span>${c.label}</span><span>${val}/${c.max}</span></div>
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

    return `
      <div class="eval-box ${passTask ? "pass" : "fail"}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <div style="font-weight:800; font-size:0.98rem;">
            ${ev.source === "ai" ? t("🤖 DUO AI Examiner Score", "🤖 Оценка AI-экзаменатора DUO") : t("✓ Offline DUO Rubric Score", "✓ Офлайн-оценка по рубрике DUO")}:
            <span style="color:${passTask ? "var(--ok)" : "var(--err)"};">${ev.total} / ${ev.max} ${t("pts", "баллов")}</span>
          </div>
          <span class="tag ${passTask ? "tag-green" : "tag-red"}">${passTask ? t("Passing (≥ 65%)", "Проходит (≥ 65%)") : t("Needs improvement", "Нужна доработка")}</span>
        </div>

        ${ev.zeroedByPreconditie ? `<div class="check-item err">${t("<b>DUO Preconditie rule:</b> Adequaatheid = 0 → all other criteria are automatically zeroed!", "<b>Правило DUO Preconditie:</b> Adequaatheid = 0 → остальные критерии автоматически обнулены!")}</div>` : ""}
        <div style="font-size:0.88rem; color:var(--ink);">${esc(ev.summaryRu)}</div>

        <div>
          <div style="font-size:0.76rem; color:var(--ink-3); margin-bottom:0.35rem;">${t("Official DUO score table (you can adjust manually after comparing with the model answer):", "Официальная таблица баллов DUO (можно скорректировать вручную после сверки с эталоном):")}</div>
          <div class="rubric-grid">${rubricCells}</div>
        </div>

        ${transcribedHtml}
        ${aiBulletsHtml}
        ${checksHtml}
        ${correctionsHtml}

        <div class="model-box">
          <div class="model-box-head">
            <span style="font-weight:700; color:var(--accent);">${t("Model A2 answer (100% reference example)", "Эталонный ответ уровня A2 (пример на 100%)")}</span>
            <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="${esc(task.modelAnswerNl)}">${t("🔊 Listen NL", "🔊 Слушать NL")}</button>
          </div>
          <div style="white-space:pre-line; font-weight:500;">${esc(task.modelAnswerNl)}</div>
          ${state.showRu ? `<div style="margin-top:0.5rem; padding-top:0.45rem; border-top:1px dashed var(--line-strong); color:var(--ink-2); font-size:0.83rem; white-space:pre-line;">${esc(pickHint(task.modelAnswerEn, task.modelAnswerRu))}</div>` : ""}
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
      const cls = [
        "step-pill",
        idx === s.index ? "current" : "",
        te ? ((te.total / te.max) >= 0.65 ? "graded-ok" : "graded-err") : ""
      ].join(" ");
      const typeLabel = tk.type === "form" ? "Formulier" : tk.type === "wijkkrant" ? "Wijkkrant" : tk.type === "note" ? "Briefje" : "E-mail";
      return `
        <button class="${cls}" data-action="jump-task" data-idx="${idx}">
          <div>
            <div class="step-pill-title">Opdracht ${idx + 1}</div>
            <div class="step-pill-sub">${typeLabel} • ${t(`max ${tk.maxPoints} pts`, `макс. ${tk.maxPoints} б.`)}</div>
          </div>
          ${te ? `<span class="tag ${(te.total / te.max) >= 0.65 ? "tag-green" : "tag-red"}">${te.total}/${te.max}</span>` : `<span style="font-size:0.75rem; color:var(--ink-3);">—</span>`}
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
              placeholder="${esc(t("Schrijf hier uw e-mail in hele zinnen (browser spellcheck disabled like on the exam)...", "Schrijf hier uw e-mail in hele zinnen (автопроверка браузера отключена как на экзамене)..."))}"
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
            <div class="duo-fixed-line">${esc(task.emailMeta.closing)}</div>
            <div class="sig-row">
              <input type="text" class="write-input" data-sig-input="1" value="${esc(ans.signature)}"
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
              placeholder="Schrijf hier drie hele zinnen over de plaatjes..."
              spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(ans.text)}</textarea>
            <div class="duo-fixed-line">${esc(task.noteMeta.closing)}</div>
            <div class="sig-row">
              <input type="text" class="write-input" data-sig-input="1" value="${esc(ans.signature)}"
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
          <b>${t("Handwritten sheet photo uploaded", "Фото рукописного листа загружено")}</b>
          <div style="color:var(--ink-3);">${t("Click “🤖 Check with AI” to transcribe handwriting and grade by DUO rubric.", "Нажмите «🤖 Проверить через AI», чтобы распознать почерк и оценить по DUO.")}</div>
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
            <button class="btn btn-outline btn-sm" data-action="open-ai-modal">🤖 AI</button>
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
              <button class="btn btn-accent btn-sm" data-action="check-offline">${t("✓ Check task (DUO)", "✓ Проверить задание (DUO)")}</button>
              <button class="btn btn-primary btn-sm" data-action="check-ai" ${ui.aiLoading ? "disabled" : ""}>
                ${ui.aiLoading ? t("⏳ Checking via AI...", "⏳ Проверяю через AI...") : t("🤖 Check with AI", "🤖 Проверить через AI")}
              </button>
              <button class="btn btn-outline btn-sm" data-action="copy-ai-prompt">📋 ${ui.copyFeedback || t("Copy for AI", "Скопировать для AI")}</button>
              <label class="photo-upload-label" title="${esc(t("Take a photo of your handwritten sheet for AI checking", "Сфотографируйте написанный ручкой лист для проверки через AI"))}">
                ${t("📷 Photo of sheet", "📷 Фото рукописи")}
                <input type="file" accept="image/*" capture="environment" data-photo-input="1" style="display:none;" />
              </label>
            </div>

            ${ui.aiError ? `<div class="check-item err">${esc(ui.aiError)}</div>` : ""}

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
    return `
      ${renderHeader()}
      <main class="container">
        <section class="result-banner ${r.passed ? "passed" : "failed"}">
          <div>
            <div style="font-size:0.85rem; margin-bottom:0.25rem;">${esc(r.title)} ${r.autoTimeout ? t("• Time is up", "• Время вышло") : ""}</div>
            <h1 style="margin:0 0 0.35rem;">${r.passed ? t("🎉 GESLAAGD! Exam passed", "🎉 GESLAAGD! Экзамен пройден") : t("NIET GESLAAGD — More practice needed", "NIET GESLAAGD — Нужна ещё практика")}</h1>
            <div style="font-size:0.92rem;">
              ${t(
                `Scored <b>${r.earned} of ${r.maxTotal} points</b> (${r.percent}%) • DUO pass: <b>≥ 6.0</b> • Time: <b>${formatTimer(r.durationSec)}</b>`,
                `Набрано <b>${r.earned} из ${r.maxTotal} баллов</b> (${r.percent}%) • Порог DUO: <b>≥ 6,0</b> • Время: <b>${formatTimer(r.durationSec)}</b>`
              )}
            </div>
          </div>
          <div style="text-align:right;">
            <div class="big-grade">${r.grade.toFixed(1)}</div>
            <div style="font-size:0.9rem; font-weight:700;">${t("out of 10 (DUO scale)", "из 10 (шкала DUO)")}</div>
          </div>
        </section>

        <div class="card-actions" style="margin-bottom:1.5rem;">
          <button class="btn btn-primary" data-action="nav" data-view="home">${t("← All exams", "← Ко всем экзаменам")}</button>
          <button class="btn btn-outline" data-action="start-exam" data-exam="${r.examId}">${t("🔁 Retake this exam", "🔁 Пройти этот вариант заново")}</button>
          <button class="btn btn-outline" data-action="print-exam" data-exam="${r.examId}">${t("🖨 Print A4 booklet", "🖨 Распечатать бланк A4")}</button>
        </div>

        <div class="cards-grid">
          ${r.taskSummaries.map((ts, i) => {
            const ok = (ts.eval.total / ts.eval.max) >= 0.65;
            return `
              <div class="card" style="border-left:4px solid ${ok ? "var(--ok)" : "var(--err)"};">
                <div class="card-meta-row">
                  <span class="tag ${ok ? "tag-green" : "tag-red"}">Opdracht ${i + 1}: ${ts.eval.total}/${ts.eval.max}</span>
                  <span>${ts.eval.source === "ai" ? "🤖 AI" : t("Offline", "Офлайн")}</span>
                </div>
                <div style="font-weight:700;">${esc(ts.task.titleNl)}</div>
                <div style="font-size:0.84rem; color:var(--ink-2);">${esc(ts.eval.summaryRu)}</div>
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
          <span class="sub">${t("Memorize 10–15 of these building blocks — they reliably earn Woordgebruik and Coherentie points", "Запомните 10–15 этих кирпичиков — они гарантированно дают баллы за Woordgebruik и Coherentie")}</span>
        </div>
        <div class="cards-grid">${groupsHtml}</div>
      </main>
    `;
  }

  function renderGuide() {
    return `
      ${renderHeader()}
      <main class="container">
        <div class="section-head" style="margin-top:0;">
          <h2>${t("Official DUO Scoring System — Beoordelingsmodel Schrijven A2 (2026)", "Официальная система оценки DUO — Beoordelingsmodel Schrijven A2 (2026)")}</h2>
          <span class="sub">${t("Based on official DUO / Cito sample exam booklets and grading criteria", "По материалам официальных экзаменационных буклетов и критериев DUO / Cito")}</span>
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
              <li>${t("<b>Adequaatheid (0–3):</b> all required points covered and message is clear", "<b>Adequaatheid (0–3):</b> выполнены все пункты и текст понятен")}</li>
              <li>${t("<b>Grammatica (0–2):</b> A2 word order (verb in 2nd position), basic verbs", "<b>Grammatica (0–2):</b> порядок слов A2 (глагол на 2-м месте), базовые глаголы")}</li>
              <li>${t("<b>Spelling &amp; interpunctie (0–2):</b> basic spelling, capital letters, periods", "<b>Spelling &amp; interpunctie (0–2):</b> базовая орфография, заглавные буквы, точки")}</li>
              <li>${t("<b>Woordgebruik (0–2):</b> appropriate A2 vocabulary and register", "<b>Woordgebruik (0–2):</b> уместные слова A2 и тон")}</li>
              <li>${t("<b>Coherentie (0–1):</b> linking words (<i>en, maar, want, dus, omdat</i>), signature", "<b>Coherentie (0–1):</b> связки (<i>en, maar, want, dus, omdat</i>), подпись")}</li>
            </ul>
          </div>

          <div class="card">
            <span class="tag tag-green" style="align-self:flex-start;">${t("Form (Formulier)", "Формуляр (Formulier)")}</span>
            <h3 style="margin:0;">${t("Maximum 7 points", "Максимум 7 баллов")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>Adequaatheid (0–3):</b> all fields and picture items completed accurately", "<b>Adequaatheid (0–3):</b> все поля и картинки заполнены правильно")}</li>
              <li>${t("<b>Spelling (0–2):</b> valid data, postcode <code>1234 AB</code>, dates", "<b>Spelling (0–2):</b> корректные данные, postcode <code>1234 AB</code>, даты")}</li>
              <li>${t("<b>Woordgebruik (0–2):</b> accurate words describing the pictures/reason", "<b>Woordgebruik (0–2):</b> точные слова для описания картинок/причины")}</li>
              <li>${t("<i>Grammar and coherence are not graded separately on forms!</i>", "<i>Грамматика и связность в формулярах отдельно не оцениваются!</i>")}</li>
            </ul>
          </div>

          <div class="card">
            <span class="tag tag-blue" style="align-self:flex-start;">${t("Exam rules", "Регламент экзамена")}</span>
            <h3 style="margin:0;">${t("How exam day works", "Как проходит день экзамена")}</h3>
            <ul style="margin:0; padding-left:1.15rem; font-size:0.88rem; color:var(--ink-2);">
              <li>${t("<b>40 minutes</b> for <b>4 tasks</b> (~10 minutes per task).", "<b>40 минут</b> на <b>4 задания</b> (по ~10 минут на каждое).")}</li>
              <li>${t("Taken <b>with a blue pen on paper</b> (booklet provided at the exam center).", "Пишут <b>синей ручкой на бумаге</b> (буклет выдают на месте).")}</li>
              <li>${t("<b>No dictionary allowed at A2</b> (dictionaries are only permitted at B1/B2).", "<b>Словарь на A2 запрещён</b> (разрешён только на B1/B2).")}</li>
              <li>${t("Passing grade: <b>6.0 out of 10</b> (~65% of maximum points).", "Проходная оценка: <b>6,0 из 10</b> (~65% от максимума баллов).")}</li>
              <li>${t("If you make a mistake on paper, neatly cross it out with a single line and write next to it.", "Если ошиблись на бумаге — аккуратно зачеркните одной линией и напишите рядом.")}</li>
            </ul>
          </div>
        </div>
      </main>
    `;
  }

  function renderAiModal() {
    if (ui.modal !== "ai") return "";
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card">
          <div class="modal-head">
            <h3>${t("🤖 AI Examiner Settings (optional)", "🤖 Настройки AI-экзаменатора (опционально)")}</h3>
            <button class="btn btn-outline btn-sm" data-action="close-modal">✕</button>
          </div>
          <p style="font-size:0.86rem; color:var(--ink-2); margin-top:0;">
            ${t(
              'The trainer works 100% free without an API key (offline rubric check + “Copy for AI” button). However, if you add your own <b>Google Gemini</b> (free tier available in Google AI Studio) or <b>OpenAI</b> API key, the site can directly grade both typed answers and <b>photos of handwritten sheets</b> using the DUO rubric. Your key is stored <b>only in your browser’s localStorage</b>.',
              'Тренажёр работает полностью бесплатно и без ключа (офлайн-оценка + кнопка «Скопировать для AI»). Но если указать свой личный API-ключ <b>Google Gemini</b> (есть бесплатный tier в Google AI Studio) или <b>OpenAI</b>, сайт сможет сам проверять и напечатанный текст, и <b>фото рукописного листа</b> строго по таблице DUO. Ключ хранится <b>только в localStorage вашего браузера</b>.'
            )}
          </p>
          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <div>
              <label class="duo-form-label" for="ai-provider">${t("AI Provider", "Провайдер AI")}</label>
              <select id="ai-provider" class="write-input" style="margin-top:0.25rem;">
                <option value="gemini" ${state.aiProvider === "gemini" ? "selected" : ""}>${t("Google Gemini (gemini-2.5-flash — text + photo)", "Google Gemini (gemini-2.5-flash — текст + фото)")}</option>
                <option value="openai" ${state.aiProvider === "openai" ? "selected" : ""}>${t("OpenAI (gpt-4o-mini — text + photo)", "OpenAI (gpt-4o-mini — текст + фото)")}</option>
              </select>
            </div>
            <div>
              <label class="duo-form-label" for="ai-key">${t("Your API key", "Ваш API-ключ")}</label>
              <input id="ai-key" type="password" class="write-input" style="margin-top:0.25rem;" value="${esc(state.aiKey)}" placeholder="${esc(t("AIza... or sk-...", "AIza... или sk-..."))}" autocomplete="off" />
            </div>
            <div class="card-actions" style="justify-content:flex-end;">
              <button class="btn btn-outline btn-sm" data-action="clear-ai-key">${t("Remove key", "Удалить ключ")}</button>
              <button class="btn btn-accent btn-sm" data-action="save-ai-key">${t("Save in browser", "Сохранить в браузере")}</button>
            </div>
          </div>
        </div>
      </div>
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
              "Copy the code below and paste it on another computer or phone. For security, your personal AI API key is <b>not included</b> in the export code.",
              "Скопируйте код ниже и вставьте его на другом компьютере или телефоне. Ваш личный API-ключ AI в код переноса <b>не включается</b> ради безопасности."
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
    let html = "";
    if (ui.view === "home") html = renderHome();
    else if (ui.view === "exam") html = renderExam();
    else if (ui.view === "results") html = renderResults();
    else if (ui.view === "drills") html = renderDrills();
    else if (ui.view === "phrases") html = renderPhrases();
    else if (ui.view === "guide") html = renderGuide();
    const footerHtml = ui.view !== "exam" ? renderFooter() : "";
    app.innerHTML = html + footerHtml + renderAiModal() + renderSyncModal();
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

  // ===== EVENT DELEGATION =====
  document.addEventListener("input", (e) => {
    if (!ui.session || ui.view !== "exam") return;
    const task = ui.session.exam.tasks[ui.session.index];
    const ans = ui.session.answers[task.id];
    const el = e.target;
    if (el.dataset.mainText) {
      ans.text = el.value;
      updateLiveCounterDom();
      saveDraft();
    } else if (el.dataset.sigInput) {
      ans.signature = el.value;
      saveDraft();
    } else if (el.dataset.formField) {
      ans.fields[el.dataset.formField] = el.value;
      updateLiveCounterDom();
      saveDraft();
    }
  });

  document.addEventListener("change", (e) => {
    if (!ui.session || ui.view !== "exam") return;
    const task = ui.session.exam.tasks[ui.session.index];
    const ans = ui.session.answers[task.id];
    const el = e.target;
    if (el.type === "radio" && el.dataset.formField) {
      ans.fields[el.dataset.formField] = el.value;
      render();
    } else if (el.dataset.photoInput && el.files && el.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        ans.photoDataUrl = String(reader.result || "");
        render();
      };
      reader.readAsDataURL(el.files[0]);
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
      setLang(btn.dataset.lang);
    } else if (act === "toggle-ru") {
      state.showRu = !state.showRu;
      saveState();
      render();
    } else if (act === "open-ai-modal") {
      ui.modal = "ai";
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
    } else if (act === "resume-draft") {
      const d = loadDraft();
      if (d) startExam(d.examId, d);
    } else if (act === "discard-draft") {
      clearDraft();
      render();
    } else if (act === "close-modal") {
      ui.modal = null;
      render();
    } else if (act === "save-ai-key") {
      const prov = document.getElementById("ai-provider")?.value || "gemini";
      const key = document.getElementById("ai-key")?.value || "";
      state.aiProvider = prov;
      state.aiKey = key.trim();
      saveState();
      ui.modal = null;
      ui.aiError = "";
      render();
    } else if (act === "clear-ai-key") {
      state.aiKey = "";
      saveState();
      ui.modal = null;
      render();
    } else if (act === "start-exam") {
      startExam(btn.dataset.exam);
    } else if (act === "print-exam") {
      printBooklet(btn.dataset.exam);
    } else if (act === "exit-exam") {
      stopTimer();
      window.SchrijvenAudio.stop();
      ui.view = "home";
      render();
    } else if (act === "jump-task") {
      if (!ui.session) return;
      ui.session.index = Number(btn.dataset.idx);
      ui.aiError = "";
      ui.copyFeedback = "";
      render();
    } else if (act === "prev-task") {
      if (ui.session && ui.session.index > 0) {
        ui.session.index -= 1;
        ui.aiError = "";
        ui.copyFeedback = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (act === "next-task") {
      if (ui.session && ui.session.index < 3) {
        ui.session.index += 1;
        ui.aiError = "";
        ui.copyFeedback = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (act === "clear-photo") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      ui.session.answers[task.id].photoDataUrl = "";
      render();
    } else if (act === "check-offline") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      ui.session.evals[task.id] = window.SchrijvenEvaluator.evaluateOffline(task, ui.session.answers[task.id], getLang());
      saveDraft();
      ui.aiError = "";
      render();
    } else if (act === "set-rubric") {
      if (!ui.session) return;
      const task = ui.session.exam.tasks[ui.session.index];
      const ev = ui.session.evals[task.id];
      if (!ev) return;
      const key = btn.dataset.key;
      const val = Number(btn.dataset.val);
      const nextRaw = { ...ev.scores, [key]: val };
      const recomputed = window.SchrijvenEvaluator.computeRubricTotal(task.type, nextRaw);
      ui.session.evals[task.id] = { ...ev, ...recomputed };
      saveDraft();
      render();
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
      if (!ui.session) return;
      if (!state.aiKey) {
        ui.modal = "ai";
        render();
        return;
      }
      const task = ui.session.exam.tasks[ui.session.index];
      const ans = ui.session.answers[task.id];
      ui.aiLoading = true;
      ui.aiError = "";
      render();
      try {
        const res = await window.SchrijvenEvaluator.evaluateWithAi({
          provider: state.aiProvider,
          apiKey: state.aiKey,
          model: state.aiModel,
          task,
          answer: ans,
          imageDataUrl: ans.photoDataUrl || "",
          lang: getLang()
        });
        ui.session.evals[task.id] = res;
      } catch (err) {
        ui.aiError = t("AI check error: ", "Ошибка AI-проверки: ") + (err.message || String(err));
      } finally {
        ui.aiLoading = false;
        render();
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

  render();
})();
