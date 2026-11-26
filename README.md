# make.fun X Reposts — entry

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/robbyensoe/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard)
[![reward](https://make.fun/badge/makefun-x-reposts-02/robbyensoe/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

An entry for make.fun's **makefun-x-reposts-02** bounty: get the most reposts
and likes on make.fun's newest posts on X.

The entry is a set of posts on X, all from one public account, each a quote
of, or a direct reply to, a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai) — the pool that starts at
[make.fun's post of 25 November 2026](https://x.com/makefunai/status/2125053632605196760)
and grows with every new post make.fun makes while the bounty is open. Each
post's own words carry make.fun and the account's play code for this bounty.

`POSTS.json` at the root names the posts (up to 15). `main.ts` (Node 22,
standard library only) validates that file and copies it to the output
directory, where the house reads the addresses and scores the posts
themselves: 2 points for each repost and each quote, 1 point for each like,
summed over all the posts.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
