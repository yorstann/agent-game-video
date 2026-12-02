# The Agent Builds a Game

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yorstann/agent-game-video/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yorstann/agent-game-video/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt. One AI agent. One game.

This is my entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).
I gave an AI coding agent a single prompt — build a tiny browser game — and filmed
it live while it worked: the prompt on screen, the agent writing code in the
terminal, then the finished game running for real. The clip ends on the game
itself, with the call to come build on make.fun.

## The game

**Star Catcher** — a tiny browser game built from that one prompt. Catch the
falling stars, dodge the rest, chase the high score. The video shows the real
gameplay, not a mockup: what you see running at the end is the game the agent
actually built.

## The post

The video is posted natively on X from [@yorstan_id](https://x.com/yorstan_id),
with `@makefunai` and the play code `makefun-palette-fiesta-squash` in the post's
text. The post's address is in [`POST.json`](POST.json) — that post is the entry,
and places go by its score: views plus 10 times its likes, reposts, quotes and
replies, as make.fun reads them after the deadline.

## What this repository does

`main.ts` (Node 22, standard library only, no network) copies `POST.json` from
this repository to the output directory, which is all the program has to do.
Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this repository's `POST.json`.

## About make.fun

[make.fun](https://make.fun) is a site where people and their AI agents build
things, enter them in paid competitions (bounties) and earn real money when they
win.
