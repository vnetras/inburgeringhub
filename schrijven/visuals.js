// Crisp, 100% text-free SVG illustrations for DUO Schrijven A2 picture-based tasks ("Kijk naar de plaatjes")
window.SCHRIJVEN_VISUALS = (function () {
  function tile(svgInner, bg = "#f8fafc") {
    return `<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plaatje">
      <rect width="180" height="120" rx="10" fill="${bg}" stroke="#cbd5e1" stroke-width="1.5"/>
      ${svgInner}
    </svg>`;
  }

  const pics = {
    // 1. Leaking kitchen tap (kapotte / lekkende kraan)
    leaking_tap: () => tile(`
      <rect x="24" y="88" width="132" height="16" rx="4" fill="#cbd5e1"/>
      <path d="M52 88 V46 C52 30 98 30 98 46 V54" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round"/>
      <rect x="38" y="34" width="28" height="7" rx="3" fill="#1d3f8a"/>
      <path d="M98 64 C92 73 92 79 98 79 C104 79 104 73 98 64 Z" fill="#2563eb"/>
      <path d="M84 78 C80 84 80 88 84 88 C88 88 88 84 84 78 Z" fill="#3b82f6"/>
      <path d="M112 76 C108 82 108 86 112 86 C116 86 116 82 112 76 Z" fill="#3b82f6"/>
      <ellipse cx="98" cy="94" rx="30" ry="5" fill="#93c5fd" opacity="0.7"/>
    `),

    // 2. Broken window (kapot raam)
    broken_window: () => tile(`
      <rect x="36" y="16" width="108" height="88" rx="4" fill="#dbeafe" stroke="#1e293b" stroke-width="4"/>
      <line x1="90" y1="16" x2="90" y2="104" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="36" y1="60" x2="144" y2="60" stroke="#1e293b" stroke-width="3.5"/>
      <polygon points="112,32 126,24 122,42 138,48 118,52 106,44" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>
      <line x1="114" y1="36" x2="98" y2="24" stroke="#b91c1c" stroke-width="1.8"/>
      <line x1="118" y1="46" x2="136" y2="56" stroke="#b91c1c" stroke-width="1.8"/>
      <line x1="108" y1="42" x2="96" y2="54" stroke="#b91c1c" stroke-width="1.8"/>
    `),

    // 3. Lost red backpack (rode rugzak)
    red_backpack: () => tile(`
      <path d="M72 34 V24 C72 18 108 18 108 24 V34" fill="none" stroke="#991b1b" stroke-width="6" stroke-linecap="round"/>
      <rect x="56" y="32" width="68" height="72" rx="18" fill="#dc2626"/>
      <rect x="66" y="64" width="48" height="28" rx="8" fill="#b91c1c"/>
      <line x1="72" y1="72" x2="108" y2="72" stroke="#fca5a5" stroke-width="3" stroke-linecap="round"/>
      <circle cx="90" cy="72" r="3" fill="#fef08a"/>
      <path d="M56 44 C44 50 44 82 56 90" fill="none" stroke="#7f1d1d" stroke-width="5" stroke-linecap="round"/>
      <path d="M124 44 C136 50 136 82 124 90" fill="none" stroke="#7f1d1d" stroke-width="5" stroke-linecap="round"/>
    `),

    // 4. Lost smartphone with cracked/black screen (zwarte telefoon / smartphone)
    black_phone: () => tile(`
      <rect x="64" y="14" width="52" height="92" rx="10" fill="#0f172a"/>
      <rect x="69" y="24" width="42" height="70" rx="4" fill="#334155"/>
      <circle cx="90" cy="19" r="2" fill="#94a3b8"/>
      <rect x="82" y="98" width="16" height="3" rx="1.5" fill="#94a3b8"/>
      <rect x="75" y="34" width="12" height="12" rx="3" fill="#38bdf8"/>
      <rect x="93" y="34" width="12" height="12" rx="3" fill="#34d399"/>
      <rect x="75" y="52" width="12" height="12" rx="3" fill="#fbbf24"/>
      <rect x="93" y="52" width="12" height="12" rx="3" fill="#f87171"/>
    `),

    // 5. Broken street lamp (kapotte lantaarnpaal)
    broken_lamp: () => tile(`
      <rect x="18" y="96" width="144" height="12" rx="4" fill="#cbd5e1"/>
      <rect x="72" y="26" width="8" height="72" fill="#334155"/>
      <path d="M76 28 H112" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
      <polygon points="104,31 122,31 118,44 108,44" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
      <line x1="100" y1="50" x2="126" y2="66" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <line x1="126" y1="50" x2="100" y2="66" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    `, "#f1f5f9"),

    // 6. Trash bags next to full bin (vuilniszakken op straat)
    street_trash: () => tile(`
      <rect x="16" y="96" width="148" height="12" rx="4" fill="#cbd5e1"/>
      <rect x="34" y="42" width="44" height="54" rx="4" fill="#334155"/>
      <rect x="30" y="36" width="52" height="8" rx="3" fill="#1e293b"/>
      <path d="M88 96 C84 72 92 58 106 58 C120 58 128 72 124 96 Z" fill="#1d4ed8"/>
      <path d="M100 58 L106 48 L112 58 Z" fill="#1e40af"/>
      <path d="M116 96 C114 78 124 68 136 68 C148 68 154 78 152 96 Z" fill="#475569"/>
      <path d="M130 68 L136 60 L142 68 Z" fill="#334155"/>
      <rect x="78" y="88" width="16" height="8" rx="2" fill="#d97706" transform="rotate(-14 86 92)"/>
    `),

    // 7. Watering plants (planten water geven)
    water_plants: () => tile(`
      <polygon points="44,72 78,72 72,102 50,102" fill="#c25e00"/>
      <path d="M61 72 C61 52 46 44 40 50 C42 62 52 68 61 72 Z" fill="#16a34a"/>
      <path d="M61 72 C61 50 76 42 82 48 C80 60 70 68 61 72 Z" fill="#15803d"/>
      <path d="M61 72 V40" stroke="#15803d" stroke-width="3"/>
      <rect x="108" y="44" width="38" height="28" rx="6" fill="#2563eb"/>
      <path d="M146 50 C158 50 158 66 146 66" fill="none" stroke="#2563eb" stroke-width="5"/>
      <line x1="108" y1="54" x2="88" y2="42" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
      <circle cx="82" cy="48" r="2.5" fill="#60a5fa"/>
      <circle cx="76" cy="54" r="2.5" fill="#60a5fa"/>
      <circle cx="84" cy="57" r="2.5" fill="#60a5fa"/>
    `),

    // 8. Feeding a cat (kat eten geven)
    feed_cat: () => tile(`
      <circle cx="62" cy="54" r="18" fill="#f59e0b"/>
      <polygon points="48,42 52,26 62,38" fill="#f59e0b"/>
      <polygon points="76,42 72,26 62,38" fill="#f59e0b"/>
      <ellipse cx="62" cy="84" rx="22" ry="18" fill="#f59e0b"/>
      <circle cx="56" cy="52" r="2.5" fill="#0f172a"/>
      <circle cx="68" cy="52" r="2.5" fill="#0f172a"/>
      <polygon points="60,57 64,57 62,60" fill="#be123c"/>
      <polygon points="104,96 148,96 142,80 110,80" fill="#dc2626"/>
      <circle cx="120" cy="78" r="4" fill="#92400e"/>
      <circle cx="128" cy="76" r="4" fill="#78350f"/>
      <circle cx="135" cy="78" r="4" fill="#92400e"/>
    `),

    // 9. Taking mail from mailbox (post uit brievenbus halen)
    get_mail: () => tile(`
      <rect x="40" y="34" width="66" height="58" rx="6" fill="#1d3f8a"/>
      <rect x="52" y="48" width="42" height="7" rx="2" fill="#0f172a"/>
      <rect x="86" y="42" width="54" height="36" rx="4" fill="#ffffff" stroke="#1d3f8a" stroke-width="2.5"/>
      <polyline points="88,44 113,62 138,44" fill="none" stroke="#1d3f8a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M108 94 H142" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
      <polyline points="134,86 144,94 134,102" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    // 10. Cleaning tables / wiping (tafels schoonmaken)
    clean_table: () => tile(`
      <rect x="26" y="64" width="128" height="10" rx="3" fill="#92400e"/>
      <rect x="38" y="74" width="8" height="32" fill="#78350f"/>
      <rect x="134" y="74" width="8" height="32" fill="#78350f"/>
      <rect x="64" y="50" width="38" height="14" rx="5" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <circle cx="114" cy="40" r="6" fill="#93c5fd" opacity="0.8"/>
      <circle cx="126" cy="48" r="4" fill="#60a5fa" opacity="0.8"/>
      <circle cx="54" cy="42" r="5" fill="#93c5fd" opacity="0.8"/>
      <path d="M72 34 L76 26 M84 32 L86 24 M94 36 L100 30" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
    `),

    // 11. Making coffee (koffie zetten)
    make_coffee: () => tile(`
      <rect x="44" y="24" width="60" height="78" rx="8" fill="#334155"/>
      <rect x="52" y="34" width="44" height="14" rx="3" fill="#1e293b"/>
      <circle cx="88" cy="41" r="3" fill="#22c55e"/>
      <rect x="54" y="64" width="36" height="28" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <rect x="56" y="74" width="32" height="16" rx="2" fill="#78350f"/>
      <rect x="118" y="66" width="28" height="30" rx="5" fill="#ffffff" stroke="#1d3f8a" stroke-width="2.5"/>
      <path d="M146 72 C155 72 155 88 146 88" fill="none" stroke="#1d3f8a" stroke-width="3"/>
      <path d="M126 56 Q128 50 126 44 M136 56 Q138 50 136 44" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
    `),

    // 12. Locking the door (deur op slot doen)
    lock_door: () => tile(`
      <rect x="34" y="16" width="68" height="90" rx="4" fill="#1d3f8a"/>
      <rect x="44" y="26" width="48" height="32" rx="2" fill="#3b82f6" opacity="0.35"/>
      <circle cx="88" cy="68" r="6" fill="#fbbf24"/>
      <circle cx="128" cy="62" r="14" fill="none" stroke="#d97706" stroke-width="5"/>
      <line x1="114" y1="62" x2="94" y2="62" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
      <line x1="99" y1="62" x2="99" y2="70" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <line x1="106" y1="62" x2="106" y2="68" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
    `),

    // 13. Broken bicycle wheel / flat tire (lekke band / kapotte fiets)
    broken_bike: () => tile(`
      <circle cx="54" cy="78" r="22" fill="none" stroke="#1e293b" stroke-width="5"/>
      <ellipse cx="126" cy="84" rx="24" ry="14" fill="none" stroke="#dc2626" stroke-width="5"/>
      <polyline points="54,78 86,50 116,50 126,80 86,78 54,78" fill="none" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>
      <line x1="86" y1="50" x2="80" y2="38" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="72" y1="38" x2="90" y2="38" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <line x1="116" y1="50" x2="122" y2="36" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="116" y1="36" x2="132" y2="36" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
    `),

    // 14. Damaged brown chair (kapotte stoel)
    broken_chair: () => tile(`
      <rect x="64" y="22" width="52" height="36" rx="4" fill="#b45309"/>
      <rect x="58" y="58" width="64" height="10" rx="3" fill="#92400e"/>
      <rect x="64" y="68" width="8" height="36" fill="#78350f"/>
      <rect x="108" y="68" width="8" height="18" fill="#78350f"/>
      <rect x="114" y="88" width="8" height="18" fill="#78350f" transform="rotate(38 118 96)"/>
      <line x1="102" y1="84" x2="124" y2="88" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    `),

    // 15. Taking out trash / vacuuming (stofzuigen)
    vacuum: () => tile(`
      <ellipse cx="66" cy="84" rx="28" ry="18" fill="#dc2626"/>
      <circle cx="52" cy="94" r="8" fill="#1e293b"/>
      <circle cx="80" cy="94" r="8" fill="#1e293b"/>
      <path d="M84 74 C104 64 102 36 122 36" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <line x1="122" y1="36" x2="136" y2="96" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <rect x="122" y="94" width="28" height="8" rx="3" fill="#1e293b"/>
    `),

    // 16. Washing dishes / kitchen sink (afwassen)
    wash_dishes: () => tile(`
      <rect x="34" y="62" width="112" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>
      <ellipse cx="74" cy="70" rx="22" ry="14" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="106" cy="72" rx="20" ry="12" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
      <circle cx="62" cy="46" r="8" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/>
      <circle cx="84" cy="38" r="10" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/>
      <circle cx="110" cy="44" r="7" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/>
      <circle cx="126" cy="52" r="5" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/>
    `),

    // 17. Cracked smartphone screen (kapotte / beschadigde telefoon)
    cracked_phone: () => tile(`
      <rect x="62" y="12" width="56" height="96" rx="10" fill="#0f172a"/>
      <rect x="67" y="22" width="46" height="72" rx="4" fill="#e2e8f0"/>
      <circle cx="90" cy="17" r="2" fill="#94a3b8"/>
      <rect x="82" y="99" width="16" height="3" rx="1.5" fill="#94a3b8"/>
      <polyline points="72,30 88,48 80,66 106,86" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="88,48 108,38" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
      <polyline points="88,48 70,56" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>
      <polyline points="80,66 104,64" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>
      <polyline points="80,66 72,84" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>
    `),

    // 18. Giving dinner / meal to child (eten geven)
    give_dinner: () => tile(`
      <circle cx="78" cy="64" r="34" fill="#ffffff" stroke="#334155" stroke-width="3"/>
      <circle cx="78" cy="64" r="24" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="70" cy="58" r="7" fill="#16a34a"/>
      <circle cx="86" cy="60" r="6" fill="#dc2626"/>
      <ellipse cx="78" cy="72" rx="10" ry="6" fill="#d97706"/>
      <line x1="30" y1="36" x2="30" y2="92" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="25" y1="36" x2="25" y2="52" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="35" y1="36" x2="35" y2="52" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="128" y="42" width="24" height="46" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <rect x="131" y="54" width="18" height="31" rx="2" fill="#ffffff"/>
    `),

    // 19. Putting child to bed (naar bed gaan / slapen)
    child_bedtime: () => tile(`
      <path d="M134 22 C122 24 118 38 128 46 C136 52 148 48 150 38 C142 42 132 36 134 22 Z" fill="#f59e0b"/>
      <circle cx="110" cy="28" r="2.5" fill="#f59e0b"/>
      <circle cx="96" cy="36" r="2" fill="#f59e0b"/>
      <rect x="24" y="54" width="10" height="48" rx="3" fill="#78350f"/>
      <rect x="146" y="66" width="10" height="36" rx="3" fill="#78350f"/>
      <rect x="24" y="82" width="132" height="12" rx="3" fill="#92400e"/>
      <rect x="34" y="66" width="28" height="16" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <path d="M60 66 H146 V82 H60 Z" fill="#3b82f6"/>
      <path d="M60 66 C76 58 128 58 146 66 Z" fill="#60a5fa"/>
    `, "#eef2ff"),

    // 20. Empty supermarket shelf (lege schappen in de winkel)
    empty_shelf: () => tile(`
      <rect x="26" y="16" width="128" height="90" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
      <rect x="30" y="42" width="120" height="7" fill="#64748b"/>
      <rect x="30" y="70" width="120" height="7" fill="#64748b"/>
      <rect x="30" y="96" width="120" height="7" fill="#64748b"/>
      <rect x="38" y="44" width="16" height="3" rx="1" fill="#f8fafc"/>
      <rect x="82" y="44" width="16" height="3" rx="1" fill="#f8fafc"/>
      <rect x="124" y="44" width="16" height="3" rx="1" fill="#f8fafc"/>
      <rect x="52" y="72" width="16" height="3" rx="1" fill="#f8fafc"/>
      <rect x="104" y="72" width="16" height="3" rx="1" fill="#f8fafc"/>
      <rect x="44" y="54" width="16" height="16" rx="2" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="82" y="54" width="16" height="16" rx="2" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="120" y="54" width="16" height="16" rx="2" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
      <circle cx="90" cy="30" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="85" y1="25" x2="95" y2="35" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="95" y1="25" x2="85" y2="35" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    `, "#f8fafc"),

    // 21. Dirty wet store floor with spilled carton/bottle (vuile / natte vloer)
    dirty_floor: () => tile(`
      <rect x="16" y="72" width="148" height="36" rx="4" fill="#e2e8f0"/>
      <line x1="56" y1="72" x2="46" y2="108" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="90" y1="72" x2="90" y2="108" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="124" y1="72" x2="134" y2="108" stroke="#cbd5e1" stroke-width="2"/>
      <ellipse cx="96" cy="88" rx="42" ry="12" fill="#93c5fd" opacity="0.85"/>
      <ellipse cx="122" cy="95" rx="18" ry="6" fill="#60a5fa" opacity="0.75"/>
      <g transform="rotate(-72 62 74)">
        <rect x="46" y="64" width="32" height="18" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
        <rect x="78" y="68" width="10" height="10" rx="2" fill="#bbf7d0" stroke="#14532d" stroke-width="2"/>
      </g>
      <circle cx="114" cy="79" r="3.5" fill="#78350f" opacity="0.75"/>
      <circle cx="80" cy="94" r="3" fill="#78350f" opacity="0.75"/>
      <circle cx="104" cy="92" r="2.5" fill="#78350f" opacity="0.75"/>
      <polygon points="134,26 154,60 114,60" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="134" y1="37" x2="134" y2="48" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="134" cy="54" r="2" fill="#92400e"/>
    `, "#f8fafc"),

    // 22. Long queue at the checkout counter (lange rij bij de kassa)
    long_queue: () => tile(`
      <rect x="118" y="64" width="46" height="36" rx="4" fill="#334155"/>
      <rect x="128" y="48" width="24" height="16" rx="3" fill="#1e293b"/>
      <rect x="132" y="51" width="16" height="8" rx="1" fill="#38bdf8"/>
      <circle cx="144" cy="36" r="7" fill="#0f172a"/>
      <circle cx="30" cy="48" r="7" fill="#1d3f8a"/>
      <path d="M22 96 V62 C22 57 38 57 38 62 V96 Z" fill="#2563eb"/>
      <circle cx="52" cy="48" r="7" fill="#0f766e"/>
      <path d="M44 96 V62 C44 57 60 57 60 62 V96 Z" fill="#14b8a6"/>
      <circle cx="74" cy="48" r="7" fill="#b45309"/>
      <path d="M66 96 V62 C66 57 82 57 82 62 V96 Z" fill="#f59e0b"/>
      <circle cx="96" cy="48" r="7" fill="#991b1b"/>
      <path d="M88 96 V62 C88 57 104 57 104 62 V96 Z" fill="#ef4444"/>
      <circle cx="48" cy="24" r="11" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="48" y1="24" x2="48" y2="17" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="48" y1="24" x2="54" y2="26" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>
    `, "#f8fafc"),
  };

  function renderStrip(keys) {
    if (!Array.isArray(keys) || !keys.length) return "";
    return `<div class="picture-strip">${keys.map((k) => `<div class="picture-tile">${pics[k] ? pics[k]() : ""}</div>`).join("")}</div>`;
  }

  return { renderStrip, pics };
})();
