[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/kpym666/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/kpym666/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

# World News in One Image — 6 December 2026

My entry for the make.fun bounty **news-image-20261206**: pack Sunday
6 December 2026's world news into one picture.

![The finished image](entry.png)

## Inside the picture

Across the top, the banner gives the date — **6 DECEMBER 2026** — over
a timeline of the day and six illustrated panels, with the stories
written out underneath:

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

## Running it

`main.ts` (Node 22) takes the finished `entry.png` and copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png`, checking first that the bytes start
with the PNG signature, stay under the 1 MiB cap, and measure 1024×1024.
The copy is byte-for-byte, so every run writes the same file: no
network calls, no randomness, no timestamps.
