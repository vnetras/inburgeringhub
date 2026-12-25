// Illustrated 3:2 watercolor artwork (text-free except size/price labels on Proefexamen 15) for DUO Schrijven A2 picture-based tasks ("Kijk naar de plaatjes")
window.SCHRIJVEN_VISUALS = (function () {
  const IMG_VER = "20261225a";
  const ALT_LABELS = {
    leaking_tap: "Plaatje: lekkende kraan",
    broken_window: "Plaatje: kapot raam",
    red_backpack: "Plaatje: rode rugzak",
    black_phone: "Plaatje: zwarte telefoon",
    broken_lamp: "Plaatje: kapotte lantaarnpaal",
    street_trash: "Plaatje: afval op straat",
    water_plants: "Plaatje: planten water geven",
    feed_cat: "Plaatje: kat eten geven",
    get_mail: "Plaatje: post uit de brievenbus halen",
    clean_table: "Plaatje: tafels schoonmaken",
    make_coffee: "Plaatje: koffie zetten",
    lock_door: "Plaatje: deur op slot doen",
    broken_bike: "Plaatje: fiets met lekke band",
    broken_chair: "Plaatje: kapotte stoel",
    vacuum: "Plaatje: stofzuigen",
    wash_dishes: "Plaatje: afwassen",
    cracked_phone: "Plaatje: kapot telefoonscherm",
    give_dinner: "Plaatje: eten geven",
    child_bedtime: "Plaatje: kind naar bed brengen",
    empty_shelf: "Plaatje: lege schappen in de winkel",
    dirty_floor: "Plaatje: natte en vuile vloer",
    long_queue: "Plaatje: lange rij bij de kassa",
    stolen_blue_backpack: "Plaatje: gestolen blauwe sportrugzak met strepen",
    stolen_red_jacket: "Plaatje: gestolen rode sportjas met capuchon",
    broken_locker_lock: "Plaatje: kapot slot van een kastje",
    blue_sweater_box: "Plaatje: blauwe trui in een open doos",
    sweater_too_small: "Plaatje: man in een te kleine blauwe trui, maat S",
    wooden_wardrobe: "Plaatje: houten kast, 200 cm hoog, 120 cm breed, 60 euro"
  };

  function tile(key) {
    const alt = ALT_LABELS[key] || "Plaatje";
    return `<img class="schrijven-pic" src="/schrijven/img/${key}.jpg?v=${IMG_VER}" alt="${alt}" width="600" height="400" loading="eager" decoding="async">`;
  }

  const pics = {};
  Object.keys(ALT_LABELS).forEach((k) => {
    pics[k] = () => tile(k);
  });

  function renderStrip(keys) {
    if (!Array.isArray(keys) || !keys.length) return "";
    return `<div class="picture-strip">${keys.map((k) => `<div class="picture-tile">${pics[k] ? pics[k]() : ""}</div>`).join("")}</div>`;
  }

  return { renderStrip, pics, keys: Object.keys(ALT_LABELS), version: IMG_VER };
})();
