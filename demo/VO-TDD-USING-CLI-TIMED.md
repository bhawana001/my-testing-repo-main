# VO: Test Driven Development using CLI (timed to the screen edit)

Video: ~/Downloads/"Test Driven Development using CLI EDIT (no VO).mp4" (6:23, screen only, no face).
This script is written as Bhawana's own build, in the first person. The narrator can keep "I" or adapt it to "we" or "Bhawana".
Read each block inside its time window. The windows have a few seconds of air, so a natural pace (about 135 to 150 words per minute) fits. The "Screen" line says what is on screen; don't read it.

---

## Intro
**0:00 to 0:45**
Screen: Title card, then the red, green, refactor loop drawn on screen, then the Kane CLI / Claude Code chips and the test.md line

Test driven development means I write the test before I write the code.

The loop has three steps: first the test fails because the feature doesn't exist yet, then I write just enough code to make it pass, and then I clean the code up while the test keeps me safe.

In this video, I do that whole loop from my terminal, with Kane CLI for the tests and Claude Code for the code.

My tests are written in natural language, so the test is also a plain description of what the feature should do.

---

## 1. The feature doesn't exist yet
**0:45 to 1:24**
Screen: Part card, then 404 page, then savings-goal_test.md

I want a new Savings goal calculator in my demo bank app, and right now that page doesn't exist, so the browser shows a page not found error.

Before writing any code, I wrote the Kane CLI test for it in a test.md file.

The test says that when I enter a goal of twelve thousand dollars over twenty-four months and click Calculate, the page should show monthly savings needed of five hundred dollars.

---

## 2. Red: the test fails first
**1:24 to 1:55**
Screen: Part card, then kane-cli testmd run, FAILED, evidence

I ran the test with kane-cli testmd run, and Kane CLI opened the browser and went to the page.

The test failed, which is exactly what should happen at this point, because the calculator hasn't been built yet.

The Kane CLI evidence viewer shows the failed step with a screenshot, so I can see the page was missing when the check ran.

---

## 3. Green: Claude Code builds only what the test needs
**1:55 to 2:32**
Screen: Part card, then Prompt 1, Claude writes page.js, runs Kane CLI, passes

Next, I asked Claude Code to build the page so this test passes, to match the style of my existing calculators page, and to write nothing extra.

I also told Claude Code to run the Kane CLI test itself in agent mode, and to keep fixing the code until the test passes, without editing the test.

Claude Code built the page, ran Kane CLI, and the test passed on the first run.

---

## 4. I check the green myself
**2:32 to 2:57**
Screen: Part card, then evidence viewer, testmd run in my terminal, PASSED

I don't just take Claude Code's word for it, so I opened the evidence and saw Kane CLI type twelve thousand and twenty-four, click Calculate, and read back five hundred dollars.

Then I ran the same test myself in my terminal, and it passed again.

---

## 5. Red again: two new requirements
**2:57 to 3:49**
Screen: Part card, then zero-months and rounding tests, testrun, 2 failed, evidence

Now I added two more requirements as two more Kane CLI tests.

The first new test says that zero months should show the error, enter at least one month.

The second new test is about rounding, because one thousand dollars over three months should show three hundred thirty-three dollars and thirty-four cents, so the goal is always reached.

I ran all three tests together with one kane-cli testrun command, and the first test passed while the two new tests failed.

The evidence shows that the page didn't give the results these two new tests expect, which is right, because I haven't asked for those features yet.

---

## 6. Green again
**3:49 to 4:31**
Screen: Part card, then Prompt 2, Math.ceil and the error message, all three pass, evidence

I gave Claude Code the two failing tests and asked it to make them pass without breaking the first one, by rounding the monthly amount up to the next cent.

Claude Code added the zero-months error and the round-up, then ran all three Kane CLI tests, and all three passed on the first run.

In the evidence, the zero-months test shows the error message, enter at least one month, and the rounding test shows three hundred thirty-three dollars and thirty-four cents.

---

## 7. Refactor with the tests as a safety net
**4:31 to 5:05**
Screen: Part card, then Prompt 3, monthlySavings in lib.js, git diff, all three still pass

With everything green, I asked Claude Code to clean up the code without changing what it does.

Claude Code moved the savings math into one small function called monthly savings, in the shared library file, and the page now calls that function.

Claude Code then reran all three Kane CLI tests, and all three still passed, so I know the cleanup didn't break anything.

---

## 8. Lock it in
**5:05 to 5:36**
Screen: Part card, then testrun in my terminal, 3 passed, evidence, testmd export

Finally, I ran the whole suite myself with one testrun command, and all three tests passed.

These three test.md files now live in my repo next to the feature, so they run again on every future change.

If my team wants code, kane-cli testmd export turns any of these tests into Playwright code.

---

## Close
**5:36 to 6:23**
Screen: Closing card: "Done when the test says it's done", the two tools, "Works for web apps and mobile apps", and the npm install command

With test driven development, the test is written first, so the feature is done only when the test says it's done, and not when the AI says it's done.

Kane CLI made each test a few lines of natural language, and Claude Code ran those tests itself, read the failures, and fixed its own code.

The same loop works for web apps and mobile apps, because Kane CLI runs natural language tests on both.

To try it, install Kane CLI with npm, write your first test before your next feature, and the commands from this video are in the description.
