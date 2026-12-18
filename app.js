"use strict";

// Screen rendering, filters, notes, saved characters and navigation.
const $ = (s) => document.querySelector(s),
  head = $("#head"),
  view = $("#view"),
  foot = $("#foot"),
  titles = [...films.map((f) => f[2]), ...series],
  pad = (n) => ("0" + n).slice(-2);
const paths = {
  bookmark: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z",
  search: "M20.8 21l-5-5M18 10.5A7.5 7.5 0 1 0 3 10.5a7.5 7.5 0 0 0 15 0",
  right: "m9 5 7 7-7 7",
  left: "m15 5-7 7 7 7",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  back: "M21 12H4m7-7-7 7 7 7",
  up: "M6 18 18 6M6 6h12v12",
  play: "m7 4 13 8-13 8Z",
  repeat: "M4 5v6h6M5 10a8 8 0 1 1 1 8",
  sound: "M3 10v4M7.5 6v12M12 3v18M16.5 8v8M21 5v14",
  mute: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5",
  close: "m6 6 12 12M6 18 18 6",
  down: "M12 3v18m-6-6 6 6 6-6",
  book: "M12 6C8 3 5 4 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3 0-6-1-10 2Zm0 0v14",
  bolt: "M13 2 4 14h7l-1 8 10-13h-8Z",
};
function icon(k) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[k] + '"/></svg>';
}
function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function clean(s) {
  return String(s || "")
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}
function link(url, text) {
  return (
    '<a class="textlink" href="' +
    esc(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    esc(text) +
    icon("up") +
    "</a>"
  );
}
function bt(d, t, cl = "", aria = "") {
  return (
    '<button class="' +
    cl +
    '" data-do="' +
    esc(d) +
    '" ' +
    (aria ? 'aria-label="' + esc(aria) + '"' : "") +
    ">" +
    t +
    "</button>"
  );
}
const logo =
  '<svg viewBox="0 0 60 62" aria-hidden="true"><path fill-rule="evenodd" d="M43 1H32L3 59h10L34 15v19H23l-3 6h14v7l10-10-10-10v5h-1l2-5 8 8ZM43 40l-9 9v4h9z"/><path d="M15 50a22 22 0 0 0 30-32v-5a26.5 26.5 0 0 1-32 41Zm-6-9L6 46A26.5 26.5 0 0 1 27 6l-2 5A22 22 0 0 0 9 41Z"/></svg>';
let saved = [],
  sound = false,
  slide = 0,
  which = 0,
  now = -1,
  screen = "home",
  returnStack = [],
  pager = 0,
  selectFilm = -1,
  kind = 0,
  query = "",
  sort = "featured",
  phase = 0;
try {
  saved = JSON.parse(localStorage.getItem("doomsday.saved.v2")) || [];
} catch {}
const accent = (c) => document.documentElement.style.setProperty("--accent", c || "#63f89d");
const colors = ["#6ce3ff", "#ffa960", "#b191fe", "#65ecbd", "#ff7078", "#efd465"],
  modes = [
    "rings",
    "core",
    "gate",
    "shards",
    "clock",
    "nova",
    "slash",
    "quake",
    "hex",
    "vortex",
    "storm",
  ];
function info(i) {
  return (
    roster[i].art || ["", 50, 40, colors[i % colors.length], modes[(i * 7 + 1) % modes.length]]
  );
}
const initials = (s) =>
  s
    .replace(/ *\(.*$/, "")
    .split(/[ -]/)
    .filter((x) => x && /^[A-Za-z0-9]/.test(x))
    .slice(0, 2)
    .map((v) => v[0])
    .join("")
    .toUpperCase();
function favorite(id, c = "fav") {
  let b = saved.includes(id);
  return (
    '<button class="' +
    c +
    (b ? " saved" : "") +
    '" data-do="save:' +
    id +
    '" aria-label="' +
    (b ? "Remove bookmark" : "Bookmark") +
    '" aria-pressed="' +
    b +
    '">' +
    icon("bookmark") +
    "</button>"
  );
}
function soundBtn() {
  return bt(
    "audio",
    icon(sound ? "sound" : "mute") + "<b>Sound " + (sound ? "on" : "off") + "</b>",
    "sound" + (sound ? " on" : ""),
    sound ? "Mute effects" : "Enable sound effects",
  );
}
function frame(page) {
  screen = page;
  accent();
  head.hidden = page === "story" || page === "comic";
  head.innerHTML =
    '<div class="row headL">' +
    bt("home", logo, "brand", "Discover") +
    "<nav>" +
    [
      ["home", "Discover"],
      ["list", "Characters"],
      ["timeline", "Timeline"],
    ]
      .map(([n, t]) => bt(n, t, page === n ? "on" : ""))
      .join("") +
    '</nav></div><div class="row headR">' +
    bt("search", icon("search"), "", "Search all characters") +
    bt("bookmarks", icon("bookmark"), page === "bookmarks" ? "on" : "", "Bookmarks") +
    soundBtn() +
    "</div>";
  foot.innerHTML =
    "<span>Multiverse Archive &nbsp; / &nbsp; Unofficial fan project</span>" +
    bt("sources", "Sources & credits " + icon("up"));
  window.scrollTo(0, 0);
}
function changeSave(i) {
  saved = saved.includes(i) ? saved.filter((x) => x !== i) : [i, ...saved];
  try {
    localStorage.setItem("doomsday.saved.v2", JSON.stringify(saved));
  } catch {}
  if (screen === "bookmarks") {
    results();
    return;
  }
  document.querySelectorAll('[data-do="save:' + i + '"]').forEach((b) => {
    let v = saved.includes(i);
    b.classList.toggle("saved", v);
    b.setAttribute("aria-pressed", v);
    b.setAttribute("aria-label", v ? "Remove bookmark" : "Bookmark");
  });
}
function img(p, cl = "") {
  return (
    '<img alt="" draggable="false" class="' +
    cl +
    '" style="object-position:' +
    p[1] +
    "% " +
    p[2] +
    '%" src="' +
    images[p[0]] +
    '">'
  );
}
function card(i) {
  let h = roster[i],
    a = info(i);
  return (
    '<article class="card" style="--tone:' +
    a[3] +
    '"><div class="photo ' +
    (a[0].startsWith("tb") ? "tight" : "") +
    '">' +
    img(a) +
    "</div>" +
    bt(
      "hero:" + i,
      '<span class="cardname">' +
        esc(h.name) +
        (i === 433 ? "<small>Sam Wilson</small>" : "") +
        "</span>",
      "hit",
      "Open " + h.full,
    ) +
    favorite(i) +
    "</article>"
  );
}
const featured = [418, 288, 301, 376];
function strip(title, ids, id = 0) {
  return (
    '<section class="rail ' +
    (!id ? "first" : "") +
    '"><div class="between sect"><h2 class="slice">' +
    title +
    '</h2><div class="arrows">' +
    bt("list", "View all " + icon("up"), "all") +
    bt("scroll:" + id + ":-1", icon("left"), "circle", "Previous characters") +
    bt("scroll:" + id + ":1", icon("right"), "circle", "More characters") +
    '</div></div><div class="strip" id="rail' +
    id +
    '">' +
    ids.map(card).join("") +
    "</div></section>"
  );
}
function dust() {
  let cv = $(".specks");
  if (!cv) return;
  const w = (cv.width = cv.clientWidth),
    h = (cv.height = cv.clientHeight),
    c = cv.getContext("2d"),
    tone = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  let seed = 103;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < w * 0.28; j++) {
    let x = w * rand(),
      y = h * rand();
    if (
      (x / w > 0.56 && x / w < 0.84 && y / h < 0.77) ||
      (x / w > 0.05 && x / w < 0.42 && y / h > 0.19 && y / h < 0.7)
    )
      continue;
    let s = rand() ** 4 * 1.55 + 0.25;
    c.fillStyle = tone;
    c.globalAlpha = 0.08 + rand() * 0.54;
    c.shadowColor = tone;
    c.shadowBlur = s * 4;
    c.beginPath();
    c.ellipse(x, y, s * 0.7, s * 1.45, 0.65, 0, Math.PI * 2);
    c.fill();
  }
}
function feature() {
  let i = featured[slide],
    a = info(i),
    h = roster[i],
    box = $("#hero");
  accent(slide ? a[3] : "");
  box.className = "hero" + (slide ? " alt" : "");
  box.innerHTML =
    '<div class="bg">' +
    img(a) +
    '</div><canvas class="specks" aria-hidden="true"></canvas><div class="feature">' +
    (slide
      ? '<span class="eyebrow">In focus &nbsp; / &nbsp; ' +
        esc(h.real) +
        '</span><h1 class="big">' +
        h.name +
        "</h1>"
      : '<h1><img class="mainlogo" src="' +
        images.logo1 +
        '" alt="Marvel Studios Avengers Doomsday"></h1>') +
    "<p>" +
    [
      "Three universes are on a collision course. At the center of it all stands Victor von Doom.",
      "A broken hammer. A dying star. Discover how the God of Thunder learned to call the storm himself.",
      "Three Peter Parkers cross paths in one universe. Follow the choices that made each of them Spider-Man.",
      "From scraps in a cave to armor built from billions of particles. Step inside Tony Stark’s workshop.",
    ][slide] +
    '</p><div class="row">' +
    bt("hero:" + i, "Explore " + h.name + icon("arrow"), "primary") +
    favorite(i, "circle") +
    '</div></div><div class="pager"><span>' +
    pad(slide + 1) +
    "</span>" +
    featured
      .map((id, j) => bt("slide:" + j, "", j === slide ? "on" : "", "Feature " + roster[id].name))
      .join("") +
    "<span>04</span></div>";
  dust();
}
function home() {
  frame("home");
  view.innerHTML =
    '<section id="hero"></section>' +
    strip("Choose your character", order.slice(0, 24)) +
    strip(
      "Across the multiverse",
      [332, 381, 380, 147, 442, 384, 220, 225, 435, 218, 420, 329, 20, 421, 377, 358, 433, 15],
      1,
    ) +
    strip(
      "Beyond Earth",
      [
        397, 73, 317, 318, 148, 132, 276, 95, 238, 124, 0, 398, 201, 136, 171, 99, 235, 305, 356,
        369,
      ],
      2,
    ) +
    strip(
      "Rivals & enemies",
      [406, 157, 40, 292, 287, 19, 90, 401, 343, 352, 129, 189, 151, 121],
      3,
    ) +
    strip(
      "Street heroes",
      [270, 57, 23, 181, 230, 325, 468, 21, 422, 430, 195, 227, 455, 456, 301, 16],
      4,
    );
  feature();
}
function entry(r, cm = 0) {
  let i = r.id,
    a = cm ? null : info(i);
  return (
    '<div class="entry">' +
    bt(
      (cm ? "comic:" : "hero:") + i,
      (a && a[0]
        ? img(a, "mini")
        : '<span class="monogram" style="--tone:' +
          (a ? a[3] : colors[i % 6]) +
          '">' +
          esc(initials(r.name)) +
          "</span>") +
        '<span class="txt">' +
        esc(r.name) +
        "<small>" +
        esc(cm ? r.real : r.real || titles[r.t[0]] || "MCU") +
        "</small></span>" +
        (cm ? icon("right") : ""),
      "open",
    ) +
    (cm ? "" : favorite(i)) +
    "</div>"
  );
}
const aliasList = {
  doctordoom: "victorvondoom",
  drdoom: "victorvondoom",
  doctorstrange: "stephenstrange",
  drstrange: "stephenstrange",
  tonystark: "anthonystark",
  captainamerica: "stevenrogers",
  scarletwitch: "wandamaximoff",
  thescarletwitch: "wandamaximoff",
  blackwidow: "nataliaromanova",
  wolverine: "jameshowlett",
  hulk: "brucebanner",
  ironman: "anthonystark",
  spiderman: "peterparker",
  thanos: "thanos",
  captainmarvel: "caroldanvers",
  blackpanther: "tchalla",
  deadpool: "wadewilson",
  sentry: "robertreynolds",
  cyclops: "scottsummers",
  invisiblewoman: "susanstorm",
  doctoroctopus: "ottooctavius",
  greengoblin: "normanosborn",
  daredevil: "matthewmurdock",
  storm: "ororomunroe",
  antman: "scottlang",
  hawkeye: "clintonbarton",
};
const defaultOrder = [
  ...order,
  ...roster
    .filter((r) => !r.art)
    .map((r) => r.id)
    .sort((a, b) => roster[a].name.localeCompare(roster[b].name)),
];
const hay = roster.map((h) =>
    clean(
      [
        h.name,
        h.full,
        h.actor,
        h.real,
        h.id === 301
          ? "Andrew Garfield Tobey Maguire Tom Holland spider man"
          : h.id === 418
            ? "Dr Doom Avengers Doomsday"
            : h.id === 382
              ? "Dr Strange"
              : "",
        h.id === 379 ? "leader" : "",
        h.id === 456 ? "Ghost Spider Spider Gwen Gwen Stacy" : "",
        h.id === 455 ? "Spider Man Miles" : "",
        h.id === 376 ? "Anthony Stark" : "",
        h.id === 225 ? "James Howlett" : "",
        h.id === 431 ? "wonder man" : "",
      ].join(" "),
    ),
  ),
  cHay = comics.map((r) => clean(r[0])),
  pHay = powers.map((r) => clean(r[0]));
function listing(fav = false, focus = false) {
  frame(fav ? "bookmarks" : "list");
  if (fav) {
    kind = 0;
    selectFilm = -1;
  }
  view.innerHTML =
    '<section class="page"><span class="eyebrow">' +
    (fav ? "Personal collection" : "Multiverse archive") +
    '</span><h1 class="big">' +
    (fav ? "Bookmarks" : "Characters") +
    '</h1><div class="row tools"><label class="field">' +
    icon("search") +
    '<input type="search" id="q" aria-label="Search" placeholder="Search a name or alter ego" autocomplete="off">' +
    bt("clear", icon("close"), "", "Clear search") +
    '</label><select class="pick" id="film" aria-label="Filter by title"><option value="-1">All movies & shows</option>' +
    titles.map((s, i) => '<option value="' + i + '">' + esc(s) + "</option>").join("") +
    '</select><select class="pick" id="sort" aria-label="Sort"><option value="featured">Featured</option><option value="az">A to Z</option><option value="za">Z to A</option></select></div>' +
    (!fav ? '<div class="row" id="tabs"></div>' : "") +
    '<div id="results"></div></section>';
  $("#q").value = query;
  $("#film").value = selectFilm;
  $("#sort").value = sort;
  $("#q").oninput = (e) => {
    query = e.target.value;
    pager = 0;
    results();
  };
  $("#film").onchange = (e) => {
    selectFilm = +e.target.value;
    pager = 0;
    results();
  };
  $("#sort").onchange = (e) => {
    sort = e.target.value;
    pager = 0;
    results();
  };
  results();
  if (focus) $("#q").focus();
}
function results() {
  let q = clean(query),
    fav = screen === "bookmarks",
    html = "",
    r = [],
    tot = 0;
  $("#film").hidden = !!kind || fav;
  $('[data-do="clear"]').hidden = !query;
  if (!fav)
    $("#tabs").innerHTML = ["Screen · 502", "Comics · 16,376", "Power grid · 2,899"]
      .map((s, i) => bt("kind:" + i, s, "pill " + (kind === i ? "on" : "")))
      .join("");
  if (!kind) {
    r = (fav ? saved : defaultOrder)
      .filter(
        (i) =>
          roster[i] && hay[i].includes(q) && (selectFilm < 0 || roster[i].t.includes(selectFilm)),
      )
      .map((i) => roster[i]);
  } else {
    let l = kind === 1 ? comics : powers,
      f = kind === 1 ? cHay : pHay;
    r = l.flatMap((v, i) =>
      f[i].includes(q) || (aliasList[q] && f[i].startsWith(aliasList[q]))
        ? [
            {
              id: i,
              name: v[0],
              real:
                kind === 1
                  ? v[2]
                    ? "Debut · " + v[2]
                    : "Comic archive"
                  : "Comics · Power ratings",
            },
          ]
        : [],
    );
  }
  if (sort !== "featured")
    r.sort((a, b) => a.name.localeCompare(b.name) * (sort === "az" ? 1 : -1));
  else if (q)
    r.sort((a, b) => Number(!clean(a.name).startsWith(q)) - Number(!clean(b.name).startsWith(q)));
  tot = r.length;
  r = r.slice(0, (pager + 1) * (kind ? 72 : 100));
  html =
    '<div class="summary" role="status" style="margin:20px 0 14px">' +
    tot.toLocaleString("en-US") +
    (tot === 1 ? " result" : " results") +
    (kind === 1
      ? " &nbsp; · &nbsp; Marvel Wikia, 2014 snapshot"
      : kind === 2
        ? " &nbsp; · &nbsp; Marvel Database, 2023 snapshot"
        : selectFilm >= 0
          ? " &nbsp; · &nbsp; " + esc(titles[selectFilm])
          : "") +
    "</div>";
  if (!tot) {
    let empty = fav && !saved.length;
    html +=
      '<div class="empty"><h2>' +
      (empty ? "Your collection is empty" : "No matches here") +
      '</h2><p class="muted">' +
      (empty
        ? "Use the bookmark on a character to keep them here."
        : "Try a shorter name, change the filter or search the comics index.") +
      "</p>" +
      bt("list", empty ? "Find characters" : "Show all characters", "primary more") +
      "</div>";
  } else {
    let cards = !kind && sort === "featured" ? r.filter((x) => x.art) : [],
      rest = cards.length ? r.filter((x) => !x.art) : r;
    if (cards.length)
      html += '<div class="grid">' + cards.map((h) => card(h.id)).join("") + "</div>";
    if (rest.length)
      html += '<div class="index">' + rest.map((h) => entry(h, kind)).join("") + "</div>";
    if (tot > r.length) html += bt("more", "Show more " + icon("down"), "soft more");
  }
  $("#results").innerHTML = html;
}
function timeline() {
  frame("timeline");
  view.innerHTML =
    '<section class="page"><span class="eyebrow">39 films &nbsp; / &nbsp; Release order</span><h1 class="big">MCU timeline</h1><div class="row tools">' +
    [0, 1, 2, 3, 4, 5, 6]
      .map((p) =>
        bt("phase:" + p, p ? "Phase " + p : "All phases", "pill " + (phase === p ? "on" : "")),
      )
      .join("") +
    "</div>" +
    [1, 2, 3, 4, 5, 6]
      .filter((p) => !phase || p === phase)
      .map(
        (p) =>
          '<div class="phase"><h2 class="slice sect">Phase ' +
          pad(p) +
          "</h2>" +
          films
            .map(([a, b, t], i) =>
              +a === p
                ? bt(
                    "film:" + i,
                    "<em>" +
                      pad(i + 1) +
                      '</em><span class="muted">' +
                      b +
                      "</span><strong>" +
                      t +
                      '</strong><span class="muted">' +
                      roster.filter((h) => h.t.includes(i)).length +
                      " profiles</span>" +
                      icon("right"),
                    "film",
                  )
                : "",
            )
            .join("") +
          "</div>",
      )
      .join("") +
    "</section>";
}
const spiders = [
  ["peter0", "Tom Holland", "Peter One", "A neighborhood worth protecting", ""],
  [
    "tm0",
    "Tobey Maguire",
    "Peter Two",
    "A second chance to save someone",
    "Peter lets a thief go after a wrestling promoter cheats him. When Uncle Ben dies, Peter learns what his decision cost. His body makes its own webbing, but his confidence in his powers falters as he struggles to build a life with Mary Jane.//He walks away from the mask and then returns to save a train full of strangers. A black symbiote later brings out his worst instincts. Forgiving Flint Marko helps him let go of the need for revenge.//In another New York, he recognizes the anger in a younger Peter. He stands between Peter One and the Green Goblin long enough for the cure to work.",
    "Organic webbing~Peter can fire silk directly from his wrists without cartridges.^Black suit~The alien symbiote enhances his physical power while feeding his aggression. He tears it off using the sound of church bells.^A scientist’s second chance~He brings a new inhibitor chip to restore Otto Octavius’s control of his mechanical arms.",
    "Spider-Man · 2002|Spider-Man 2 · 2004|Spider-Man 3 · 2007|No Way Home · 2021",
  ],
  [
    "ag1",
    "Andrew Garfield",
    "Peter Three",
    "The catch he could make",
    "A search for the truth about his parents takes Peter to Oscorp. A spider bite changes his reflexes and strength. His engineering skill turns a synthetic cable into web-shooters.//Peter and Gwen work together to defeat Electro. When Gwen falls from a clock tower, his web reaches her but cannot stop the fatal impact. He closes himself off and stops pulling his punches.//Years later, in another world, MJ falls from the Statue of Liberty. Peter catches her in his arms and cushions the landing. For the first time in a long while he can see what his powers are for.",
    "Mechanical shooters~Peter invents wrist-mounted launchers for Oscorp’s high-strength web material.^Electrical protection~With Gwen’s help, Peter adapts his shooters to survive Electro’s attacks.^Antidote~His experience with Curt Connors helps the three Peters restore the Lizard to human form.",
    "The Amazing Spider-Man · 2012|The Amazing Spider-Man 2 · 2014|No Way Home · 2021",
  ],
];
function powerBox(z, standalone = false) {
  if (!z) return "";
  let [stats, slug] = z;
  return (
    '<section class="power topic"><span class="eyebrow">Comics · Power grid</span>' +
    ["Durability", "Energy", "Fighting", "Intelligence", "Speed", "Strength"]
      .map((k, j) => {
        let a = +stats[j],
          b = +stats[j + 6];
        return (
          '<div class="stats">' +
          k +
          '<div class="bar">' +
          Array.from(
            { length: 7 },
            (_, i) => '<i class="' + (i < a ? "lo" : i < b ? "hi" : "") + '"></i>',
          ).join("") +
          "</div><b>" +
          (a === b ? a || "–" : a + "–" + b) +
          "</b></div>"
        );
      })
      .join("") +
    '<div class="footnote">Ratings out of 7. A range reflects different forms or equipment in the comics.</div><p>' +
    link("https://marvel.fandom.com/wiki/" + slug, "Power grid source") +
    "</p></section>"
  );
}
function above() {
  return (
    '<div class="between backbar">' +
    bt("back", icon("back") + " Back") +
    '<div class="row">' +
    bt("search", icon("search"), "", "Search") +
    soundBtn() +
    "</div></div>"
  );
}
function section(title) {
  return '<h2 class="slice sect">' + title + "</h2>";
}
function stores(i) {
  return (
    '<div class="row">' +
    bt("replay", icon("repeat") + " Replay effect", "primary") +
    favorite(i, "circle") +
    bt("read", icon("down"), "circle", "Read story") +
    "</div>"
  );
}
function comicLink(h) {
  if (h.id === 455 || h.id === 456)
    return link(
      "https://www.marvel.com/search?query=" + encodeURIComponent(h.name),
      "Find Marvel comics",
    );
  let q = h.id === 301 ? "Peter Parker" : h.real && h.real !== h.name ? h.real : h.name;
  if ([359, 421, 20, 316, 410, 433, 15, 419].includes(h.id)) q = h.full.split(" / ")[0];
  let res = [
    q,
    h.name,
    h.full.split(" / ")[0],
    h.pow?.[1].split("_(")[0].replaceAll("_", " "),
  ].find((v) => v && cHay.some((x) => x.includes(clean(v))));
  return res
    ? bt("relate:" + encodeURIComponent(res), "Search comics index " + icon("arrow"), "textlink")
    : link("https://www.marvel.com/search?query=" + encodeURIComponent(h.name), "Search Marvel");
}
function showHero(i, variant = 0) {
  frame("story");
  which = variant;
  now = i;
  let h = roster[i],
    a = info(i),
    sp = i === 301,
    s = spiders[variant],
    vrt = sp && variant > 0,
    base = h.extra || [],
    story = vrt ? s[4] : base[1] || h.bio,
    title = vrt ? s[3] : base[0],
    up = vrt ? s[5] : base[2],
    name = sp ? "Spider-Man" : h.name;
  accent(a[3]);
  let variants = sp
    ? '<div class="variants">' +
      spiders
        .map((v, j) =>
          bt(
            "variant:" + j,
            '<div class="photo">' +
              img([v[0], 50, 29]) +
              "</div><span>" +
              v[2] +
              "<small>" +
              v[1] +
              "</small></span>",
            variant === j ? "on" : "",
            "Read " + v[1] + " as Spider-Man",
          ),
        )
        .join("") +
      "</div>"
    : "";
  let part =
    '<div class="portrait ' +
    (sp ? "spider" : !a[0] ? "letters" : "") +
    '">' +
    (sp
      ? variants
      : a[0]
        ? '<div class="bg ' + (a[0].startsWith("tb") ? "tight" : "") + '">' + img(a) + "</div>"
        : '<div class="water" aria-hidden="true">' + esc(initials(h.name)) + "</div>") +
    '<div class="feature"><span class="eyebrow">' +
    (sp
      ? "Three worlds · " + s[2]
      : i === 418
        ? "Latveria · Comics & film"
        : [455, 456].includes(i)
          ? "Spider-Verse · Guest profile"
          : "Character archive &nbsp; / &nbsp; " + String(i + 1).padStart(3, 0)) +
    '</span><h1 class="big">' +
    esc(name) +
    '</h1><div class="sub">' +
    esc(sp ? "Peter Parker · " + s[1] : h.real || titles[h.t[0]]) +
    "</div>" +
    stores(i) +
    "</div></div>";
  let watch = vrt
    ? s[6]
        .split("|")
        .map((t) => '<span class="related">' + t + "</span>")
        .join("")
    : h.t
        .map((j) => bt("film:" + j, titles[j] + (films[j] ? " · " + films[j][1] : ""), "related"))
        .join("");
  let left =
    "<article>" +
    section("The story") +
    (title ? "<h3>" + title + "</h3>" : "") +
    story
      .split("//")
      .map((p) => "<p>" + esc(p) + "</p>")
      .join("") +
    (h.actor
      ? '<p class="act">On screen &nbsp; <strong>' + esc(sp ? s[1] : h.actor) + "</strong></p>"
      : "") +
    '<div class="topic">' +
    section("On screen") +
    '<div class="row">' +
    watch +
    '</div></div><div class="row topic">' +
    link(h.src, "Character reference") +
    (sp ? link("https://www.sonypictures.com/movies/spidermanbrandnewday", "Sony Pictures") : "") +
    (i === 418 ? link("https://movies.disney.com/avengers-doomsday", "Disney film guide") : "") +
    (a[0] ? link(refs[sp ? s[0] : a[0]], "Artwork") : "") +
    "</div></article>";
  let upgrades = up
    ? section(i === 418 ? "Upgrades in the comics" : "Power evolution") +
      up
        .split("^")
        .map((str) => {
          let [name, txt] = str.split("~");
          return '<div class="upgrade"><b>' + name + "</b><p>" + txt + "</p></div>";
        })
        .join("")
    : "";
  let read = base[3]
    ? '<div class="comicbox"><span class="eyebrow">From the comics</span><h3>' +
      base[3] +
      "</h3><p>" +
      base[4] +
      '</p><div class="row">' +
      (base[5] ? link(base[5], "Marvel reading guide") : "") +
      comicLink(h) +
      "</div></div>"
    : "";
  let other = roster
    .filter((x) => x.id !== i && x.t.includes(h.t[0]))
    .sort((x, y) => Number(!!y.art) - Number(!!x.art))
    .slice(0, 7);
  let alt = other.length
    ? '<div class="topic">' +
      section("Connected characters") +
      '<div class="row">' +
      other.map((r) => bt("hero:" + r.id, esc(r.name), "related")).join("") +
      "</div></div>"
    : "";
  let k = defaultOrder.indexOf(i),
    next = defaultOrder[(k + 1) % defaultOrder.length];
  view.innerHTML =
    above() +
    part +
    '<div id="story" class="story">' +
    left +
    "<aside>" +
    upgrades +
    read +
    powerBox(h.pow) +
    (!read
      ? '<div class="row topic">' +
        comicLink(h) +
        link(
          "https://marvel.fandom.com/wiki/Special:Search?query=" +
            encodeURIComponent(h.full.split(" / ")[0]),
          "Marvel Database",
        ) +
        "</div>"
      : "") +
    alt +
    '</aside></div><div class="between next line">' +
    bt("list", icon("back") + " All characters") +
    bt("hero:" + next, esc(roster[next].name) + icon("arrow")) +
    "</div>";
}
function showComic(id, tab) {
  frame("comic");
  now = id;
  kind = tab;
  let [n, k, y, c, align] = tab === 1 ? comics[id] : powers[id],
    tone = colors[id % 6],
    nick = n.replace(/ \(Earth-616\)/g, "").replace(/ \(.*\)$/, "");
  accent(tone);
  let key = aliasList[clean(nick)] || clean(nick),
    hit = tab === 1 ? powers.find((v) => clean(v[0]) === key) : null,
    similar = roster.filter((h) =>
      [h.name, h.real, h.full.split(" / ")[0]]
        .map(clean)
        .some((v) => v === key || v === clean(nick) || aliasList[v] === key),
    ),
    lookup =
      tab === 1
        ? "https://marvel.fandom.com/wiki/Special:Redirect/page/" + k
        : "https://marvel.fandom.com/wiki/" + y;
  view.innerHTML =
    above() +
    '<div class="portrait letters"><div class="water">' +
    esc(initials(nick)) +
    '</div><div class="feature"><span class="eyebrow">Marvel Comics · ' +
    (tab === 1 ? "2014 index" : "2023 power grid") +
    '</span><h1 class="big" style="font-size:clamp(36px,5vw,92px)">' +
    esc(n) +
    '</h1><div class="sub">' +
    (tab === 1 && y ? "First recorded appearance · " + esc(y) : "Marvel Database") +
    "</div>" +
    bt("again", icon("repeat") + " Replay effect", "primary") +
    '</div></div><div class="story"><article>' +
    section("Comic record") +
    (tab === 1
      ? "<p>" +
        (c
          ? "The 2014 index lists " +
            Number(c).toLocaleString("en-US") +
            " appearance" +
            (+c === 1 ? "" : "s") +
            " for this entry. "
          : "") +
        (align ? "Alignment in that edition was " + esc(align.toLowerCase()) + "." : "") +
        "</p>"
      : "<p>Compare the recorded abilities for this version. The source includes variants from other universes.</p>") +
    '<div class="row">' +
    link(lookup, "Open character history") +
    link("https://www.marvel.com/search?query=" + encodeURIComponent(nick), "Find Marvel comics") +
    "</div>" +
    (similar.length
      ? '<div class="topic">' +
        section("Related MCU names") +
        '<div class="row">' +
        similar.map((h) => bt("hero:" + h.id, h.full, "related")).join("") +
        "</div></div>"
      : "") +
    "</article><aside>" +
    powerBox(tab === 1 ? (hit ? hit.slice(1) : null) : [k, y]) +
    '<div class="topic">' +
    bt("relate:" + encodeURIComponent(nick), "Find related names " + icon("search"), "soft") +
    "</div></aside></div>";
}
function sources() {
  frame("sources");
  view.innerHTML =
    '<section class="page source"><h1 class="big">Sources & credits</h1><p>An independent fan archive. Marvel, its characters, film artwork and marks belong to their respective owners. This collection covers selected stories and includes spoilers. Screen and comic continuities can differ.</p>' +
    section("Screen archive") +
    "<p>502 screen profiles, including 455 entries from the MCU character index, 45 additional Marvel television profiles and two guest profiles from Sony’s animated Spider-Verse. Selected appearances are grouped by title. The movie timeline covers the 39 theatrical releases from Iron Man to Avengers: Doomsday. Profile lengths vary. Some characters have only a brief screen appearance.</p>" +
    [
      ["https://movies.disney.com/avengers-doomsday", "Disney · Avengers: Doomsday"],
      [
        "https://www.sonypictures.com/movies/spidermanbrandnewday",
        "Sony · Spider-Man: Brand New Day",
      ],
      ["https://en.wikipedia.org/wiki/List_of_Marvel_Cinematic_Universe_films", "Film order"],
      [
        "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_A%E2%80%93L",
        "Character index · A–L",
      ],
      [
        "https://en.wikipedia.org/wiki/Characters_of_the_Marvel_Cinematic_Universe:_M%E2%80%93Z",
        "Character index · M–Z",
      ],
    ]
      .map((z) => "<p>" + link(...z) + "</p>")
      .join("") +
    section("Comics & ratings") +
    '<p>The comics index is a historical extract of 16,376 Marvel Wikia records compiled by FiveThirtyEight in 2014. Names, debut years, appearance counts and alignment were selected and reformatted. The Thor entry uses his modern Marvel debut. Counts are historical, and there are gaps in the source. Entries can include aliases, alternate realities and non-MCU characters.</p><div class="row">' +
    link(
      "https://github.com/fivethirtyeight/data/tree/master/comic-characters",
      "FiveThirtyEight",
    ) +
    link("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0") +
    '</div><p>The 100 illustrated profiles have individual comic reading notes and ability histories. Other screen entries feature shorter story summaries. Power ratings come from Sanand’s February 2023 Marvel Database compilation. The scale covers recorded minimum and maximum values, independent of film versions. A dash means the value was unavailable. Screen credits and appearances were cross-referenced against Wikipedia’s character lists. The longer profiles include comic issue and storyline references.</p><div class="row">' +
    link("https://github.com/sanand0/marvel-powers", "Power data") +
    link("https://marvel.fandom.com/wiki/Power_Grid", "Scale") +
    link("https://creativecommons.org/licenses/by-sa/4.0/", "Wikipedia · CC BY-SA 4.0") +
    "</div><details><summary>Artwork sources</summary><ul>" +
    Object.entries(refs)
      .map(
        ([k, v]) =>
          "<li>" +
          link(
            v,
            { logo1: "Title artwork · Disney", tm0: "Peter Two", ag1: "Peter Three" }[k] ||
              roster.find((h) => h.art?.[0] === k)?.full ||
              k,
          ) +
          "</li>",
      )
      .join("") +
    "</ul></details><p>Typeset in Bebas Neue, Inter and Barlow Condensed. SIL Open Font License. Effects and synthesized sounds run locally in your browser. Online references open in a new tab.</p>" +
    bt("back", icon("back") + " Back", "soft") +
    "</section>";
}
function remember() {
  returnStack.push({
    screen,
    slide,
    query,
    kind,
    sort,
    phase,
    selectFilm,
    pager,
    now,
    which,
    y: scrollY,
    rails: Array.from(document.querySelectorAll(".strip"), (e) => e.scrollLeft),
  });
  if (returnStack.length > 40) returnStack.shift();
}
function back() {
  let s = returnStack.pop();
  if (!s) {
    home();
    return;
  }
  ({ slide, query, kind, sort, phase, selectFilm, pager, now, which } = s);
  switch (s.screen) {
    case "list":
    case "bookmarks":
      listing(s.screen === "bookmarks");
      break;
    case "timeline":
      timeline();
      break;
    case "story":
      showHero(now, which);
      break;
    case "comic":
      showComic(now, kind);
      break;
    case "sources":
      sources();
      break;
    default:
      home();
  }
  document.querySelectorAll(".strip").forEach((e, i) => (e.scrollLeft = s.rails[i] || 0));
  window.scrollTo(0, s.y);
}
function reset() {
  selectFilm = -1;
  pager = 0;
  kind = 0;
  query = "";
  sort = "featured";
}
function go(code) {
  let [d, arg, v] = code.split(":"),
    n = +arg;
  if (animating && d !== "skip") return;
  switch (d) {
    case "home":
      returnStack = [];
      slide = 0;
      home();
      break;
    case "slide":
      slide = n;
      feature();
      break;
    case "scroll": {
      let el = $("#rail" + n),
        t = el.scrollWidth - el.clientWidth;
      el.scrollTo({
        left:
          v > 0 && el.scrollLeft >= t - 4
            ? 0
            : v < 0 && el.scrollLeft < 4
              ? t
              : el.scrollLeft + v * el.clientWidth * 0.89,
        behavior: motion() ? "smooth" : "instant",
      });
      break;
    }
    case "audio":
      sound = !sound;
      if (sound) {
        wake();
        tone("core", 0.35);
      }
      document.querySelectorAll(".sound").forEach((el) => (el.outerHTML = soundBtn()));
      break;
    case "save":
      changeSave(n);
      break;
    case "list":
    case "bookmarks":
    case "search":
      remember();
      reset();
      listing(d === "bookmarks", d === "search");
      break;
    case "timeline":
      remember();
      phase = 0;
      timeline();
      break;
    case "phase":
      phase = n;
      timeline();
      break;
    case "film":
      remember();
      reset();
      selectFilm = n;
      listing();
      break;
    case "relate":
      remember();
      reset();
      kind = 1;
      query = decodeURIComponent(arg);
      listing();
      break;
    case "kind":
      kind = n;
      pager = 0;
      results();
      break;
    case "clear":
      query = "";
      $("#q").value = "";
      pager = 0;
      results();
      $("#q").focus();
      break;
    case "more":
      pager++;
      results();
      break;
    case "hero": {
      remember();
      let a = info(n);
      burst(a[4], a[3], n, () => showHero(n));
      break;
    }
    case "variant":
      showHero(301, n);
      break;
    case "replay": {
      let a = info(now);
      burst(a[4], a[3], now, () => window.scrollTo(0, 0), true);
      break;
    }
    case "read":
      $("#story").scrollIntoView({ behavior: motion() ? "smooth" : "instant" });
      break;
    case "comic":
    case "again": {
      let i = d === "again" ? now : n;
      if (d === "comic") remember();
      burst(modes[i % modes.length], colors[i % 6], i, () => showComic(i, kind), d === "again");
      break;
    }
    case "skip":
      finish();
      break;
    case "back":
      back();
      break;
    case "sources":
      remember();
      sources();
      break;
  }
}
document.addEventListener("click", (e) => {
  let el = e.target.closest("[data-do]");
  if (el) go(el.dataset.do);
});
window.addEventListener("keydown", (e) => {
  if (animating) {
    if (e.key === "Escape" || e.key === " ") finish();
    return;
  }
  if (e.key === "Escape") {
    if (e.target.tagName === "INPUT" && query) {
      go("clear");
      return;
    }
    if (screen !== "home") back();
    return;
  }
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  if (e.key === "/") {
    e.preventDefault();
    go("search");
  }
  if (screen === "home" && /Arrow(Left|Right)/.test(e.key)) {
    slide = (slide + (e.key === "ArrowLeft" ? 3 : 1)) % 4;
    feature();
  }
});
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(dust, 180);
});
home();
