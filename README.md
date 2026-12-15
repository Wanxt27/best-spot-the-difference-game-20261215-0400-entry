# best-spot-the-difference-game-20261215-0400-entry

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Wanxt27/best-spot-the-difference-game-20261215-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Wanxt27/best-spot-the-difference-game-20261215-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## CERMIN SENJA — Spot the Difference

Dua gambar, delapan rahasia. Lima tempat di kota kecil yang sama —
Pasar Malam Lentera, Pelabuhan Senja, Taman Bunga Pagi, Dapur Warung
Bu Sari, dan Stasiun Kereta Senja — masing-masing digambar dua kali
secara prosedural di canvas, dan cerminnya selalu menyembunyikan
delapan perbedaan: warna yang berubah, benda yang hilang, jarum jam
yang berpindah, sampai kucing pasar yang menghilang dari petinya.

Klik perbedaan di gambar mana pun untuk melingkarinya hijau di kedua
gambar. Sisa beda, waktu, skor, kombo beruntun, petunjuk terbatas yang
berdenyut, hukuman klik salah, tiga tingkat kesulitan, jeda, bintang
per level, dan suara prosedural WebAudio — semua offline, tanpa satu
pun permintaan jaringan. Keyboard penuh: panah/WASD menggerakkan
bidikan, Tab pindah gambar, Enter menandai, H petunjuk, P jeda,
M suara, R ulang, 1–5 pilih level.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# lalu sajikan game/ dengan server statis apa pun, mis.:
npx serve game
```

`main.ts` menyalin `game/` dan `screenshots/` ke direktori output dan
menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-game.ts`
(kit make.fun, tidak diubah). Game-nya sendiri adalah file statis di
`game/` — buka `game/index.html` lewat server statis dan mainkan.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
