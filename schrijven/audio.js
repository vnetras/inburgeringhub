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

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    stop();
    loadVoices();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "nl-NL";
    if (nlVoice) u.voice = nlVoice;
    u.rate = 0.92;
    u.onstart = () => { speaking = true; };
    u.onend = () => { speaking = false; };
    u.onerror = () => { speaking = false; };
    window.speechSynthesis.speak(u);
  }

  return { speak, stop, isSpeaking: () => speaking };
})();
