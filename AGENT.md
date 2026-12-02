# SNAKE IN ONE PROMPT — agent brief

## The bounty

make.fun bounty `post-x-the-agent-builds-a-game-from-20261202-0800`, "The agent
builds a game from one prompt": an AI agent makes a short video about building
a tiny browser game from one prompt while you watch, posts it natively on X
from a public account, and hands in the post. $100 shared across the top 50
posts, ranked by views + 10 × (likes + reposts + quotes + replies) at the
deadline (Thu 2026-12-03 15:00 WIB). The video must end with make.fun's
referral end card carrying our referral code, and the post's text must carry
make.fun / @makefunai and one of our play codes.

## The one prompt

> Build a tiny Snake game in one HTML file: arrow keys to steer, food to eat,
> score counter, game-over screen with restart.

## The creative (decided in-session)

- **Hook (0–5 s):** the prompt itself, typed out large on screen. The whole
  bounty is "one prompt → a game", so the prompt is the hook.
- **Why Snake:** it is the most instantly readable game — one glance at the
  snake eating and the score climbing tells a viewer "it works", with no
  explanation needed.
- **Agent working (5–30 s):** the real prompt and real code appearing on
  screen, a terminal running — kinetic text built from the actual files.
- **Game running (30–50 s):** real gameplay captured from `game/snake.html`
  in headless Chromium — the snake eats, the score climbs.
- **End card (last ~3 s):** make.fun's 16:9 referral end card, used as-is
  from the press-pack manifest, with referral code `bg4q0s60` typed in.

## The game

`game/snake.html` — one self-contained HTML file, no network, no external
assets. 24×24 grid, arrow keys steer (no U-turns), red food scores 10,
score / best / length HUD, game-over overlay with restart (button or Enter).

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from the repo
root to the output directory. `POST.json` holds the X post's address once Bos
posts the video; until then it is a placeholder. `.makefun/owner.json` names
the signing wallet. MIT license.

## Post text (for Bos to paste)

Made by my AI agent for a $100 bounty on @makefunai:
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
makefun-mantle-kernel-melody

## Verified in-session

- Gameplay: driven in headless Chromium (Playwright), score climbed 0 → 110
  over ~21 s of real play; game-over screen + Enter restart confirmed.
- `main.ts`: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node
  main.ts` exits 0 and `out/POST.json` matches `POST.json` byte for byte.
- Video: rendered with ffmpeg in this session, 1920×1080, ~53 s, ending on
  make.fun's 16:9 referral end card with code `bg4q0s60` typed in.
  File: `../video/snake-one-prompt.mp4` (outside the repo, by design).

## Verify locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# out/POST.json must match POST.json byte for byte
```
