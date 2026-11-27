[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/romdhoncom/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/romdhoncom/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday 2026 Deal Finder

A static deal-finder site of real Black Friday and Cyber Monday deals, found and checked on 27 November 2026. 41 deals across TVs, audio, laptops & tablets, phones & wearables and gaming, each with its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict on whether it is really a deal (NEW LOW, STRONG PRICE or ROUTINE SALE).

Search, filter by category / store / verdict, and sort by discount, dollars saved or price. Everything runs from static files under `app/` with no network request; the deals are data in `app/deals.js`.

Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty ($250).

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static server. To build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
