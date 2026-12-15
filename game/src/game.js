// CERMIN SENJA — game logic: hunt state, markers, timer, hints, keyboard
// crosshair, level flow and the win / lose / pause overlays.
import { LEVELS, PANEL_W, PANEL_H, drawScene } from './scenes.js';
import { Sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvasA'), canvasB = $('canvasB');
const ctxA = canvasA.getContext('2d'), ctxB = canvasB.getContext('2d');

const DIFFICULTY = {
  santai: { timeMul: 1.5, hints: 5, missPenalty: 10, timePenalty: 0, label: 'Santai' },
  normal: { timeMul: 1.0, hints: 3, missPenalty: 25, timePenalty: 3, label: 'Normal' },
  tegang: { timeMul: 0.65, hints: 1, missPenalty: 50, timePenalty: 6, label: 'Tegang' },
};

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  misses: 0,
  combo: 0,
  hintsLeft: 3,
  timeLeft: 150,
  playing: false,
  paused: false,
  finished: false,
  hintId: null,
  hintUntil: 0,
  wrongMarks: [],       // {panel, x, y, until}
  popMarks: [],         // {id, born} ring-pop animation on a fresh find
  cross: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  stars: [0, 0, 0, 0, 0],
  best: [0, 0, 0, 0, 0],
  frozen: false,        // screenshot presets freeze the clock + animation
  frozenT: 2.4,
};

const altSet = () => new Set(LEVELS[state.level].diffs.map((d) => d.id));
const diffs = () => LEVELS[state.level].diffs;
const remaining = () => diffs().length - state.found.size;
const difficulty = () => DIFFICULTY[$('difficulty').value] || DIFFICULTY.normal;

function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function setMsg(text, kind) {
  const m = $('msg');
  m.textContent = text;
  m.className = 'msg' + (kind ? ' ' + kind : '');
}

function refreshHud() {
  const lv = LEVELS[state.level];
  $('levelPlace').textContent = lv.place;
  $('levelName').textContent = lv.name;
  $('levelBlurb').textContent = lv.blurb;
  $('remainVal').textContent = remaining();
  $('foundVal').textContent = `${state.found.size} / ${diffs().length}`;
  $('timeVal').textContent = fmtTime(state.timeLeft);
  $('timeChip').classList.toggle('low', state.playing && state.timeLeft <= 20);
  $('scoreVal').textContent = state.score;
  $('missVal').textContent = state.misses;
  $('hintBtn').textContent = `Petunjuk (${state.hintsLeft})`;
  $('hintBtn').disabled = state.hintsLeft <= 0 || !state.playing;
  $('dots').innerHTML = diffs()
    .map((d) => `<i class="${state.found.has(d.id) ? 'on' : ''}"></i>`).join('');
}

function startLevel(index, keepScore) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Set();
  state.misses = 0;
  state.combo = 0;
  state.levelScore = 0;
  if (!keepScore) state.score = 0;
  state.hintsLeft = difficulty().hints;
  state.timeLeft = Math.round(LEVELS[state.level].time * difficulty().timeMul);
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.hintId = null;
  state.wrongMarks = [];
  state.popMarks = [];
  $('menuOverlay').classList.remove('show');
  $('endOverlay').classList.remove('show');
  $('pauseOverlay').classList.remove('show');
  setMsg(`${LEVELS[state.level].name}: delapan perbedaan bersembunyi di cermin. Selamat berburu!`);
  refreshHud();
}

function starsFor() {
  if (state.misses === 0 && state.timeLeft > 30) return 3;
  if (state.misses <= 3) return 2;
  return 1;
}

function finishLevel(won) {
  state.playing = false;
  state.finished = true;
  const lv = LEVELS[state.level];
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.levelScore += bonus;
    state.score += bonus;
    const st = starsFor();
    state.stars[state.level] = Math.max(state.stars[state.level], st);
    state.best[state.level] = Math.max(state.best[state.level], state.levelScore);
    Sound.win();
    const last = state.level === LEVELS.length - 1;
    $('endTitle').innerHTML = last
      ? 'Semua Cermin <span class="gold">Terbuka!</span>'
      : `${lv.name} <span class="gold">Selesai!</span>`;
    $('endStars').textContent = '★'.repeat(st) + '☆'.repeat(3 - st);
    $('endText').textContent = last
      ? `Delapan rahasia terakhir ketemu. Bonus sisa waktu +${bonus}. Kota senja ini sudah tidak punya rahasia lagi darimu.`
      : `Kedelapan perbedaan ketemu. Bonus sisa waktu +${bonus} poin. Cermin berikutnya menunggu.`;
    $('nextBtn').textContent = last ? 'Kembali ke Pasar Malam' : 'Level Berikutnya →';
  } else {
    Sound.lose();
    $('endTitle').innerHTML = 'Lentera <span class="gold">Padam…</span>';
    $('endStars').textContent = '☆☆☆';
    $('endText').textContent =
      `Waktu habis di ${lv.name} — masih ${remaining()} perbedaan yang bersembunyi. ` +
      'Coba lagi, atau turunkan kesulitan jadi Santai.';
    $('nextBtn').textContent = 'Coba Lagi';
  }
  $('endScore').textContent = state.levelScore;
  $('endTime').textContent = fmtTime(state.timeLeft);
  $('endMiss').textContent = state.misses;
  $('endTotal').textContent = state.score;
  refreshHud();
  setTimeout(() => $('endOverlay').classList.add('show'), state.frozen ? 0 : 650);
}

function guess(panel, x, y) {
  if (!state.playing || state.paused) return;
  Sound.unlock();
  const hit = diffs().find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    const gain = 100 + (state.combo - 1) * 20;
    state.score += gain;
    state.levelScore += gain;
    state.popMarks.push({ id: hit.id, born: performance.now() });
    if (state.hintId === hit.id) state.hintId = null;
    Sound.found(state.combo - 1);
    if (remaining() === 0) {
      setMsg(`Ketemu: ${hit.label}! Itu yang terakhir.`, 'good');
      refreshHud();
      finishLevel(true);
      return;
    }
    setMsg(
      `Ketemu: ${hit.label}! +${gain}` +
      (state.combo > 1 ? ` (kombo ×${state.combo})` : '') +
      ` — sisa ${remaining()} lagi.`, 'good');
  } else {
    const already = diffs().some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (already) {
      setMsg('Itu sudah ketemu — lingkaran hijau tidak berbohong. Cari yang lain.');
      return;
    }
    state.misses += 1;
    state.combo = 0;
    const pen = difficulty().missPenalty;
    state.score = Math.max(0, state.score - pen);
    state.levelScore = Math.max(0, state.levelScore - pen);
    state.timeLeft = Math.max(0, state.timeLeft - difficulty().timePenalty);
    state.wrongMarks.push({ panel, x, y, until: performance.now() + 650 });
    Sound.wrong();
    setMsg(
      `Bukan di situ. −${pen} poin` +
      (difficulty().timePenalty ? ` dan −${difficulty().timePenalty} detik.` : '.'), 'bad');
    if (state.timeLeft <= 0) { refreshHud(); finishLevel(false); return; }
  }
  refreshHud();
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const open = diffs().filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  state.hintsLeft -= 1;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2400;
  Sound.hint();
  setMsg('Petunjuk: lingkaran berdenyut menandai satu perbedaan. Cepat, sebelum hilang!');
  refreshHud();
}

function togglePause(force) {
  if (!state.playing) return;
  state.paused = force !== undefined ? force : !state.paused;
  $('pauseOverlay').classList.toggle('show', state.paused);
  $('pauseBtn').textContent = state.paused ? 'Lanjut' : 'Jeda';
  Sound.click();
}

function buildLevelGrid() {
  $('levelGrid').innerHTML = LEVELS.map((lv, i) => `
    <div class="lvl" data-level="${i}" role="button" tabindex="0">
      <div class="no">LEVEL ${i + 1}</div>
      <div class="nm">${lv.name}</div>
      <div class="st">${'★'.repeat(state.stars[i])}${'☆'.repeat(3 - state.stars[i])}</div>
      <div class="df">8 beda · ${fmtTime(lv.time)}</div>
    </div>`).join('');
  document.querySelectorAll('.lvl').forEach((el) => {
    const go = () => { Sound.unlock(); Sound.click(); startLevel(Number(el.dataset.level), true); };
    el.addEventListener('click', go);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  });
}

function openMenu() {
  buildLevelGrid();
  $('menuOverlay').classList.add('show');
}

// ---- drawing the two panels + markers ------------------------------------
function drawMarkers(c, panel, now) {
  for (const d of diffs()) {
    if (!state.found.has(d.id)) continue;
    const pop = state.popMarks.find((p) => p.id === d.id);
    const age = pop ? (now - pop.born) / 450 : 1;
    const scale = age < 1 ? 1.7 - 0.7 * age : 1;
    c.beginPath();
    c.arc(d.x, d.y, d.r * scale, 0, 7);
    c.strokeStyle = 'rgba(20,60,40,.55)'; c.lineWidth = 7; c.stroke();
    c.beginPath();
    c.arc(d.x, d.y, d.r * scale, 0, 7);
    c.strokeStyle = '#2ee66b'; c.lineWidth = 4; c.stroke();
    c.beginPath();
    c.arc(d.x, d.y, d.r * scale, -0.6, 0.9);
    c.strokeStyle = '#d8ffe2'; c.lineWidth = 4; c.stroke();
    // little check badge on the ring
    const bx = d.x + d.r * scale * 0.72, by = d.y - d.r * scale * 0.72;
    c.beginPath(); c.arc(bx, by, 10, 0, 7);
    c.fillStyle = '#2ee66b'; c.fill();
    c.strokeStyle = '#0d3b22'; c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(bx - 5, by); c.lineTo(bx - 1.5, by + 4); c.lineTo(bx + 5.5, by - 4.5);
    c.stroke();
  }
  if (state.hintId && now < state.hintUntil) {
    const d = diffs().find((x) => x.id === state.hintId);
    if (d) {
      const pulse = d.r + 10 + Math.sin(now / 130) * 7;
      c.beginPath(); c.arc(d.x, d.y, pulse, 0, 7);
      c.strokeStyle = '#ffd166'; c.lineWidth = 4;
      c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
    }
  }
  for (const w of state.wrongMarks) {
    if (w.panel !== panel || now > w.until) continue;
    const a = Math.max(0, (w.until - now) / 650);
    c.strokeStyle = `rgba(255,80,80,${a})`; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(w.x - 13, w.y - 13); c.lineTo(w.x + 13, w.y + 13);
    c.moveTo(w.x + 13, w.y - 13); c.lineTo(w.x - 13, w.y + 13);
    c.stroke();
    c.beginPath(); c.arc(w.x, w.y, 20, 0, 7);
    c.strokeStyle = `rgba(255,80,80,${a * 0.6})`; c.lineWidth = 3; c.stroke();
  }
  if (state.cross.visible && state.cross.panel === panel && state.playing && !state.paused) {
    const { x, y } = state.cross;
    c.strokeStyle = 'rgba(20,16,40,.65)'; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
    c.strokeStyle = '#ffd166'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
    for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
      c.beginPath();
      c.moveTo(x + dx * 0.62, y + dy * 0.62); c.lineTo(x + dx, y + dy); c.stroke();
    }
    c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fillStyle = '#ffd166'; c.fill();
  }
}

let lastTick = performance.now();
let lastWholeSec = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.paused && !state.frozen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSec) {
      lastWholeSec = whole;
      if (whole <= 10 && whole > 0) Sound.tick();
      refreshHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      finishLevel(false);
    }
  }
  const t = state.frozen ? state.frozenT : now / 1000;
  drawScene(ctxA, state.level, new Set(), t);
  drawScene(ctxB, state.level, altSet(), t);
  drawMarkers(ctxA, 0, now);
  drawMarkers(ctxB, 1, now);
  requestAnimationFrame(frame);
}

// ---- input ----------------------------------------------------------------
function panelPos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (PANEL_W / r.width),
    y: (ev.clientY - r.top) * (PANEL_H / r.height),
  };
}
[[canvasA, 0], [canvasB, 1]].forEach(([canvas, panel]) => {
  canvas.addEventListener('pointerdown', (ev) => {
    const p = panelPos(canvas, ev);
    state.cross = { panel, x: p.x, y: p.y, visible: false };
    guess(panel, p.x, p.y);
  });
});

document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  const step = ev.shiftKey ? 26 : 13;
  const move = (dx, dy) => {
    state.cross.visible = true;
    state.cross.x = Math.max(8, Math.min(PANEL_W - 8, state.cross.x + dx));
    state.cross.y = Math.max(8, Math.min(PANEL_H - 8, state.cross.y + dy));
    ev.preventDefault();
  };
  if (k === 'arrowleft' || k === 'a') move(-step, 0);
  else if (k === 'arrowright' || k === 'd') move(step, 0);
  else if (k === 'arrowup' || k === 'w') move(0, -step);
  else if (k === 'arrowdown' || k === 's') move(0, step);
  else if (k === 'tab') {
    state.cross.panel = state.cross.panel ? 0 : 1;
    state.cross.visible = true;
    ev.preventDefault();
  } else if (k === 'enter' || k === ' ') {
    if (state.cross.visible) {
      guess(state.cross.panel, state.cross.x, state.cross.y);
      ev.preventDefault();
    }
  } else if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'm') toggleSound();
  else if (k === 'r') startLevel(state.level, true);
  else if (k >= '1' && k <= '5') startLevel(Number(k) - 1, true);
});

function toggleSound() {
  const m = Sound.toggleMute();
  $('soundBtn').textContent = m ? 'Suara: Mati' : 'Suara: Nyala';
}

$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', () => togglePause());
$('resumeBtn').addEventListener('click', () => togglePause(false));
$('restartBtn').addEventListener('click', () => startLevel(state.level, true));
$('pauseRestartBtn').addEventListener('click', () => startLevel(state.level, true));
$('soundBtn').addEventListener('click', toggleSound);
$('menuBtn').addEventListener('click', openMenu);
$('endMenuBtn').addEventListener('click', () => {
  $('endOverlay').classList.remove('show');
  openMenu();
});
$('playBtn').addEventListener('click', () => { Sound.unlock(); startLevel(0, false); });
$('againBtn').addEventListener('click', () => startLevel(state.level, true));
$('nextBtn').addEventListener('click', () => {
  if (!state.finished || remaining() > 0) { startLevel(state.level, true); return; }
  startLevel((state.level + 1) % LEVELS.length, true);
});
$('difficulty').addEventListener('change', () => startLevel(state.level, true));

// ---- screenshot presets (?shot=1..4): frozen, honest game states ---------
function applyShot(n) {
  state.frozen = true;
  const preset = (level, foundIds, score, timeLeft, misses, msg) => {
    startLevel(level, false);
    state.frozen = true;
    const ids = foundIds === 'ALL' ? diffs().map((d) => d.id) : foundIds;
    ids.forEach((id) => state.found.add(id));
    state.score = score;
    state.levelScore = score;
    state.timeLeft = timeLeft;
    state.misses = misses;
    state.hintsLeft = 2;
    setMsg(msg, 'good');
    refreshHud();
  };
  if (n === 1) {
    preset(0, ['moon', 'awning', 'lantern'], 340, 96, 1,
      'Ketemu: Warna tenda tengah berubah! +120 (kombo ×2) — sisa 5 lagi.');
    state.cross = { panel: 1, x: 356, y: 322, visible: true };
  } else if (n === 2) {
    preset(1, ['lighthouse', 'sail', 'gull', 'lamp'], 780, 71, 0,
      'Ketemu: Lampu dermaga padam! +140 (kombo ×3) — sisa 4 lagi.');
  } else if (n === 3) {
    preset(3, ['clock', 'jar', 'mug', 'curtain', 'lamp'], 1240, 58, 2,
      'Ketemu: Cangkir berubah warna! +100 — sisa 3 lagi.');
    state.hintId = 'eggs';
    state.hintUntil = performance.now() + 60000;
  } else if (n === 4) {
    preset(4, 'ALL', 1980, 47, 1,
      'Ketemu: Merpati hilang! Itu yang terakhir.');
    state.stars = [3, 3, 2, 3, 0];
    finishLevel(true);
    $('endOverlay').classList.add('show');
  }
}

const shot = Number(new URLSearchParams(location.search).get('shot'));
if (shot >= 1 && shot <= 4) applyShot(shot);
else {
  startLevel(0, false);
  openMenu();
}
refreshHud();
requestAnimationFrame(frame);

// Small handle for automated play-testing in a headless browser.
window.__cermin = { state, startLevel, guess, useHint, LEVELS };
