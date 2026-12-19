// Dutch (nl-NL) Web Speech API pronunciation helper for Schrijven A2 phrases & task prompts
window.SchrijvenAudio = (function () {
  let nlVoice = null;
  let speaking = false;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    nlVoice =
      voices.find((v) => v.lang === "nl-NL" && /google|microsoft|colette|fenna|maarten|claire|xander/i.test(v.name)) ||
      voices.find((v) => v.lang === "nl-NL") ||
      voices.find((v) => /^nl/i.test(v.lang)) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function stop() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speaking = false;
  }

  function speak(text, opts) {
    if (!text) return { ok: false, reason: "empty" };
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      return { ok: false, reason: "unsupported" };
    }
    stop();
    loadVoices();
    const voices = window.speechSynthesis.getVoices() || [];
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "nl-NL";
    if (nlVoice) u.voice = nlVoice;
    u.rate = 0.92;
    u.onstart = () => { speaking = true; };
    u.onend = () => { speaking = false; };
    u.onerror = (ev) => {
      speaking = false;
      const errCode = ev && ev.error ? String(ev.error) : "unknown";
      if (errCode === "canceled" || errCode === "interrupted") return;
      if (opts && typeof opts.onError === "function") opts.onError(errCode);
    };
    try {
      window.speechSynthesis.speak(u);
    } catch (e) {
      speaking = false;
      return { ok: false, reason: "unsupported" };
    }
    return { ok: true, hasNlVoice: !!nlVoice, voicesLoaded: voices.length > 0 };
  }

  return { speak, stop, isSpeaking: () => speaking, hasDutchVoice: () => { loadVoices(); return !!nlVoice; } };
})();
