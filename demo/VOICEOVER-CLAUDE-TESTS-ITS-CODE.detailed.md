# Voiceover: How to make Claude Code test its own code before you merge

For the edited video: ~/Downloads/"Claude Code Test Its Own Code EDITED.mp4" (5:08).
Each block matches one part of the video. At about 140 words a minute, every block fills its clip, so there is no silent gap.
`[NOTE m:ss]` marks where a handwritten note pops up. Say the line after it when the note appears.

---

## Optional face-cam intro (~20 s, before the video)

AI writes code fast. The question is who checks it before it gets merged.
In this video, Claude Code builds an app, and after every feature it runs Kane CLI to test it in a real browser.
Claude doesn't get to say "done" until Kane passes.

---

## Part 1: Claude builds, Kane checks `[0:00–0:27]`

Part one. Claude builds, Kane checks.

`[NOTE 0:05 "My prompt"]`
This is my prompt. I ask Claude Code to build Splitwyse, a Splitwise clone, inside my repo.
In the same prompt, I add one rule for CLAUDE.md: done means Kane CLI passed in a real browser. No pass, no done.

Claude reads the other clone apps first, builds the app, and runs Kane by itself.
Bob owes Alice twenty-five dollars. Passed.

---

## Part 2: The tricky math `[0:27–1:24]`

Part two. The tricky math.
Now a three-way split. Alice pays a hundred dollars for a taxi, split between Alice, Bob and Carol.
A hundred doesn't divide evenly by three, so this is where rounding bugs hide.
Claude writes the test objective and hands it to Kane CLI. Kane adds the three people, adds the expense, and reads the balances.

`[NOTE 0:46 "Totals add up to $100"]`
Every assertion passed. The shares are thirty-three thirty-four, thirty-three thirty-three, and thirty-three thirty-three.
They add up to exactly a hundred dollars. The extra cent goes to the first person, and no amount shows more than two decimal places.

Then I ask Claude for the evidence.

`[NOTE 1:07 "Evidence links"]`
It gives me an evidence link and a share link for each run.
Every step has a screenshot, plus the console and network logs.

---

## Part 3: Bad inputs `[1:24–2:03]`

Part three. Bad inputs.
Happy paths are easy. Users break the form first.
I ask Claude to add validation, and then I ask Kane to try to break it.
Kane submits an empty amount, minus twenty, the text "abc", and a twenty dollar expense with no description.

`[NOTE 1:45 "Bad inputs rejected"]`
All four were rejected. Each one showed the right error message, and no expense was added to the list.
That's negative testing, done in one run of twenty-nine steps.
Claude also made the amount check stricter, so values like 1e3 and Infinity are rejected too.

---

## Part 4: Survive a reload `[2:03–2:33]`

Part four. Survive a reload.
I ask Claude to save people and expenses in localStorage.
Kane adds Alice, Bob and a fifty dollar dinner, then reloads the page.

`[NOTE 2:22 "Survives a reload"]`
After the reload, the people, the expense and the balance are all still there.
Kane also read the browser storage and found the saved key with the dinner in it. So it checks the data, along with the screen.

---

## Part 5: Page health `[2:33–2:58]`

Part five. Page health.
One Kane run checks three things. Console: zero uncaught JavaScript errors. Network: zero failed requests. And performance.

`[NOTE 2:52 "Reads LCP, CLS, INP"]`
Kane clicks Add expense, then reads the Core Web Vitals. LCP 532 milliseconds, CLS 0.009, INP 40 milliseconds.
All inside Google's "good" range, and that's on the dev server.

---

## Part 6: Sign in with a code `[2:58–3:16]`

Part six. Sign in with a code.
Claude adds email sign-in with a six-digit code. The code goes to the app's test inbox, never to the sign-in page.

`[NOTE 3:12 "Code read from /inbox"]`
Kane opens the inbox, reads the code, types it in, and signs in.

---

## Part 7: Dark theme check `[3:16–3:38]`

Part seven. Dark theme.
I ask Claude for a dark theme. Dark themes often break contrast, so I ask Kane to check that the button and the balances are easy to read.

`[NOTE 3:34 "Judged visually"]`
Kane judged it visually, and Claude worked out the contrast ratios from the colours Kane read.
Every pair passes WCAG AA.

---

## Part 8: Save tests, run them all `[3:38–4:32]`

Part eight. Save the tests and run them all.
Up to now these were one-off runs. I ask Claude to save each flow as a Kane test file in tests/splitwise.
Happy path, three-way split, validation, reload and sign-in. Five plain-English test files, and each one starts from fresh seed data.
Then Claude runs the whole regression suite with Kane CLI.
The tests run one after another, the way the CLAUDE.md rule says. That took about twelve minutes, so it's sped up here.

`[NOTE 4:15 "5 / 5 passed"]`
Five out of five passed. Each test has an evidence link and a share link.
Share links need no login and stay valid for seven days.
Later runs replay the recorded steps, so the suite gets faster.

---

## Part 9: Open the PR, merge `[4:32–5:08]`

Part nine. Open the PR and merge.
I ask Claude to commit this on a branch, push it, and open a pull request with the Kane share links in the description.
Claude checks the working tree first, so it only commits the Splitwyse files.

`[NOTE 4:47 "In the PR"]`
Here's the PR. It has a Kane CLI verification table: five tests, all passed, each with a link to its run.
A reviewer can open any link and watch the run step by step.

`[NOTE 5:05 "Merged, with proof"]`
Merged. Claude wrote the code, and Kane CLI proved it works before it went in.

---

## Optional face-cam close (~15 s, after the video)

To set this up, add one rule to CLAUDE.md: a feature is done only when Kane CLI passes, with the share link in the summary.
Then every feature Claude builds comes with proof.
