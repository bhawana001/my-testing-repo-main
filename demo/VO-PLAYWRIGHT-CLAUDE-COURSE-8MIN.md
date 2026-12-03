# VO: Playwright + Claude Code Full Course 2026: Write, Run and Fix Tests with AI Agents

Target: 7 to 8 min. Face first, screen later (follows SHOOT-GUIDE-PLAYWRIGHT-CLAUDE-COURSE.md, compressed).
Read each block as one take. Leave a 2 second pause between blocks.

---

## Intro (face full screen)

In this course, Claude Code writes Playwright tests, runs them, and fixes them when they break.

I'm using a demo bank app that comes with a real requirements document, so every test in this course traces back to something the product is supposed to do.

The course starts with setup and a first test, then covers Playwright's three test agents, debugging, a UI change, a real bug, visual checks, API tests and CI.

I'll show where Claude Code does great work with Playwright and where you still need to read what it wrote. Near the end, I'll also show how Kane CLI handles the same jobs, so you can compare the two approaches.

## Setup takes two commands

Setting up Playwright takes two commands: one installs the Chromium browser, and the other opens Claude Code in your repo.

I asked Claude Code to create a separate Playwright config for this course that points at the local app, keeps an HTML report, and records a trace when a test retries.

The course config runs Chromium only, which keeps every test run fast.

## Claude Code writes the first test from a description

For the first test, I describe the open account flow to Claude Code the way I'd explain it to a teammate.

The prompt asks Claude Code to pick High-Yield Savings, fill the applicant form, deposit five hundred dollars, accept the terms, submit, and check the confirmation message.

Claude Code reads the page and picks role-based locators, so the Continue button is found by its role and its name, Continue.

Claude Code then runs the new test in a headed browser, and the open account test passes.

Keep an eye on the locator for the Continue button, because a UI change later in this course is going to break it.

## The planner agent turns requirements into a test plan

Playwright now ships three test agents, called the planner, the generator and the healer.

One command, init agents with the Claude loop, adds all three Playwright agents to your project.

The planner agent reads Feature A from the requirements document, opens the app, and writes a test plan with positive and negative scenarios.

The plan from the planner agent is good, but you still need to check it against the acceptance criteria yourself, because the plan doesn't say which requirement each scenario covers.

## The generator agent writes tests from the plan

The generator agent takes the test plan and writes the Playwright tests, checking each step in the browser before it writes the code.

Because the generator checks every step in the browser first, its tests usually pass on the first run.

When I open the generated file and read the assertions, one of them only checks that an element is visible on the page.

A visibility check like that would pass even if the amount on the screen were wrong, so treat every AI-written test as a first draft.

## Playwright's debugging tools are its biggest strength

Debugging is where Playwright is strongest.

Playwright's UI mode lets you step through a test and see the page at every action.

The Playwright trace viewer shows the DOM snapshot, the console and the network requests for each step of a test.

I asked Claude Code to run the suite with tracing on and explain any failure from the trace, and Claude Code reads the trace the same way you would.

## The healer agent fixes a test after a UI change

Now the product team renames the Continue button to Next step, and the open account test fails because its locator no longer matches any button.

I gave the failing test to the healer agent, which reads the page again, updates the locator to Next step, and turns the test green.

The diff from the healer agent shows a one-line change to the locator in the test file.

The healer agent did its job, but every UI change now means another agent run and another code change that someone has to review and merge.

## Read the healer's diff when the app has a real bug

The next change is a real bug, where the income calculator shows NaN instead of eighty-five thousand dollars.

The calculator test fails on that bug, which is exactly what the test should do.

Next, I ask the healer agent to fix the failing calculator test, to see whether it fixes the test or reports the broken app.

[Say what actually happened. Option A:] The healer agent said the calculator test is correct and the app is broken, which is the answer you want from a healer.

[Option B:] The healer agent changed the expected value so the calculator test passes, and the NaN bug is still in the app. That's the most important lesson in this course: a green test proves nothing until you've read the diff that made it green.

## Visual testing needs a baseline in Playwright

The calculator bug changed text on the page, so the next break is a visual one, where the Continue button text becomes the same color as the button.

The regular open account test still passes after the color change, because the button is still in the DOM.

The Playwright visual test fails, and the report shows the expected screenshot, the actual screenshot, and a diff image of what changed.

Visual testing in Playwright works well as long as you keep your baseline screenshots up to date, which means updating them after every intentional design change.

## Playwright tests the UI and the API together

Playwright can test APIs with its request fixture, and Claude Code read the route files first, so the assertions match the real response shape.

Claude Code then wrote one test that adds a product to the cart in the UI and checks the cart API in the same test, which is a big strength of Playwright.

## GitHub Actions runs the suite on every pull request

For CI, Claude Code added a GitHub Actions workflow that installs Chromium, starts the app, runs the course tests and uploads the HTML report on every pull request.

## Kane CLI handles the same jobs differently

Here is how Kane CLI handles the same jobs from this course.

The Kane CLI open account test is a markdown file written in natural language, with no locators in it.

After the button rename, I ran the Kane CLI test again with zero changes to the file, and the test passed.

On the calculator bug, Kane CLI used failure classification to label the failure as an application issue and pointed to the step where the value went wrong, so nobody is tempted to change the test.

For the visual bug, the Kane CLI test says the Continue button should be visible to the user, and Kane CLI checks the screen itself without a baseline image.

If your team wants code, Kane CLI can export any of its tests as Playwright code.

## Close (face full screen)

Claude Code with Playwright's planner, generator and healer agents saves a lot of test-writing time, and the trace viewer and UI mode are excellent debugging tools.

The part you still own is review, which means reading the assertions, reading every healer diff, and keeping your visual baselines current.

Kane CLI helps most once maintenance starts, with tests that keep running after UI changes, failure classification that separates app bugs from test bugs, and an evidence link anyone can open.

All the prompts from this course are in the description, so you can try them on your own app.
