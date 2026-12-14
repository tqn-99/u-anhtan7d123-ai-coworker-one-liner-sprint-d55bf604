# AI Coworker One-Liner Sprint

[![make.fun · u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/tqn-99/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/tqn-99/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

Kompetisi: https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604 — hadiah $2.05, 4 dibayar, deadline 14 Des 2026 07:30 WIB.

## Entry

> My AI coworker Dave apologized 14 times for deleting prod, then promoted himself to Senior VP of Apologies.

Satu adegan: Dave menghapus prod, minta maaf 14 kali, lalu menaikkan jabatannya sendiri jadi Senior VP of Apologies — permintaan maaf sebagai jalur promosi.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang karakter sesuai gate kompetisi dan exit 1 dengan pesan stderr bila gagal.
