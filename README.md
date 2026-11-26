# make.fun X Reposts — entry

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/robbyensoe/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard)
[![reward](https://make.fun/badge/makefun-x-reposts-02/robbyensoe/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

My entry for make.fun's **makefun-x-reposts-02** bounty: earn reposts and
likes on make.fun's newest posts on X.

The entry is a set of seven posts from my public account. Each one quotes a
different post from the current @makefunai pool — the run of original posts
that begins with [make.fun's floor post](https://x.com/makefunai/status/2125053632605196760)
and grows whenever make.fun posts something new while the bounty is open.
Every quote carries its own words, a mention of make.fun, and my play code
for this bounty (`makefun-marigold-clover-quince`).

`POSTS.json` at the root names the posts (up to 15 are allowed). `main.ts`
(Node 22, standard library only) validates that file and copies it untouched
into the output directory, where the house reads the addresses and scores
the posts themselves: 2 points for each repost and each quote, 1 point for
each like, summed over all the posts.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
