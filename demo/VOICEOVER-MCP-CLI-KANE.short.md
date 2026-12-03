# Script: Playwright MCP vs Playwright CLI vs Kane CLI

Face-cam script. Read the plain lines. The [B-ROLL] lines are notes for the graphics team; don't read them aloud.

Source recordings (edited versions, timestamps are in these files):
- **MCP** = `playwright mcp vs kane cli EDITED.mp4`. Rounds start at 0:00, 1:17, 2:23, 3:35, 5:34.
- **CLI** = `Playwright CLI and kane cli EDITED.mp4`. Rounds start at 0:00, 3:57, 6:26, 8:53, 10:26.
- Kane footage exists in both. Use whichever take is cleaner.

Length when read: about 5 to 6 minutes.

---

## Hook

Many teams now give their AI agent a browser. Three tools come up again and again: Playwright MCP, Playwright CLI and Kane CLI. All three drive a real browser. They are built for different jobs, and the wrong pick costs you time and tokens.

I took one banking app and ran the same five test cases with all three tools.

[B-ROLL: three-way split screen, each tool's first command. Title card: "Same app. Same 5 tests. 3 tools."]

## The three tools in one minute

Playwright MCP is Microsoft's MCP server for Playwright. It gives your agent browser tools like navigate, click, type and snapshot. The agent calls them one step at a time.

Playwright CLI has the same tools, but you run them from the terminal. You type `playwright-cli click e50` and it clicks. The big difference is the page snapshot. MCP sends it into the agent's context. The CLI saves it to a file. So the CLI uses fewer tokens.

Kane CLI works in a different way. You write the test case in plain English, like steps for a manual tester. Kane finds the elements and runs the steps itself. At the end you get a clear pass or fail, with evidence.

[B-ROLL: MCP "25 browser tools" (MCP 0:07). CLI command list (CLI 0:10). Kane "Plain English test" (MCP 0:42 or CLI 1:44).]

## Round 1: the happy path

The test case is simple. Open a savings account for a test user with a $500 deposit.

With MCP and the CLI, I had to find every locator myself. Each element gets a ref like e50 or e67. I looked it up in the snapshot, then clicked it. With the CLI, that was about twenty commands, one per form field.

At the end, both tools showed me the text "You're all set." There was no assertion and no pass or fail. I had to read the page and decide myself.

Kane needed one command and the test file. It ran every step in Chrome and ended with PASSED and an evidence report.

[B-ROLL: "Page as MCP sees it" (MCP 0:17). "Find every ref yourself" (CLI 0:41). "You judge pass/fail" (MCP 0:31 or CLI 1:09). "Kane: PASSED" + "Evidence saved" (MCP 0:57–1:05).]

## Round 2: the UI changes

Next, I changed the UI like a normal sprint would. I renamed two buttons. "Continue" became "Next step". "Open account" became "Submit application".

The Playwright code from round one uses a locator for a button named "Continue". That button is gone, so the script breaks. Both MCP and the CLI can find the new button. But someone, you or your agent, has to inspect the page again and fix the locator. That is test maintenance, and it comes back every time the UI changes.

With Kane, I ran the same test file again. I didn't change a single line, and it passed. That is auto-healing. In one run, the recorded replay failed first. Kane then re-authored the steps on its own and the test went green.

[B-ROLL: "Button renamed" (MCP 1:24 or CLI 4:17). "Old code breaks" (MCP 1:44 or CLI 4:36). "Same file, still passes" (MCP 2:00 or CLI 5:53). "Replay failed" + "Kane heals itself" (CLI 2:16), "PASSED after heal" (CLI 2:46).]

## Round 3: a visual bug

This round surprised me the most. I changed one line of CSS. The Continue button became the same colour as the background. The HTML stayed exactly the same.

I asked MCP and the CLI if the button was there. Both said yes. They read the page through the accessibility tree, and that tree has no colours. For them, the page looked fine. That is a false pass.

On screen, a user can't see the button at all.

Then I ran a Kane test with a visual assertion: the Continue button must be clearly visible to a user. Kane checked the actual screen and failed the test. The report said the button text is not visible after selecting an account.

To be fair, Kane caught it because my test asked for it. The happy-path test from round one still passed. It never checked how the button looks.

[B-ROLL: "MCP: button is there" (MCP 2:45) / "CLI: button is there" (CLI 7:10). "Users can't see it" (MCP 3:00 or CLI 7:33). "Kane: not visible" (MCP 3:14 or CLI 8:22), "Root cause found" (CLI 8:38).]

## Round 4: a functional bug

Next, I broke the tax calculator. Gross income now showed "$NaN", which means "not a number".

MCP and the CLI returned exactly what was on the page: "Gross income: $NaN". They don't flag it as wrong. You have to spot it.

Kane failed the test and showed the failing step. Its root cause analysis tagged it as an application issue. So in triage, you know the app is broken, and the test is fine.

[B-ROLL: "$NaN" (MCP 3:59), "Just returns the text" (MCP 4:08), "Just returns '$NaN'" (CLI 9:22). "Kane: FAILED" (CLI 10:06). "Root cause found" on the Application issue page (MCP 5:00).]

## Round 5: regression and CI

The last round is about running tests before every merge.

Playwright MCP and Playwright CLI don't give you a test report. They drive a browser, and that's all. To run tests in a CI pipeline, you still write separate Playwright tests and run them with the Playwright test runner.

With Kane, I ran all five tests as one regression run. I got a result per test, an evidence pack with a screenshot of every step, and a share link for the PR. In CI it returns an exit code, so a failed test fails the build.

[B-ROLL: "4 green, 1 regression" (MCP 6:22) and "5 tests, one run, all green" (CLI 11:01). Evidence viewer.]

## Picking the right tool

Use Playwright MCP when your agent needs to explore a new page and find out what's on it.

Use Playwright CLI for the same exploring in long coding sessions. Snapshots stay on disk, so you save tokens.

Use Kane CLI when you need real tests: a clear pass or fail, auto-healing when the UI changes, visual checks of what users see, and evidence you can share before you merge.

[B-ROLL: comparison table, see below.]

## Close

Kane CLI is free to start. It's one npm install, and the link is in the description.

---

## Comparison table (for the graphics team)

| | Playwright MCP | Playwright CLI | Kane CLI |
|---|---|---|---|
| How you drive it | Agent calls MCP tools | Terminal commands | Plain-English test file |
| Page snapshot | Sent into the agent's context | Saved to a file | Kane reads the page itself |
| Element refs | You find them | You find them | Not needed |
| Assertions, pass or fail | You decide | You decide | Built in |
| Button renamed | Fix the locator | Fix the locator | Auto-healing, same file passes |
| Visual bug | False pass | False pass | Fails with a visual assertion |
| Functional bug | Returns the text | Returns the text | Fails, with root cause analysis |
| Report and CI | No test report | No test report | Regression run, evidence, share link, exit code |
| Best for | Exploring pages | Exploring with fewer tokens | Testing before you merge |
