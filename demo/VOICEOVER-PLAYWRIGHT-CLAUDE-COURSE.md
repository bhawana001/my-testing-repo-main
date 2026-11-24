# Voiceover: Playwright + Claude Code Full Course 2026

Live narration. You speak while you record, so every block says what is on screen and what to say.
Blocks marked **WHILE IT RUNS** are filler lines for the waiting time (Claude thinking, tests running, Kane running).
Use them so there is no silence. If the run finishes early, stop and move on.

Follows the module order in [SHOOT-GUIDE-PLAYWRIGHT-CLAUDE-COURSE.md](SHOOT-GUIDE-PLAYWRIGHT-CLAUDE-COURSE.md).

---

## Intro (face cam or screen with the app open, ~1 min)

Hi, I'm Bhawana. This is a full course on Playwright with Claude Code.

By the end, you will know how to write, run, debug and fix Playwright tests with an AI agent doing most of the typing.
We will use the three Playwright agents: the planner, the generator and the healer.
We will also cover the trace viewer, UI mode, visual testing, API testing and CI.

I'll be honest about where the AI helps and where you still need to check its work.

At the end of each module, I'll take a minute to show how Kane CLI does the same job.
Kane CLI is a testing agent from TestMu AI. The course is about Playwright, so those parts stay short.

The app we are testing is Golden Oak Bank. It's a demo bank app in my repo, with an open account flow and a savings calculator.

---

## Module 0: Setup

**ON SCREEN:** terminal, `npx playwright --version`

First, the setup. I'm on Playwright 1.61.1. Check your version with `npx playwright --version`.

**ON SCREEN:** `npx playwright install chromium`

Playwright needs its own browser. This installs Chromium. We will run everything on Chromium to keep it simple.

**WHILE IT RUNS:** This download happens once per machine. In CI, it happens on every run, so we'll cache it later.

**ON SCREEN:** `claude`, then paste Prompt 0.1

Now I open Claude Code in the repo and ask it to set up a workspace for the course.
I want a separate Playwright config, a test folder, a base URL pointing at my local app on port 4321, and two npm scripts.
I also tell it not to touch anything else in the repo.

**WHILE CLAUDE WORKS:** Two settings here matter for debugging later. Trace on first retry records a full trace when a test fails and retries. Screenshot only on failure saves an image of the page when a test fails. Both cost nothing when tests pass.

**ON SCREEN:** the generated `course/playwright.config.js`

Here is the config. testDir is course/tests. baseURL is localhost 4321, so in tests I can write short paths like /bank-clone-app. The reporter gives us a list in the terminal and an HTML report.

### Kane CLI way

**ON SCREEN:** `npm install -g @testmuai/kane-cli` and `kane-cli login`

For Kane, setup is one install and one login. There is no config file and no browser to install. It uses Chrome on your machine.

---

## Module 1: First test from plain English

**ON SCREEN:** paste Prompt 1.1

Let's write the first test. I describe the flow in plain English.
Open the account page, choose High-Yield Savings, fill the form, deposit 500, accept the terms, submit, and check the confirmation message.
I also ask for getByRole and getByLabel locators. These find elements the way a user sees them, by role and label, so they break less than CSS selectors.

**WHILE CLAUDE WORKS:** Claude is reading the page and the code to pick locators. A good test has three parts. Arrange, where you get to the right page. Act, where you do the steps. Assert, where you check the result. The assertion is the part that actually catches bugs.

**ON SCREEN:** test runs headed, browser fills the form

It runs the test in headed mode, so we can watch the browser. It picks High-Yield, fills the form, deposits 500 and submits.

**ON SCREEN:** green result

Passed.

**ON SCREEN:** zoom on `getByRole('button', { name: 'Continue →' })`

Look at this line. The test finds the Continue button by its exact name. Remember this line. In Module 5 we will rename this button, and this locator will break.

### Kane CLI way

**ON SCREEN:** `cat open-account_test.md`

Here is the same flow as a Kane test. It's a markdown file in plain English. There are no locators in it.

**ON SCREEN:** `kane-cli testmd run open-account_test.md`

I run it with testmd run. Kane reads each step and finds the elements on the live page by itself.

**WHILE IT RUNS:** Each step has its own check at the end. Kane takes a screenshot at every step, and those go into an evidence report we'll open in Module 4.

**ON SCREEN:** PASSED

Same flow, same result. Passed.

---

## Module 2: The planner agent

**ON SCREEN:** `npx playwright init-agents --loop=claude`

Playwright ships three agents for Claude Code. This command installs them.

**ON SCREEN:** `.claude/agents/` with three files, open each one for a few seconds

They land in .claude/agents. The planner explores your app and writes a test plan. The generator turns the plan into test code. The healer fixes tests that fail. Each one is a prompt file with the Playwright tools it is allowed to use.

**ON SCREEN:** `PRD-bank-savings.md`, scroll to Feature A

The planner works best with requirements. This is the product requirements document for the bank. Feature A is the open account flow, with four acceptance criteria, AC-A1 to AC-A4.

**ON SCREEN:** paste Prompt 2.1

I ask the planner to read Feature A, explore the page, and write a plan with positive and negative scenarios.

**WHILE IT RUNS:** The planner opens a real browser and clicks through the page. It looks at what is on screen, then decides which scenarios are worth testing. Negative scenarios matter here. Users type wrong things far more often than test suites do: empty fields, wrong formats, a deposit below the minimum.

**ON SCREEN:** scroll `course/specs/open-account-plan.md`

Here is the plan. It has a happy path, form validation cases and edge cases. Each scenario has steps and an expected result.

This is a good plan. One thing to check yourself: the plan doesn't link each scenario back to AC-A1 through AC-A4. If your team needs requirement traceability, you have to map that by hand.

### Kane CLI way

**ON SCREEN:** `kane-cli context ingest PRD-bank-savings.md`

Kane can start from the same PRD. First I ingest it.

**ON SCREEN:** `kane-cli context extract`

Then I extract. Kane pulls out the use cases and the acceptance criteria and asks me to review them.

**ON SCREEN:** `kane-cli design tests`

Then design tests. Kane writes test cases for each acceptance criterion. Each test stays linked to the criterion it covers, so you can see coverage per requirement.

---

## Module 3: The generator agent

**ON SCREEN:** paste Prompt 3.1

Now the generator. I give it the plan and ask for the happy path and the AC-A1 to AC-A4 checks.

**WHILE IT RUNS:** The generator does each step in the browser before it writes the code for it. So the locators come from the real page, not from a guess. That is why generated tests usually pass on the first run.

**ON SCREEN:** tests run, green

The tests run, and they pass.

**ON SCREEN:** open `open-account-plan.spec.js`, zoom on a weak assertion such as only `toBeVisible`

Now an important habit. Open the file and read the assertions.
This one only checks that an element is visible. It doesn't check the text or the value. If the app showed the wrong amount here, this test would still pass.
A test written by AI is a first draft. Read what each assertion checks before you trust a green run.

**ON SCREEN (optional):** ask Claude to make the assertion check the actual text, rerun

I'll ask Claude to check the actual value instead. Now the test would fail if the amount was wrong.

### Kane CLI way

**ON SCREEN:** `kane-cli generate "Open account page shows three savings products, ..."`

Kane can also generate tests from a description. I describe what the page should do in one line.

**WHILE IT RUNS:** It turns that into separate test cases. When I save them, they become test files I can run straight away.

**ON SCREEN:** generated cases

Here are the cases. Each one is plain English, so a PM or a manual tester can review the assertions too.

---

## Module 4: Run, debug and report

**ON SCREEN:** `npx playwright test -c course/playwright.config.js --ui`

This is where Playwright is at its best. UI mode.

**ON SCREEN:** click through steps in UI mode

On the left are the tests. I can run one and watch it. Then I click any step and see the page exactly as it was at that moment. This is called time travel debugging. You can see the DOM, the console and the network for each step.

**ON SCREEN:** `--trace on`, then `npx playwright show-report course/playwright-report`

Next, the HTML report. I run with trace on, then open the report.

**ON SCREEN:** open a test, open the trace viewer

Every test has a trace. The trace viewer shows every action, a DOM snapshot before and after, the network calls and the console logs. When a test fails in CI, you download this trace and debug it on your laptop as if you were there.

**ON SCREEN:** paste Prompt 4.1

Claude can read traces too. I ask it to run the tests with tracing on, and if anything fails, explain why and fix it.

**WHILE IT RUNS:** A short explanation of a failure is very useful in a pull request. Your reviewer reads one paragraph instead of opening a trace file.

**ON SCREEN:** Claude's result

(If all pass) Everything passed, so there was nothing to fix. We will get real failures in the next two modules.
(If something failed) Here is the cause it found, and here is the fix. Check the fix before you accept it.

### Kane CLI way

**ON SCREEN:** end of any Kane run, press `y` for View evidence

At the end of every Kane run you can open the evidence. Every step has a screenshot, the console and the network calls.

**ON SCREEN:** copy the share link, open it in a private window

And there's a share link that opens without a login. I'd still use the trace viewer for debugging. The share link is for people who don't have Playwright installed: a PM, a reviewer or a client.

---

## Module 5: The UI changes, and the healer fixes it

**ON SCREEN:** the open account page with the new button names

The design team renamed two buttons. Continue is now Next step. Open account is now Submit application. The flow works the same for a user.

**ON SCREEN:** `npm run course:test`, failure

I run the suite. It fails. The locator looks for a button named Continue, and that button doesn't exist anymore.
This is a test maintenance problem. The app works, and the test broke.

**ON SCREEN:** paste Prompt 5.1

This is the healer's job. I ask it to find out why the tests fail, fix them and show me the diff.

**WHILE IT RUNS:** The healer runs the failing test, reads the error, opens the page and looks at what is there now. Then it updates the locator and runs the test again until it passes.

**ON SCREEN:** green, then `git diff`

All green. Here's the diff. The locator changed from Continue to Next step, and the other one from Open account to Submit application.

The healer did its job. Keep the cost in mind though. Every UI change means an agent run, tokens and a code diff that someone has to review and merge.

### Kane CLI way

**ON SCREEN:** `kane-cli testmd run open-account_test.md`

Now the Kane test. I haven't touched this file. I run it as it is.

**WHILE IT RUNS:** The test file says click Continue. On the page, that button is now called Next step. Kane looks at the page and finds the button that moves the form to the next step. This is auto-healing at run time, without a code change.

**ON SCREEN:** PASSED, then `git diff .testmuai/tests/` with no output

Passed. And git diff on the test folder is empty. No locator update and nothing to review.

---

## Module 6: A real bug, and the healer trap

**ON SCREEN:** the calculator page showing `$NaN`

Now the opposite case. This time the app is broken. On the savings calculator, gross income shows NaN instead of a dollar amount.

**ON SCREEN:** paste Prompt 6.1, test fails

I ask Claude for a test that sets annual income to 85,000 and checks gross income shows $85,000.00. It fails. Expected 85,000 dollars, received NaN.
This test is correct. It found a real bug.

**ON SCREEN:** paste Prompt 6.2

Here's a trap I want to show you. I ask the healer to fix the failing test.

**WHILE IT RUNS:** The healer's job is to make failing tests pass. It doesn't know if the test is wrong or the app is wrong unless it figures that out. Let's see which way it goes.

**ON SCREEN:** the healer's result. Use the line that matches what happened.

(If it says the app is wrong) It says the test is fine and the app has a bug. It didn't change the assertion. That's the right call.

(If it changes the assertion to accept NaN) Look at this diff. It changed the expected value so the test passes with NaN. The test is green now and the bug is still there. That's a false pass. This is the most important lesson in this course: always read the healer's diff before you merge it.

(If it marks the test as skipped or fixme) It skipped the test. The suite is green, and nobody is testing the calculator anymore. Read the diff.

### Kane CLI way

**ON SCREEN:** `kane-cli testmd run gross-income_test.md`

Same bug, Kane test.

**WHILE IT RUNS:** When a Kane test fails, it runs a root cause analysis. It decides whether the app is broken or the test is out of date.

**ON SCREEN:** evidence, Issues tab, RCA with "Application issue"

Failed, and the root cause analysis tags it as an application issue. It points to the step where gross income showed NaN.
That classification is useful in triage. It tells you to fix the app, so nobody edits the test to make it pass.

---

## Module 7: Visual testing

**ON SCREEN:** paste Prompt 7.1

Next, visual testing. I ask Claude for a test that takes a screenshot of the account card section with toHaveScreenshot.

**WHILE IT RUNS:** The first run has no baseline image, so we create one with update snapshots. After that, every run compares the page against the baseline, pixel by pixel.

**ON SCREEN:** baseline created, normal run green

Baseline saved. The normal run passes.

**ON SCREEN:** the page with the visual bug (button text same colour as the background)

Now a visual bug. The Continue button text is the same colour as its background. A user can't read it. But the button is still in the DOM and still clickable.

**ON SCREEN:** `npm run course:test`

I run the suite.

**ON SCREEN:** `open-account.spec.js` PASS, `visual.spec.js` FAIL

Two results here. The functional test passes, because it only checks that the button exists. That's a false pass for the user.
The visual test fails.

**ON SCREEN:** HTML report, expected / actual / diff, zoom on the diff

The report shows the expected image, the actual image and the diff. The diff marks the button area in red.

Playwright caught it, because I had a baseline. The cost is upkeep. Every intended design change means you update the baselines, and baselines can differ between operating systems and screen sizes.

### Kane CLI way

**ON SCREEN:** `kane-cli testmd run visible-continue_test.md --assertion-mode visual`

Kane does this differently. This test says the Continue button should be clearly visible with readable text. I run it in visual assertion mode.

**WHILE IT RUNS:** There's no baseline image here. Kane looks at the screen and checks the assertion the way a person would.

**ON SCREEN:** FAILED, "Continue button text is not visible after account selection"

Failed. Continue button text is not visible after account selection.
Kane caught it because the test asked about visibility. The plain open account test still passes with this bug on. So write the visual check as a step in your test.

---

## Module 8: API testing

**ON SCREEN:** paste Prompt 8.1

Playwright tests APIs too. I ask Claude for API tests against the shop API in this repo, and I tell it to read the route files first.

**WHILE IT RUNS:** Reading the routes first is a good habit. The assertions then match the real response shape, so there are fewer guessed field names.

**ON SCREEN:** `api.spec.js`, then the UI + API test

The request fixture sends HTTP calls without a browser. Products returns 200 and a list. Health returns 200.
And here's the strong part. One test adds a product to the cart in the UI, then calls the cart API to check the same item is saved. UI and API in one test.

**ON SCREEN:** green

All pass.

### Kane CLI way

**ON SCREEN:** `kane-cli run "Go to ... add the first product to the cart, and check the network ..."`

Kane doesn't have a request fixture. What it does is read network traffic while it runs the UI. Here I add a product and ask it to check the cart request returned a success status.

**WHILE IT RUNS:** I added one detail to the objective. A redirect that ends in a 2xx counts as success. Without that, a normal redirect could fail the check.

**ON SCREEN:** PASSED

Passed. For pure API testing, Playwright's request fixture is the better tool. Kane's network check is useful when you're already testing the UI.

---

## Module 9: CI with GitHub Actions

**ON SCREEN:** paste Prompt 9.1

Last step, CI. I ask Claude for a GitHub Actions workflow that runs on every pull request.

**WHILE IT RUNS:** In CI, the flow is the same as on your laptop. Install dependencies, install the browser, start the app, run the tests. The HTML report is uploaded as an artifact, so you can download the trace when something fails.

**ON SCREEN:** `.github/workflows/course-playwright.yml`

Here's the workflow. It triggers on pull requests, starts the app on 4321, runs the course tests and uploads the report. If a test fails, the check fails and the PR shows red.

### Kane CLI way

**ON SCREEN:** `kane-cli testrun run gross-income_test.md hysa-apy_test.md ...`

For a regression run, Kane runs several test files with testrun. I pass five bank tests.

**WHILE IT RUNS:** In CI you'd add the agent and headless flags. The exit code fails the build, the same way Playwright does. Each test also gets an evidence link you can paste in the PR. The tests run one after another here.

**ON SCREEN:** summary table

Here's the summary, with pass and fail per test.

**ON SCREEN:** `kane-cli testmd export open-account_test.md --language javascript`

One more thing. You can export a Kane test as Playwright JavaScript code. So you can write a test in plain English, and take it into a Playwright suite when you need to.

---

## Wrap-up (face cam, ~1.5 min)

That's the course.

Playwright with Claude Code saves a lot of time. The planner turns requirements into a test plan. The generator writes tests from real page interactions. The healer fixes broken locators. UI mode and the trace viewer are still the best debugging tools I've used.

Three things to watch. Read the assertions, because AI tests are a first draft. Review the healer's diff, because it can turn a real bug into a false pass. And plan for baseline upkeep if you do visual testing.

Kane CLI helps most with maintenance. The tests are plain English, they kept passing when the buttons were renamed, failures get tagged as app issue or test issue, visual checks don't need a baseline, and you get a share link for the evidence.

Use the one that fits your team. You can also use both.

Thanks for watching.
