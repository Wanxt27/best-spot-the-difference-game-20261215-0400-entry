// CERMIN SENJA — five hand-drawn procedural scenes.
// Every scene is drawn twice from the same code: the left picture with no
// changes, the right picture with a set of difference ids switched on.
// Each difference id flips exactly one visible detail in the drawing.
export const PANEL_W = 560;
export const PANEL_H = 420;

export const LEVELS = [
  {
    name: 'Pasar Malam Lentera', place: 'Level 1 · Pasar malam', time: 150,
    blurb: 'Lentera, warung tenda, dan kucing pasar yang mengawasi.',
    diffs: [
      { id: 'moon', x: 482, y: 54, r: 34, label: 'Bulan berubah bentuk' },
      { id: 'awning', x: 280, y: 168, r: 40, label: 'Warna tenda tengah berubah' },
      { id: 'lantern', x: 128, y: 118, r: 30, label: 'Satu lentera hilang' },
      { id: 'balloon', x: 452, y: 238, r: 32, label: 'Balon anak hilang' },
      { id: 'dress', x: 196, y: 318, r: 34, label: 'Warna gaun berubah' },
      { id: 'cat', x: 84, y: 342, r: 32, label: 'Kucing di peti hilang' },
      { id: 'fruit', x: 356, y: 322, r: 34, label: 'Buah di peti berubah warna' },
      { id: 'sign', x: 196, y: 96, r: 34, label: 'Bintang di papan nama hilang' },
    ],
  },
  {
    name: 'Pelabuhan Senja', place: 'Level 2 · Dermaga', time: 150,
    blurb: 'Perahu pulang, mercusuar menyala, camar terakhir.',
    diffs: [
      { id: 'lighthouse', x: 492, y: 168, r: 38, label: 'Garis mercusuar berubah warna' },
      { id: 'sail', x: 168, y: 196, r: 40, label: 'Layar perahu berubah warna' },
      { id: 'gull', x: 318, y: 74, r: 30, label: 'Seekor camar hilang' },
      { id: 'flag', x: 168, y: 118, r: 28, label: 'Bendera tiang hilang' },
      { id: 'lamp', x: 92, y: 248, r: 32, label: 'Lampu dermaga padam' },
      { id: 'barrel', x: 404, y: 338, r: 34, label: 'Satu tong hilang' },
      { id: 'fish', x: 262, y: 344, r: 34, label: 'Ikan di keranjang berubah' },
      { id: 'suncloud', x: 96, y: 82, r: 36, label: 'Awan menutup matahari' },
    ],
  },
  {
    name: 'Taman Bunga Pagi', place: 'Level 3 · Taman kota', time: 140,
    blurb: 'Air mancur, kupu-kupu, dan piknik kecil di rumput.',
    diffs: [
      { id: 'butterfly', x: 408, y: 132, r: 30, label: 'Kupu-kupu hilang' },
      { id: 'flowers', x: 108, y: 344, r: 38, label: 'Warna bunga berubah' },
      { id: 'dog', x: 452, y: 330, r: 34, label: 'Kalung anjing berubah' },
      { id: 'kite', x: 118, y: 84, r: 34, label: 'Layang-layang berubah warna' },
      { id: 'fountain', x: 280, y: 238, r: 36, label: 'Semburan air mancur hilang' },
      { id: 'birdhouse', x: 486, y: 196, r: 32, label: 'Atap rumah burung berubah' },
      { id: 'apple', x: 196, y: 150, r: 28, label: 'Apel di pohon hilang' },
      { id: 'book', x: 330, y: 348, r: 30, label: 'Buku di tikar berubah warna' },
    ],
  },
  {
    name: 'Dapur Warung Bu Sari', place: 'Level 4 · Dapur', time: 140,
    blurb: 'Panci mengepul, rak bumbu, jam dinding yang cerewet.',
    diffs: [
      { id: 'clock', x: 470, y: 78, r: 34, label: 'Jarum jam berpindah' },
      { id: 'jar', x: 259, y: 130, r: 30, label: 'Toples bumbu hilang' },
      { id: 'mug', x: 356, y: 320, r: 28, label: 'Cangkir berubah warna' },
      { id: 'curtain', x: 84, y: 104, r: 36, label: 'Tirai jendela berubah' },
      { id: 'lamp', x: 280, y: 62, r: 34, label: 'Kap lampu berubah warna' },
      { id: 'eggs', x: 452, y: 322, r: 32, label: 'Telur di mangkuk berkurang' },
      { id: 'plant', x: 510, y: 236, r: 32, label: 'Bunga tanaman hilang' },
      { id: 'pan', x: 272, y: 268, r: 32, label: 'Wajan gantung hilang' },
    ],
  },
  {
    name: 'Stasiun Kereta Senja', place: 'Level 5 · Peron', time: 130,
    blurb: 'Kereta terakhir, koper-koper, dan merpati peron.',
    diffs: [
      { id: 'signal', x: 516, y: 196, r: 30, label: 'Lampu sinyal berubah' },
      { id: 'passenger', x: 311, y: 222, r: 32, label: 'Penumpang di jendela hilang' },
      { id: 'suitcase', x: 120, y: 348, r: 34, label: 'Koper berubah warna' },
      { id: 'pigeon', x: 428, y: 356, r: 30, label: 'Merpati hilang' },
      { id: 'poster', x: 70, y: 196, r: 34, label: 'Poster berubah gambar' },
      { id: 'smoke', x: 452, y: 118, r: 34, label: 'Kepulan asap hilang' },
      { id: 'clock', x: 280, y: 84, r: 34, label: 'Jam stasiun berpindah' },
      { id: 'flag', x: 180, y: 86, r: 28, label: 'Bendera atap hilang' },
    ],
  },
];

// ---- tiny drawing helpers -------------------------------------------------
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = fill; c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function skyGrad(c, top, mid, bot, horizon) {
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, horizon);
}
function seeded(n) { let s = n; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function stars(c, seed, count, ymax, t) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W, y = rnd() * ymax, r = 0.8 + rnd() * 1.6;
    const tw = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7);
    c.globalAlpha = tw; circ(c, x, y, r, '#fff7d6');
  }
  c.globalAlpha = 1;
}
function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 13 * s, fill); ell(c, x - 24 * s, y + 4 * s, 22 * s, 10 * s, fill);
  ell(c, x + 26 * s, y + 4 * s, 24 * s, 11 * s, fill); ell(c, x + 2 * s, y - 8 * s, 22 * s, 12 * s, fill);
}
function lantern(c, x, y, s, color, glow) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, 34 * s);
    g.addColorStop(0, 'rgba(255,196,86,.55)'); g.addColorStop(1, 'rgba(255,196,86,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 34 * s, 0, 7); c.fill(); }
  ell(c, x, y, 11 * s, 14 * s, color);
  c.strokeStyle = 'rgba(90,40,20,.55)'; c.lineWidth = 1.4;
  for (const dx of [-7, 0, 7]) { c.beginPath(); c.ellipse(x, y, Math.abs(dx) * s + 2, 14 * s, 0, 0, 7); c.stroke(); }
  c.fillStyle = '#7a3b1e'; c.fillRect(x - 5 * s, y - 17 * s, 10 * s, 4 * s);
  c.fillRect(x - 5 * s, y + 13 * s, 10 * s, 4 * s);
  line(c, x, y + 17 * s, x, y + 26 * s, '#e8b34b', 2);
}
function person(c, x, y, s, shirt, pants, skin, hair) {
  circ(c, x, y - 52 * s, 10 * s, skin);
  c.beginPath(); c.arc(x, y - 55 * s, 10.5 * s, Math.PI, 0); c.fillStyle = hair; c.fill();
  rr(c, x - 11 * s, y - 43 * s, 22 * s, 34 * s, 7 * s); c.fillStyle = shirt; c.fill();
  line(c, x - 11 * s, y - 36 * s, x - 20 * s, y - 14 * s, shirt, 7 * s);
  line(c, x + 11 * s, y - 36 * s, x + 20 * s, y - 14 * s, shirt, 7 * s);
  line(c, x - 6 * s, y - 10 * s, x - 8 * s, y + 16 * s, pants, 8 * s);
  line(c, x + 6 * s, y - 10 * s, x + 9 * s, y + 16 * s, pants, 8 * s);
}
function woman(c, x, y, s, dress, skin) {
  circ(c, x, y - 56 * s, 10 * s, skin);
  c.beginPath(); c.arc(x, y - 58 * s, 11 * s, Math.PI * 0.95, Math.PI * 2.05);
  c.lineTo(x + 12 * s, y - 30 * s); c.lineTo(x - 12 * s, y - 30 * s); c.closePath();
  c.fillStyle = '#2b1c2e'; c.fill();
  tri(c, x, y - 46 * s, x - 20 * s, y + 18 * s, x + 20 * s, y + 18 * s, dress);
  line(c, x - 8 * s, y - 38 * s, x - 22 * s, y - 16 * s, skin, 6 * s);
  line(c, x + 8 * s, y - 38 * s, x + 22 * s, y - 20 * s, skin, 6 * s);
  ell(c, x, y + 18 * s, 20 * s, 4 * s, 'rgba(0,0,0,.25)');
}
function cat(c, x, y, s, fur) {
  ell(c, x, y, 16 * s, 10 * s, fur); circ(c, x + 14 * s, y - 8 * s, 8 * s, fur);
  tri(c, x + 8 * s, y - 14 * s, x + 11 * s, y - 22 * s, x + 14 * s, y - 14 * s, fur);
  tri(c, x + 16 * s, y - 14 * s, x + 20 * s, y - 22 * s, x + 22 * s, y - 13 * s, fur);
  c.beginPath(); c.arc(x - 18 * s, y - 4 * s, 10 * s, 0.4, 2.4);
  c.strokeStyle = fur; c.lineWidth = 4 * s; c.stroke();
  circ(c, x + 17 * s, y - 9 * s, 1.6 * s, '#17301f');
}
function tree(c, x, y, s, leaf, trunk) {
  c.fillStyle = trunk;
  c.beginPath(); c.moveTo(x - 7 * s, y); c.quadraticCurveTo(x - 3 * s, y - 60 * s, x - 16 * s, y - 92 * s);
  c.lineTo(x - 6 * s, y - 96 * s); c.quadraticCurveTo(x, y - 70 * s, x + 4 * s, y - 100 * s);
  c.lineTo(x + 14 * s, y - 96 * s); c.quadraticCurveTo(x + 6 * s, y - 55 * s, x + 8 * s, y);
  c.closePath(); c.fill();
  for (const [dx, dy, r] of [[0, -128, 46], [-40, -104, 34], [40, -106, 36], [-16, -86, 30], [20, -84, 30]])
    circ(c, x + dx * s, y + dy * s, r * s, leaf);
  const rnd = seeded(x * 3 + y);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.28, d = rnd() * 52 * s;
    circ(c, x + Math.cos(a) * d, y - 108 * s + Math.sin(a) * d * 0.72, 5 * s, 'rgba(255,255,255,.10)');
  }
}
function bunting(c, x1, y1, x2, y2, sag, colors) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(30,20,40,.7)'; c.lineWidth = 2; c.stroke();
  const n = 9;
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    tri(c, x - 8, y, x + 8, y, x, y + 17, colors[i % colors.length]);
  }
}
function stringLights(c, x1, y1, x2, y2, sag, t, skipIndex) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(20,16,34,.8)'; c.lineWidth = 2; c.stroke();
  const cols = ['#ffd166', '#ff8fa3', '#7bf1d3', '#f9f871', '#ffb26b'];
  for (let i = 1; i < 11; i++) {
    if (i === skipIndex) continue;
    const u = i / 11;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    const sway = Math.sin(t * 1.6 + i) * 1.5;
    line(c, x, y, x + sway, y + 7, 'rgba(20,16,34,.8)', 1.6);
    circ(c, x + sway, y + 12, 5, cols[i % cols.length]);
    circ(c, x + sway, y + 12, 10, 'rgba(255,209,102,.18)');
  }
}
function crate(c, x, y, w, h, wood) {
  c.fillStyle = wood; c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(70,40,18,.65)'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(70,40,18,.5)', 2);
  line(c, x, y, x + w, y + h, 'rgba(70,40,18,.35)', 2);
}
function signBoard(c, x, y, w, h, bg, text, fg) {
  rr(c, x - w / 2, y - h / 2, w, h, 8); c.fillStyle = bg; c.fill();
  c.strokeStyle = 'rgba(255,230,170,.85)'; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = fg; c.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 1);
}
function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

// ---- Level 1 · Pasar Malam Lentera ---------------------------------------
function drawMarket(c, A, t) {
  skyGrad(c, '#1b1740', '#3a2a63', '#7a4470', 300);
  stars(c, 41, 70, 170, t);
  // moon: crescent on the left, full on the right
  circ(c, 482, 54, 26, '#ffeec2');
  if (!A('moon')) circ(c, 494, 46, 22, '#241c4e');
  cloud(c, 110, 52, 0.9, 'rgba(70,54,110,.75)');
  cloud(c, 330, 38, 0.7, 'rgba(70,54,110,.6)');
  // distant rooftops + mosque dome silhouette
  c.fillStyle = '#241a45';
  c.fillRect(0, 238, 560, 70);
  for (const [x, w, h] of [[0, 90, 46], [96, 70, 62], [380, 84, 54], [472, 88, 40]])
    { c.fillRect(x, 300 - h, w, h); tri(c, x - 4, 300 - h, x + w / 2, 300 - h - 24, x + w + 4, 300 - h, '#1d153c'); }
  c.beginPath(); c.arc(280, 252, 34, Math.PI, 0); c.fillStyle = '#241a45'; c.fill();
  line(c, 280, 218, 280, 196, '#241a45', 4); circ(c, 280, 192, 5, '#e8b34b');
  const rnd = seeded(7);
  for (let i = 0; i < 26; i++) c.fillStyle = 'rgba(255,209,102,.85)',
    c.fillRect(8 + rnd() * 540, 248 + rnd() * 42, 6, 8);
  // ground
  const g = c.createLinearGradient(0, 300, 0, 420);
  g.addColorStop(0, '#4a2c50'); g.addColorStop(1, '#2c1a38');
  c.fillStyle = g; c.fillRect(0, 300, 560, 120);
  ell(c, 280, 398, 270, 26, 'rgba(255,180,110,.10)');
  // sign with star
  line(c, 196, 128, 196, 196, '#3a2440', 6); line(c, 364, 128, 364, 196, '#3a2440', 6);
  signBoard(c, 280, 96, 212, 46, '#5c2e4d', 'PASAR SENJA', '#ffe6a8');
  if (!A('sign')) { star(c, 196, 96, 13, '#ffd166'); star(c, 364, 96, 13, '#ffd166'); }
  else star(c, 364, 96, 13, '#ffd166');
  stringLights(c, 8, 84, 196, 122, 42, t, A('lantern') ? 4 : -1);
  stringLights(c, 364, 122, 552, 80, 42, t, -1);
  lantern(c, 52, 150, 1.1, '#ff8fa3', true);
  lantern(c, 512, 146, 1.1, '#7bf1d3', true);
  if (!A('lantern')) lantern(c, 128, 118, 1.15, '#ffd166', true);
  // three stalls
  const stalls = [
    { x: 36, awn: '#2a9d8f', goods: ['#ffd166', '#ff8fa3', '#f4a261'] },
    { x: 204, awn: A('awning') ? '#2a9d8f' : '#e4572e', goods: ['#e63946', '#ffb703', '#8ecae6'] },
    { x: 372, awn: '#7b5ea7', goods: ['#90e0a8', '#ffd166', '#ff8fa3'] },
  ];
  for (const s of stalls) {
    line(c, s.x + 8, 196, s.x + 8, 330, '#4a2c2a', 7);
    line(c, s.x + 144, 196, s.x + 144, 330, '#4a2c2a', 7);
    c.fillStyle = '#6b4232'; c.fillRect(s.x, 286, 152, 46);
    c.fillStyle = 'rgba(255,214,150,.16)'; c.fillRect(s.x, 286, 152, 8);
    // striped awning
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#f6ead2' : s.awn;
      c.beginPath();
      c.moveTo(s.x - 6 + i * 20.5, 196); c.lineTo(s.x + 14.5 + i * 20.5, 196);
      c.lineTo(s.x + 8 + i * 20.5, 158); c.lineTo(s.x - 12 + i * 20.5, 158);
      c.closePath(); c.fill();
      circ(c, s.x + 4 + i * 20.5, 198, 8, i % 2 ? '#f6ead2' : s.awn);
    }
    // goods piles + jars
    const r2 = seeded(s.x);
    for (let p = 0; p < 3; p++) for (let i = 0; i < 7; i++)
      circ(c, s.x + 26 + p * 50 + (r2() - 0.5) * 30, 278 - r2() * 16, 8, s.goods[p]);
    c.fillStyle = '#4a2c2a'; c.fillRect(s.x + 6, 268, 140, 6);
    for (let i = 0; i < 4; i++) {
      rr(c, s.x + 18 + i * 36, 240, 17, 28, 5);
      c.fillStyle = ['#ffd166', '#ff8fa3', '#7bf1d3', '#f4a261'][i]; c.fill();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(s.x + 21 + i * 36, 244, 4, 20);
      c.fillStyle = '#5c3a21'; c.fillRect(s.x + 20 + i * 36, 234, 13, 7);
    }
    lantern(c, s.x + 76, 222, 0.8, '#ffb26b', true);
  }
  // fruit crate front-right (colour flips)
  crate(c, 322, 330, 68, 34, '#8a5a33');
  const fruit = A('fruit') ? '#7bc950' : '#e63946';
  for (let i = 0; i < 8; i++) circ(c, 334 + (i % 4) * 16, 328 - Math.floor(i / 4) * 13, 9, fruit);
  crate(c, 48, 348, 72, 36, '#7a4e2c');
  if (!A('cat')) cat(c, 84, 340, 1.05, '#f4a261');
  // people
  woman(c, 196, 330, 1.05, A('dress') ? '#2a9d8f' : '#e4577a', '#c68642');
  person(c, 420, 338, 0.95, '#457b9d', '#2b2d42', '#8d5524', '#1d1d1d');
  person(c, 452, 352, 0.62, '#ffd166', '#e4572e', '#c68642', '#2b1c2e');
  if (!A('balloon')) {
    line(c, 466, 322, 452, 258, 'rgba(255,255,255,.8)', 1.6);
    ell(c, 452, 238, 17, 21, '#e63946'); ell(c, 446, 230, 6, 9, 'rgba(255,255,255,.5)');
    tri(c, 448, 258, 456, 258, 452, 266, '#b02334');
  }
  person(c, 128, 356, 0.9, '#7b5ea7', '#33304d', '#e0ac69', '#111');
  bunting(c, 36, 196, 204, 196, 20, ['#ffd166', '#ff8fa3', '#7bf1d3']);
  bunting(c, 356, 196, 524, 196, 20, ['#7bf1d3', '#ffd166', '#ff8fa3']);
}

// ---- Level 2 · Pelabuhan Senja -------------------------------------------
function drawHarbor(c, A, t) {
  skyGrad(c, '#2b3a67', '#c65d3b', '#f2a65a', 262);
  stars(c, 99, 34, 90, t);
  circ(c, 96, 82, 30, '#ffd98a'); circ(c, 96, 82, 44, 'rgba(255,190,100,.25)');
  if (A('suncloud')) cloud(c, 96, 82, 1.15, '#6b4a63');
  cloud(c, 250, 56, 0.85, 'rgba(120,70,90,.7)');
  cloud(c, 420, 96, 0.7, 'rgba(120,70,90,.55)');
  // gulls
  const gull = (x, y, s) => {
    c.beginPath(); c.arc(x - 10 * s, y, 10 * s, 3.4, 5.9);
    c.arc(x + 10 * s, y, 10 * s, 3.5, 6.0);
    c.strokeStyle = '#2b2440'; c.lineWidth = 2.4 * s; c.stroke();
  };
  gull(210, 96, 1); gull(262, 66, 0.8); gull(380, 118, 0.9);
  if (!A('gull')) gull(318, 74, 1.1);
  // far hills + sea
  tri(c, 0, 262, 150, 196, 300, 262, '#4a3a5e');
  tri(c, 240, 262, 400, 210, 560, 262, '#3c2f52');
  const sea = c.createLinearGradient(0, 262, 0, 420);
  sea.addColorStop(0, '#e88a4e'); sea.addColorStop(0.25, '#7a5a7e'); sea.addColorStop(1, '#27355e');
  c.fillStyle = sea; c.fillRect(0, 262, 560, 158);
  const rnd = seeded(23);
  for (let i = 0; i < 46; i++) {
    const y = 272 + rnd() * 130, w = 12 + rnd() * 42;
    c.fillStyle = `rgba(255,${190 + Math.floor(rnd() * 40)},130,${0.14 + rnd() * 0.3})`;
    c.fillRect(rnd() * 540, y + Math.sin(t * 2 + i) * 1.2, w, 2.4);
  }
  ell(c, 96, 300, 52, 8, 'rgba(255,205,120,.4)');
  // lighthouse on rocks
  tri(c, 446, 330, 492, 282, 544, 330, '#3a3350');
  tri(c, 462, 330, 500, 296, 536, 330, '#2e2844');
  const stripe = A('lighthouse') ? '#2a9d8f' : '#e63946';
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i % 2 ? stripe : '#f6ead2';
    const wTop = 17 - i * 1.6, wBot = 19 - i * 1.6, y = 262 - i * 27;
    c.beginPath(); c.moveTo(492 - wBot, y); c.lineTo(492 + wBot, y);
    c.lineTo(492 + wTop, y - 27); c.lineTo(492 - wTop, y - 27); c.closePath(); c.fill();
  }
  c.fillStyle = '#2b2440'; c.fillRect(476, 140, 32, 16);
  circ(c, 492, 148, 7, '#ffe9a8');
  tri(c, 492, 148, 392, 118, 392, 178, 'rgba(255,233,168,.20)');
  tri(c, 472, 140, 492, 122, 512, 140, '#2b2440');
  rr(c, 486, 228, 12, 20, 5); c.fillStyle = '#2b2440'; c.fill();
  // boats
  const boat = (x, y, s, hull, sailCol, withFlag) => {
    line(c, x, y - 96 * s, x, y, '#4a2c2a', 4 * s);
    tri(c, x + 4 * s, y - 92 * s, x + 4 * s, y - 8 * s, x + 52 * s, y - 8 * s, sailCol);
    tri(c, x - 4 * s, y - 84 * s, x - 4 * s, y - 8 * s, x - 38 * s, y - 8 * s, '#f6ead2');
    if (withFlag) tri(c, x, y - 96 * s, x, y - 82 * s, x + 24 * s, y - 89 * s, '#e63946');
    c.beginPath(); c.moveTo(x - 58 * s, y); c.lineTo(x + 62 * s, y);
    c.lineTo(x + 42 * s, y + 24 * s); c.lineTo(x - 38 * s, y + 24 * s); c.closePath();
    c.fillStyle = hull; c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x - 58 * s, y, 120 * s, 5 * s);
    ell(c, x, y + 32 * s, 58 * s, 6 * s, 'rgba(20,24,50,.35)');
  };
  boat(168, 292, 1.05, '#8a4b2a', A('sail') ? '#7bf1d3' : '#f2d492', !A('flag'));
  boat(356, 306, 0.72, '#31556e', '#f6ead2', true);
  boat(64, 322, 0.55, '#5e3a63', '#ffb8a3', false);
  person(c, 150, 282, 0.62, '#e4572e', '#2b2d42', '#8d5524', '#111');
  // dock foreground
  c.fillStyle = '#4a3226'; c.fillRect(0, 352, 560, 68);
  for (let i = 0; i < 9; i++) line(c, i * 70, 352, i * 70 - 18, 420, 'rgba(0,0,0,.35)', 3);
  line(c, 0, 366, 560, 366, 'rgba(255,200,140,.18)', 3);
  for (const x of [30, 210, 470]) c.fillStyle = '#38251b', c.fillRect(x, 338, 14, 40);
  // lamp post (lit / dark)
  line(c, 74, 352, 74, 252, '#232038', 6);
  line(c, 74, 252, 96, 244, '#232038', 5);
  if (!A('lamp')) { circ(c, 98, 252, 26, 'rgba(255,205,110,.35)'); circ(c, 98, 252, 9, '#ffe9a8'); }
  else circ(c, 98, 252, 9, '#5a5470');
  rr(c, 88, 240, 20, 24, 4); c.strokeStyle = '#232038'; c.lineWidth = 3; c.stroke();
  // barrels + crates + fish basket
  const barrel = (x, y) => {
    rr(c, x - 17, y - 42, 34, 44, 9); c.fillStyle = '#8a5a33'; c.fill();
    c.strokeStyle = '#4a3226'; c.lineWidth = 3;
    line(c, x - 17, y - 30, x + 17, y - 30, '#4a3226', 3);
    line(c, x - 17, y - 12, x + 17, y - 12, '#4a3226', 3);
    ell(c, x, y - 42, 17, 5, '#a06a3c');
  };
  barrel(368, 386); if (!A('barrel')) barrel(404, 380); barrel(440, 386);
  crate(c, 118, 368, 62, 36, '#7a4e2c');
  crate(c, 486, 370, 58, 34, '#8a5a33');
  // basket of fish
  c.beginPath(); c.moveTo(232, 352); c.lineTo(292, 352); c.lineTo(282, 384); c.lineTo(242, 384);
  c.closePath(); c.fillStyle = '#b07a3f'; c.fill();
  line(c, 236, 364, 288, 364, 'rgba(80,50,20,.6)', 3);
  const fishCol = A('fish') ? '#e4577a' : '#9fc5d8';
  for (const [dx, a] of [[-16, -0.5], [2, 0.2], [18, 0.7]]) {
    c.save(); c.translate(262 + dx, 344); c.rotate(a);
    ell(c, 0, 0, 17, 7, fishCol); tri(c, 14, 0, 24, -8, 24, 8, fishCol);
    circ(c, -10, -2, 2, '#17301f'); c.restore();
  }
  cat(c, 520, 398, 0.9, '#3a3350');
}

// ---- Level 3 · Taman Bunga Pagi ------------------------------------------
function drawGarden(c, A, t) {
  skyGrad(c, '#8ecae6', '#cdeac0', '#fdf3c9', 250);
  circ(c, 500, 56, 27, '#ffd94d'); circ(c, 500, 56, 42, 'rgba(255,217,77,.3)');
  cloud(c, 120, 58, 1, 'rgba(255,255,255,.92)');
  cloud(c, 340, 40, 0.75, 'rgba(255,255,255,.85)');
  cloud(c, 452, 118, 0.6, 'rgba(255,255,255,.7)');
  // kite
  const kiteCol = A('kite') ? '#2a9d8f' : '#e4572e';
  c.save(); c.translate(118, 84); c.rotate(Math.sin(t * 1.3) * 0.08);
  tri(c, 0, -30, -22, 0, 22, 0, kiteCol); tri(c, -22, 0, 0, 38, 22, 0, '#ffd166');
  line(c, 0, -30, 0, 38, 'rgba(90,50,20,.6)', 2); line(c, -22, 0, 22, 0, 'rgba(90,50,20,.6)', 2);
  c.restore();
  c.beginPath(); c.moveTo(118, 122); c.quadraticCurveTo(150, 190, 196, 268);
  c.strokeStyle = 'rgba(70,60,90,.7)'; c.lineWidth = 1.6; c.stroke();
  for (let i = 0; i < 4; i++) tri(c, 124 + i * 9, 140 + i * 20, 136 + i * 9, 146 + i * 20,
    126 + i * 9, 152 + i * 20, ['#ff8fa3', '#7bf1d3', '#ffd166', '#c39bd3'][i]);
  // distant hedge + fence
  c.fillStyle = '#5da85f'; c.fillRect(0, 232, 560, 34);
  for (let x = 6; x < 560; x += 34) { c.fillStyle = '#f6ead2'; c.fillRect(x, 214, 8, 40);
    tri(c, x - 1, 214, x + 4, 204, x + 9, 214, '#f6ead2'); }
  line(c, 0, 228, 560, 228, '#e8dcc0', 5);
  // lawn + path
  const lawn = c.createLinearGradient(0, 262, 0, 420);
  lawn.addColorStop(0, '#79c26a'); lawn.addColorStop(1, '#4e9450');
  c.fillStyle = lawn; c.fillRect(0, 262, 560, 158);
  c.beginPath(); c.moveTo(238, 420); c.quadraticCurveTo(268, 340, 280, 292);
  c.quadraticCurveTo(292, 340, 326, 420); c.closePath(); c.fillStyle = '#e9d8ae'; c.fill();
  const rnd = seeded(31);
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 560, y = 276 + rnd() * 136;
    line(c, x, y, x + 3, y - 7, 'rgba(30,90,40,.5)', 1.6);
  }
  // big tree with apples
  tree(c, 150, 316, 1.25, '#3e8e4f', '#6b4232');
  const apples = [[112, 196], [168, 178], [196, 150], [132, 238], [188, 222], [96, 232]];
  apples.forEach(([x, y], i) => {
    if (A('apple') && i === 2) return;
    circ(c, x, y, 8, '#e63946'); ell(c, x + 5, y - 8, 6, 3.4, '#57a75a');
  });
  tree(c, 492, 300, 0.85, '#57a75a', '#6b4232');
  // birdhouse on the small tree
  line(c, 486, 262, 486, 226, '#6b4232', 5);
  rr(c, 468, 192, 36, 38, 5); c.fillStyle = '#c98a4b'; c.fill();
  tri(c, 462, 194, 486, 172, 510, 194, A('birdhouse') ? '#2a9d8f' : '#e4572e');
  circ(c, 486, 208, 8, '#3a2a1e'); line(c, 478, 224, 494, 224, '#6b4232', 4);
  circ(c, 486, 200, 5, '#4a90c2'); tri(c, 491, 200, 498, 202, 491, 205, '#f2a65a');
  // fountain
  ell(c, 280, 312, 74, 17, '#9fb6c3'); ell(c, 280, 306, 74, 17, '#cfe3ee');
  ell(c, 280, 306, 60, 12, '#7ec8e3');
  c.fillStyle = '#aebfc9'; c.fillRect(272, 262, 16, 42);
  ell(c, 280, 262, 34, 9, '#cfe3ee'); ell(c, 280, 260, 26, 7, '#7ec8e3');
  circ(c, 280, 240, 9, '#aebfc9');
  if (!A('fountain')) {
    c.strokeStyle = 'rgba(160,220,245,.9)'; c.lineWidth = 3.4;
    for (const dx of [-44, -22, 0, 22, 44]) {
      c.beginPath(); c.moveTo(280, 238);
      c.quadraticCurveTo(280 + dx * 0.7, 214, 280 + dx, 262 + Math.abs(dx) * 0.5); c.stroke();
    }
    for (let i = 0; i < 10; i++)
      circ(c, 238 + rnd() * 84, 252 + rnd() * 44, 2.2, 'rgba(200,238,252,.9)');
  }
  // flower beds
  const bed = (x, y, colA, colB) => {
    ell(c, x, y, 66, 20, '#6b4a2e');
    const r2 = seeded(x);
    for (let i = 0; i < 22; i++) {
      const fx = x - 56 + r2() * 112, fy = y - 12 + r2() * 22;
      circ(c, fx, fy, 6, '#3e8e4f');
      for (let p = 0; p < 5; p++) {
        const a = p * 1.257;
        circ(c, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4, i % 2 ? colA : colB);
      }
      circ(c, fx, fy, 3, '#fff3b0');
    }
  };
  bed(108, 350, A('flowers') ? '#7b5ea7' : '#ff5d8f', A('flowers') ? '#4a90c2' : '#ffb3c6');
  bed(462, 272, '#ffd166', '#ff8fa3');
  // bench + picnic blanket + book
  c.fillStyle = '#8a5a33';
  for (let i = 0; i < 3; i++) c.fillRect(356, 286 + i * 11, 92, 7);
  c.fillRect(356, 322, 92, 8);
  line(c, 364, 330, 364, 352, '#4a3226', 6); line(c, 440, 330, 440, 352, '#4a3226', 6);
  c.save(); c.translate(330, 374); c.rotate(-0.06);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    c.fillStyle = (i + j) % 2 ? '#f6ead2' : '#e4577a';
    c.fillRect(-72 + i * 24, -20 + j * 14, 24, 14);
  }
  c.restore();
  rr(c, 314, 340, 34, 22, 3); c.fillStyle = A('book') ? '#e4572e' : '#2a6f97'; c.fill();
  c.fillStyle = '#fff8e6'; c.fillRect(318, 344, 26, 14);
  line(c, 331, 344, 331, 358, 'rgba(90,60,30,.6)', 2);
  circ(c, 282, 368, 11, '#f2a65a'); circ(c, 282, 368, 6, '#e4572e');
  person(c, 212, 330, 0.8, '#ffd166', '#457b9d', '#8d5524', '#111');
  woman(c, 368, 322, 0.72, '#ff8fa3', '#c68642');
  // dog with collar
  ell(c, 452, 336, 26, 15, '#e8c39a'); circ(c, 478, 322, 13, '#e8c39a');
  ell(c, 470, 312, 6, 11, '#b07a3f');
  circ(c, 482, 320, 2.2, '#222'); circ(c, 490, 326, 3.4, '#333');
  c.beginPath(); c.arc(428, 324, 13, 2.6, 5.2); c.strokeStyle = '#e8c39a'; c.lineWidth = 6; c.stroke();
  for (const dx of [-16, 14]) line(c, 452 + dx, 348, 452 + dx, 366, '#e8c39a', 7);
  c.strokeStyle = A('dog') ? '#2a9d8f' : '#e63946'; c.lineWidth = 6;
  c.beginPath(); c.arc(468, 330, 11, 0.4, 2.4); c.stroke();
  circ(c, 462, 341, 4, '#ffd166');
  // butterflies
  const butterfly = (x, y, col, ph) => {
    const flap = 0.55 + 0.45 * Math.sin(t * 9 + ph);
    ell(c, x - 9 * flap, y - 5, 10 * flap, 7, col);
    ell(c, x + 9 * flap, y - 5, 10 * flap, 7, col);
    ell(c, x - 7 * flap, y + 6, 8 * flap, 6, col);
    ell(c, x + 7 * flap, y + 6, 8 * flap, 6, col);
    ell(c, x, y, 3, 10, '#33304d');
  };
  if (!A('butterfly')) butterfly(408, 132 + Math.sin(t * 2.2) * 5, '#c39bd3', 0);
  butterfly(236, 118 + Math.cos(t * 1.8) * 5, '#ffb26b', 2);
  butterfly(60, 300 + Math.sin(t * 2.6) * 4, '#7ec8e3', 4);
}

// ---- Level 4 · Dapur Warung Bu Sari --------------------------------------
function drawKitchen(c, A, t) {
  c.fillStyle = '#f3e2c2'; c.fillRect(0, 0, 560, 420);
  // wall tiles
  c.strokeStyle = 'rgba(190,150,100,.4)'; c.lineWidth = 1.4;
  for (let x = 0; x <= 560; x += 40) line(c, x, 0, x, 300, 'rgba(190,150,100,.35)', 1.4);
  for (let y = 0; y <= 300; y += 40) line(c, 0, y, 560, y, 'rgba(190,150,100,.35)', 1.4);
  c.fillStyle = '#d9b380'; c.fillRect(0, 300, 560, 120);
  for (let x = 0; x < 560; x += 70) line(c, x, 300, x - 24, 420, 'rgba(140,100,55,.5)', 2.4);
  // window with curtain
  rr(c, 36, 48, 118, 128, 8); c.fillStyle = '#aee2f5'; c.fill();
  circ(c, 122, 84, 16, '#ffd94d'); cloud(c, 78, 92, 0.55, 'rgba(255,255,255,.9)');
  tri(c, 36, 176, 92, 118, 154, 176, '#7ab87a');
  c.strokeStyle = '#8a5a33'; c.lineWidth = 7; rr(c, 36, 48, 118, 128, 8); c.stroke();
  line(c, 95, 48, 95, 176, '#8a5a33', 5); line(c, 36, 112, 154, 112, '#8a5a33', 5);
  const curtain = A('curtain') ? '#2a9d8f' : '#e4577a';
  for (const sx of [40, 122]) {
    c.beginPath(); c.moveTo(sx, 44); c.lineTo(sx + 28, 44);
    c.quadraticCurveTo(sx + 18, 104, sx + 26, 132); c.lineTo(sx + 4, 132);
    c.quadraticCurveTo(sx + 12, 92, sx, 44); c.fillStyle = curtain; c.fill();
    for (let i = 0; i < 4; i++) circ(c, sx + 12, 62 + i * 20, 3.4, 'rgba(255,255,255,.75)');
  }
  line(c, 30, 42, 160, 42, '#6b4232', 5);
  // hanging lamp
  line(c, 280, 0, 280, 40, '#4a3226', 4);
  tri(c, 246, 78, 314, 78, 292, 40, A('lamp') ? '#2a9d8f' : '#e4572e');
  tri(c, 246, 78, 268, 40, 292, 40, 'rgba(255,255,255,.25)');
  circ(c, 280, 86, 26, 'rgba(255,214,130,.4)'); circ(c, 280, 84, 9, '#ffe9a8');
  // clock
  circ(c, 470, 78, 34, '#fff8e6');
  c.strokeStyle = '#6b4232'; c.lineWidth = 6;
  c.beginPath(); c.arc(470, 78, 34, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, 470 + Math.cos(a) * 27, 78 + Math.sin(a) * 27,
      470 + Math.cos(a) * 31, 78 + Math.sin(a) * 31, '#6b4232', 2.4);
  }
  const hourA = A('clock') ? 2.2 : -1.1, minA = A('clock') ? 0.4 : 1.9;
  line(c, 470, 78, 470 + Math.cos(hourA) * 17, 78 + Math.sin(hourA) * 17, '#333', 5);
  line(c, 470, 78, 470 + Math.cos(minA) * 25, 78 + Math.sin(minA) * 25, '#333', 3.4);
  circ(c, 470, 78, 4, '#e4572e');
  // shelves with jars
  for (const sy of [150, 206]) {
    c.fillStyle = '#8a5a33'; c.fillRect(196, sy, 210, 9);
    line(c, 210, sy + 9, 210, sy + 24, '#6b4232', 5);
    line(c, 392, sy + 9, 392, sy + 24, '#6b4232', 5);
  }
  const jarCols = ['#e63946', '#ffb703', '#7bc950', '#f4a261', '#c39bd3', '#4a90c2'];
  jarCols.forEach((col, i) => {
    if (A('jar') && i === 1) return;
    const x = 212 + i * 34;
    rr(c, x, 116, 26, 34, 6); c.fillStyle = col; c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 4, 120, 6, 26);
    c.fillStyle = '#6b4232'; c.fillRect(x + 3, 108, 20, 9);
  });
  for (let i = 0; i < 5; i++) {
    const x = 216 + i * 40;
    ell(c, x + 14, 196, 17, 10, ['#fff', '#ffe6a8', '#ffd6e0', '#d3f2e3', '#dbeafe'][i]);
    ell(c, x + 14, 192, 12, 7, 'rgba(255,255,255,.8)');
  }
  // hanging pans
  line(c, 196, 240, 406, 240, '#6b4232', 5);
  const pan = (x, col) => {
    line(c, x, 240, x, 254, '#555', 4);
    circ(c, x, 272, 19, col); circ(c, x, 272, 13, 'rgba(255,255,255,.35)');
  };
  pan(226, '#8d99ae');
  if (!A('pan')) pan(272, '#5a5a72');
  pan(318, '#b08968'); pan(364, '#8d99ae');
  // menu board
  rr(c, 428, 132, 104, 70, 7); c.fillStyle = '#33413a'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#ffe6a8'; c.font = 'bold 17px Georgia, serif';
  c.textAlign = 'center'; c.fillText('MENU', 480, 156);
  c.font = '13px Georgia, serif'; c.fillStyle = '#e8f2e4';
  c.fillText('soto · rawon', 480, 178); c.fillText('rendang', 480, 195);
  star(c, 446, 150, 7, '#ffd166');
  // stove + steaming pot
  rr(c, 52, 300, 150, 92, 8); c.fillStyle = '#5a5a72'; c.fill();
  c.fillStyle = '#33304d'; c.fillRect(52, 300, 150, 16);
  for (const dx of [82, 128, 168]) { circ(c, dx, 338, 13, '#2b2d42');
    circ(c, dx, 338, 6, '#e4572e'); }
  rr(c, 72, 356, 110, 26, 6); c.fillStyle = '#232038'; c.fill();
  ell(c, 127, 356, 40, 8, 'rgba(255,150,80,.5)');
  c.fillStyle = '#9fb6c3'; c.fillRect(86, 262, 84, 40);
  ell(c, 128, 262, 42, 10, '#cfe3ee'); ell(c, 128, 262, 34, 7, '#f2a65a');
  line(c, 84, 276, 70, 270, '#7d93a5', 6); line(c, 172, 276, 186, 270, '#7d93a5', 6);
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.lineCap = 'round';
  for (const dx of [-20, 0, 20]) {
    c.beginPath(); c.moveTo(128 + dx, 250);
    c.quadraticCurveTo(122 + dx + Math.sin(t * 3 + dx) * 4, 232, 132 + dx, 214); c.stroke();
  }
  // cook: face under a tall chef hat, apron over her dress
  woman(c, 248, 356, 1.02, '#e4572e', '#c68642');
  rr(c, 232, 322, 34, 40, 6); c.fillStyle = '#fff3d6'; c.fill();
  circ(c, 248, 301, 11, '#c68642');
  circ(c, 244, 300, 1.8, '#2b1c2e'); circ(c, 252, 300, 1.8, '#2b1c2e');
  c.beginPath(); c.arc(248, 304, 5, 0.3, Math.PI - 0.3);
  c.strokeStyle = '#7a3b1e'; c.lineWidth = 2; c.stroke();
  ell(c, 248, 288, 16, 10, '#fff'); rr(c, 236, 288, 24, 8, 3);
  c.fillStyle = '#f1e6cf'; c.fill();
  // table with mug, eggs, fruit, plant
  c.fillStyle = '#a06a3c'; c.fillRect(316, 330, 226, 14);
  line(c, 332, 344, 332, 398, '#7a4e2c', 9); line(c, 526, 344, 526, 398, '#7a4e2c', 9);
  c.fillStyle = '#f6ead2'; c.fillRect(316, 322, 226, 9);
  for (let i = 0; i < 8; i++) if (i % 2) { c.fillStyle = '#e4577a'; c.fillRect(316 + i * 28.25, 322, 28.25, 9); }
  const mugCol = A('mug') ? '#2a9d8f' : '#e63946';
  rr(c, 342, 302, 28, 26, 5); c.fillStyle = mugCol; c.fill();
  c.beginPath(); c.arc(374, 315, 9, -1.2, 1.2); c.strokeStyle = mugCol; c.lineWidth = 5; c.stroke();
  ell(c, 356, 302, 14, 4, '#6f4e37');
  ell(c, 414, 322, 30, 9, '#fff'); ell(c, 414, 318, 22, 7, '#ffd166');
  circ(c, 414, 314, 8, '#f2a65a');
  // egg bowl
  c.beginPath(); c.arc(452, 316, 26, 0.15, Math.PI - 0.15); c.closePath();
  c.fillStyle = '#4a90c2'; c.fill();
  const eggs = A('eggs') ? 2 : 4;
  [[438, 310], [452, 304], [466, 310], [452, 314]].slice(0, eggs)
    .forEach(([x, y]) => ell(c, x, y, 8, 10, '#fff6e8'));
  // fruit + plant
  ell(c, 506, 324, 24, 8, '#7b5ea7');
  circ(c, 494, 314, 10, '#e63946'); circ(c, 510, 310, 10, '#ffb703'); circ(c, 518, 318, 9, '#7bc950');
  c.fillStyle = '#c96f4a';
  c.beginPath(); c.moveTo(494, 252); c.lineTo(526, 252); c.lineTo(520, 282); c.lineTo(500, 282);
  c.closePath(); c.fill(); c.fillRect(492, 244, 36, 10);
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    ell(c, 510 + Math.sin(a) * 22, 228 - Math.cos(a) * 8, 8, 16, '#3e8e4f');
  }
  if (!A('plant')) { circ(c, 510, 222, 8, '#ff5d8f'); circ(c, 492, 234, 6, '#ffb3c6');
    circ(c, 528, 234, 6, '#ffb3c6'); circ(c, 510, 222, 3.4, '#fff3b0'); }
  cat(c, 96, 402, 0.85, '#8d99ae');
}

// ---- Level 5 · Stasiun Kereta Senja --------------------------------------
function drawStation(c, A, t) {
  skyGrad(c, '#31356e', '#a34a6b', '#f2a65a', 250);
  stars(c, 55, 40, 100, t);
  circ(c, 64, 58, 21, '#ffeec2'); circ(c, 74, 50, 17, '#3a3568');
  cloud(c, 200, 52, 0.8, 'rgba(90,60,100,.7)');
  cloud(c, 448, 44, 0.65, 'rgba(90,60,100,.6)');
  // station building + clock tower
  c.fillStyle = '#5e4460'; c.fillRect(0, 150, 560, 112);
  tri(c, -10, 152, 280, 104, 570, 152, '#3c2c48');
  for (let x = 18; x < 540; x += 52) {
    rr(c, x, 186, 30, 44, 12); c.fillStyle = '#ffd98a'; c.fill();
    c.strokeStyle = '#3c2c48'; c.lineWidth = 3; c.stroke();
    line(c, x + 15, 186, x + 15, 230, '#3c2c48', 3);
  }
  c.fillStyle = '#4a3654'; c.fillRect(238, 58, 84, 104);
  tri(c, 230, 60, 280, 22, 330, 60, '#2e2138');
  if (!A('flag')) { line(c, 168, 128, 168, 74, '#2e2138', 4);
    tri(c, 168, 74, 168, 92, 196, 83, '#e63946'); }
  else line(c, 168, 128, 168, 74, '#2e2138', 4);
  circ(c, 280, 84, 27, '#fff8e6');
  c.strokeStyle = '#2e2138'; c.lineWidth = 5;
  c.beginPath(); c.arc(280, 84, 27, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, 280 + Math.cos(a) * 21, 84 + Math.sin(a) * 21,
      280 + Math.cos(a) * 24, 84 + Math.sin(a) * 24, '#2e2138', 2.2);
  }
  const hA = A('clock') ? 0.8 : -2.0, mA = A('clock') ? -1.4 : 0.9;
  line(c, 280, 84, 280 + Math.cos(hA) * 14, 84 + Math.sin(hA) * 14, '#222', 4.4);
  line(c, 280, 84, 280 + Math.cos(mA) * 20, 84 + Math.sin(mA) * 20, '#222', 3);
  circ(c, 280, 84, 3.6, '#e4572e');
  signBoard(c, 280, 140, 230, 30, '#2e4a5e', 'STASIUN SENJA', '#ffe6a8');
  // poster on the left wall
  rr(c, 44, 168, 52, 58, 4); c.fillStyle = '#f6ead2'; c.fill();
  if (A('poster')) { circ(c, 70, 196, 17, '#7bc950'); tri(c, 52, 218, 70, 188, 88, 218, '#3e8e4f'); }
  else { circ(c, 70, 190, 13, '#f2a65a'); tri(c, 50, 220, 70, 196, 90, 220, '#a34a6b'); }
  c.fillStyle = '#33413a'; c.font = 'bold 10px Georgia, serif'; c.textAlign = 'center';
  c.fillText('WISATA', 70, 220);
  // train
  const ty = 262;
  rr(c, 96, ty - 78, 368, 78, 16); c.fillStyle = '#2a6f97'; c.fill();
  c.fillStyle = '#1d4e68'; c.fillRect(96, ty - 26, 368, 26);
  c.fillStyle = '#ffd166'; c.fillRect(96, ty - 34, 368, 7);
  rr(c, 96, ty - 92, 368, 18, 9); c.fillStyle = '#173a4d'; c.fill();
  for (let i = 0; i < 6; i++) {
    const x = 116 + i * 58;
    rr(c, x, ty - 68, 42, 36, 7); c.fillStyle = '#ffe9b8'; c.fill();
    c.strokeStyle = '#173a4d'; c.lineWidth = 3; c.stroke();
    if (i === 3 && !A('passenger')) {
      circ(c, x + 21, ty - 52, 10, '#c68642');
      c.beginPath(); c.arc(x + 21, ty - 56, 10.5, Math.PI, 0); c.fillStyle = '#2b1c2e'; c.fill();
      ell(c, x + 21, ty - 34, 13, 8, '#e4577a');
    } else if (i === 1) {
      circ(c, x + 21, ty - 52, 10, '#8d5524');
      c.fillStyle = '#222'; c.fillRect(x + 9, ty - 66, 24, 8);
      ell(c, x + 21, ty - 34, 13, 8, '#457b9d');
    } else if (i === 4) {
      circ(c, x + 21, ty - 54, 9, '#e0ac69');
      ell(c, x + 21, ty - 36, 12, 8, '#7b5ea7');
    }
  }
  // locomotive front + smoke
  rr(c, 464, ty - 84, 62, 84, 14); c.fillStyle = '#173a4d'; c.fill();
  circ(c, 495, ty - 56, 17, '#ffe9b8'); circ(c, 495, ty - 56, 10, '#fff6d8');
  c.fillStyle = '#0f2a3a'; c.fillRect(478, ty - 112, 20, 32);
  if (!A('smoke')) {
    const puffs = [[488, 128, 13], [466, 112, 17], [438, 100, 21], [406, 94, 15]];
    puffs.forEach(([x, y, r], i) =>
      circ(c, x + Math.sin(t * 1.6 + i) * 3, y - (t * 6 + i * 4) % 8, r, 'rgba(240,238,248,.82)'));
  }
  for (const x of [140, 220, 320, 420, 492]) {
    circ(c, x, ty + 12, 17, '#232038'); circ(c, x, ty + 12, 7, '#8d99ae');
    for (let s = 0; s < 4; s++) {
      const a = s * Math.PI / 2 + 0.4;
      line(c, x, ty + 12, x + Math.cos(a) * 15, ty + 12 + Math.sin(a) * 15, '#8d99ae', 3);
    }
  }
  // platform + tracks
  c.fillStyle = '#6b5a6e'; c.fillRect(0, 292, 560, 46);
  c.fillStyle = '#ffd166'; c.fillRect(0, 292, 560, 6);
  for (let x = 8; x < 560; x += 36) c.fillStyle = '#3c2c48', c.fillRect(x, 306, 18, 5);
  c.fillStyle = '#463a4a'; c.fillRect(0, 338, 560, 82);
  line(c, 0, 362, 560, 362, '#c9ced6', 4); line(c, 0, 392, 560, 392, '#c9ced6', 4);
  for (let x = 6; x < 560; x += 34) c.fillStyle = '#5e4632', c.fillRect(x, 352, 20, 50);
  // signal
  line(c, 516, 292, 516, 214, '#232038', 6);
  rr(c, 502, 168, 28, 56, 8); c.fillStyle = '#232038'; c.fill();
  circ(c, 516, 184, 9, A('signal') ? '#57cc6a' : '#e63946');
  circ(c, 516, 184, 15, A('signal') ? 'rgba(87,204,106,.3)' : 'rgba(230,57,70,.3)');
  circ(c, 516, 208, 9, A('signal') ? '#4a2430' : '#274a30');
  // people + luggage on platform
  person(c, 70, 318, 0.82, '#e4572e', '#2b2d42', '#8d5524', '#111');
  woman(c, 196, 322, 0.82, '#2a9d8f', '#c68642');
  person(c, 356, 320, 0.8, '#ffd166', '#5e4460', '#e0ac69', '#2b1c2e');
  const suit = A('suitcase') ? '#2a9d8f' : '#e4572e';
  rr(c, 96, 330, 48, 36, 7); c.fillStyle = suit; c.fill();
  c.strokeStyle = 'rgba(60,30,20,.7)'; c.lineWidth = 3; c.stroke();
  line(c, 108, 330, 108, 366, 'rgba(60,30,20,.6)', 4);
  line(c, 132, 330, 132, 366, 'rgba(60,30,20,.6)', 4);
  rr(c, 110, 318, 20, 13, 5); c.strokeStyle = '#4a3226'; c.stroke();
  star(c, 120, 348, 8, '#ffe6a8');
  rr(c, 378, 338, 40, 28, 6); c.fillStyle = '#7b5ea7'; c.fill();
  line(c, 398, 338, 398, 366, 'rgba(40,25,60,.6)', 4);
  // bench + lamp
  c.fillStyle = '#8a5a33'; c.fillRect(238, 318, 84, 8); c.fillRect(238, 302, 84, 7);
  line(c, 248, 326, 248, 344, '#4a3226', 6); line(c, 312, 326, 312, 344, '#4a3226', 6);
  line(c, 36, 338, 36, 252, '#232038', 5);
  circ(c, 36, 244, 20, 'rgba(255,205,110,.32)'); circ(c, 36, 244, 8, '#ffe9a8');
  // pigeons
  const pigeon = (x, y, s) => {
    ell(c, x, y, 13 * s, 9 * s, '#9aa5b8'); circ(c, x + 12 * s, y - 7 * s, 6 * s, '#6e7b94');
    tri(c, x + 17 * s, y - 7 * s, x + 24 * s, y - 5 * s, x + 17 * s, y - 3 * s, '#f2a65a');
    tri(c, x - 12 * s, y - 2 * s, x - 24 * s, y - 8 * s, x - 22 * s, y + 4 * s, '#7d8aa5');
    circ(c, x + 14 * s, y - 8 * s, 1.6 * s, '#222');
    line(c, x - 3 * s, y + 8 * s, x - 3 * s, y + 14 * s, '#e4572e', 2);
    line(c, x + 4 * s, y + 8 * s, x + 4 * s, y + 14 * s, '#e4572e', 2);
  };
  if (!A('pigeon')) pigeon(428, 356, 1);
  pigeon(474, 368, 0.85); pigeon(150, 382, 0.9);
}

const DRAWERS = [drawMarket, drawHarbor, drawGarden, drawKitchen, drawStation];

// Draw one panel. `altIds` is a Set of difference ids switched on (the
// right-hand picture); the left-hand picture passes an empty set.
export function drawScene(c, levelIndex, altIds, t) {
  c.save();
  c.beginPath(); c.rect(0, 0, PANEL_W, PANEL_H); c.clip();
  DRAWERS[levelIndex](c, (id) => altIds.has(id), t);
  c.restore();
}
