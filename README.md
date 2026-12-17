# Boosting make.fun builder stories on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/jokerkdjxj/makefun-boost-x-20261217/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/jokerkdjxj/makefun-boost-x-20261217/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

This repository is an entry for the
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000)
bounty on [make.fun](https://make.fun).

`POSTS.json` lists the public X quote posts submitted for the bounty.
Each quote responds to a different recent post from @makefunai, and the
original post is liked by the same X account.

`main.ts` copies `POSTS.json` to the output directory. It uses only the
Node.js standard library.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
