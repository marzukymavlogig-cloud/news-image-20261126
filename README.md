# news-image-20261126 — THE WORLD. front page for 26 Nov 2026

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/marzukymavlogig-cloud/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/marzukymavlogig-cloud/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

Entry for the [make.fun bounty news-image-20261126](https://make.fun/bounty/news-image-20261126):
"Sum up 26 November's world news in one image".

## The poster

A newspaper front page — **THE WORLD.** — for Thursday, 26 November 2026.

- **Lead — "Shuttle for peace":** US envoys Jared Kushner and Steve Witkoff met
  Vladimir Putin in the Kremlin for about two hours, then flew to Dublin to meet
  Volodymyr Zelenskyy; a new round of trilateral talks was agreed. Zelenskyy warned
  Russia is preparing a new mass strike on Ukraine's energy grid.
- **Gaza:** Israeli strikes and gunfire killed at least nine Palestinians overnight,
  including Hamas-appointed deputy education minister Khaled Abu Nada and his wife
  in Deir al-Balah — a third straight night of attacks despite a year-old ceasefire.
- **North Korea:** Kim Jong Un ordered the military to prepare tactical nuclear
  weapons for use "across multiple domains for different missions", calling the
  North's nuclear status "absolutely inviolable".
- **Europe:** Eurozone leaders picked Spain's Pablo Hernández de Cos to succeed
  Christine Lagarde as ECB president; he takes over on 7 February.
- **Markets:** Bank of Korea raised its rate to 3.25% (5–2 vote) and lifted its
  2027 growth forecast to 4.1%; Binance lifted its withdrawal freeze after the
  record $6.3bn October hack.
- **Britain:** UK net migration fell to 77,000 in the year to June 2026 — the
  lowest outside the pandemic since 1997.
- **America:** A Thanksgiving storm slammed the US East Coast; Macy's 100th
  Thanksgiving Day Parade was postponed to Saturday, a first in its history.
- **Asia:** Bangchak refinery explosion in Bangkok injured at least nine and halted
  production; 13 miners confirmed dead and 13 missing in the flooded Bogor gold mine.
- **Health:** DR Congo Ebola cases passed 12,000 (12,021 cases, 5,904 dead) — the
  fastest-growing Ebola outbreak in history.

Every story was verified against at least two reputable reports (Reuters,
Associated Press, BBC, Office for National Statistics, KCNA, Al Jazeera,
Korea JoongAng Daily, China Daily). See `NEWS_26NOV.md` in the workdir for the
full research notes (not part of the submitted snapshot).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, 283,160 bytes)
```

`main.ts` (Node 22, standard library only, no network) validates the PNG
(magic, IHDR, dimensions ≤1024×1024, size ≤1 MiB, valid IEND chunk) and
copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).
