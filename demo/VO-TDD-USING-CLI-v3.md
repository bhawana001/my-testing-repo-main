# VO: Test Driven Development using CLI (v3, written to match the screen)

Video: ~/Downloads/"Test Driven Development using CLI EDIT (no VO).mp4" (6:23).
You don't need to see the video. Each block follows what's on screen, in order, and is sized to its screen time at a normal pace. Read straight through, one block per take, with a short pause between blocks. Each part starts on a title card, so the first line of every part names it.
If you stumble, repeat the sentence and keep going.

---

## Intro · about 45 sec
(On screen: title, then the red, green, refactor loop drawn one box at a time, then the Kane CLI, Claude Code and Terminal chips, then a test written in natural language.)

This video is about test driven development using CLI, where I write the test first and the code after.

Test driven development has a loop with three steps, and people call them red, green and refactor.

In the red step, I write a test and it fails, because the feature doesn't exist yet.

In the green step, I write just enough code to make that test pass, and in the refactor step, I clean up the code while the test keeps me safe.

I run this whole loop from my terminal with two tools: Kane CLI runs my tests, and Claude Code writes my code.

My Kane CLI tests are written in natural language, so each test is also a plain description of what the feature should do.

## Part 1 · about 40 sec
(On screen: page not found, then the test file, then the five hundred dollar result in the test.)

Part one starts with a feature that doesn't exist yet.

I want a new Savings goal calculator in my demo bank app, and right now the browser shows a page not found error for it.

Before writing any code, I wrote the test first, as a Kane CLI test.md file in natural language.

The test says that when I enter a goal of twelve thousand dollars over twenty-four months and click Calculate, the page should show monthly savings needed of five hundred dollars.

## Part 2 · about 30 sec
(On screen: the test running, FAILED, then the evidence showing the page returned a 404.)

Part two is the red step, where the test fails first.

I ran the savings goal test with kane-cli testmd run, and Kane CLI opened the browser and went to the calculator page.

The test failed, which is exactly what should happen, because the calculator isn't built yet.

The Kane CLI evidence shows that the calculator page returned a four oh four error.

## Part 3 · about 37 sec
(On screen: my prompt to Claude Code, then Claude Code working, then the test passing on the first run.)

Part three is the green step, where Claude Code builds only what the test needs.

I asked Claude Code to build the calculator page so the test passes, to match the style of my other calculators, and to write nothing extra.

I also told Claude Code to run the Kane CLI test itself and keep fixing the code until the test passes, without ever editing the test.

Claude Code built the page, ran Kane CLI on its own, and the test passed on the first run.

## Part 4 · about 25 sec
(On screen: the evidence showing twelve thousand and twenty-four typed and five hundred dollars read back, then my own run passing.)

In part four, I check the green result myself.

The Kane CLI evidence shows Kane CLI typing twelve thousand and twenty-four, and reading back five hundred dollars.

Then I ran the same Kane CLI test in my own terminal, and it passed again.

## Part 5 · about 52 sec
(On screen: the zero-months test, then the run with one passed and two failed, then the evidence showing $333.33 instead of $333.34.)

Part five goes back to red, because I added two new requirements.

The first new Kane CLI test says that zero months must show an error that reads, enter at least one month.

The second new Kane CLI test is about rounding, because one thousand dollars over three months should show three hundred thirty-three dollars and thirty-four cents, so the goal is always reached.

I ran all three tests together with one kane-cli testrun command, and the first test passed while the two new tests failed.

The Kane CLI evidence shows the calculator page giving three hundred thirty-three dollars and thirty-three cents instead of thirty-four, so the code really is missing the round-up.

That second red step is on purpose, and it leaves me with two clear requirements to build.

## Part 6 · about 42 sec
(On screen: my prompt, then the code with the zero-months error and Math.ceil, then all three passing, then the evidence for $333.34 and the error message.)

Part six is green again.

I gave Claude Code the two failing tests and asked it to make them pass without breaking the first test, by rounding up to the next cent.

Claude Code added the error message for zero months and used Math dot ceil to round the monthly amount up.

Claude Code then ran all three Kane CLI tests, and all three passed.

In the Kane CLI evidence, the rounding test now shows three hundred thirty-three dollars and thirty-four cents, and the zero-months test shows the error message.

## Part 7 · about 34 sec
(On screen: my cleanup prompt, then monthlySavings in lib.js, then still three of three passed.)

Part seven is the refactor step, with the tests as a safety net.

With every test green, I asked Claude Code to clean up the code without changing what the calculator does.

Claude Code moved the savings math into one small function called monthly savings, in the shared library file.

Claude Code then ran all three Kane CLI tests again, and all three still passed, so the cleanup didn't break anything.

## Part 8 · about 31 sec
(On screen: my own run with three passed, then the export to Playwright code.)

Part eight locks the feature in.

I ran the whole suite myself with one testrun command, and all three Kane CLI tests passed.

The three test.md files now live in my repo, so they run again on every future change to the calculator.

If my team wants code, kane-cli testmd export turns any of these Kane CLI tests into Playwright code.

## Close · about 45 sec
(On screen: "Done when the test says it's done", the two tools, "Works for web apps and mobile apps", then the npm install command.)

With test driven development, a feature is done when the test says it's done, not when the AI says it's done.

Each Kane CLI test in this video was a few lines of natural language, and Claude Code ran those tests itself, read the failures, and fixed its own code.

The same loop works for web apps and mobile apps, because Kane CLI runs natural language tests on both.

To try this loop, install Kane CLI with npm and write your first test before your next feature, and you'll find the commands from this video in the description.
