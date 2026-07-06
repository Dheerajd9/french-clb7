/* Français CLB7 — app logic */
(() => {
"use strict";

/* ---------- deck assembly ---------- */
const ALL_VOCAB = [].concat(VOCAB_A1, VOCAB_A2, VOCAB_B);
const CARDS = [];
ALL_VOCAB.forEach((v, i) => CARDS.push({
  id: "v" + i, fr: v[0], ipa: v[1], phon: v[2], en: v[3],
  ex: v[4], exEn: v[5], lvl: v[6], type: "mot"
}));
PHRASES.forEach((p, i) => CARDS.push({
  id: "p" + i, fr: p[0], ipa: "", phon: p[1], en: p[2],
  ex: "", exEn: "", lvl: "phrase", type: p[3]
}));
const BY_ID = {};
CARDS.forEach(c => BY_ID[c.id] = c);

/* ---------- persistent state ---------- */
const LS_KEY = "clb7state_v1";
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    prog: {},                 // cardId -> FSRS card state
    settings: { newPerDay: 15, rate: 0.9, dir: "fr", autoSpeak: true },
    log: {},                  // yyyy-mm-dd -> {rev: n, new: n}
    intro: {}                 // yyyy-mm-dd -> count of new cards introduced
  };
}
function save() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }
function today() { return new Date().toISOString().slice(0, 10); }
function todayLog() {
  if (!S.log[today()]) S.log[today()] = { rev: 0, nw: 0 };
  return S.log[today()];
}

/* ---------- text-to-speech ---------- */
let frVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => v.lang.startsWith("fr"));
  frVoice = vs.find(v => v.lang === "fr-CA") || vs.find(v => v.lang === "fr-FR") || vs[0] || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function speak(text, rate) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = frVoice ? frVoice.lang : "fr-FR";
  if (frVoice) u.voice = frVoice;
  u.rate = rate || S.settings.rate;
  speechSynthesis.speak(u);
}

/* ---------- helpers ---------- */
const $ = sel => document.querySelector(sel);
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstChild;
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function norm(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- queue building ---------- */
function dueCards(now) {
  now = now || Date.now();
  return Object.keys(S.prog)
    .filter(id => S.prog[id].state > 0 && S.prog[id].due <= now && BY_ID[id])
    .sort((a, b) => S.prog[a].due - S.prog[b].due);
}
function newCardsAvail() {
  const introduced = S.intro[today()] || 0;
  const left = Math.max(0, S.settings.newPerDay - introduced);
  if (!left) return [];
  return CARDS.filter(c => !S.prog[c.id]).slice(0, left).map(c => c.id);
}
function streak() {
  let n = 0;
  const d = new Date();
  for (;;) {
    const k = d.toISOString().slice(0, 10);
    if (S.log[k] && S.log[k].rev > 0) { n++; d.setDate(d.getDate() - 1); }
    else if (k === today()) { d.setDate(d.getDate() - 1); }  // today not done yet doesn't break streak
    else break;
  }
  return n;
}

/* ---------- router ---------- */
const app = $("#app");
const tabs = document.querySelectorAll(".tab");
function go(page) {
  tabs.forEach(t => t.classList.toggle("active", t.dataset.page === page));
  window.scrollTo(0, 0);
  PAGES[page]();
}
tabs.forEach(t => t.addEventListener("click", () => go(t.dataset.page)));

/* ---------- pages ---------- */
const PAGES = { home, review, practice, exam };

function home() {
  const due = dueCards().length;
  const nw = newCardsAvail().length;
  const learned = Object.keys(S.prog).length;
  const mature = Object.keys(S.prog).filter(id => S.prog[id].s >= 21).length;
  const tl = todayLog();
  app.innerHTML = `
  <div class="hero">
    <h1>🇫🇷 Français CLB7</h1>
    <p class="sub">TEF / TCF Canada — objectif CLB 7</p>
  </div>
  <div class="grid2">
    <div class="stat"><b>${due}</b><span>à réviser</span></div>
    <div class="stat"><b>${nw}</b><span>nouveaux mots</span></div>
    <div class="stat"><b>${streak()}🔥</b><span>jours de suite</span></div>
    <div class="stat"><b>${tl.rev}</b><span>révisions aujourd'hui</span></div>
  </div>
  <button class="big primary" id="startBtn">${due + nw > 0 ? "Commencer la session ▶" : "Session terminée ✓ (réviser quand même)"}</button>
  <div class="card">
    <h3>Progression</h3>
    <p>${learned} / ${CARDS.length} cartes commencées · ${mature} matures (intervalle ≥ 21 j)</p>
    <div class="bar"><div style="width:${Math.round(100 * learned / CARDS.length)}%"></div></div>
  </div>
  <div class="card">
    <h3>🎯 Scores CLB 7 requis</h3>
    <p class="small"><b>TEF Canada</b> — ${CLB7.tef.map(x => x[0].split("(")[1].replace(")", "") + " " + x[1]).join(" · ")}</p>
    <p class="small"><b>TCF Canada</b> — ${CLB7.tcf.map(x => x[0].split("(")[1].replace(")", "") + " " + x[1]).join(" · ")}</p>
    <p class="small warn">${CLB7.note}</p>
  </div>
  <div class="card">
    <h3>⚙️ Réglages</h3>
    <label>Nouvelles cartes / jour
      <input type="number" id="setNew" min="0" max="100" value="${S.settings.newPerDay}">
    </label>
    <label>Vitesse audio <span id="rateVal">${S.settings.rate}</span>
      <input type="range" id="setRate" min="0.5" max="1.2" step="0.1" value="${S.settings.rate}">
    </label>
    <label>Sens des cartes
      <select id="setDir">
        <option value="fr" ${S.settings.dir === "fr" ? "selected" : ""}>Français → Anglais</option>
        <option value="en" ${S.settings.dir === "en" ? "selected" : ""}>Anglais → Français</option>
        <option value="mix" ${S.settings.dir === "mix" ? "selected" : ""}>Mélangé</option>
      </select>
    </label>
    <label><input type="checkbox" id="setAuto" ${S.settings.autoSpeak ? "checked" : ""}> Prononcer automatiquement</label>
    <button class="danger small-btn" id="resetBtn">Réinitialiser tout le progrès</button>
  </div>
  <p class="small center">💡 Ajoutez cette page à l'écran d'accueil : Safari → Partager → « Sur l'écran d'accueil »</p>`;
  $("#startBtn").onclick = () => go("review");
  $("#setNew").onchange = e => { S.settings.newPerDay = +e.target.value || 0; save(); };
  $("#setRate").oninput = e => { S.settings.rate = +e.target.value; $("#rateVal").textContent = e.target.value; save(); };
  $("#setDir").onchange = e => { S.settings.dir = e.target.value; save(); };
  $("#setAuto").onchange = e => { S.settings.autoSpeak = e.target.checked; save(); };
  $("#resetBtn").onclick = () => {
    if (confirm("Effacer TOUT le progrès ? Irréversible.")) {
      localStorage.removeItem(LS_KEY); S = load(); home();
    }
  };
}

/* ---------- review (flashcards + FSRS) ---------- */
let queue = [], qi = 0;
function review() {
  const due = dueCards();
  const nw = newCardsAvail();
  queue = due.concat(nw);
  if (!queue.length) {
    // free extra review of weakest cards
    queue = Object.keys(S.prog).sort((a, b) => S.prog[a].s - S.prog[b].s).slice(0, 10);
  }
  if (!queue.length) {
    app.innerHTML = `<div class="card center"><h3>Rien à réviser 🎉</h3><p>Revenez demain ou augmentez les nouvelles cartes/jour.</p></div>`;
    return;
  }
  qi = 0;
  showCard();
}

function showCard() {
  if (qi >= queue.length) {
    const tl = todayLog();
    app.innerHTML = `<div class="card center">
      <h3>Session terminée ! 🎉</h3>
      <p>${tl.rev} révisions aujourd'hui · série de ${streak()} jour(s) 🔥</p>
      <button class="big primary" id="moreBtn">Encore 10 cartes</button>
      <button class="big" id="homeBtn">Accueil</button></div>`;
    $("#moreBtn").onclick = review;
    $("#homeBtn").onclick = () => go("home");
    return;
  }
  const id = queue[qi];
  const c = BY_ID[id];
  const prog = S.prog[id] || SRS.newCard();
  const isNew = !S.prog[id];
  let dir = S.settings.dir;
  if (dir === "mix") dir = Math.random() < 0.5 ? "fr" : "en";
  const front = dir === "fr" ? c.fr : c.en;

  app.innerHTML = `
  <div class="progress-line">${qi + 1} / ${queue.length} ${isNew ? '<span class="badge new">NOUVEAU</span>' : ""} <span class="badge">${esc(c.lvl)}</span></div>
  <div class="flash">
    <div class="front">${esc(front)}</div>
    <div id="hintZone"></div>
    <div id="backZone" class="hidden">
      <hr>
      <div class="fr-line">${esc(c.fr)} <button class="spk" id="spkWord">🔊</button></div>
      ${c.ipa ? `<div class="ipa">/${esc(c.ipa)}/</div>` : ""}
      <div class="phon">🗣 ${esc(c.phon)}</div>
      <div class="en">${esc(c.en)}</div>
      ${c.ex ? `<div class="ex">« ${esc(c.ex)} » <button class="spk" id="spkEx">🔊</button><br><span class="exen">${esc(c.exEn)}</span></div>` : ""}
    </div>
  </div>
  <div id="controls">
    <button class="big" id="hintBtn">💡 Indice</button>
    <button class="big primary" id="revealBtn">Afficher la réponse</button>
  </div>`;

  if (dir === "fr" && S.settings.autoSpeak) speak(c.fr);
  $("#hintBtn").onclick = () => {
    $("#hintZone").innerHTML = dir === "fr"
      ? `<div class="hint">🗣 ${esc(c.phon)} · ${esc(c.en.charAt(0))}…</div>`
      : `<div class="hint">${esc(c.fr.charAt(0))}… · 🗣 ${esc(c.phon)}</div>`;
  };
  $("#revealBtn").onclick = () => reveal(id, prog, c);
}

function reveal(id, prog, c) {
  $("#backZone").classList.remove("hidden");
  $("#hintZone").innerHTML = "";
  const ivls = SRS.previewIntervals(prog);
  $("#controls").innerHTML = `
    <div class="grade-row">
      <button class="grade again" data-g="1">Encore<br><span>${ivls[0]}</span></button>
      <button class="grade hard" data-g="2">Difficile<br><span>${ivls[1]}</span></button>
      <button class="grade good" data-g="3">Bien<br><span>${ivls[2]}</span></button>
      <button class="grade easy" data-g="4">Facile<br><span>${ivls[3]}</span></button>
    </div>`;
  const spkW = $("#spkWord"); if (spkW) spkW.onclick = () => speak(c.fr);
  const spkE = $("#spkEx"); if (spkE) spkE.onclick = () => speak(c.ex);
  if (S.settings.autoSpeak && S.settings.dir === "en") speak(c.fr);
  document.querySelectorAll(".grade").forEach(b => b.onclick = () => {
    const g = +b.dataset.g;
    const isNew = !S.prog[id];
    S.prog[id] = SRS.review(prog, g);
    const tl = todayLog();
    tl.rev++;
    if (isNew) {
      tl.nw++;
      S.intro[today()] = (S.intro[today()] || 0) + 1;
    }
    save();
    // failed cards return later in this session
    if (g === 1 && queue.indexOf(id, qi + 1) === -1) queue.push(id);
    qi++;
    showCard();
  });
}

/* ---------- practice hub ---------- */
function practice() {
  app.innerHTML = `
  <h2>Pratiquer</h2>
  <div class="menu">
    <button class="big" id="mDict">🎧 Dictée (écoute)</button>
    <button class="big" id="mSpeak">🎤 Prononciation (parole)</button>
    <button class="big" id="mQuiz">✅ Quiz (choix multiple)</button>
    <button class="big" id="mVerb">📖 Conjugaison</button>
    <button class="big" id="mShadow">🔁 Répétition (shadowing)</button>
  </div>`;
  $("#mDict").onclick = dictation;
  $("#mSpeak").onclick = speaking;
  $("#mQuiz").onclick = quiz;
  $("#mVerb").onclick = verbs;
  $("#mShadow").onclick = shadowing;
}

/* — dictation: TTS reads, user types — */
let dictIdx = -1;
function dictation() {
  const pool = DICTATION;
  dictIdx = Math.floor(Math.random() * pool.length);
  const [sentence, lvl] = pool[dictIdx];
  app.innerHTML = `
  <h2>🎧 Dictée <span class="badge">${lvl}</span></h2>
  <p class="small">Écoutez et écrivez la phrase. (Le TTS de l'iPhone lit en français.)</p>
  <button class="big primary" id="playBtn">▶ Écouter</button>
  <button class="big" id="slowBtn">🐢 Lentement</button>
  <textarea id="dictIn" rows="3" placeholder="Écrivez ici…" autocapitalize="off"></textarea>
  <button class="big primary" id="checkBtn">Vérifier</button>
  <div id="dictResult"></div>
  <button class="big" id="nextDict">Phrase suivante →</button>
  <button class="big" id="backP">← Retour</button>`;
  $("#playBtn").onclick = () => speak(sentence);
  $("#slowBtn").onclick = () => speak(sentence, 0.6);
  $("#checkBtn").onclick = () => {
    const user = norm($("#dictIn").value);
    const target = norm(sentence);
    const uw = user.split(" ").filter(Boolean);
    const tw = target.split(" ").filter(Boolean);
    const tset = {};
    tw.forEach(w => tset[w] = (tset[w] || 0) + 1);
    let hit = 0;
    uw.forEach(w => { if (tset[w] > 0) { hit++; tset[w]--; } });
    const pct = tw.length ? Math.round(100 * hit / tw.length) : 0;
    const marked = tw.map(w => uw.includes(w) ? `<span class="ok">${esc(w)}</span>` : `<b class="miss">${esc(w)}</b>`).join(" ");
    $("#dictResult").innerHTML = `
      <div class="card"><h3>${pct >= 80 ? "👏" : pct >= 50 ? "👍" : "💪"} ${pct} %</h3>
      <p>Phrase : ${marked}</p>
      <p class="small">« ${esc(sentence)} »</p></div>`;
  };
  $("#nextDict").onclick = dictation;
  $("#backP").onclick = practice;
  setTimeout(() => speak(sentence), 400);
}

/* — speaking: speech recognition compares your pronunciation — */
function speaking() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const c = CARDS[Math.floor(Math.random() * ALL_VOCAB.length)];
  app.innerHTML = `
  <h2>🎤 Prononciation</h2>
  <div class="flash">
    <div class="front">${esc(c.fr)}</div>
    <div class="phon">🗣 ${esc(c.phon)}</div>
    ${c.ipa ? `<div class="ipa">/${esc(c.ipa)}/</div>` : ""}
    <button class="spk" id="hearBtn">🔊 Écouter le modèle</button>
  </div>
  ${SR ? `<button class="big primary" id="recBtn">🎙 Appuyer et parler</button><div id="srResult"></div>`
       : `<div class="card warn"><p>La reconnaissance vocale n'est pas disponible dans ce navigateur. Utilisez le mode Shadowing : écoutez puis répétez à voix haute en comparant avec le modèle.</p></div>`}
  <button class="big" id="nextSp">Mot suivant →</button>
  <button class="big" id="backP">← Retour</button>`;
  $("#hearBtn").onclick = () => speak(c.fr);
  $("#nextSp").onclick = speaking;
  $("#backP").onclick = practice;
  if (SR) {
    $("#recBtn").onclick = () => {
      const rec = new SR();
      rec.lang = "fr-FR";
      rec.interimResults = false;
      $("#srResult").innerHTML = `<p class="small center">🎙 J'écoute…</p>`;
      rec.onresult = e => {
        const said = e.results[0][0].transcript;
        const ok = norm(said) === norm(c.fr) || norm(said).includes(norm(c.fr)) || norm(c.fr).includes(norm(said));
        $("#srResult").innerHTML = `<div class="card"><h3>${ok ? "✅ Bien prononcé !" : "🔁 Réessayez"}</h3>
          <p>Vous avez dit : « ${esc(said)} »</p>
          <p>Cible : « ${esc(c.fr)} »</p></div>`;
      };
      rec.onerror = ev => {
        $("#srResult").innerHTML = `<div class="card warn"><p>Micro indisponible (${esc(ev.error)}). Essayez le shadowing.</p></div>`;
      };
      rec.start();
    };
  }
  speak(c.fr);
}

/* — shadowing: listen & repeat drill — */
let shIdx = 0;
function shadowing() {
  const pool = PHRASES;
  const p = pool[shIdx % pool.length];
  app.innerHTML = `
  <h2>🔁 Shadowing</h2>
  <p class="small">1. Écoutez  2. Répétez à voix haute immédiatement  3. Encore 2 fois. Méthode prouvée pour la fluidité orale.</p>
  <div class="flash">
    <div class="front" style="font-size:1.3rem">${esc(p[0])}</div>
    <div class="phon">🗣 ${esc(p[1])}</div>
    <div class="en">${esc(p[2])}</div>
  </div>
  <button class="big primary" id="playSh">▶ Écouter</button>
  <button class="big" id="slowSh">🐢 Lentement</button>
  <button class="big" id="nextSh">Phrase suivante →</button>
  <button class="big" id="backP">← Retour</button>`;
  $("#playSh").onclick = () => speak(p[0]);
  $("#slowSh").onclick = () => speak(p[0], 0.6);
  $("#nextSh").onclick = () => { shIdx++; shadowing(); };
  $("#backP").onclick = practice;
  speak(p[0]);
}

/* — quiz: multiple choice — */
let quizScore = { ok: 0, total: 0 };
function quiz() {
  const c = CARDS[Math.floor(Math.random() * ALL_VOCAB.length)];
  const wrong = shuffle(CARDS.filter(x => x.id !== c.id && x.type === "mot").slice(0)).slice(0, 3);
  const opts = shuffle([c].concat(wrong));
  const askFr = Math.random() < 0.5;
  app.innerHTML = `
  <h2>✅ Quiz <span class="small">${quizScore.ok}/${quizScore.total}</span></h2>
  <div class="flash"><div class="front">${esc(askFr ? c.fr : c.en)}</div>
  ${askFr ? `<button class="spk" id="qSpk">🔊</button>` : ""}</div>
  <div class="menu" id="qOpts">
    ${opts.map(o => `<button class="big opt" data-id="${o.id}">${esc(askFr ? o.en : o.fr)}</button>`).join("")}
  </div>
  <button class="big" id="backP">← Retour</button>`;
  const qs = $("#qSpk"); if (qs) qs.onclick = () => speak(c.fr);
  if (askFr && S.settings.autoSpeak) speak(c.fr);
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    quizScore.total++;
    if (b.dataset.id === c.id) {
      quizScore.ok++;
      b.classList.add("correct");
      setTimeout(quiz, 600);
    } else {
      b.classList.add("wrong");
      document.querySelectorAll(".opt").forEach(x => { if (x.dataset.id === c.id) x.classList.add("correct"); });
      setTimeout(quiz, 1500);
    }
  });
  $("#backP").onclick = practice;
}

/* — verb conjugation drill — */
function verbs() {
  const v = VERBS[Math.floor(Math.random() * VERBS.length)];
  const tKeys = Object.keys(TENSES);
  const tk = tKeys[Math.floor(Math.random() * tKeys.length)];
  const pi = Math.floor(Math.random() * 6);
  const answer = v.t[tk][pi];
  const pron = PRONOUNS[pi];
  app.innerHTML = `
  <h2>📖 Conjugaison</h2>
  <div class="flash">
    <div class="small center">${TENSES[tk]}</div>
    <div class="front">${esc(pron)} + <b>${esc(v.inf)}</b></div>
    <div class="en">${esc(v.en)}</div>
    <div id="vAns" class="hidden">
      <hr><div class="fr-line">${esc(pron)} ${esc(answer)} <button class="spk" id="vSpk">🔊</button></div>
      <details><summary class="small">Tableau complet — ${TENSES[tk]}</summary>
        <table class="conj">${v.t[tk].map((f, i) => `<tr><td>${PRONOUNS[i]}</td><td><b>${esc(f)}</b></td></tr>`).join("")}</table>
      </details>
    </div>
  </div>
  <button class="big primary" id="showV">Afficher la réponse</button>
  <button class="big" id="nextV">Verbe suivant →</button>
  <button class="big" id="backP">← Retour</button>`;
  $("#showV").onclick = () => {
    $("#vAns").classList.remove("hidden");
    $("#vSpk").onclick = () => speak(pron.split("/")[0] + " " + answer);
    speak(pron.split("/")[0] + " " + answer);
  };
  $("#nextV").onclick = verbs;
  $("#backP").onclick = practice;
}

/* ---------- exam page ---------- */
function exam() {
  app.innerHTML = `
  <h2>Examen TEF / TCF</h2>
  <div class="card">
    <h3>🎯 Objectif CLB 7</h3>
    <table class="conj">
      <tr><th colspan="2">TEF Canada</th></tr>
      ${CLB7.tef.map(x => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join("")}
      <tr><th colspan="2">TCF Canada</th></tr>
      ${CLB7.tcf.map(x => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join("")}
    </table>
    <p class="small warn">${CLB7.note}</p>
  </div>
  <h3>✍️ Expression écrite — sujets & modèles</h3>
  ${WRITING_PROMPTS.map((w, i) => `
    <details class="card"><summary><b>${esc(w.title)}</b></summary>
      <p><b>Sujet :</b> ${esc(w.prompt)}</p>
      <p class="small warn">💡 ${esc(w.tips)}</p>
      <details><summary>Voir le modèle de réponse</summary>
        <p class="model">${esc(w.model).replace(/\n/g, "<br>")}</p>
        <button class="spk" data-wm="${i}">🔊 Écouter le modèle</button>
      </details>
    </details>`).join("")}
  <h3>🎤 Expression orale — scénarios</h3>
  ${SPEAKING_PROMPTS.map(s => `
    <details class="card"><summary><b>${esc(s.title)}</b></summary>
      <p><b>Sujet :</b> ${esc(s.prompt)}</p>
      <p class="small warn">💡 ${esc(s.tips)}</p>
      <p><b>Points à couvrir :</b></p>
      <ul>${s.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
    </details>`).join("")}
  <div class="card">
    <h3>📅 Plan de travail quotidien (45-60 min)</h3>
    <ul class="small">
      <li><b>15 min</b> — Révision des cartes (onglet Réviser) : la répétition espacée d'abord, toujours.</li>
      <li><b>10 min</b> — Dictée : 3-4 phrases (écoute fine = points TEF/TCF).</li>
      <li><b>10 min</b> — Shadowing : 5 phrases à voix haute, 3 répétitions chacune.</li>
      <li><b>15 min</b> — Alterné : lundi/mercredi écrit (un sujet), mardi/jeudi oral (un scénario, chronométré), vendredi conjugaison + quiz.</li>
      <li><b>Bonus</b> — Radio-Canada Ohdio, journal en français facile (RFI) pendant les trajets.</li>
    </ul>
  </div>`;
  document.querySelectorAll("[data-wm]").forEach(b => b.onclick = () => {
    speak(WRITING_PROMPTS[+b.dataset.wm].model.slice(0, 400));
  });
}

/* ---------- boot ---------- */
go("home");
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
})();
