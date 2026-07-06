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
VOCAB_CAT.forEach((v, i) => CARDS.push({
  id: "c" + i, fr: v[0], ipa: "", phon: v[1], en: v[2],
  ex: v[3], exEn: v[4], lvl: "thème", type: v[5]
}));
const BY_ID = {};
CARDS.forEach(c => BY_ID[c.id] = c);
const WORD_CARDS = CARDS.filter(c => c.id[0] !== "p");   // words incl. categorized, no phrases
const ART_POOL = VOCAB_CAT.filter(v => /^(un|une|le|la) /.test(v[0]));

/* ---------- persistent state ---------- */
const LS_KEY = "clb7state_v1";
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (!s.lessons) s.lessons = {};           // migrate pre-curriculum saves
      if (!s.settings.lang) s.settings.lang = "en"; // migrate pre-i18n saves
      return s;
    }
  } catch (e) {}
  return {
    prog: {},                 // cardId -> FSRS card state
    settings: { newPerDay: 15, rate: 0.9, dir: "fr", autoSpeak: true, lang: "en" },
    log: {},                  // yyyy-mm-dd -> {rev: n, new: n}
    intro: {},                // yyyy-mm-dd -> count of new cards introduced
    lessons: {}               // "level-topic" -> true when completed
  };
}
function save() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }
function today() { return new Date().toISOString().slice(0, 10); }
function todayLog() {
  if (!S.log[today()]) S.log[today()] = { rev: 0, nw: 0 };
  return S.log[today()];
}

/* ---------- UI language (English default for beginners) ---------- */
const L10N = {
en: {
 navHome:"Home", navLessons:"Lessons", navReview:"Review", navPractice:"Practice", navExam:"Exam",
 sub:"TEF / TCF Canada — target: CLB 7",
 toReview:"cards to review", newWords:"new words today", streak:"day streak", revToday:"reviews today",
 start:"Start session ▶", startDone:"Done for today ✓ (review anyway)",
 progress:"Progress", started:"cards started", mature:"mature (interval ≥ 21 d)",
 scores:"🎯 CLB 7 required scores",
 settings:"⚙️ Settings", lang:"App language", newDay:"New cards per day", speed:"Audio speed",
 dirLbl:"Flashcard direction", dirFr:"French → English", dirEn:"English → French", dirMix:"Mixed",
 auto:"Auto-pronounce French", reset:"Reset all progress",
 resetQ:"Erase ALL progress? This cannot be undone.",
 tip:"💡 Install on iPhone: Safari → Share → “Add to Home Screen”",
 nothing:"Nothing to review 🎉", comeBack:"Come back tomorrow, or raise new cards/day in Settings.",
 sessionEnd:"Session complete! 🎉", more:"10 more cards", homeBtn:"Home",
 newB:"NEW", hint:"💡 Hint", show:"Show answer",
 gAgain:"Again", gHard:"Hard", gGood:"Good", gEasy:"Easy",
 pTitle:"Practice",
 mDict:"🎧 Dictation (listening)", mSpeak:"🎤 Pronunciation (speaking)", mQuiz:"✅ Quiz (multiple choice)",
 mTrans:"🔄 Translation (English → French)", mArt:"⚖️ Articles & gender (un/une, le/la)",
 mFill:"✏️ Verb fill-in-the-blank", mBuild:"🧩 Build the sentence",
 mVerb:"📖 Conjugation tables", mShadow:"🔁 Listen & repeat (shadowing)",
 listen:"▶ Listen", slow:"🐢 Slowly", checkB:"Check", backB:"← Back",
 dictH:"🎧 Dictation", dictTip:"Listen, then type the sentence. (Your phone reads it in French.)",
 typeHere:"Type what you hear…", nextSent:"Next sentence →", sentence:"Sentence",
 spH:"🎤 Pronunciation", hear:"🔊 Hear the model", rec:"🎙 Press and speak", listening:"🎙 Listening…",
 wellSaid:"✅ Well pronounced!", tryAgain:"🔁 Try again", youSaid:"You said", target:"Target",
 noSR:"Speech recognition isn't available in this browser. Use Shadowing instead: listen, then repeat out loud.",
 micErr:"Microphone unavailable", nextWord:"Next word →",
 shH:"🔁 Shadowing", shTip:"1. Listen  2. Repeat out loud immediately  3. Twice more. Proven method for speaking fluency.",
 quizH:"✅ Quiz",
 trH:"🔄 Translation", writeFr:"Write it in French:", yourAnswer:"Your answer in French…",
 correct:"✅ Correct!", notQuite:"❌ Not quite",
 artH:"⚖️ Articles", whichArt:"Which article?",
 fillH:"✏️ Fill in the blank", writeForm:"Type the conjugated form…",
 buildH:"🧩 Build the sentence", translate:"Translate:", clear:"↺ Clear",
 perfect:"✅ Perfect!", notYet:"❌ Not yet",
 vbH:"📖 Conjugation", nextVerb:"Next verb →", fullTable:"Full table",
 lsH:"Lessons", byTheme:"📦 Vocabulary by theme", words:"words", level:"Level",
 topicsDone:"topics completed",
 artTip:"Always learn the article with the noun: “une voiture”, never just “voiture”.",
 examplesH:"Examples", miniQuiz:"Mini-quiz", questions:"questions", questionW:"Question",
 perfectQ:"🏆 Perfect!", doneQ:"✅ Topic complete", good:"correct answers",
 nextTopic:"Next topic →", backTopics:"← Topics", backLevels:"← Levels", backThemes:"← Themes",
 exH:"TEF / TCF Exam", goal:"🎯 CLB 7 target scores",
 wrH:"✍️ Writing — prompts & model answers", spPH:"🎤 Speaking — scenarios",
 subject:"Topic:", seeModel:"See model answer", hearModel:"🔊 Hear the model", points:"Points to cover:",
 planH:"📅 Daily plan (45–60 min)",
 plan1:"<b>15 min</b> — Flashcards (Review tab): spaced repetition first, always.",
 plan2:"<b>10 min</b> — Dictation: 3-4 sentences (sharp listening = TEF/TCF points).",
 plan3:"<b>10 min</b> — Shadowing: 5 phrases out loud, 3 repeats each.",
 plan4:"<b>15 min</b> — Alternate: Mon/Wed writing (one prompt), Tue/Thu speaking (one timed scenario), Fri verbs + quiz.",
 plan5:"<b>Bonus</b> — Radio-Canada Ohdio or RFI « journal en français facile » during commutes."
},
fr: {
 navHome:"Accueil", navLessons:"Leçons", navReview:"Réviser", navPractice:"Pratiquer", navExam:"Examen",
 sub:"TEF / TCF Canada — objectif CLB 7",
 toReview:"à réviser", newWords:"nouveaux mots", streak:"jours de suite", revToday:"révisions aujourd'hui",
 start:"Commencer la session ▶", startDone:"Session terminée ✓ (réviser quand même)",
 progress:"Progression", started:"cartes commencées", mature:"matures (intervalle ≥ 21 j)",
 scores:"🎯 Scores CLB 7 requis",
 settings:"⚙️ Réglages", lang:"Langue de l'application", newDay:"Nouvelles cartes / jour", speed:"Vitesse audio",
 dirLbl:"Sens des cartes", dirFr:"Français → Anglais", dirEn:"Anglais → Français", dirMix:"Mélangé",
 auto:"Prononcer automatiquement", reset:"Réinitialiser tout le progrès",
 resetQ:"Effacer TOUT le progrès ? Irréversible.",
 tip:"💡 Sur iPhone : Safari → Partager → « Sur l'écran d'accueil »",
 nothing:"Rien à réviser 🎉", comeBack:"Revenez demain ou augmentez les nouvelles cartes/jour.",
 sessionEnd:"Session terminée ! 🎉", more:"Encore 10 cartes", homeBtn:"Accueil",
 newB:"NOUVEAU", hint:"💡 Indice", show:"Afficher la réponse",
 gAgain:"Encore", gHard:"Difficile", gGood:"Bien", gEasy:"Facile",
 pTitle:"Pratiquer",
 mDict:"🎧 Dictée (écoute)", mSpeak:"🎤 Prononciation (parole)", mQuiz:"✅ Quiz (choix multiple)",
 mTrans:"🔄 Traduction (anglais → français)", mArt:"⚖️ Articles & genre (un/une, le/la)",
 mFill:"✏️ Conjugaison à trous", mBuild:"🧩 Construire la phrase",
 mVerb:"📖 Tableaux de conjugaison", mShadow:"🔁 Répétition (shadowing)",
 listen:"▶ Écouter", slow:"🐢 Lentement", checkB:"Vérifier", backB:"← Retour",
 dictH:"🎧 Dictée", dictTip:"Écoutez et écrivez la phrase.",
 typeHere:"Écrivez ici…", nextSent:"Phrase suivante →", sentence:"Phrase",
 spH:"🎤 Prononciation", hear:"🔊 Écouter le modèle", rec:"🎙 Appuyer et parler", listening:"🎙 J'écoute…",
 wellSaid:"✅ Bien prononcé !", tryAgain:"🔁 Réessayez", youSaid:"Vous avez dit", target:"Cible",
 noSR:"La reconnaissance vocale n'est pas disponible. Utilisez le shadowing : écoutez puis répétez à voix haute.",
 micErr:"Micro indisponible", nextWord:"Mot suivant →",
 shH:"🔁 Shadowing", shTip:"1. Écoutez  2. Répétez immédiatement  3. Encore 2 fois. Méthode prouvée pour la fluidité.",
 quizH:"✅ Quiz",
 trH:"🔄 Traduction", writeFr:"Écrivez en français :", yourAnswer:"Votre réponse en français…",
 correct:"✅ Correct !", notQuite:"❌ Pas tout à fait",
 artH:"⚖️ Articles", whichArt:"Quel article ?",
 fillH:"✏️ Conjugaison à trous", writeForm:"Écrivez la forme conjuguée…",
 buildH:"🧩 Construire la phrase", translate:"Traduisez :", clear:"↺ Effacer",
 perfect:"✅ Parfait !", notYet:"❌ Pas encore",
 vbH:"📖 Conjugaison", nextVerb:"Verbe suivant →", fullTable:"Tableau complet",
 lsH:"Leçons", byTheme:"📦 Vocabulaire par thème", words:"mots", level:"Niveau",
 topicsDone:"sujets terminés",
 artTip:"Apprenez toujours l'article avec le nom : « une voiture », jamais « voiture ».",
 examplesH:"Exemples", miniQuiz:"Mini-quiz", questions:"questions", questionW:"Question",
 perfectQ:"🏆 Parfait !", doneQ:"✅ Sujet terminé", good:"bonnes réponses",
 nextTopic:"Sujet suivant →", backTopics:"← Sujets", backLevels:"← Niveaux", backThemes:"← Thèmes",
 exH:"Examen TEF / TCF", goal:"🎯 Objectif CLB 7",
 wrH:"✍️ Expression écrite — sujets & modèles", spPH:"🎤 Expression orale — scénarios",
 subject:"Sujet :", seeModel:"Voir le modèle de réponse", hearModel:"🔊 Écouter le modèle", points:"Points à couvrir :",
 planH:"📅 Plan de travail quotidien (45-60 min)",
 plan1:"<b>15 min</b> — Révision des cartes (onglet Réviser) : la répétition espacée d'abord, toujours.",
 plan2:"<b>10 min</b> — Dictée : 3-4 phrases (écoute fine = points TEF/TCF).",
 plan3:"<b>10 min</b> — Shadowing : 5 phrases à voix haute, 3 répétitions chacune.",
 plan4:"<b>15 min</b> — Alterné : lundi/mercredi écrit, mardi/jeudi oral (chronométré), vendredi conjugaison + quiz.",
 plan5:"<b>Bonus</b> — Radio-Canada Ohdio, journal en français facile (RFI) pendant les trajets."
}
};
function T(k) { return (L10N[S.settings.lang] || L10N.en)[k] || L10N.en[k] || k; }
function applyNavLang() {
  const keys = { home: "navHome", lessons: "navLessons", review: "navReview", practice: "navPractice", exam: "navExam" };
  document.querySelectorAll(".tab").forEach(t => {
    const ico = t.querySelector(".ico").outerHTML;
    t.innerHTML = ico + T(keys[t.dataset.page]);
  });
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
const PAGES = { home, lessons, review, practice, exam };

function home() {
  const due = dueCards().length;
  const nw = newCardsAvail().length;
  const learned = Object.keys(S.prog).length;
  const mature = Object.keys(S.prog).filter(id => S.prog[id].s >= 21).length;
  const tl = todayLog();
  app.innerHTML = `
  <div class="hero">
    <h1>🇫🇷 Français CLB7</h1>
    <p class="sub">${T("sub")}</p>
  </div>
  <div class="grid2">
    <div class="stat"><b>${due}</b><span>${T("toReview")}</span></div>
    <div class="stat"><b>${nw}</b><span>${T("newWords")}</span></div>
    <div class="stat"><b>${streak()}🔥</b><span>${T("streak")}</span></div>
    <div class="stat"><b>${tl.rev}</b><span>${T("revToday")}</span></div>
  </div>
  <button class="big primary" id="startBtn">${due + nw > 0 ? T("start") : T("startDone")}</button>
  <div class="card">
    <h3>${T("progress")}</h3>
    <p>${learned} / ${CARDS.length} ${T("started")} · ${mature} ${T("mature")}</p>
    <div class="bar"><div style="width:${Math.round(100 * learned / CARDS.length)}%"></div></div>
  </div>
  <div class="card">
    <h3>${T("scores")}</h3>
    <p class="small"><b>TEF Canada</b> — ${CLB7.tef.map(x => x[0].split("(")[1].replace(")", "") + " " + x[1]).join(" · ")}</p>
    <p class="small"><b>TCF Canada</b> — ${CLB7.tcf.map(x => x[0].split("(")[1].replace(")", "") + " " + x[1]).join(" · ")}</p>
    <p class="small warn">${CLB7.note}</p>
  </div>
  <div class="card">
    <h3>${T("settings")}</h3>
    <label>${T("lang")}
      <select id="setLang">
        <option value="en" ${S.settings.lang === "en" ? "selected" : ""}>English</option>
        <option value="fr" ${S.settings.lang === "fr" ? "selected" : ""}>Français</option>
      </select>
    </label>
    <label>${T("newDay")}
      <input type="number" id="setNew" min="0" max="100" value="${S.settings.newPerDay}">
    </label>
    <label>${T("speed")} <span id="rateVal">${S.settings.rate}</span>
      <input type="range" id="setRate" min="0.5" max="1.2" step="0.1" value="${S.settings.rate}">
    </label>
    <label>${T("dirLbl")}
      <select id="setDir">
        <option value="fr" ${S.settings.dir === "fr" ? "selected" : ""}>${T("dirFr")}</option>
        <option value="en" ${S.settings.dir === "en" ? "selected" : ""}>${T("dirEn")}</option>
        <option value="mix" ${S.settings.dir === "mix" ? "selected" : ""}>${T("dirMix")}</option>
      </select>
    </label>
    <label><input type="checkbox" id="setAuto" ${S.settings.autoSpeak ? "checked" : ""}> ${T("auto")}</label>
    <button class="danger small-btn" id="resetBtn">${T("reset")}</button>
  </div>
  <p class="small center">${T("tip")}</p>`;
  $("#startBtn").onclick = () => go("review");
  $("#setLang").onchange = e => { S.settings.lang = e.target.value; save(); applyNavLang(); home(); };
  $("#setNew").onchange = e => { S.settings.newPerDay = +e.target.value || 0; save(); };
  $("#setRate").oninput = e => { S.settings.rate = +e.target.value; $("#rateVal").textContent = e.target.value; save(); };
  $("#setDir").onchange = e => { S.settings.dir = e.target.value; save(); };
  $("#setAuto").onchange = e => { S.settings.autoSpeak = e.target.checked; save(); };
  $("#resetBtn").onclick = () => {
    if (confirm(T("resetQ"))) {
      localStorage.removeItem(LS_KEY); S = load(); applyNavLang(); home();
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
    app.innerHTML = `<div class="card center"><h3>${T("nothing")}</h3><p>${T("comeBack")}</p></div>`;
    return;
  }
  qi = 0;
  showCard();
}

function showCard() {
  if (qi >= queue.length) {
    const tl = todayLog();
    app.innerHTML = `<div class="card center">
      <h3>${T("sessionEnd")}</h3>
      <p>${tl.rev} ${T("revToday")} · ${streak()} ${T("streak")} 🔥</p>
      <button class="big primary" id="moreBtn">${T("more")}</button>
      <button class="big" id="homeBtn">${T("homeBtn")}</button></div>`;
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
  <div class="progress-line">${qi + 1} / ${queue.length} ${isNew ? `<span class="badge new">${T("newB")}</span>` : ""} <span class="badge">${esc(c.lvl)}</span></div>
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
    <button class="big" id="hintBtn">${T("hint")}</button>
    <button class="big primary" id="revealBtn">${T("show")}</button>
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
  const ivls = SRS.previewIntervals(prog)
    .map(s => S.settings.lang === "en" ? s.replace(/ j$/, " d") : s);
  app.querySelector("#controls").innerHTML = `
    <div class="grade-row">
      <button class="grade again" data-g="1">${T("gAgain")}<br><span>${ivls[0]}</span></button>
      <button class="grade hard" data-g="2">${T("gHard")}<br><span>${ivls[1]}</span></button>
      <button class="grade good" data-g="3">${T("gGood")}<br><span>${ivls[2]}</span></button>
      <button class="grade easy" data-g="4">${T("gEasy")}<br><span>${ivls[3]}</span></button>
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

/* ---------- lessons (grammar curriculum) ---------- */
function lessons() {
  app.innerHTML = `<h2>${T("lsH")}</h2>
  <button class="big" id="catBtn">${T("byTheme")} (${VOCAB_CAT.length} ${T("words")})</button>` +
  LESSONS.map((L, li) => {
    const done = L.topics.filter((_, ti) => S.lessons[li + "-" + ti]).length;
    return `<div class="card tap" data-li="${li}">
      <h3>${T("level")} ${L.level} — ${esc(L.title)}</h3>
      <p class="small">${done}/${L.topics.length} ${T("topicsDone")} ${done === L.topics.length ? "✅" : ""}</p>
      <div class="bar"><div style="width:${Math.round(100 * done / L.topics.length)}%"></div></div>
    </div>`;
  }).join("");
  $("#catBtn").onclick = () => catBrowser();
  document.querySelectorAll("[data-li]").forEach(d => d.onclick = () => topicList(+d.dataset.li));
}

function topicList(li) {
  const L = LESSONS[li];
  app.innerHTML = `<h2>${T("level")} ${L.level} — ${esc(L.title)}</h2>
  <div class="menu">` +
  L.topics.map((tp, ti) =>
    `<button class="big" data-ti="${ti}">${S.lessons[li + "-" + ti] ? "✅" : "▫️"} ${esc(tp.t)}</button>`
  ).join("") +
  `</div><button class="big" id="backL">${T("backLevels")}</button>`;
  document.querySelectorAll("[data-ti]").forEach(b => b.onclick = () => topicView(li, +b.dataset.ti));
  $("#backL").onclick = lessons;
}

function topicView(li, ti) {
  const tp = LESSONS[li].topics[ti];
  app.innerHTML = `<h2>${esc(tp.t)}</h2>
  <div class="card">${tp.pts.map(p => `<p class="pt">• ${esc(p)}</p>`).join("")}</div>
  <div class="card"><h3>${T("examplesH")}</h3>
    ${tp.ex.map((e, i) => `<div class="exline">
      <b>${esc(e[0])}</b> <button class="spk" data-ex="${i}">🔊</button><br>
      <span class="phon">🗣 ${esc(e[1])}</span> — <span class="small">${esc(e[2])}</span>
    </div>`).join("")}
  </div>
  <button class="big primary" id="quizStart">${T("miniQuiz")} (${tp.quiz.length} ${T("questions")}) →</button>
  <button class="big" id="backT">${T("backTopics")}</button>`;
  document.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => speak(tp.ex[+b.dataset.ex][0]));
  $("#quizStart").onclick = () => topicQuiz(li, ti, 0, 0);
  $("#backT").onclick = () => topicList(li);
}

function topicQuiz(li, ti, qi2, score) {
  const tp = LESSONS[li].topics[ti];
  if (qi2 >= tp.quiz.length) {
    S.lessons[li + "-" + ti] = true;
    save();
    app.innerHTML = `<div class="card center"><h3>${score === tp.quiz.length ? T("perfectQ") : T("doneQ")}</h3>
      <p>${score} / ${tp.quiz.length} ${T("good")}</p>
      <button class="big primary" id="nextT">${T("nextTopic")}</button>
      <button class="big" id="backT">${T("backTopics")}</button></div>`;
    $("#nextT").onclick = () => {
      const nt = ti + 1;
      if (nt < LESSONS[li].topics.length) topicView(li, nt);
      else topicList(li);
    };
    $("#backT").onclick = () => topicList(li);
    return;
  }
  const q = tp.quiz[qi2];
  app.innerHTML = `<h2>${esc(tp.t)}</h2>
  <div class="progress-line">${T("questionW")} ${qi2 + 1} / ${tp.quiz.length}</div>
  <div class="flash"><div class="front" style="font-size:1.25rem">${esc(q.q)}</div></div>
  <div class="menu" id="qo">${q.o.map((o, i) => `<button class="big opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === q.a;
    b.classList.add(ok ? "correct" : "wrong");
    if (!ok) document.querySelector(`.opt[data-i="${q.a}"]`).classList.add("correct");
    setTimeout(() => topicQuiz(li, ti, qi2 + 1, score + (ok ? 1 : 0)), ok ? 500 : 1500);
  });
}

/* — category vocabulary browser — */
function catBrowser(catKey) {
  if (!catKey) {
    const cats = {};
    VOCAB_CAT.forEach(v => cats[v[5]] = (cats[v[5]] || 0) + 1);
    app.innerHTML = `<h2>${T("byTheme").replace("📦 ", "")}</h2>
    <p class="small">${T("artTip")}</p>
    <div class="grid2">` +
      Object.keys(cats).map(k =>
        `<button class="stat tap" data-cat="${k}"><b style="font-size:1rem">${CAT_NAMES[k] || k}</b><span>${cats[k]} ${T("words")}</span></button>`
      ).join("") +
    `</div><button class="big" id="backL">${T("backB")}</button>`;
    document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => catBrowser(b.dataset.cat));
    $("#backL").onclick = lessons;
    return;
  }
  const items = VOCAB_CAT.filter(v => v[5] === catKey);
  app.innerHTML = `<h2>${CAT_NAMES[catKey] || catKey}</h2><div class="menu">` +
    items.map((v, i) => `<div class="card catword">
      <b>${esc(v[0])}</b> <button class="spk" data-w="${i}">🔊</button>
      <div class="phon">🗣 ${esc(v[1])}</div>
      <div class="small">${esc(v[2])}</div>
      <div class="small"><i>${esc(v[3])}</i></div>
    </div>`).join("") +
  `</div><button class="big" id="backC">${T("backThemes")}</button>`;
  document.querySelectorAll("[data-w]").forEach(b => b.onclick = () => speak(items[+b.dataset.w][0]));
  $("#backC").onclick = () => catBrowser();
}

/* ---------- practice hub ---------- */
function practice() {
  app.innerHTML = `
  <h2>${T("pTitle")}</h2>
  <div class="menu">
    <button class="big" id="mDict">${T("mDict")}</button>
    <button class="big" id="mSpeak">${T("mSpeak")}</button>
    <button class="big" id="mQuiz">${T("mQuiz")}</button>
    <button class="big" id="mTrans">${T("mTrans")}</button>
    <button class="big" id="mArt">${T("mArt")}</button>
    <button class="big" id="mFill">${T("mFill")}</button>
    <button class="big" id="mBuild">${T("mBuild")}</button>
    <button class="big" id="mVerb">${T("mVerb")}</button>
    <button class="big" id="mShadow">${T("mShadow")}</button>
  </div>`;
  $("#mDict").onclick = dictation;
  $("#mSpeak").onclick = speaking;
  $("#mQuiz").onclick = quiz;
  $("#mTrans").onclick = translateDrill;
  $("#mArt").onclick = articleQuiz;
  $("#mFill").onclick = fillBlank;
  $("#mBuild").onclick = sentenceBuilder;
  $("#mVerb").onclick = verbs;
  $("#mShadow").onclick = shadowing;
}

/* — dictation: TTS reads, user types — */
function dictation() {
  const pool = DICTATION;
  const [sentence, lvl] = pool[Math.floor(Math.random() * pool.length)];
  app.innerHTML = `
  <h2>${T("dictH")} <span class="badge">${lvl}</span></h2>
  <p class="small">${T("dictTip")}</p>
  <button class="big primary" id="playBtn">${T("listen")}</button>
  <button class="big" id="slowBtn">${T("slow")}</button>
  <textarea id="dictIn" rows="3" placeholder="${T("typeHere")}" autocapitalize="off"></textarea>
  <button class="big primary" id="checkBtn">${T("checkB")}</button>
  <div id="dictResult"></div>
  <button class="big" id="nextDict">${T("nextSent")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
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
      <p>${T("sentence")} : ${marked}</p>
      <p class="small">« ${esc(sentence)} »</p></div>`;
  };
  $("#nextDict").onclick = dictation;
  $("#backP").onclick = practice;
  setTimeout(() => speak(sentence), 400);
}

/* — speaking: speech recognition compares your pronunciation — */
function speaking() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const c = WORD_CARDS[Math.floor(Math.random() * WORD_CARDS.length)];
  app.innerHTML = `
  <h2>${T("spH")}</h2>
  <div class="flash">
    <div class="front">${esc(c.fr)}</div>
    <div class="phon">🗣 ${esc(c.phon)}</div>
    ${c.ipa ? `<div class="ipa">/${esc(c.ipa)}/</div>` : ""}
    <button class="spk" id="hearBtn">${T("hear")}</button>
  </div>
  ${SR ? `<button class="big primary" id="recBtn">${T("rec")}</button><div id="srResult"></div>`
       : `<div class="card warn"><p>${T("noSR")}</p></div>`}
  <button class="big" id="nextSp">${T("nextWord")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
  $("#hearBtn").onclick = () => speak(c.fr);
  $("#nextSp").onclick = speaking;
  $("#backP").onclick = practice;
  if (SR) {
    $("#recBtn").onclick = () => {
      const rec = new SR();
      rec.lang = "fr-FR";
      rec.interimResults = false;
      $("#srResult").innerHTML = `<p class="small center">${T("listening")}</p>`;
      rec.onresult = e => {
        const said = e.results[0][0].transcript;
        const ok = norm(said) === norm(c.fr) || norm(said).includes(norm(c.fr)) || norm(c.fr).includes(norm(said));
        $("#srResult").innerHTML = `<div class="card"><h3>${ok ? T("wellSaid") : T("tryAgain")}</h3>
          <p>${T("youSaid")} : « ${esc(said)} »</p>
          <p>${T("target")} : « ${esc(c.fr)} »</p></div>`;
      };
      rec.onerror = ev => {
        $("#srResult").innerHTML = `<div class="card warn"><p>${T("micErr")} (${esc(ev.error)})</p></div>`;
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
  <h2>${T("shH")}</h2>
  <p class="small">${T("shTip")}</p>
  <div class="flash">
    <div class="front" style="font-size:1.3rem">${esc(p[0])}</div>
    <div class="phon">🗣 ${esc(p[1])}</div>
    <div class="en">${esc(p[2])}</div>
  </div>
  <button class="big primary" id="playSh">${T("listen")}</button>
  <button class="big" id="slowSh">${T("slow")}</button>
  <button class="big" id="nextSh">${T("nextSent")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
  $("#playSh").onclick = () => speak(p[0]);
  $("#slowSh").onclick = () => speak(p[0], 0.6);
  $("#nextSh").onclick = () => { shIdx++; shadowing(); };
  $("#backP").onclick = practice;
  speak(p[0]);
}

/* — quiz: multiple choice — */
let quizScore = { ok: 0, total: 0 };
function quiz() {
  const c = WORD_CARDS[Math.floor(Math.random() * WORD_CARDS.length)];
  const wrong = shuffle(WORD_CARDS.filter(x => x.id !== c.id).slice(0)).slice(0, 3);
  const opts = shuffle([c].concat(wrong));
  const askFr = Math.random() < 0.5;
  app.innerHTML = `
  <h2>${T("quizH")} <span class="small">${quizScore.ok}/${quizScore.total}</span></h2>
  <div class="flash"><div class="front">${esc(askFr ? c.fr : c.en)}</div>
  ${askFr ? `<button class="spk" id="qSpk">🔊</button>` : ""}</div>
  <div class="menu" id="qOpts">
    ${opts.map(o => `<button class="big opt" data-id="${o.id}">${esc(askFr ? o.en : o.fr)}</button>`).join("")}
  </div>
  <button class="big" id="backP">${T("backB")}</button>`;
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

/* — English → French typed translation — */
let transScore = { ok: 0, total: 0 };
function translateDrill() {
  const c = WORD_CARDS[Math.floor(Math.random() * WORD_CARDS.length)];
  app.innerHTML = `
  <h2>${T("trH")} <span class="small">${transScore.ok}/${transScore.total}</span></h2>
  <div class="flash"><div class="small center">${T("writeFr")}</div>
    <div class="front" style="font-size:1.4rem">${esc(c.en)}</div>
    <div id="tHint"></div></div>
  <input type="text" id="tIn" placeholder="${T("yourAnswer")}" autocapitalize="off" autocomplete="off">
  <button class="big primary" id="tCheck">${T("checkB")}</button>
  <button class="big" id="tHintBtn">${T("hint")}</button>
  <div id="tResult"></div>
  <button class="big" id="tNext">${T("nextWord")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
  const stripArt = s => norm(s).replace(/^(un|une|des|le|la|les|l|du|de la|de l) /, "");
  $("#tHintBtn").onclick = () => {
    $("#tHint").innerHTML = `<div class="hint">🗣 ${esc(c.phon)} · ${esc(c.fr.slice(0, 2))}…</div>`;
  };
  $("#tCheck").onclick = () => {
    const u = $("#tIn").value;
    transScore.total++;
    const ok = norm(u) === norm(c.fr) || stripArt(u) === stripArt(c.fr);
    if (ok) transScore.ok++;
    $("#tResult").innerHTML = `<div class="card"><h3>${ok ? T("correct") : T("notQuite")}</h3>
      <p><b>${esc(c.fr)}</b> <button class="spk" id="tSpk">🔊</button></p>
      <p class="phon">🗣 ${esc(c.phon)}</p>
      ${c.ex ? `<p class="small"><i>${esc(c.ex)}</i></p>` : ""}</div>`;
    $("#tSpk").onclick = () => speak(c.fr);
    speak(c.fr);
  };
  $("#tIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#tCheck").click(); });
  $("#tNext").onclick = translateDrill;
  $("#backP").onclick = practice;
}

/* — article & gender quiz — */
let artScore = { ok: 0, total: 0 };
function articleQuiz() {
  const v = ART_POOL[Math.floor(Math.random() * ART_POOL.length)];
  const art = v[0].split(" ")[0];                       // un/une/le/la
  const noun = v[0].slice(art.length + 1);
  const pair = (art === "un" || art === "une") ? ["un", "une"] : ["le", "la"];
  app.innerHTML = `
  <h2>${T("artH")} <span class="small">${artScore.ok}/${artScore.total}</span></h2>
  <div class="flash"><div class="small center">${T("whichArt")}</div>
    <div class="front">___ ${esc(noun)}</div>
    <div class="small center">${esc(v[2])}</div></div>
  <div class="grade-row" style="grid-template-columns:1fr 1fr">
    ${pair.map(a => `<button class="big opt" data-a="${a}">${a}</button>`).join("")}
  </div>
  <div id="aResult"></div>
  <button class="big" id="backP">${T("backB")}</button>`;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    artScore.total++;
    const ok = b.dataset.a === art;
    if (ok) artScore.ok++;
    b.classList.add(ok ? "correct" : "wrong");
    $("#aResult").innerHTML = `<div class="card center"><h3>${ok ? "✅" : "❌"} ${esc(v[0])}</h3>
      <p class="phon">🗣 ${esc(v[1])}</p></div>`;
    speak(v[0]);
    setTimeout(articleQuiz, ok ? 900 : 1800);
  });
  $("#backP").onclick = practice;
}

/* — conjugation fill-in-the-blank — */
function fillBlank() {
  const v = VERBS[Math.floor(Math.random() * VERBS.length)];
  const tKeys = Object.keys(TENSES);
  const tk = tKeys[Math.floor(Math.random() * tKeys.length)];
  const pi = Math.floor(Math.random() * 6);
  const answer = v.t[tk][pi];
  app.innerHTML = `
  <h2>${T("fillH")}</h2>
  <div class="flash"><div class="small center">${TENSES[tk]}</div>
    <div class="front" style="font-size:1.4rem">${esc(PRONOUNS[pi])} ______</div>
    <div class="en">${esc(v.inf)} (${esc(v.en)})</div></div>
  <input type="text" id="fIn" placeholder="${T("writeForm")}" autocapitalize="off" autocomplete="off">
  <button class="big primary" id="fCheck">${T("checkB")}</button>
  <div id="fResult"></div>
  <button class="big" id="fNext">${T("nextVerb")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
  $("#fCheck").onclick = () => {
    const ok = norm($("#fIn").value) === norm(answer);
    $("#fResult").innerHTML = `<div class="card"><h3>${ok ? T("correct") : T("notQuite")}</h3>
      <p><b>${esc(PRONOUNS[pi])} ${esc(answer)}</b> <button class="spk" id="fSpk">🔊</button></p>
      <details><summary class="small">${T("fullTable")} — ${TENSES[tk]}</summary>
      <table class="conj">${v.t[tk].map((f, i) => `<tr><td>${PRONOUNS[i]}</td><td><b>${esc(f)}</b></td></tr>`).join("")}</table>
      </details></div>`;
    $("#fSpk").onclick = () => speak(PRONOUNS[pi].split("/")[0] + " " + answer);
    speak(PRONOUNS[pi].split("/")[0] + " " + answer);
  };
  $("#fIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#fCheck").click(); });
  $("#fNext").onclick = fillBlank;
  $("#backP").onclick = practice;
}

/* — sentence builder: tap words in order — */
function sentenceBuilder() {
  const pool = WORD_CARDS.filter(c => c.ex && c.ex.split(" ").length >= 4 && c.ex.split(" ").length <= 10);
  const c = pool[Math.floor(Math.random() * pool.length)];
  const words = c.ex.replace(/\s+/g, " ").split(" ");
  const shuffled = shuffle(words.map((w, i) => ({ w, i })));
  let picked = [];
  app.innerHTML = `
  <h2>${T("buildH")}</h2>
  <div class="card"><div class="small">${T("translate")} <b>${esc(c.exEn)}</b></div></div>
  <div class="flash" style="min-height:90px"><div id="built" class="front" style="font-size:1.15rem;color:var(--green)"></div></div>
  <div id="wordPool" class="pool"></div>
  <button class="big" id="sbClear">${T("clear")}</button>
  <button class="big primary" id="sbCheck">${T("checkB")}</button>
  <div id="sbResult"></div>
  <button class="big" id="sbNext">${T("nextSent")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
  function render() {
    $("#built").textContent = picked.map(p => p.w).join(" ");
    $("#wordPool").innerHTML = shuffled.map((o, k) =>
      picked.includes(o) ? "" : `<button class="wordchip" data-k="${k}">${esc(o.w)}</button>`
    ).join("");
    document.querySelectorAll(".wordchip").forEach(b => b.onclick = () => {
      picked.push(shuffled[+b.dataset.k]);
      render();
    });
  }
  render();
  $("#sbClear").onclick = () => { picked = []; render(); };
  $("#sbCheck").onclick = () => {
    const ok = picked.map(p => p.w).join(" ") === words.join(" ");
    $("#sbResult").innerHTML = `<div class="card"><h3>${ok ? T("perfect") : T("notYet")}</h3>
      <p><b>${esc(c.ex)}</b> <button class="spk" id="sbSpk">🔊</button></p></div>`;
    $("#sbSpk").onclick = () => speak(c.ex);
    speak(c.ex);
  };
  $("#sbNext").onclick = sentenceBuilder;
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
  <h2>${T("vbH")}</h2>
  <div class="flash">
    <div class="small center">${TENSES[tk]}</div>
    <div class="front">${esc(pron)} + <b>${esc(v.inf)}</b></div>
    <div class="en">${esc(v.en)}</div>
    <div id="vAns" class="hidden">
      <hr><div class="fr-line">${esc(pron)} ${esc(answer)} <button class="spk" id="vSpk">🔊</button></div>
      <details><summary class="small">${T("fullTable")} — ${TENSES[tk]}</summary>
        <table class="conj">${v.t[tk].map((f, i) => `<tr><td>${PRONOUNS[i]}</td><td><b>${esc(f)}</b></td></tr>`).join("")}</table>
      </details>
    </div>
  </div>
  <button class="big primary" id="showV">${T("show")}</button>
  <button class="big" id="nextV">${T("nextVerb")}</button>
  <button class="big" id="backP">${T("backB")}</button>`;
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
  <h2>${T("exH")}</h2>
  <div class="card">
    <h3>${T("goal")}</h3>
    <table class="conj">
      <tr><th colspan="2">TEF Canada</th></tr>
      ${CLB7.tef.map(x => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join("")}
      <tr><th colspan="2">TCF Canada</th></tr>
      ${CLB7.tcf.map(x => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join("")}
    </table>
    <p class="small warn">${CLB7.note}</p>
  </div>
  <h3>${T("wrH")}</h3>
  ${WRITING_PROMPTS.map((w, i) => `
    <details class="card"><summary><b>${esc(w.title)}</b></summary>
      <p><b>${T("subject")}</b> ${esc(w.prompt)}</p>
      <p class="small warn">💡 ${esc(w.tips)}</p>
      <details><summary>${T("seeModel")}</summary>
        <p class="model">${esc(w.model).replace(/\n/g, "<br>")}</p>
        <button class="spk" data-wm="${i}">${T("hearModel")}</button>
      </details>
    </details>`).join("")}
  <h3>${T("spPH")}</h3>
  ${SPEAKING_PROMPTS.map(s => `
    <details class="card"><summary><b>${esc(s.title)}</b></summary>
      <p><b>${T("subject")}</b> ${esc(s.prompt)}</p>
      <p class="small warn">💡 ${esc(s.tips)}</p>
      <p><b>${T("points")}</b></p>
      <ul>${s.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
    </details>`).join("")}
  <div class="card">
    <h3>${T("planH")}</h3>
    <ul class="small">
      <li>${T("plan1")}</li>
      <li>${T("plan2")}</li>
      <li>${T("plan3")}</li>
      <li>${T("plan4")}</li>
      <li>${T("plan5")}</li>
    </ul>
  </div>`;
  document.querySelectorAll("[data-wm]").forEach(b => b.onclick = () => {
    speak(WRITING_PROMPTS[+b.dataset.wm].model.slice(0, 400));
  });
}

/* ---------- boot ---------- */
applyNavLang();
go("home");
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
})();
