# Script: How to make Claude Code test its own code before you merge

For the edited video `Claude Code Test Its Own Code EDITED.mp4` (5:08).
It's written for a slow pace, about 110 words a minute, so each block fills its clip without rushing.
`[NOTE m:ss]` marks where a handwritten note pops up. Say the line after it at that moment.
The intro and close are face cam, before and after the footage.
The detailed version is in `VOICEOVER-CLAUDE-TESTS-ITS-CODE.detailed.md`.

---

## Intro (face cam, about 20 s)

AI can write code really fast, but the hard part is knowing that the code actually works before you merge it. So in this video I let Claude Code build an web app, and after every feature it uses Kane CLI to test it in a real browser.

---

## Part 1: Claude builds, Kane checks

[CLIP 0:00–0:27]
In part one, Claude builds the app and Kane checks it.

[NOTE 0:05 "My prompt"]
This is my prompt, where I ask Claude Code to build a new app inside my repo. In the same prompt I add a rule to CLAUDE.md that says a feature only counts as done when Kane CLI has passed it in a real browser, so Claude can't just tell me it's finished without showing proof.

---

## Part 2: The tricky math

[CLIP 0:27–1:24]
Part two is about the math, because logic bugs are some of the hardest to spot. The page can look perfectly fine while one of the numbers is off by a cent. So I ask for a split that doesn't divide evenly, and Claude hands the check over to Kane, which runs it in the browser.

[NOTE 0:46 "Totals add up to $100"]
Every assertion passed, the shares add up to the exact total, and none of the amounts show extra decimals. What I like here is that Kane is checking the numbers the user actually sees on the screen.

[NOTE 1:07 "Evidence links"]
Each run also comes with evidence, so I get a screenshot for every step along with the console and network logs, plus a link I can share with anyone on the team.

---

## Part 3: Bad inputs

[CLIP 1:24–2:03]
In part three I test bad inputs. Most test suites only cover the happy path, but real users leave fields empty, type negative numbers and put text where a number should go. I ask Claude to add validation to the form, and then Kane tries to break it.

[NOTE 1:45 "Bad inputs rejected"]
Each bad input gets rejected with a clear error message and nothing gets saved, so that's all the negative testing done in a single run.

---

## Part 4: Survive a reload

[CLIP 2:03–2:33]
Part four checks that the data survives a reload, because losing your data on a refresh is the kind of bug users really don't forgive. Kane adds some data, reloads the page and checks that it's all still there.

[NOTE 2:22 "Survives a reload"]
The test passed, and Kane also looked inside the browser's storage to confirm that the data was actually saved.

---

## Part 5: Page health

[CLIP 2:33–2:58]
In part five I check the health of the page, since some problems never show up on screen, like errors in the console, requests that fail, or a page that loads slowly. One Kane run covers all of that.

[NOTE 2:52 "Reads LCP, CLS, INP"]
There were no errors and no failed requests, and the Core Web Vitals are all in the good range.

---

## Part 6: Sign in with a code

[CLIP 2:58–3:16]
Part six is a sign-in with a one-time code, which is usually where automated tests get stuck.

[NOTE 3:12 "Code read from /inbox"]
Here Kane opens the app's test inbox, reads the code and signs in.

---

## Part 7: Dark theme check

[CLIP 3:16–3:38]
In part seven Claude adds a dark theme. A redesign like this can easily make text hard to read, and a check that only looks at the code wouldn't notice.

[NOTE 3:34 "Judged visually"]
Kane looks at the screen itself, and every colour pair meets the accessibility standard for contrast.

---

## Part 8: Save tests, run them all

[CLIP 3:38–4:32]
Up to this point every check was a one-off run, which is fine while you're building, but before you merge you need tests you can run again. So in part eight Claude saves each flow as a plain-English Kane test file and then runs the whole regression suite, one test after another. I've sped this part up because the full run took a while.

[NOTE 4:15 "5 / 5 passed"]
All five tests passed, and each one has its own evidence and a share link. When someone changes the code next week, the same checks can run again, and later runs replay the recorded steps, so they get faster.

---

## Part 9: Open the PR, merge

[CLIP 4:32–5:08]
In the last part, Claude opens a pull request. Normally a reviewer just has to trust that the code was tested, but here Claude puts the Kane results right in the description.

[NOTE 4:47 "In the PR"]
The reviewer can see every test with its result and open the link to watch the run.

[NOTE 5:05 "Merged, with proof"]
And now it's merged, with Claude writing the code and Kane CLI proving that it works.

---

## Close (face cam, about 15 s)

If you want to set this up yourself, add one rule to your CLAUDE.md saying a feature is only done when Kane CLI passes. Kane CLI is free to start, and the link is in the description.
