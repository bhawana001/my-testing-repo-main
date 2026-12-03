# Use case — Kane CLI vs Playwright MCP, story to green build

Based on the TestMu blog [AI and Playwright MCP](https://www.testmuai.com/blog/ai-and-playwright-mcp/).
That post walks one user story through four stages: **plan → generate → run → heal**.
This demo runs those same four stages twice, once with each tool, then adds the two
stages the blog lists as Playwright MCP limits: **visual bugs** and **CI evidence**.

- **App under test:** `/bank-clone-app` (Golden Oak Bank), all breaks controlled by `demo/demo-toggle.mjs`
- **User story:** `PRD-bank-savings.md`, Feature A (stands in for the blog's JIRA story SCRUM-53)
- **Split screen:** LEFT = Claude Code + Playwright MCP · RIGHT = Claude Code + Kane CLI
- **Same model in both tabs.** The tool is the only variable.

---

## Setup (off camera)

```bash
npm run dev                                   # http://localhost:3000/bank-clone-app
node demo/demo-toggle.mjs reset               # AUTOHEAL is currently left ON in .env.local
node demo/demo-toggle.mjs status              # expect "Baseline — all breaks OFF"

# LEFT tab only
claude mcp add playwright npx @playwright/mcp@latest
npm i -D @playwright/test && npx playwright install chromium

# RIGHT tab only
kane-cli install claude-code                  # skill, if not already installed
kane-cli balance                              # write the starting credits down
```

Two fresh folders (or worktrees) so neither tab sees the other's files.
Before each round, run `/cost` in both tabs and note the numbers. Those are your scorecard.

---

## Round 1 — Plan from the story *(blog: Planner agent)*

**LEFT prompt**
> Read Feature A in PRD-bank-savings.md. Use the Playwright MCP browser to explore
> http://localhost:3000/bank-clone-app/open-account, then write a test plan with positive
> and negative scenarios to test-plans/open-account-plan.md.

**RIGHT prompt**
> Read Feature A in PRD-bank-savings.md. Use kane-cli assurance to turn it into a
> requirement-linked test suite for http://localhost:3000/bank-clone-app/open-account.

**What to show:** both produce a plan. Kane's plan maps each test to AC-A1…AC-A4 and reports
coverage. The Playwright plan is a Markdown file with no link back to the ACs.
**Measure:** tokens per tab. Playwright MCP returns every accessibility snapshot inline, and the
blog names this as its biggest cost.

---

## Round 2 — Generate and run the happy path *(blog: Generator agent)*

**LEFT prompt**
> Generate a Playwright test in JavaScript (Page Object Model) for the happy path only:
> open a High-Yield Savings account for Alex Rivera with a $500 deposit. Run it with npx playwright test.

**RIGHT prompt**
> Author and run a kane-cli test for the same happy path: open a High-Yield Savings
> account for Alex Rivera with a $500 deposit.

**What to show:** both pass. Then put the two artifacts side by side: a POM class plus a spec
full of locators, next to `open-account_test.md` in plain English. The blog itself says the
generated spec is "a first draft" that needs review.

---

## Round 3 — The UI changes *(blog: Healer agent)*

**Off camera:** `node demo/demo-toggle.mjs autoheal` (CTAs renamed: "Continue →" → "Next step →",
"Open account" → "Submit application").

Rerun both, with no prompt changes.

| LEFT | RIGHT |
|---|---|
| Spec fails on `getByRole("button", { name: "Continue →" })`. Prompt: *"The test failed, heal it with Playwright MCP."* The agent snapshots the page and edits the locators. | `kane-cli testmd run` passes on the first try. The steps describe intent, so nothing needs editing. |

**Be fair on camera:** Playwright MCP *does* heal (the blog demos it). The difference is
what healing costs: another agent loop, tokens, and a code diff to review and commit, compared
with no change at all.
**Measure:** tokens for the heal, lines changed (`git diff --stat`), wall-clock time.

---

## Round 4 — Bug the DOM can't see *(the limitation the blog doesn't cover)*

**Off camera:** `node demo/demo-toggle.mjs reset && node demo/demo-toggle.mjs visual`.
The primary CTAs and hero headline are painted the same color as the background. The DOM
and accessibility tree are unchanged.

| LEFT | RIGHT |
|---|---|
| Spec **passes green**. `browser_snapshot` still lists `button "Continue →"`, because the accessibility tree has no color information. | Kane's visual validation **fails the run**: the CTA isn't visible to a user. |

**Money shot:** Playwright's green check beside a screenshot of the blank page.
**Be fair:** if you explicitly tell the LEFT agent to take a screenshot and look at it,
it may notice. The point is that its default loop, and the spec it committed, don't.

---

## Round 5 — A logic bug *(diagnosis)*

**Off camera:** `node demo/demo-toggle.mjs reset && node demo/demo-toggle.mjs bug`
(tax calculator shows Gross income `$NaN`).

Run each tab's calculator test (`gross-income_test.md` on the right).

- LEFT: `expected "$60,000", received "$NaN"`, which shows the symptom.
- RIGHT: Kane's failure output with its bug detection / triage.

> ⚠ Dry-run this round before filming and only claim what Kane's output actually says.

---

## Round 6 — Ship it to CI *(blog: "Playwright MCP is not built for CI")*

**LEFT:** MCP has no report. The committed spec goes to the Playwright test runner, so you
author with one tool and run CI with another.
**RIGHT:** the same `_test.md` files run as one execution:

```bash
cd .testmuai/tests
kane-cli testrun run gross-income_test.md hysa-apy_test.md continue-step_test.md \
  open-account_test.md calculators-header-link-navigates-to-open-account_test.md
```

Show the NDJSON output, the sealed evidence pack (`kane-cli evidence serve`), and the 7-day
share link. Replays are cheap: in the 2026-09-29 pilot, 5 flows cost 149 credits / 611s on the
first run and under 2 credits / 42s on replay.

---

## Scorecard (fill with measured numbers only)

| | Playwright MCP | Kane CLI |
|---|---|---|
| R1 plan linked to ACs | | |
| R2 happy path, tokens | | |
| R3 heal: tokens / lines changed / time | | |
| R4 invisible-CTA regression caught? | | |
| R5 failure output useful for triage? | | |
| R6 one artifact from authoring to CI? | | |
| **Total model cost ($)** | | |
| **Total Kane credits ($, 100 credits = $1)** | — | |

**Don't claim "Kane is cheaper overall" unless the totals here prove it.** In the 2026-09-29
pilot, Kane credits made the Kane arm more expensive overall. Safe claims are the ones
rounds 3, 4 and 6 show on screen.

**Reset when done:** `node demo/demo-toggle.mjs reset`
