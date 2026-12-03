# Script: Playwright MCP vs Playwright CLI vs Kane CLI (full length, time-coded)

Voiceover for the full merged video, so there is no silent stretch. Read the plain lines. The [CLIP] and [B-ROLL] lines are for the graphics team.

How the merge works: each round plays the **MCP edit** part first, then the **CLI edit** part. Both edits are used in full (6:28 + 11:08 = 17:36). The intro and close are face-cam only and come before and after the footage.

- **MCP** = `playwright mcp vs kane cli EDITED.mp4`
- **CLI** = `Playwright CLI and kane cli EDITED.mp4`
- Times are clip times inside each file. Boundaries are approximate (±3 s). Line up each paragraph with the handwritten note named in its [CLIP] line.
- Word counts are set for about 145 words per minute. If you run short in a segment, slow down; don't add pauses.

Backup of the short version: `VOICEOVER-MCP-CLI-KANE.short.md`.

---

## Intro (face cam, about 30 s)

Many teams now give their AI agent a browser. Three tools come up again and again: Playwright MCP, Playwright CLI and Kane CLI. All three drive a real browser, but they're built for different jobs. I took one banking app and ran the same five test cases with all three tools. A happy path, a UI change, a visual bug, a functional bug, and a regression run. Let's see where each tool helps and where it leaves the work to you.

---

## Round 1: the happy path

[CLIP: MCP 0:00–0:03, round card]
Round one. The happy path. Same task for every tool.

[CLIP: MCP 0:03–0:36. Notes: "25 browser tools" 0:07, "Page as MCP sees it" 0:17, "You judge pass/fail" 0:31]
First, Playwright MCP. I start the MCP server and ask for its tools. It gives me twenty-five browser tools. Then I take a snapshot of the page. This is the accessibility tree, and it's how MCP sees the page. Every element gets a ref, like e50 for the High-Yield card and e67 for Continue. I click by ref, fill the form in one call, add the deposit, accept the terms and submit.

[CLIP: MCP 0:36–1:17. Notes: "Plain English test" 0:42, "Kane: PASSED" 0:57, "Evidence saved" 1:03]
MCP takes me to the confirmation page. It says "You're all set, Alex". But look at what I got back. Just the page text. There's no assertion and no pass or fail, so I have to read it and decide. Now the same test case in Kane CLI. This is the test file, and it's plain English. Go to the page, pick High-Yield Savings, fill these details, submit, then verify the success message and the $500 deposit. There are no refs and no locators. I run it with one command. Kane opens Chrome and runs every step. It ends with PASSED and saves an evidence report for the run.

[CLIP: CLI 0:00–0:03, round card]
Now the same round with Playwright CLI.

[CLIP: CLI 0:03–1:23. Notes: "Find every ref yourself" 0:41, "Code tied to 'Continue'" 0:44, "You judge pass/fail" 1:09]
Playwright CLI has the same tools as MCP, but each one is a terminal command. I type playwright-cli, and it lists everything it can do: open, goto, click, fill, snapshot, find and more. The browser is already open on the account page. I take a snapshot, and one big difference from MCP shows up right away. The snapshot is saved to a YAML file on disk. It doesn't get dumped into the agent's context, so an agent uses fewer tokens. I still need the refs, though. I click e50 to pick High-Yield Savings, then e67 for Continue. Look at the code the CLI prints for that click: getByRole button, name "Continue". Remember that locator, because round two breaks it. MCP had fill form, so the whole form was one call. The CLI has no fill form command, so it's one fill command per field. First name, last name, email, date of birth, phone, SSN, street, city, state and ZIP. That's ten commands for one form. Then the deposit, the terms checkbox and the submit button. Around twenty commands for one happy path, and I found every ref myself.

[CLIP: CLI 1:23–2:30. Notes: "Plain English test" 1:44, "Replay failed" + "Kane heals itself" 2:16]
At the end, the CLI shows "You're all set, Alex", same as MCP. Again there's no assertion, so I'm the one who judges pass or fail. Now Kane, on the same test file. I print it first so you can see it. It's one step, written the way you'd brief a manual tester. I run kane-cli testmd run. This run is a replay. Kane recorded the steps the first time, and now it plays them back, which is fast. Then something interesting happens. The last check fails. Step thirty, the summary check, comes back red, and the run says FAILED. Kane doesn't stop there. It starts healing. The replay didn't work, so Kane does a full re-author. It reads the page again, plans the steps again, and runs the flow from the start. You can see the step counter climbing as it goes. Nothing in the test file changes while this happens. Kane only changes how it reaches the same goal.

[CLIP: CLI 2:30–2:50. Note: "PASSED after heal" 2:46]
This time every step goes through. Twenty-six steps, PASSED. Kane also prints a short summary: it picked High-Yield Savings, filled the applicant details, deposited $500 and saw the confirmation. That's auto-healing on a real failure, with no edit from me.

[CLIP: CLI 2:50–3:57. Note: "Evidence saved" 3:04, then evidence scrolling]
Then I open the evidence viewer. At the top you see the session name, PASSED, the pass rate and the duration. Below that is the outcome mix. Failed means the app was wrong, and broken means the test couldn't finish. That split matters a lot when you triage a failure. Further down is agent effort. It shows each step type, like click, type, assert and navigate, and how long each one took. It also shows author versus replay. In this run the agent re-authored the steps, so the report says that clearly. Then comes the step-by-step trace. Every step has a screenshot of the browser at that moment, and you can click any step to see exactly what Kane saw. With the CLI, all I had was text in my terminal. Here I have proof that the flow worked, and I can share it with someone who never installed anything.

---

## Round 2: the UI changes

[CLIP: MCP 1:17–1:34. Note: "Button renamed" 1:24]
Round two. The UI changes. I open the page file and rename two buttons. Continue becomes Next step, and Open account becomes Submit application. This is a normal sprint change. Users hardly notice a change like this, but tests built on button text do.

[CLIP: MCP 1:34–1:52. Note: "Old code breaks" 1:44]
Back in MCP, I load the page and search for Next step. MCP finds it, with a new ref. But the code it gave me in round one still says Continue. If I had saved that as a test, it would fail now, and I'd fix the locator by hand.

[CLIP: MCP 1:52–2:23. Note: "Same file, still passes" 2:00]
In Kane, I run the same test file without touching it, and it passes. The step names still say Continue, because that's how I wrote the test. On screen, though, Kane clicked Next step and Submit application. That's auto-healing. The test describes the intent, so a renamed button doesn't break it. I didn't edit a locator or ask an agent to repair anything. The run used the new labels and checked the same confirmation at the end.

[CLIP: CLI 3:57–4:25. Note: "Button renamed" 4:17]
In the CLI recording I make the same change, so you can see it once more. Lines twelve and thirteen. The labels used to depend on a flag, and now they're plain strings: Next step and Submit application. I save, and the app reloads with the new labels. Nothing else on the page changed. In real teams, an AI coding agent makes changes like this many times a week.

[CLIP: CLI 4:25–4:45. Note: "Old code breaks" 4:36]
With the CLI, I go to the page again and find Next step. The new button is there. The locator from round one, the one I asked you to remember, is now wrong. Someone has to update every test that uses it. That's the test maintenance cost.

[CLIP: CLI 4:45–6:26. Notes: "Same file, still passes" + "Found 'Next step'" 5:53, then evidence]
Now Kane, with the renamed buttons. Same file, no edits. Kane sees that the recorded steps don't match the page anymore, so it authors fresh steps. Watch the step list. Click High-Yield Savings. Click Next step. Fill the form. Enter 500. Click Submit application. It finds each button by what it does, not by its old label. While it runs, look at the timings. The steps that hit the renamed buttons take longer, because that's where Kane works out the new path. The steps that didn't change go quickly. At the end, the assertions are the same ones I wrote in round one: the success message, and a summary that shows High-Yield Savings and $500. The goal stayed the same. Only the route to it changed. Twenty-five steps, PASSED, and again a plain-English summary of what happened. I open the evidence for this run too. The report shows the test passed, and in the trace you can see the exact screenshot where Kane clicked Next step. If a reviewer asks whether this flow still works after the rename, I send them this link. I never opened the test file or changed a locator, and nobody had to ask an agent to fix anything. When your UI changes every week, that time adds up. So in round two, MCP and the CLI can find the new button when you ask them. Kane repaired the test during the run, on its own.

---

## Round 3: a visual bug

[CLIP: MCP 2:23–3:08. Notes: "MCP: button is there" 2:45, "Users can't see it" 3:00]
Round three. A visual bug. I changed one CSS rule, and the primary buttons now have the same colour as the background. The HTML is exactly the same. In MCP, I open the page and pick High-Yield Savings. Then I ask MCP to find Continue. It answers: button Continue, ref f3e67. So for MCP, the button exists and works. Now look at the actual browser. The space where Continue should be is empty, and a user would be stuck here. MCP reads the accessibility tree, and the tree has no colours. That's a false pass.

[CLIP: MCP 3:08–3:35. Note: "Kane: not visible" 3:14]
For Kane, I use a test with a visual assertion. It says the Continue button must be clearly visible, with readable text. Kane checks the real screen, fails the test and explains why: the button colours make the text unreadable. Kane looks at what the user sees. It didn't need a baseline image to compare against. The rule in the test was enough.

[CLIP: CLI 6:26–7:45. Notes: "CLI: button is there" 7:10, "Users can't see it" 7:33]
Same bug, now with Playwright CLI. I go to the page. The refs changed after navigation and now start with f2, so first I search for High-Yield to get the new ref. Then I click f2e50. Now I ask the CLI to find Continue. It says button Continue, ref f2e67, the same answer as MCP. Then I take a screenshot, and it opens next to the browser. The card is there and Cancel is there, but Continue is missing. The CLI saved the proof, but it didn't flag anything. I had to look at the image myself to spot the bug. This is the risk with any DOM-based check. Every locator resolves and every click works, but the page still fails a real user. Unless someone looks at the screen, this ships to production. And notice how much work that took: three commands to reach the button, then a human had to look at a picture. An AI agent using the CLI would get the same text answer, button Continue, and move on. It would report that everything worked, because in the tree, everything did.

[CLIP: CLI 7:45–8:53. Notes: "Kane: not visible" 8:22, "Root cause found" 8:38]
Kane again. I run the visible-continue test in visual assertion mode. Kane opens the page, picks High-Yield Savings and checks the contrast of the Continue button. FAILED. The reason is clear: the Continue button below the cards uses colours that make its text unreadable. It even suggests a fix, which is to give the label high-contrast text. I open the evidence. Under Issues there's one issue: Continue button text is not visible after account selection. The root cause analysis marks the failing assertion step and tags it as an application issue. It also lists the steps to reproduce it, so a developer can see the bug in seconds without rerunning anything. So the app is wrong, and the test did its job. To be fair, Kane caught this because my test asked about visibility. The happy-path test still passed with this bug on. You still need to write the right checks.

---

## Round 4: a functional bug

[CLIP: MCP 3:35–4:15. Notes: "$NaN" 3:59, "Just returns the text" 4:08]
Round four. A functional bug. I break the tax calculator so gross income turns into NaN, which means not a number. In MCP, I open the calculator, find the annual income field and type 85000. Then I ask for gross income. MCP returns the text: dollar NaN. It doesn't say anything is wrong. It just reports what's on the page, and if you don't know the expected value, you'd miss it. An agent that only reads text can easily accept that value and carry on. Without an expected result in an assertion, nothing tells it to stop.

[CLIP: MCP 4:15–5:34. Note: "Root cause found" 5:00]
Now Kane runs the gross income test. The test says: enter 85000 and check that gross income shows $85,000. Kane types the value and tries a few normal ways to commit it, like Tab, Enter and the arrow keys, to make sure the field really updated. The value never becomes a number, so Kane fails the test. In the evidence, the run is marked failed, and the issue says the tax calculator renders NaN for gross income. The root cause analysis points at the exact step: typing 85000 into annual income. The calculator doesn't turn that input into a usable number. It's tagged as an application issue, with high confidence. This is the part that saves time in triage. Every failed test raises the same first question: is the app broken, or is the test broken? Kane answers it in the report. Here it's the app, so nobody wastes an hour fixing a test that was right. There's also a copy fix prompt button. You can paste it straight into Claude Code or any coding agent, and it already knows which step failed and why.

[CLIP: CLI 8:53–9:35. Note: "Just returns '$NaN'" 9:22]
Same bug in Playwright CLI. I go to the calculator and find annual income. The income field is a spinbutton with ref f3e39, not the filing status dropdown right above it, so you have to read the snapshot carefully. I fill 85000 and find gross income. The CLI returns dollar NaN, same as MCP. Reading it and judging it is still your job. Every ref, every locator and every check is on you here. That's fine when you explore a page by hand. It's slow when you need the same check on every build.

[CLIP: CLI 9:35–10:26. Note: "Kane: FAILED" 10:06]
Kane runs the same gross income test here. You can see it type 85000, press Tab, press Enter, even try 85001 and the arrow key to force an update. Then it waits for the calculator to settle. The result stays wrong, the step goes red, and the status is failed. Kane didn't give up after one try, and it didn't pass a broken page either. It tried the normal ways a user would enter a value, and only then reported a bug. That's the kind of check you want before you merge. Those extra tries matter. A weaker check might type the value once, see the wrong number and blame timing. Kane rules out the timing problem first, so the failure you see is real.

---

## Round 5: regression and CI

[CLIP: MCP 5:34–6:28. Note: "4 green, 1 regression" 6:22]
Round five. Regression and CI. MCP and the CLI have no test report. They drive the browser, but they don't run a test suite. With Kane, I run five tests as one test run: the header link, the continue step, gross income, the high-yield APY, and open account. In this run the calculator bug is still on. So four tests pass and gross income fails. Four green, one regression. That's exactly what a regression run is for. It tells you which flow broke before you merge, and each test has its own evidence. Each line shows a tick or a cross and how long the test took, so you see at a glance which flow broke. The red one is the calculator, the same bug from round four.

[CLIP: CLI 10:26–11:08. Note: "5 tests, one run, all green" 11:01]
In the CLI recording, I turned the bug off and ran the same five tests again. All five pass in one run. You get one result for the whole suite, an evidence pack and a share link. In CI, Kane returns an exit code, so one failed test fails the build. With MCP or the CLI, you'd still write separate Playwright tests and set up the test runner for that. This is the run I'd attach to a pull request. Green across the board, with proof for each test, so the reviewer doesn't have to take my word for it.

---

## Picking the right tool (face cam, about 35 s)

Use Playwright MCP when your agent needs to explore a new page and find out what's on it.

Use Playwright CLI for the same exploring in long coding sessions. Snapshots stay on disk, so you save tokens.

Use Kane CLI when you need real tests: a clear pass or fail, auto-healing when the UI changes, visual checks of what users see, root cause analysis when something fails, and evidence you can share before you merge.

[B-ROLL: comparison table, see below.]

## Close (face cam, about 10 s)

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
