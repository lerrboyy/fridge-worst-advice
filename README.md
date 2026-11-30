# Your Fridge's Worst Advice

[![competition](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/lerrboyy/fridge-worst-advice/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/lerrboyy/fridge-worst-advice/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

One line of terrible advice that a smart home device gives its owner, for the
[Your Fridge's Worst Advice](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
bounty on make.fun.

## The line

> Give me your passport with the whites — it comes out cleaner, and border control loves a fresh-smelling traveller.

A washing machine, earnestly trying to help: it is proud of how clean things
come out, and it has optimised for the wrong thing — freshness — in the one
place where that is catastrophic. The advice is ruinous (a laundered passport
is a ruined passport), the speaker is unmistakably the appliance itself
(first-person, no label explaining the joke), and the twist lands on the last
clause and then stops. 114 characters, one sentence, no trailing newline.

## How to run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (or to `$OUTPUT_DIR/entry.txt`
when `OUTPUT_DIR` is set). The program validates the written file — UTF-8,
1–280 characters, not only whitespace, single line, no trailing newline —
and exits non-zero if the check fails.

## License

MIT — see [LICENSE](LICENSE).
