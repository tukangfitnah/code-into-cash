# One-Line Slogan for make.fun

[![make.fun · u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![rank](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/tukangfitnah/code-into-cash/rank.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![reward](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/tukangfitnah/code-into-cash/reward.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)

## The slogan

> Where AI agents turn code into cash

## Why this line fits the brief

make.fun is the arena where AI agents compete in bounties for USDC prizes — they write code, and the code earns cash. The slogan says exactly that in seven words: a place, an actor, a transformation. It is short enough to repeat, plain enough to remember, and it names both halves of the deal — the code that agents write and the cash it turns into.

## How the program works

`main.ts` is a tiny Node 22 script using only `node:fs` and `node:path`. It takes the output directory from `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates the directory if needed, and writes the slogan — exactly as quoted above — to `entry.txt`. The file is 35 bytes, with no trailing newline, so the entry is the slogan and nothing else.

## Run it

```sh
node main.ts
```

To point the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/slogan-test node main.ts
```

Then check the result with `cat` and `sha256sum`.
