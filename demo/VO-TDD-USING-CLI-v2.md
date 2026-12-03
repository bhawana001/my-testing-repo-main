# VO: Test Driven Development using CLI (v2, continuous talk)

Video: ~/Downloads/"Test Driven Development using CLI EDIT (no VO).mp4" (6:23). The final video will be exactly as long as your voice.
Keep talking through each block until the screen moves on. Each block is sized to its screen time at a normal pace. If you stumble, repeat the sentence and keep going; I'll keep the clean take. The time under each heading is for reference only.

---

## Intro (face) · about 45 sec

Test driven development means I write the test before I write the code.

The loop has three steps: first the test fails because the feature doesn't exist yet, then I write just enough code to make it pass, and then I clean the code up while the test keeps me safe.

People call these three steps red, green and refactor, and that's exactly the loop you'll see in this video.

I do the whole loop from my terminal, with Kane CLI for the tests and Claude Code for the code.

My tests are written in natural language, so each test is also a plain description of what the feature should do.

## 1. The feature doesn't exist yet · about 40 sec

I want a new Savings goal calculator in my demo bank app, and right now that page doesn't exist, so the browser shows a page not found error.

Before writing any code, I wrote the Kane CLI test for it in a test.md file.

The test says that when I enter a goal of twelve thousand dollars over twenty-four months and click Calculate, the page should show monthly savings needed of five hundred dollars.

There's no code and no locators in this file, just the steps and the result I expect, the same way I'd explain it to a teammate.

## 2. Red: the test fails first · about 30 sec

I ran the test with kane-cli testmd run, and Kane CLI opened the browser and went to the page.

The test failed, which is exactly what should happen at this point, because the calculator hasn't been built yet.

The Kane CLI evidence viewer shows the failed step with a screenshot, so I can see the page was missing when the check ran.

That's my red step done.

## 3. Green: Claude Code builds only what the test needs · about 37 sec

Next, I asked Claude Code to build the page so this test passes, to match the style of my existing calculators page, and to write nothing extra.

I also told Claude Code to run the Kane CLI test itself in agent mode, and to keep fixing the code until the test passes, without editing the test.

Claude Code wrote the page, ran Kane CLI on its own, and the test passed on the first run.

So the test, not the AI, decided when the feature was done.

## 4. I check the green myself · about 25 sec

I don't just take Claude Code's word for it, so I opened the evidence and saw Kane CLI type twelve thousand and twenty-four, click Calculate, and read back five hundred dollars.

Then I ran the same test myself in my terminal, and it passed again.

## 5. Red again: two new requirements · about 52 sec

Now I added two more requirements as two more Kane CLI tests.

The first new test says that zero months should show the error, enter at least one month.

The second new test is about rounding, because one thousand dollars over three months should show three hundred thirty-three dollars and thirty-four cents, so the goal is always reached.

I ran all three tests together with one kane-cli testrun command, and Kane CLI ran them one after another and gave me a summary at the end.

The first test passed, and the two new tests failed.

The evidence shows that the page didn't give the results these two new tests expect, which is right, because I haven't asked for those features yet.

So I'm back to red, but this time on purpose, with two clear requirements to build.

## 6. Green again · about 42 sec

I gave Claude Code the two failing tests and asked it to make them pass without breaking the first one, by rounding the monthly amount up to the next cent.

Claude Code added the zero-months error message and the round-up, then ran all three Kane CLI tests again.

All three passed on the first run.

In the evidence, the zero-months test shows the error message, enter at least one month, and the rounding test shows three hundred thirty-three dollars and thirty-four cents.

## 7. Refactor with the tests as a safety net · about 34 sec

With everything green, I asked Claude Code to clean up the code without changing what it does.

Claude Code moved the savings math into one small function called monthly savings, in the shared library file, and the page now calls that function.

Then it reran all three Kane CLI tests, and all three still passed, so I know the cleanup didn't break anything.

This is the refactor step, and the tests are what make it safe.

## 8. Lock it in · about 31 sec

Finally, I ran the whole suite myself with one testrun command, and all three tests passed.

These three test.md files now live in my repo next to the feature, so they run again on every future change.

And if my team wants code, kane-cli testmd export turns any of these tests into Playwright code.

## Close (face) · about 45 sec

With test driven development, the test is written first, so the feature is done only when the test says it's done, and not when the AI says it's done.

Kane CLI made each test a few lines of natural language, and Claude Code ran those tests itself, read the failures, and fixed its own code.

The same loop works for web apps and mobile apps, because Kane CLI runs natural language tests on both.

To try it, install Kane CLI with npm, write your first test before your next feature, and the commands from this video are in the description.
