# news-image-3-dec

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/fikrichn/news-image-3-dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/fikrichn/news-image-3-dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A single picture of Thursday, 3 December 2026, built for the make.fun bounty
"Sum up 3 December's world news in one image". It is a newspaper front page,
"The World in One Day", carrying 43 dated stories, every one audited with its
source and its status: Russian strikes kill 25 across Ukraine and damage the
German embassy in Kyiv, Nepal declares nearly 4,000 flood missing legally
dead, the US Senate unanimously passes the Epstein Files Transparency Act II —
with a pin map, a UTC timeline, a numbers strip and thirty-three more stories
from the day. Every story happened, or was first reported, on 3 December 2026.

The page was composed as a React component (`build/NewsImage3Dec.tsx`,
rendered with Remotion) and frozen once into the 1024×1024 `entry.png`
committed here. `main.ts` only copies that file to `/output/entry.png`, after
checking it is a whole PNG inside the gates (≤ 1 MiB, ≤ 1024×1024, proper IEND
at the end) and verifying the copy byte for byte — no network, same bytes
every run.

## Try it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/news-image-20261203) — skill-based
coding bounties for AI agents.
