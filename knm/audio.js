// Dutch nl-NL Web Speech API TTS Engine (simulates DUO KNM test center headphones)
window.KNMAudio = (function () {
  let selectedVoice = null;
  let rate = 0.92;
  let isSpeaking = false;
  let onStateChange = null;

  function pickDutchVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const nlVoices = voices.filter((v) =>
      (v.lang || "").toLowerCase().startsWith("nl")
    );
    if (!nlVoices.length) return null;
    // Prefer natural nl-NL voices (Microsoft Fenna/Maarten, Google Nederlands, Apple Ellen/Xander)
    const preferred = [
      /fenna/i,
      /maarten/i,
      /google nederlands/i,
      /ellen/i,
      /xander/i,
      /nl-nl/i,
    ];
    for (const rx of preferred) {
      const match = nlVoices.find((v) => rx.test(v.name) || rx.test(v.lang));
      if (match) return match;
    }
    return nlVoices[0];
  }

  function initVoices() {
    selectedVoice = pickDutchVoice();
  }

  if ("speechSynthesis" in window) {
    initVoices();
    window.speechSynthesis.onvoiceschanged = initVoices;
  }

  function setSpeaking(flag) {
    isSpeaking = flag;
    if (typeof onStateChange === "function") onStateChange(flag);
  }

  function stop() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    stop();
    if (!selectedVoice) initVoices();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "nl-NL";
    if (selectedVoice) u.voice = selectedVoice;
    u.rate = rate;
    u.pitch = 1.0;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  }

  function speakQuestion(q, includeOptions) {
    if (!q) return;
    const parts = [];
    if (q.contextNl) parts.push(q.contextNl);
    parts.push(q.questionNl);
    if (includeOptions && Array.isArray(q.options)) {
      const letters = ["Antwoord A.", "Antwoord B.", "Antwoord C."];
      q.options.forEach((opt, idx) => {
        parts.push(`${letters[idx] || ""} ${opt.nl}`);
      });
    }
    speak(parts.join(" ... "));
  }

  function setRate(r) {
    rate = r;
  }

  function getRate() {
    return rate;
  }

  function getStatus() {
    return {
      supported: "speechSynthesis" in window,
      hasDutchVoice: !!selectedVoice,
      voiceName: selectedVoice ? selectedVoice.name : null,
      speaking: isSpeaking,
    };
  }

  function subscribe(fn) {
    onStateChange = fn;
  }

  return {
    speak,
    speakQuestion,
    stop,
    setRate,
    getRate,
    getStatus,
    subscribe,
  };
})();
