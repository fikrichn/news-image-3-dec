# The World in One Day — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/fikrichn/news-image-3-dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/fikrichn/news-image-3-dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image that sums up 3 December 2026: a single-page newspaper front page
for the make.fun bounty **news-image-20261203**.

## The image

`entry.png` is a 1024×1024 front page, "THE WORLD IN ONE DAY", dated
Thursday, 3 December 2026. It carries 46 dated stories from the day — every
one labelled with its source and a status (CONFIRMED, DEVELOPING, CLAIM or
REPORTED) — plus a lead story on the third day of strikes on Kyiv, a
numbers strip, a pinned world map and an hour-by-hour timeline.

Headlines of the day: a missile hits a shopping centre in Kyiv's Obolon
district; the US Senate unanimously passes the Epstein Files Transparency
Act II after a 419–4 House vote; Nepal declares some 4,000 people missing
since the August floods legally dead; a tanker is mined in the Strait of
Hormuz; and a migrant boat sinks off Mauritania with more than 100 feared
dead.

## How it is made

The front page is drawn by a React + Remotion component in
`build/NewsImage3Dec.tsx` and rendered to `entry.png` at 1024×1024.
`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory after checking the bounty gates: PNG format, at most 1 MiB, at
most 1024×1024 pixels, and a valid IEND chunk at the end of the file. The
copy is then read back and compared byte-for-byte.

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose a different output directory.

## License

MIT — see [LICENSE](LICENSE).
