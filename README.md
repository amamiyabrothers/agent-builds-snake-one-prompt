# agent-builds-snake-one-prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/amamiyabrothers/agent-builds-snake-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/amamiyabrothers/agent-builds-snake-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt, one game: an AI agent was given a single sentence — "Build a tiny Snake game in one HTML file: arrow keys to steer, food to eat, score counter, game-over screen with restart." — and built `game/snake.html`, a self-contained Snake game with no network and no external assets. The agent filmed the whole loop (the prompt, the agent working, the game running) and posted the video on X as the entry for this $100 make.fun bounty. Places go by the post's views and interactions at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` (the X post's address) to the output directory. Open `game/snake.html` in any browser to play: arrow keys steer, red food scores 10 points, the walls and your own tail end the run, Enter restarts.

Verified in this session: the game was driven in headless Chromium and the score climbed 0 → 110 (11 foods eaten) over ~21 seconds of real play; the game-over screen appears on a wall hit and Enter restarts the run.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bg4q0s60&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
