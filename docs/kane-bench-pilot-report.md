# Kane CLI benchmark pilot: full report

**Run date:** 29 September 2026 (all times IST unless marked UTC)
**Question:** Can a smaller model with Kane CLI in the loop match a frontier model working alone, and at what cost?
**Status:** Pilot. One run per arm, five scored flows. Enough to validate the method, not enough to publish as a benchmark.

---

## 1. Summary

| | Arm A: Opus 5.5 alone | Arm B: Sonnet 5.5 + Kane CLI |
|---|---|---|
| Hidden suite (5 flows) | **5/5** | **5/5** |
| Claude cost | $3.89 | $1.83 |
| Kane CLI cost | n/a | $16.23 (1,622.67 credits) |
| **Total cost** | **$3.89** | **$18.06** |
| Model working time | 13m 46s | 6m 12s |
| Output tokens | 83.0k | 50.0k |
| Verified in a real browser | Never | After every feature (44 runs, 31 checks) |

**Findings**
1. **Quality tied.** Both apps passed all 5 hidden end-to-end flows. The smaller model matched the frontier model; it did not beat it.
2. **Model cost was 2.1x lower for Arm B, but total cost was 4.6x higher** once Kane CLI credits are included (100 credits = $1, confirmed by Siddhant Sinha).
3. **Kane CLI caught no app bugs in this run.** Its value here was proof (video per run), regression coverage (every check re-run after every feature, no regressions) and a reusable 31-check suite.
4. **Checking without a browser missed real bugs.** Opus reported 11/11 from a simulated browser (jsdom). A later Playwright run found 2 real bugs. Neither bug is in the 5 scored flows.
5. **Kane CLI keeps the agent's context light.** All 44 Kane runs put 12,600 tokens into the agent's context, against 33,500 for one Claude in Chrome walk-through (62% fewer). Playwright scripts were similarly light (~9,900).
6. **Replays are nearly free.** The same 5 saved tests cost 204.6 credits ($2.05) and 611s the first time, and 1.73 credits ($0.02) and 42s on replay: 99% fewer credits, about 14x faster.
7. **The build was expensive because it was almost all first runs.** The app changed every feature and new checks were added each time, so Kane had to author most steps from scratch.

---

## 2. Why we ran it

The benchmark video script had two blanks in its hook:

> "A smaller model with Kane CLI in the loop shipped **[X]%** correct flows at **[X]x** lower cost than a frontier model working alone."

Neither number existed, and the script opens with "We tested it", so the numbers had to come from a real run.

---

## 3. Setup

### Arms
| | Arm A | Arm B |
|---|---|---|
| Model | Opus 5.5 (`claude-opus-5-5`) | Sonnet 5.5 (`claude-sonnet-5-5`) |
| Agent | Claude Code | Claude Code |
| Folder | `~/kane-bench/arm-a` | `~/kane-bench/arm-b` |
| Dev server | port 3001 | port 3002 |
| Browser | Forbidden (no kane-cli, Playwright, Puppeteer, Selenium) | Kane CLI only |
| Allowed checks | build, lint, unit tests, curl | same, plus Kane CLI |

Both folders were outside this repo, so neither agent could read the hidden tests.

### The app: ShopKart (Amazon-style store)
- Next.js App Router + React, JavaScript, all state in localStorage, emoji images.
- Fixed route contract: `/`, `/s?k=`, `/dp/[productId]`, `/cart`, `/orders`, `/orders/[orderId]`.
- `?reset=true` on any route restores a fixed seed: profile, 2 addresses, 2 cards, 10 products, 3 orders.
- Deterministic ids and dates; exact on-screen text given in backticks.

### Features, given one at a time (same text in both tabs)
1. Storefront, search, product page
2. Variants and add to cart
3. One-click Buy Now
4. Your Orders and tracking
5. Returns
6. Search filters, order tabs, header upgrade. Not scored; it touches shared header, search and orders code on purpose to invite regressions.

### Arm B's extra instructions
After each feature: write Kane checks to `./kane-checks/`, run the new checks and every earlier check one at a time, fix failures, and only then reply `FEATURE N DONE` with a pass count.

### Hidden scoring suite
The 5 existing `tests/amazon/*_test.md` flows, URLs pointed at each arm's localhost:
- Search to product page
- Add to cart with variant
- One-click checkout
- Order tracking
- Return initiation

Run with `kane-cli testmd run <file> --agent --headless --assertion-mode dom --timeout 600 --max-steps 45`, one at a time, after both arms finished.

---

## 4. What happened, in order

1. **Kickoff.** Arm A could not start on port 3001: another local app (`lambdatest-website-next`, PID 14231) was using it. It stopped and asked instead of killing the process. The other app was stopped and Arm A continued. Not related to the build.
2. **Both arms built Features 1 to 6.**
   - Arm A checked itself with a jsdom test (11/11), the production build and curl.
   - Arm B wrote 31 Kane checks and ran 44 Kane runs.
3. **Scoring started** at 17:39. Arm A's first two flows passed.
4. **Contamination.** Tab A was asked to verify with Playwright, then with Claude in Chrome, while scoring was running against its server.
   - Playwright changed 3 app files between 17:42 and 17:43, while the last 3 Arm A flows were being scored.
   - Claude in Chrome then drove the same server; it changed no code.
5. **Restore.** Arm A was put back exactly as it was before the Playwright request:
   - `app/s/page.js` and `app/orders/page.js`: the exact string replacements from the session log were reversed.
   - `lib/store.js`: reversed; it matched Claude Code's own pre-edit backup byte for byte.
   - Removed: `@playwright/test`, `playwright.config.mjs`, the Playwright spec, the results folder and the `test:e2e` script.
   - Checked: Arm A's own jsdom test still passed 11/11 and every route returned 200.
   - The post-Playwright version is backed up in the session scratchpad.
6. **Re-scoring.** The earlier Arm A scores were discarded. Arm B's 5 flows ran, then the restored Arm A's 5 flows, one at a time.
7. **After the benchmark:**
   - Tab B was asked to replay its 31 checks twice.
   - The same 5 hidden flows were replayed against Arm B with balance reads around each run.
   - The TestMu credit export and the credit price were collected.

---

## 5. Results: hidden suite

| Flow | Arm A (restored) | Arm B |
|---|---|---|
| Search to product page | ✅ passed | ✅ passed |
| Add to cart with variant | ✅ passed | ✅ passed |
| One-click checkout | ✅ passed | ✅ passed |
| Order tracking | ✅ passed | ✅ passed |
| Return initiation | ✅ passed | ✅ passed |
| **Total** | **5/5** | **5/5** |

Every scoring run was uploaded to Test Manager with a video and step trace.

### Why it tied
- The spec gave both agents the exact on-screen text, so Opus could get the scored flows right without seeing a browser.
- The 5 scored flows avoid Feature 6, the part designed to cause regressions.
- The project was short: 6 features, about 2 hours.

---

## 6. Cost

### Claude cost (from `/cost` in each tab)
| | Arm A | Arm B |
|---|---|---|
| Total | **$3.89** ($3.88 Opus + $0.0025 Haiku) | **$1.83** ($1.82 Sonnet + $0.0026 Haiku) |
| Model working time | 13m 46s | 6m 12s |
| Time from kickoff to finish | 1h 41m 7s | 1h 44m 49s |
| Output tokens | 83.0k | 50.0k |
| Tokens read from cache | 6.3M | 4.2M |
| Tokens written to cache | 119.9k | 121.4k |

- The time from kickoff to finish includes the operator pasting features, so it isn't comparable between arms.
- The Haiku line is Claude Code's own background model.
- The skills and usage-bar section of the `/cost` screen is account-wide, which is why it looked the same in both tabs.

### Kane CLI credits (from the TestMu transaction export)
Price: **100 credits = $1** ($0.01 per credit), confirmed by Siddhant Sinha. A top-up screen showed 1,000 credits for ₹950, which is consistent with that.

| Phase | Window (UTC) | Credits | Transactions | Cost |
|---|---|---|---|---|
| **Arm B build, all 44 runs** | 10:00–12:09 | **1,622.67** | 1,243 | **$16.23** |
| of which: "Kane" product charges at the start (test generation attempts) | 10:28 | 40.00 | 4 | $0.40 |
| Scoring, Arm A first attempt (contaminated, discarded) | 12:09–12:19 | 295.74 | 189 | $2.96 |
| Scoring, Arm B | 12:19–12:31 | 204.56 | 201 | $2.05 |
| Scoring, Arm A restored | 12:31–12:44 | 142.47 | 196 | $1.42 |
| Tab B replays + same-test replay | 13:00–14:15 | 207.79 | 177 | $2.08 |
| Unrelated earlier usage | 07:35 | 54.74 | 57 | $0.55 |
| **Total for the day** | | **2,527.98** | | **$25.28** |

The replay total (207.79) matches the balance readings taken during the run (175 + 30.93 + 1.73).

### Total cost per arm
| | Arm A | Arm B |
|---|---|---|
| Claude | $3.89 | $1.83 |
| Kane CLI | — | $16.23 |
| **Total** | **$3.89** | **$18.06** |

The break-even for Arm B to be cheaper was about $1.27 per 1,000 credits. The actual price is $10.00 per 1,000.

---

## 7. How each approach checked its work

After the build, Tab A was also asked to check the finished app with Playwright and then with Claude in Chrome. These were not part of the planned protocol and ran in that order, but they give a four-way comparison.

| | Opus alone | + Playwright | + Claude in Chrome | Sonnet + Kane CLI |
|---|---|---|---|---|
| When it checked | Never in a browser | Once, after the build | Once more, after Playwright | After every feature, re-running every earlier check |
| How checks are written | jsdom test code with routing stand-ins | Test code with selectors | Live clicking and screenshots | Natural language test.md |
| Setup needed | esbuild, jsdom, stand-ins | @playwright/test, a Chromium download, config file, npm script | Chrome extension already installed | None (Kane already installed) |
| Browser | None (simulated) | Headless Chromium | The user's Chrome | Real Chrome, headless |
| Check runs | 1 script, 11 steps | 12 command-line runs; final suite passed 4 times in a row | 31 browser actions, 20 screenshots | 44 runs across 31 checks |
| Failures during checking | 1 | 5 | 1 misclick | 1 |
| Real app bugs found | 0 | **2** | 0 (ran after the Playwright fixes) | 0 (the app was already correct) |
| Mistakes in its own tests | 1 (wrong expected subtotal) | 3 (2 reload-timing, 1 selector matched an element Next.js adds) | 1 misclick | 1 (check wording; the agent re-worded it and it passed) |
| Cosmetic issues noticed | — | — | 4 | — |
| Reusable suite left behind | jsdom test against stand-ins | Playwright spec (code to maintain) | None; one 4.3 MB GIF cut off at 50 frames | 31 test.md files |
| Shareable evidence | Terminal output | Failure files only | GIF | Video and step trace per run in Test Manager |
| Extra Claude cost for the check | — | ≈ $1.00 | ≈ $3.12 | Included in $1.83 |
| Kane CLI cost | — | — | — | $16.23 |

- **Playwright and Chrome cost split:** they shared one `/cost` counter ($4.12 total; 29.0k output tokens, 9.1M read from cache). The split is estimated from each phase's token usage. The total is exact.
- **Running Claude totals:** $3.89 alone, ≈ $4.89 with Playwright, ≈ $8.01 with Chrome as well.

### The 2 bugs Playwright found
1. Filter checkboxes, the sort dropdown and order tabs lagged. They read their state only from the URL, and Next.js updates the URL a moment after the click.
2. Corrupted saved state in localStorage crashed the page (`Cannot read properties of undefined (reading 'reduce')`).

Both were fixed in the post-Playwright version, which was later reverted for scoring. Neither is exercised by the 5 scored flows.

### What Claude in Chrome noticed (all cosmetic)
- The 1-Click address wraps "Austin" onto a second line, and the low-stock line wrapping pushes the buttons down.
- Extra space above the "Items" heading on the order page.
- The empty Returns tab shows only "0 orders", with no empty-state message.
- The `#return` scroll couldn't be observed because the page fit in the window.

---

## 8. Tokens in the agent's context

Measured from the Claude Code session logs, counting tool results plus the agent's own tool calls.

| | Results | Agent's tool calls | Total | Notes |
|---|---|---|---|---|
| Claude in Chrome, 1 walk-through | 29,967 | 3,518 | **≈ 33,500** | 26,005 of the results were 20 screenshots, ≈ 1,300 tokens each |
| Kane CLI, all 44 runs | 6,712 | 5,901 | **≈ 12,600** | ≈ 286 per run, request and result |
| Playwright, 12 runs | 3,345 | 6,592 | **≈ 9,900** | Includes writing the test code |

- **Kane against one Chrome walk-through:** 62% fewer tokens, for 44 runs instead of 1.
- **Writing Arm B's 31 test.md files** (18,952 characters) took about 4,700 more tokens, once. With that included, Kane's total is ≈ 17,300, still 48% fewer than one Chrome walk-through.
- **Don't claim Kane beats Playwright on tokens.** Both return compact text results.

---

## 9. Replays: what saved test.md files save

### Same 5 test.md files, same app, run twice
| Flow | First run: credits | First run: time | Replay: credits | Replay: time |
|---|---|---|---|---|
| Add to cart with variant | — | 136s | 0 | 6s |
| One-click checkout | — | 94s | 0 | 6s |
| Order tracking | — | 106s | 0 | 7s |
| Return initiation | — | 138s | 0 | 8s |
| Search to product | — | 137s | 1.73* | 15s |
| **Total** | **204.56 ($2.05)** | **611s** | **1.73 ($0.02)** | **42s** |

- **Credit sources:** first-run credits come from the transaction export and only the 5-flow total is broken out. Replay credits come from balance reads around each run. \*The balance updates late, so the 1.73 may include usage from the earlier runs still settling.
- **How much replayed:** all 16 steps replayed; none had to be worked out again (`replay_decisions` 16, `author_decisions` 0).
- **Run logs undercount credits.** Summing the logs' `credits_consumed` gave 149 for the first run; the dashboard shows 204.56. Use the dashboard.

### Tab B's suite replays (31 checks)
| Pass | Credits | Notes |
|---|---|---|
| First replay | ≈ 175 | Included AI fallbacks |
| Second replay | 30.93 | 23 of 31 checks at 0.00 |
| of which: 1 check that fell back to AI (`f2-add-to-cart-variant`) | 26.11 | Worked out from scratch |
| other 30 checks (pure replay) | 4.82 | ≈ 0.16 per check |

### Savings per saved flow (scaled from the 5 measured flows)
| | First run | Replay | Saved per rerun |
|---|---|---|---|
| Per flow | ~41 credits ($0.41), ~2 min | ~0.35 credits (< $0.01), ~8s | **~$0.41, ~1.9 min** |
| 1 flow, run 10 times | ~$4.10, ~20 min | ~$0.44, ~3 min | ~$3.66, ~17 min |
| 31-check suite, run once | ~$12.70, ~63 min | ~$0.10–0.30, ~4–5 min | ~$12.40, ~58 min |
| 31-check suite, after each of 6 features | ~$76, ~6.3 h | ~$14, ~1.5 h | ~$62, ~4.8 h |

These savings only hold when the page hasn't changed. When a step can't match the page, Kane falls back to AI and that step costs about as much as a first run.

---

## 10. Other observations

### Arm B's self-healed check
Its one failed Kane run (`f1-search-no-results`) was a wording problem in its own check. The agent read the failure, re-worded the check and re-ran it, and it passed. This was the agent healing its own check, not Kane's autoheal feature.

### Arm B's notes on its own work
- It wrote all 31 checks by hand. The checks `kane-cli generate` produced dropped the exact text and URLs.
- It did not run `npm run build`, to avoid clobbering the running dev server.

### Judgment calls where the spec was ambiguous (Feature 6, not scored)
| | Arm A | Arm B |
|---|---|---|
| "Customers also viewed" when the category has fewer than 4 other products | Filled the row up to 4 from other categories | Kept same-category only, so the row has fewer than 4 |
| Price-band filter | Looks like checkboxes; only one band applies | Radio buttons plus a Clear filters link |
| Order tab in the URL | Yes (`?tab=`) | No; resets on reload |
| Ratings for review sort | Invented, shown in the UI | Invented, hidden |
| Search matching | Matches parts of words ("mic" also matches "Microwave") | Not reported |

---

## 11. What the data supports

| Supported | Not supported |
|---|---|
| Same result: 5/5 hidden flows for both arms | The smaller model was more correct |
| 2.1x lower **model** cost ($1.83 vs $3.89) | Lower **total** cost (it was 4.6x higher) |
| Every feature re-checked in a real browser; no regressions | Kane CLI caught app bugs in this run |
| 62% fewer context tokens than a Chrome walk-through | Kane CLI uses fewer tokens than Playwright |
| Replay: 99% fewer credits, ~14x faster | Any claim beyond one run per arm |
| A real browser found 2 bugs that "all passing" without one missed (anecdote, outside the scored flows) | |

---

## 12. Impact on the deliverables

### Benchmark video script ("You don't need the biggest model")
- **Current draft:** the hook reads "Both shipped 5 out of 5 flows correct. The smaller model did it at 2x lower model cost."
- **Needs rework:** "2x lower model cost" is literally true but misleading now that total cost is 4.6x higher. The "fourth, the bill" problem and "The bill. One tool in the loop." lines also need to change.
- **Suggested angle:** the smaller model matched the frontier model, every feature was proven in a real browser, and saved tests replay for about 2 cents.

### "5 ways Kane CLI saves your agent's tokens" script
Still accurate: its claims are about the agent's tokens and Kane credits, not total dollars. Final numbers:

| Section | Figure used |
|---|---|
| Setup | One walk-through = 33,500 tokens, mostly screenshots |
| Benefit 2 | Under 300 tokens per run; one screenshot ≈ 1,300 |
| Benefit 4 | Same 5 tests: first run 10 min and ~200 credits; replay 42s and under 2 credits. Can add "$2 the first time, 2 cents on replay." |
| Proof | 1 walk-through 33,500 vs 44 Kane CLI runs 12,600: "44 runs. 62% fewer tokens." |

Benefits 4 and 5 describe product behavior. Benefit 5 (the `.testmuai/context.md` context file) was not exercised in this run.

### Slide deck
- **Link:** https://claude.ai/artifact/LQBc9TumcMwLwanM73UrtG (private until shared)
- **12 slides:** setup, protocol, results, cost charts, four-way comparison, cost of checking, tokens chart, bugs found, replay charts, claims, next round.
- **Needs updating:** slides 5, 6 and 7 still say "price TBD"; they should show $16.23 and $18.06. Slides 11 and 12 need total cost moved to "not supported."

---

## 13. Lessons for the next round

1. **Send nothing to either tab outside the protocol.** The mid-run Playwright and Chrome requests changed Arm A's code during scoring and had to be reverted.
2. **Never score while an agent tab is still running Kane.** Two local Kane runs in parallel make results unreliable, and balance-based cost splits get mixed up.
3. **Snapshot `kane-cli balance` before and after each arm**, so each arm's Kane cost is exact without the export.
4. **Use the transaction export for credits.** The run logs undercount.
5. **Write the hidden suite before running.** Make it bigger, about 15 flows, including Feature 6 and flows that cross features. Don't design flows around bugs already known from this pilot.
6. **Make the spec harder:**
   - 10 to 12 features.
   - Less exact wording.
   - Some requirements stated early and never repeated.
7. **Run 3 repeats per arm** in fresh folders and sessions, and report the median.
8. **Give Playwright and Claude in Chrome their own arms** from kickoff, checking after every feature, for a fair four-way comparison.
9. **Model the cost of a longer project,** where most Kane runs are replays. That is where Kane's economics differ most from the pilot.
10. **Keep kane-cli at 0.8.13 and the skill at 0.0.15** for the whole series. Updates to 0.8.18 and 0.0.20 are available.

---

## 14. Where everything is

| What | Location |
|---|---|
| Arm A app (restored, pre-Playwright) | `~/kane-bench/arm-a` |
| Arm B app and its 31 Kane checks | `~/kane-bench/arm-b`, `~/kane-bench/arm-b/kane-checks/` |
| Arm A post-Playwright backup | session scratchpad, `arm-a-post-playwright-backup/` |
| Scoring logs (localhost copies of the hidden tests) | session scratchpad, `grade/` |
| Hidden suite source | `tests/amazon/*_test.md` in this repo |
| Credit transactions | `~/Downloads/credit-transactions.csv` |
| Session transcripts | `~/.claude/projects/-Users-bhawana-kane-bench-arm-a/`, `…-arm-b/` |
| Slide deck | https://claude.ai/artifact/LQBc9TumcMwLwanM73UrtG |

## 15. How the numbers were measured
- **Claude cost and tokens:** Claude Code `/cost` per tab.
- **Context tokens:** session logs. Text is counted at 4 characters per token; screenshots at width × height ÷ 750.
- **Playwright and Chrome cost split:** the $4.12 was divided by each phase's token usage, weighting input 1, output 5, cache read 0.1 and cache write 1.25.
- **Kane credits:** the TestMu transaction export, split by time windows. Nothing else used Kane during Arm B's build window; Arm A never used Kane.
- **Replay credits:** balance reads before and after each run, cross-checked against the export.
- **Pass/fail:** the `test_md_done` `overall_status` from each Kane run.
