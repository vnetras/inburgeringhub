// Neutral, 100% text-free minimalist SVG scene illustrations for KNM exam cards (zero spoiler hints)
window.KNMVisuals = (function () {
  function wrap(inner, bg = "#edf2fa") {
    return `<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Situatie illustratie">
      <rect width="360" height="180" rx="12" fill="${bg}"/>
      ${inner}
    </svg>`;
  }

  const scenes = {
    // Theme 1: Office desk / payslip & briefcase (pure graphics, no text)
    werk_loonstrook: () => wrap(`
      <rect x="44" y="132" width="272" height="12" rx="6" fill="#cbd5e1"/>
      <rect x="74" y="42" width="124" height="90" rx="8" fill="#ffffff" stroke="#b6c8db" stroke-width="2"/>
      <rect x="74" y="42" width="124" height="20" rx="8" fill="#1a365d"/>
      <line x1="90" y1="78" x2="182" y2="78" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
      <line x1="90" y1="96" x2="164" y2="96" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>
      <line x1="90" y1="114" x2="174" y2="114" stroke="#3182ce" stroke-width="6" stroke-linecap="round"/>
      <rect x="220" y="64" width="76" height="68" rx="10" fill="#1a365d"/>
      <path d="M244 64 V54 C244 50 248 48 258 48 C268 48 272 50 272 54 V64" fill="none" stroke="#1a365d" stroke-width="5" stroke-linecap="round"/>
      <rect x="220" y="92" width="76" height="8" fill="#2c5282"/>
      <rect x="252" y="88" width="12" height="16" rx="3" fill="#d97706"/>
    `),

    // Theme 1: Workplace & document (pure graphics, no text)
    werk_contract: () => wrap(`
      <rect x="64" y="28" width="136" height="124" rx="8" fill="#ffffff" stroke="#b6c8db" stroke-width="2"/>
      <rect x="64" y="28" width="136" height="22" rx="8" fill="#2c5282"/>
      <line x1="82" y1="68" x2="182" y2="68" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
      <line x1="82" y1="84" x2="168" y2="84" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
      <line x1="82" y1="100" x2="176" y2="100" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
      <path d="M84 132 Q102 120 118 132 T154 130" fill="none" stroke="#1a365d" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="258" cy="72" r="24" fill="#1a365d"/>
      <circle cx="258" cy="65" r="9" fill="#f3c6a5"/>
      <path d="M240 88 C240 75, 276 75, 276 88" fill="#f3c6a5"/>
      <rect x="228" y="108" width="60" height="40" rx="8" fill="#d97706" opacity="0.9"/>
      <circle cx="258" cy="128" r="10" fill="#ffffff" opacity="0.9"/>
    `),

    // Theme 2: Two people in conversation (pure graphics, no text)
    normen_samen: () => wrap(`
      <circle cx="116" cy="96" r="32" fill="#1a365d"/>
      <circle cx="116" cy="86" r="12" fill="#f3c6a5"/>
      <path d="M94 118 C94 102, 138 102, 138 118" fill="#f3c6a5"/>
      <circle cx="244" cy="96" r="32" fill="#3182ce"/>
      <circle cx="244" cy="86" r="12" fill="#d99b6c"/>
      <path d="M222 118 C222 102, 266 102, 266 118" fill="#d99b6c"/>
      <rect x="148" y="34" width="64" height="34" rx="14" fill="#ffffff" stroke="#3182ce" stroke-width="2"/>
      <circle cx="168" cy="51" r="3.5" fill="#1a365d"/>
      <circle cx="180" cy="51" r="3.5" fill="#1a365d"/>
      <circle cx="192" cy="51" r="3.5" fill="#1a365d"/>
      <rect x="72" y="144" width="216" height="8" rx="4" fill="#cbd5e1"/>
    `, "#f0f4fa"),

    // Theme 3: Dutch residential houses & tree (pure graphics, no text)
    wonen_huis: () => wrap(`
      <rect x="40" y="146" width="280" height="10" rx="5" fill="#cbd5e1"/>
      <polygon points="180,26 102,80 258,80" fill="#ae1c28"/>
      <rect x="116" y="80" width="128" height="66" fill="#ffffff" stroke="#1a365d" stroke-width="2.5"/>
      <rect x="166" y="106" width="28" height="40" rx="2" fill="#1a365d"/>
      <circle cx="188" cy="126" r="2.2" fill="#f6ad55"/>
      <rect x="128" y="92" width="26" height="24" rx="2" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="206" y="92" width="26" height="24" rx="2" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="284" y="106" width="8" height="40" rx="2" fill="#8b5a2b"/>
      <circle cx="288" cy="90" r="24" fill="#2f855a" opacity="0.88"/>
      <rect x="64" y="114" width="8" height="32" rx="2" fill="#8b5a2b"/>
      <circle cx="68" cy="100" r="19" fill="#38a169" opacity="0.85"/>
    `),

    // Theme 4: Medical clinic building with cross symbol (pure graphics, no text)
    zorg_huisarts: () => wrap(`
      <rect x="52" y="146" width="256" height="10" rx="5" fill="#cbd5e1"/>
      <rect x="104" y="34" width="152" height="112" rx="10" fill="#ffffff" stroke="#b6c8db" stroke-width="2.5"/>
      <rect x="171" y="50" width="18" height="48" rx="4" fill="#c53030"/>
      <rect x="156" y="65" width="48" height="18" rx="4" fill="#c53030"/>
      <rect x="122" y="108" width="28" height="24" rx="3" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="210" y="108" width="28" height="24" rx="3" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="166" y="110" width="28" height="36" rx="3" fill="#1a365d"/>
    `, "#f8f4f4"),

    // Theme 5: Dutch flag & windmill silhouette by water (pure graphics, no text)
    geschiedenis_nl: () => wrap(`
      <rect x="44" y="140" width="272" height="14" rx="7" fill="#3182ce" opacity="0.35"/>
      <rect x="68" y="42" width="6" height="98" rx="3" fill="#475569"/>
      <rect x="74" y="44" width="96" height="16" fill="#ae1c28"/>
      <rect x="74" y="60" width="96" height="16" fill="#ffffff"/>
      <rect x="74" y="76" width="96" height="16" fill="#21468b"/>
      <rect x="74" y="44" width="96" height="48" fill="none" stroke="#cbd5e1" stroke-width="1"/>
      <polygon points="256,56 232,140 280,140" fill="#1a365d"/>
      <circle cx="256" cy="64" r="7" fill="#d97706"/>
      <line x1="256" y1="64" x2="218" y2="30" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
      <line x1="256" y1="64" x2="294" y2="98" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
      <line x1="256" y1="64" x2="290" y2="28" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
      <line x1="256" y1="64" x2="222" y2="100" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
      <rect x="249" y="114" width="14" height="26" rx="6" fill="#edf2fa"/>
    `),

    // Theme 6: Government building & laptop/envelope (pure graphics, no text)
    instanties_digid: () => wrap(`
      <rect x="44" y="144" width="272" height="10" rx="5" fill="#cbd5e1"/>
      <polygon points="122,34 62,64 182,64" fill="#1a365d"/>
      <rect x="72" y="64" width="100" height="80" fill="#ffffff" stroke="#1a365d" stroke-width="2"/>
      <rect x="86" y="76" width="12" height="54" rx="2" fill="#cbd5e1"/>
      <rect x="116" y="76" width="12" height="54" rx="2" fill="#cbd5e1"/>
      <rect x="146" y="76" width="12" height="54" rx="2" fill="#cbd5e1"/>
      <rect x="206" y="64" width="96" height="64" rx="8" fill="#ffffff" stroke="#3182ce" stroke-width="2.5"/>
      <polyline points="208,68 254,102 300,68" fill="none" stroke="#3182ce" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="294" cy="122" r="14" fill="#d97706"/>
      <rect x="289" y="119" width="10" height="8" rx="2" fill="#ffffff"/>
      <path d="M291 119 V116 C291 113 297 113 297 116 V119" fill="none" stroke="#ffffff" stroke-width="2"/>
    `),

    // Theme 7: Scales of justice & parliament columns (pure graphics, no text)
    staat_rechtsstaat: () => wrap(`
      <rect x="128" y="142" width="104" height="10" rx="5" fill="#1a365d"/>
      <rect x="176" y="42" width="8" height="100" rx="4" fill="#1a365d"/>
      <line x1="104" y1="58" x2="256" y2="58" stroke="#1a365d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="180" cy="40" r="8" fill="#d97706"/>
      <line x1="112" y1="58" x2="94" y2="104" stroke="#475569" stroke-width="2"/>
      <line x1="112" y1="58" x2="130" y2="104" stroke="#475569" stroke-width="2"/>
      <path d="M86 104 Q112 124 138 104 Z" fill="#3182ce"/>
      <line x1="248" y1="58" x2="230" y2="104" stroke="#475569" stroke-width="2"/>
      <line x1="248" y1="58" x2="266" y2="104" stroke="#475569" stroke-width="2"/>
      <path d="M222 104 Q248 124 274 104 Z" fill="#3182ce"/>
    `),

    // Theme 8: School building & graduation cap / book (pure graphics, no text)
    onderwijs_school: () => wrap(`
      <rect x="44" y="146" width="272" height="10" rx="5" fill="#cbd5e1"/>
      <polygon points="140,34 72,72 208,72" fill="#2c5282"/>
      <rect x="84" y="72" width="112" height="74" fill="#ffffff" stroke="#1a365d" stroke-width="2"/>
      <circle cx="140" cy="56" r="8" fill="#ffffff"/>
      <rect x="98" y="86" width="22" height="22" rx="2" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="160" y="86" width="22" height="22" rx="2" fill="#dbeafe" stroke="#3182ce" stroke-width="1.5"/>
      <rect x="128" y="108" width="24" height="38" rx="2" fill="#1a365d"/>
      <polygon points="266,64 226,80 266,96 306,80" fill="#1a365d"/>
      <path d="M242 88 V110 C242 118 290 118 290 110 V88" fill="#2c5282"/>
      <line x1="298" y1="84" x2="298" y2="112" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <circle cx="298" cy="114" r="4" fill="#d97706"/>
    `),
  };

  const themeFallback = {
    1: "werk_loonstrook",
    2: "normen_samen",
    3: "wonen_huis",
    4: "zorg_huisarts",
    5: "geschiedenis_nl",
    6: "instanties_digid",
    7: "staat_rechtsstaat",
    8: "onderwijs_school",
  };

  function render(visualKey, themeId) {
    const key = scenes[visualKey] ? visualKey : (themeFallback[themeId] || "staat_rechtsstaat");
    return scenes[key]();
  }

  return { render };
})();
