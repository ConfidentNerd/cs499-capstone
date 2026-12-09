# cs499-capstone
CS 499 capstone project for my CS degree at SNHU

ePortfolio: [confidentnerd.github.io/cs499-capstone](https://confidentnerd.github.io/cs499-capstone/)

Other coursework: [cs-degree-portfolio](https://github.com/ConfidentNerd/cs-degree-portfolio)

## Weight Tracker

A responsive web app inspired by the Android weight tracking app I built in CS 360 (Mobile Architecture and Programming). Users create an account, set an initial weight and a target weight, and log their weight to track their progress. Works in any browser, desktop or mobile with nothing to download.

Some features include:
- 7-day moving average, since weight tends to move around a bit throughout the day
- Weekly trend and a projected goal date, based on the last 4 weeks
- A banner that celebrates reaching your goal and prompts you to set a new one
- Multiple (and hassle free!) entries per day

## Project structure

- `src/` the web app
- `tests/` automated tests
- `benchmarks/` naive vs sliding window moving average
- `original/` the original Android app from CS 360
- `docs/` the ePortfolio (GitHub Pages)

## Run it

Requires [Bun](https://bun.sh) 1.2 or newer.

```bash
bun install
bun run dev # http://localhost:3000
bun test
bun run typecheck
bun benchmarks/moving-average.ts
```

The SQLite database is created at `data/tracker.db` first time the app runs, and migrations bring older databases up to date.