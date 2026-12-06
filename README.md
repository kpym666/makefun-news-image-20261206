[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/kpym666/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/kpym666/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

# World News in One Image — 6 December 2026

Entry for the [make.fun](https://make.fun) competition
**news-image-20261206**: sum up Sunday 6 December 2026's world news
in a single image.

![entry](entry.png)

## What the image shows

The banner names the day — **6 DECEMBER 2026** — above a timeline of the
day and a six-panel illustration, with six stories listed below it:

1. **Hamas chief killed in Gaza** — An Israeli overnight strike on Gaza
   City kills Nafiz Sobaih, head of Hamas' armed wing; Israel and Hamas
   both confirm. Six people are killed in total, including two children.
   (Reuters / AP, 6 Dec 2026)
2. **Schumer to retire in 2028** — Senate Democratic leader Chuck
   Schumer, 76, tells the New York Times he will not seek re-election
   in 2028: "It's time to pass the torch." Announced on Sunday, days
   after he won the leadership vote 38–12. (NYT / Reuters / CNN,
   6 Dec 2026)
3. **Reko Diq: 8 hostages killed** — Barrick suspends all operations at
   the Reko Diq copper-gold mine after militants kill eight hostages —
   one Australian, two South Africans and five Pakistanis; all seven
   attackers are killed and more than 1,300 employees are evacuated.
   (AP / NPR, 6 Dec 2026)
4. **Baidoa fighting erupts** — Heavy fighting breaks out in Somalia's
   southern city of Baidoa on Sunday; local media and the state news
   agency give conflicting accounts of who is involved. (Reuters,
   6 Dec 2026)
5. **BOJ to raise rate to 1.5%** — Kyodo reports the Bank of Japan has
   told the government it plans to raise its policy interest rate to
   1.5% from 1.25% next week. (Reuters / Kyodo, 6 Dec 2026)
6. **Eisenkot's deadline tonight** — Gadi Eisenkot must tell President
   Herzog by midnight on Sunday that he has formed a government to
   replace Netanyahu, or ask for a 14-day extension. (NYT, 6 Dec 2026)

The timeline strip runs from the overnight Gaza strike through Sunday
(Schumer, Reko Diq, Baidoa, Tokyo) to Sunday night in Jerusalem, and
the locator band places each story on a world strip by longitude. All
six events were reported on 6 December 2026.

## How it works

`main.ts` (Node 22) copies the pre-built `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, after validating the PNG magic bytes,
the 1 MiB size limit and the 1024×1024 dimensions. The output is fully
deterministic: the same bytes are written on every run, with no network
access, no randomness and no timestamps.
