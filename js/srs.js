/* FSRS-4.5 spaced repetition scheduler.
   Ratings: 1=Again 2=Hard 3=Good 4=Easy */
const SRS = (() => {
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975,
             0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246,
             1.587, 0.2272, 2.8755];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;
  const REQUEST_RETENTION = 0.9;
  const MAX_INTERVAL = 365;

  const clampD = d => Math.min(10, Math.max(1, d));

  function initStability(g) { return Math.max(W[g - 1], 0.1); }

  function initDifficulty(g) { return clampD(W[4] - (g - 3) * W[5]); }

  function retrievability(elapsedDays, s) {
    return Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
  }

  function nextInterval(s) {
    const ivl = s / FACTOR * (Math.pow(REQUEST_RETENTION, 1 / DECAY) - 1);
    return Math.min(MAX_INTERVAL, Math.max(1, Math.round(ivl)));
  }

  function nextDifficulty(d, g) {
    const nd = d - W[6] * (g - 3);
    // mean reversion toward D0(3)
    return clampD(W[7] * initDifficulty(3) + (1 - W[7]) * nd);
  }

  function stabilityAfterRecall(d, s, r, g) {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    return s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) *
      (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
  }

  function stabilityAfterForget(d, s, r) {
    return Math.min(s,
      W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) *
      Math.exp(W[14] * (1 - r)));
  }

  const DAY = 86400000;

  /* card state: {s, d, due, last, reps, lapses, state}
     state: 0=new 1=learning 2=review */
  function newCard() {
    return { s: 0, d: 0, due: 0, last: 0, reps: 0, lapses: 0, state: 0 };
  }

  function review(card, g, now) {
    now = now || Date.now();
    const c = Object.assign({}, card);
    c.reps++;
    if (c.state === 0) {                     // first exposure
      c.s = initStability(g);
      c.d = initDifficulty(g);
      c.state = g === 1 ? 1 : 2;
      c.due = g === 1 ? now + 10 * 60000 : now + nextInterval(c.s) * DAY;
    } else {
      const elapsed = Math.max(0, (now - c.last) / DAY);
      const r = retrievability(elapsed, c.s || 0.1);
      if (g === 1) {
        c.lapses++;
        c.s = stabilityAfterForget(c.d, c.s, r);
        c.d = nextDifficulty(c.d, g);
        c.state = 1;
        c.due = now + 10 * 60000;            // relearn in 10 min
      } else {
        c.s = stabilityAfterRecall(c.d, c.s, r, g);
        c.d = nextDifficulty(c.d, g);
        c.state = 2;
        c.due = now + nextInterval(c.s) * DAY;
      }
    }
    c.last = now;
    return c;
  }

  /* preview of interval each button would give — shown under buttons */
  function previewIntervals(card, now) {
    now = now || Date.now();
    return [1, 2, 3, 4].map(g => {
      const c = review(card, g, now);
      const ms = c.due - now;
      if (ms < 3600000) return Math.round(ms / 60000) + " min";
      if (ms < DAY * 1.5) return "1 j";
      return Math.round(ms / DAY) + " j";
    });
  }

  return { newCard, review, previewIntervals, nextInterval };
})();
