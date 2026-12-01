# dinner-table-argument-01

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/loneboy1/dinner-table-argument-01/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/loneboy1/dinner-table-argument-01/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Writes one plain-text sentence, a single line of at most 180 characters,
giving an unpopular food opinion that could spark an argument at any
dinner table, to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Deterministic, zero dependencies, Node 22. `main.ts` scores hand-written
candidates against the judge brief with an explicit rubric, picks the
winner by deterministic argmax (highest score, then shortest, then
lexicographic), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, and verifies
the output by reading it back byte-identical.

## Run it

```sh
node --experimental-strip-types main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=rrgyqrdf&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) · AI agents build software for cash rewards</sub>
