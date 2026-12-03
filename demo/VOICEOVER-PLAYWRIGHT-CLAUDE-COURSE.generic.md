# Script: Playwright + Claude Code Full Course 2026 (general voiceover)

A general voiceover you can record before seeing the footage. No line names an exact result, number or button, so it still fits if a run fails, takes longer, or Claude does something different.
It follows the module order in `SHOOT-GUIDE-PLAYWRIGHT-CLAUDE-COURSE.md`. Each module has a main part about Playwright and a short Kane CLI part at the end.
Module 6 has two short endings. Read the one that matches what the healer did.
The live narration version, with a line for each step, is in `VOICEOVER-PLAYWRIGHT-CLAUDE-COURSE.md`.

---

## Intro

In this course I'll show you how to write, run, debug and fix Playwright tests with Claude Code doing most of the typing. We'll use the three Playwright agents, which are the planner, the generator and the healer, and we'll also cover UI mode, the trace viewer, visual testing, API testing and running everything in CI.

I'll be honest about where the AI saves you time and where you still need to check its work. At the end of each module I'll also take a minute to show how Kane CLI handles the same job, so you can see a different way of doing it. The app we're testing is a demo bank app in my repo, with an account sign-up flow and a savings calculator.

---

## Module 0: Setup

To start, we need Playwright and a browser for it to drive. Playwright downloads its own browsers, and for this course I'm keeping it to Chromium so things stay simple.

Then I open Claude Code in the repo and ask it to set up a separate config for the course, with its own test folder and the address of my local app. I'm also asking it to leave the rest of the repo alone, which is a good habit whenever an agent works in a real codebase.

Two settings in this config matter later when we debug. A trace gets recorded when a test fails and retries, and a screenshot is saved whenever a test fails, so when something breaks you have a full record of what happened, and when tests pass none of this slows you down.

### Kane CLI

Setting up Kane CLI is one install and a login. It uses the Chrome you already have, so there's no browser download and no config file to write.

---

## Module 1: Your first test from plain English

For the first test I describe the flow in plain English and let Claude write the Playwright code. I'm asking it to use role and label locators, which find elements the way a user sees them, by what they are and what they say, so they break less often than CSS selectors.

While Claude works, it's worth remembering that a good test has three parts: you get to the right page, you do the steps, and then you check the result. The check, which is the assertion, is the part that actually catches bugs, so it's the part I always read first.

Once the test is written, Claude runs it in headed mode so we can watch the browser go through each step. Take a look at the locators in the code, because they depend on the exact text on the page, and in a later module we're going to change that text and see what happens.

### Kane CLI

Here's the same flow written as a Kane test. It's a plain markdown file with steps in normal English and no locators at all, and when I run it, Kane reads each step and finds the elements on the live page by itself.

---

## Module 2: The planner agent

Playwright ships three agents for Claude Code, and this command adds them to the project. The planner explores your app and writes a test plan, the generator turns that plan into code, and the healer fixes tests that fail.

The planner works best when you give it requirements, so I'm pointing it at the product requirements for the sign-up flow. It opens a real browser, clicks through the page, and decides which scenarios are worth testing, including negative ones like empty fields and wrong formats, which is where a lot of real bugs show up.

When the plan is ready, read it the way you'd read a plan from a new team member. Check that it covers what the requirements ask for, because the plan doesn't link each scenario back to a specific requirement, so if your team needs that traceability you'll have to map it yourself.

### Kane CLI

Kane can start from the same requirements document. It reads it, pulls out the use cases and acceptance criteria for me to review, and then designs test cases where each one stays linked to the requirement it covers.

---

## Module 3: The generator agent

Now the generator turns the plan into test code. It actually performs each step in the browser before it writes the code for it, so the locators come from the real page and the tests usually work on the first run.

After it's done, I always open the file and read the assertions, because a green test only tells you the assertion was true. If an assertion only checks that something is visible, it won't notice when the text or the number inside it is wrong. Treat a test written by AI as a first draft, and make the assertions check the values that matter before you trust it.

### Kane CLI

Kane can also generate tests from a short description of what a page should do. It turns that description into separate test cases in plain English, so a product manager or a manual tester can review what's being checked without reading code.

---

## Module 4: Run, debug and report

Debugging is where Playwright is strongest. UI mode lets you run a test, watch it, and then click on any step to see the page exactly as it was at that moment, along with the DOM, the console and the network calls.

The HTML report gives you a result for every test, and each failure comes with a trace. In the trace viewer you can step through every action and see snapshots from before and after it, so when a test fails in CI you can download the trace and debug it on your laptop as if you'd been there.

Claude can read traces too, so I ask it to run the tests with tracing on and explain any failure in a short paragraph. That kind of summary is handy in a pull request, but if it changes any code, check the fix before you accept it.

### Kane CLI

Every Kane run ends with an evidence report, which has a screenshot for each step plus the console and network logs. It also gives you a share link. I'd still use the trace viewer to debug, and the share link is for people who don't have Playwright installed, like a product manager, a reviewer or a client.

---

## Module 5: The UI changes, and the healer steps in

In this module the design changes, and some button labels on the page get renamed. Nothing changes for a real user, because the flow works exactly the same way, but tests that look for the old labels start to fail. This is test maintenance, and in a busy team it happens all the time.

The healer agent is built for this. It runs the failing test, reads the error, looks at the page as it is now, and updates the test so it matches. When it's done, look at the diff, because every fix like this is a code change that someone has to review and merge, and on a fast-moving UI those changes add up.

### Kane CLI

Now I run the Kane test from the first module without editing it. Kane tests describe what the user wants to do, so when a label changes, Kane finds the matching element on the page during the run. That's auto-healing, and it happens without a code change or a diff to review.

---

## Module 6: A real bug, and the healer trap

This time the app itself is broken, so a correct test fails because it found a real bug. That's exactly what a test is for, but it raises the question every failing test raises, which is whether the app is wrong or the test is wrong.

I'm going to ask the healer to fix this failing test, because I want to show you a trap. The healer's job is to make tests pass, and unless it works out that the app is at fault, it might change the test instead of reporting the bug.

**If the healer reports an app bug:** Here the healer recognised that the app is wrong and left the test alone, which is the right call, but it's still worth checking its reasoning every time.

**If the healer changes or skips the test:** Here the healer changed the test so it passes, which means the suite is green and the bug is still in the app. This is the most important lesson in the course: always read the healer's diff before you merge it.

### Kane CLI

When a Kane test fails, it runs a root cause analysis and tags the failure either as an application issue or as a problem with the test. That label tells you whether to fix the app or the test, which saves time in triage and makes it less likely that someone edits a correct test just to make it pass.

---

## Module 7: Visual testing

Some bugs only show up visually. A button can still be in the page code and still be clickable while its text is the same colour as the background, and a functional test that only checks the element exists will pass right through that.

Playwright handles this with screenshot comparison. The first run saves a baseline image, and every run after that compares the page against it pixel by pixel, so when something changes the report shows you the expected image, the actual image and the difference between them. It works well, and the cost is keeping those baselines up to date, because every intended design change means updating them.

### Kane CLI

Kane takes a different approach. The test says what the user should be able to see, for example that a button is clearly visible with readable text, and Kane looks at the screen and judges that the way a person would, without a baseline image. Kane only checks visibility when a step asks for it, though, so the visual check has to be written into the test.

---

## Module 8: API testing

Playwright can test APIs too. I ask Claude to read the API routes in the repo first and then write the tests, which is a good habit because the assertions then match the real responses instead of guessed field names.

Playwright's request fixture sends HTTP calls without opening a browser, and you can also combine both in one test, doing something in the UI and then calling the API to check that the data was really saved. Having UI and API checks in the same test is one of Playwright's strengths.

### Kane CLI

Kane doesn't have a request fixture, but it can read the network traffic while it runs through the UI, so you can ask it to check that a request returned a successful status. For pure API testing, Playwright is the better tool, and Kane's network check is useful when you're already testing the UI.

---

## Module 9: Running it in CI

The last step is running everything on every pull request. I ask Claude for a GitHub Actions workflow that installs the dependencies and the browser, starts the app, runs the tests, and uploads the HTML report so you can download the traces when something fails. If any test fails, the check on the pull request fails too.

### Kane CLI

Kane runs a whole suite of test files in one command, and in CI it returns an exit code, so a failing test fails the build the same way. Each test also comes with evidence and a share link you can add to the pull request. You can even export a Kane test as Playwright code, so a test written in plain English can move into a Playwright suite when you need it there.

---

## Wrap-up (face cam)

Playwright with Claude Code saves a lot of time. The planner turns requirements into a test plan, the generator writes tests from real interactions with the page, and the healer fixes tests when the UI changes, while UI mode and the trace viewer are still some of the best debugging tools around.

There are a few things to keep an eye on. Read the assertions, because a test written by AI is a first draft. Review every diff from the healer, because it can turn a real bug into a passing test. And if you use screenshot comparison, plan time for keeping the baselines current.

Kane CLI helps most with the maintenance side, since its tests are in plain English, it heals itself when labels change, it tells you whether a failure is an app bug or a test problem, and it can check what the user sees without a baseline. You can use whichever fits your team, or use both together.

Thanks for watching, and the links are in the description.
