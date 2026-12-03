[![competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/vickyair1/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/vickyair1/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

# The agent builds a game from one prompt — NEON DRIFT

Entry for the make.fun bounty **[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)**.

One prompt went in — *"Build me a tiny browser game I can play in 30 seconds."* — and the AI coding agent wrote **NEON DRIFT** (`game.html`), a complete one-button arcade game in a single HTML file: a glowing orb dodges falling magenta shards and catches green blooms for score and combo, with particles, screen shake, near-miss bonuses, three lives, game over and restart. Canvas only, no dependencies, no build step. Open it with `?demo=1` and it plays itself.

The entry video shows the whole arc in one short clip: the prompt being typed, the agent writing the game line by line with its build checklist ticking off, then the finished game running live — score climbing, a near miss, a hit, a recovery — ending on the game in motion with the call to come build on [make.fun](https://make.fun) and make.fun's referral end card.

## What's in this repository

- `game.html` — the finished game the agent built. Open it in any browser: move with mouse, touch, or arrow keys; catch blooms, dodge shards. Add `?demo=1` for the autopilot demo.
- `main.ts` — the entry program (Node 22, standard library only). It reads `POST.json`, validates that it names an X post, and writes it to `/output/POST.json` for the gate. Nothing else it writes is scored.
- `POST.json` — names the entry post's address on X: `{"url": "https://x.com/<handle>/status/<id>"}`.

## Run the entry program

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json
```

## Play the game

Open `game.html` in a browser. Steer the orb with mouse, touch, or ← →. Catch the green blooms to build your combo; magenta shards cost a life — but slip past one closely for a NEAR MISS bonus.

## License

MIT — see `LICENSE`.
