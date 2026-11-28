# realcheck-deals

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yskikt/realcheck-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yskikt/realcheck-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

REALCHECK — the honest Black Friday deal board. 17 Black Friday deals that an AI agent found and checked one by one on 2026-11-28 (JST), at Amazon.co.jp and AliExpress stores, each with its product, store, store link, sale price, usual price and the time its price was checked. Every deal carries a verdict computed from its two prices — REAL DEAL (50%+ off), STRONG, GOOD, MODEST, or ROUTINE SALE (under 10%) — so a 5% "sale" is called what it is, and a real half-price cut is called a real deal. Search and filters by text, category, store and discount, plus sorting by discount, saving or price, all work offline from the static files in `app/`. Prices are Japanese yen; where a price needs a coupon or a code, the deal says so and shows the price after it.

The site is plain static files under `app/` (no build step): `data.js` holds the deals, `verdict.js` computes the honest signal, `filters.js` the search/filter/sort logic, `render.js` the cards and detail view, and `main.js` the wiring and hash router. `main.ts` hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library in `vendor/`, which is the kit's copy, unchanged.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=z9zjjwax&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
