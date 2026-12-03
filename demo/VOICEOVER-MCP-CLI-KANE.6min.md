# Script: Playwright MCP vs Playwright CLI vs Kane CLI (6-minute version)

For the edited video `playwright mcp vs kane cli EDITED.mp4` (6:28).
It's written for a slow pace, about 110 words a minute, so each block fills its clip without rushing.
The intro and the closing part are face cam, before and after the footage.
The full 17-minute script is still in `VOICEOVER-MCP-CLI-KANE.md`.

---

## Intro (face cam, about 25 s)

A lot of teams now give their AI agent a browser. The three tools I hear about most are Playwright MCP, Playwright CLI and Kane CLI.
MCP and the CLI work the same way. One uses tools and the other uses terminal commands.
So I'll show MCP and Kane CLI side by side, on the problems every test suite runs into.

---

## Round 1: the happy path

[CLIP 0:00–0:03, card]
Round one. The happy path.

[CLIP 0:03–0:36]
Playwright MCP gives the agent a set of browser tools. It reads the page as a list of elements, each with a short ID, and the agent clicks and types using those IDs.
It's quick for exploring a page. But every step depends on IDs that someone has to find first.

[CLIP 0:36–1:17]
MCP reaches the confirmation page, but it doesn't tell me if the test passed. It hands back the page text, and someone has to read it and decide.
Kane CLI starts from a plain-English test, written the way you'd brief a manual tester.
Kane runs it in Chrome, checks the result, and ends with a clear pass or fail and an evidence report.

---

## Round 2: the UI changes

[CLIP 1:17–1:34]
Round two. The UI changes. A button gets renamed. It's a small change, and it's one of the most common reasons tests break.

[CLIP 1:34–1:52]
MCP can find the new button if you ask. But any script built on the old name now fails, and someone has to fix it by hand.
That's test maintenance, and it grows with every UI change.

[CLIP 1:52–2:23]
Kane runs the same test file with no edits, and it passes.
The test describes what the user wants to do, so when a label changes, Kane finds the new one during the run. That's auto-healing.
Nobody updates a locator, and nobody opens a pull request just to fix a test.

---

## Round 3: a visual bug

[CLIP 2:23–3:08]
Round three. A visual bug. The button is still in the code, but it's the same colour as the background, so users can't see it.
MCP checks the page structure and says the button is there. In the browser, it's invisible.
That's a false pass. Tools that only read the page code can't see colours or layout, so bugs like this reach production with every check green.
And a false pass is worse than a failure, because nobody goes looking.

[CLIP 3:08–3:35]
Kane checks what the user actually sees. The test says the button must be clearly visible, and Kane fails it and says why. It needs no baseline image.
To be fair, Kane caught it because the test asked. You still need to write the right checks.

---

## Round 4: a functional bug

[CLIP 3:35–4:15]
Round four. A functional bug. The calculator shows NaN instead of a number.
MCP returns the value exactly as it appears on the page. It doesn't know the right answer, so it doesn't flag anything.
An agent reading that text can easily move on and report that everything worked. Without an expected result, you only have a description of the page.

[CLIP 4:15–5:34]
Kane runs the test with the expected value, and it fails. It tries the normal ways a user would enter the value first, so the failure isn't a timing issue.
Then comes the part that saves the most time. Every failed test raises one question: is the app broken, or is the test broken? Teams lose hours on that during triage.
Kane's root cause analysis answers it in the report. Here it tags the failure as an application issue and points to the exact step.
So nobody fixes a test that was right, and nobody changes the test just to make it green.
The report also has a fix prompt you can paste into Claude Code or any coding agent, so the developer starts from the failing step.

---

## Round 5: regression before merge

[CLIP 5:34–6:28]
Round five. Regression before merge.
MCP and the CLI drive a browser, but they don't run a test suite, so you don't get a report.
With Kane, I run five tests in one go. Four pass, and the one with the calculator bug fails.
That's what a regression run is for. It tells you what broke before you merge.
Each test has evidence and a share link anyone can open. In CI, Kane returns an exit code, so one failed test fails the build.

---

## Picking the right tool (face cam, about 30 s)

So how do you choose?
Use Playwright MCP when your agent needs to explore a page.
Use Playwright CLI for the same job in long sessions, because snapshots stay on disk and save tokens.
Use Kane CLI when you need real tests: a clear pass or fail, auto-healing, visual checks, root cause analysis and proof before you merge.

## Close (face cam, about 10 s)

Kane CLI is free to start. The link is in the description.
