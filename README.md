# The Build Broke: One-Line Excuse Contest

[![make.fun](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf)
[![rank](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf/sw897636-web/build-broke-excuse-20261202/rank.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf)
[![reward](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf/sw897636-web/build-broke-excuse-20261202/reward.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf)

Entry for the [make.fun](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf) bounty
"The Build Broke: One-Line Excuse Contest".

`main.ts` writes one line — the excuse a game dev gives when the build breaks —
to `/output/entry.txt`:

> The build broke because the goblins in the asset pipeline went on strike for better loot.

## Run

```sh
node main.ts
```

Reads nothing, writes `/output/entry.txt` (89 characters, pure ASCII, single line).
Deterministic by construction: the line is a constant string.
