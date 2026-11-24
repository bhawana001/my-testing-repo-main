# VO: Regression Testing from CLI

Target: 5 to 6 min. Face first, screen later. Tool: Kane CLI 0.10.0. App: Golden Oak Bank (bank-clone-app).
Read each block as one take. Leave a 2 second pause between blocks.

---

## Intro (face full screen)

A regression suite tells you before every release whether the features that worked yesterday still work today.

Many regression suites stop being useful because the tests break every time the UI changes, or because the suite runs so slowly that nobody runs it.

In this video, I build a regression suite for a demo bank app from my terminal with Kane CLI, run it, break the app twice, and put the suite in CI.

## Five tests saved as test.md files

The regression suite for the bank app has five tests, covering account opening, the savings APY, the income calculator, a multi-step form and a header link.

Each Kane CLI test is a test.md file, which is a markdown file in the repo with every step written in natural language.

Anyone on the team can read the open account test.md file and understand what it checks, without knowing a test framework.

## One command runs the whole suite

The kane-cli testrun run command, followed by the five test files, runs the whole regression suite.

These five tests have passed before, so Kane CLI replays their recorded steps, which keeps the suite fast.

Kane CLI only calls the AI during a replay when a page has changed enough to need it.

All five tests pass, and each one gets its own evidence link with a video, a step trace and the verdict.

## The first break is a UI change

The first break is a normal product change, where the team renames the Continue button to Next step and the Open account button to Submit application.

In a selector-based suite, a button rename like this fails the tests, and someone has to update every locator that pointed at the old names.

When I run the same Kane CLI command again, Kane CLI can't find a button called Continue, so it looks at the page and finds the button that does the same job.

The Kane CLI tests pass after the rename, and git diff on the tests folder is empty, because nothing in the test files changed.

## The second break is a real bug

The second break is a real bug, where the income calculator shows NaN instead of eighty-five thousand dollars.

When the suite runs again, four tests pass and the gross income test fails, which is exactly what a regression suite should report.

Kane CLI failure classification labels the gross income failure as an application issue, with the reasoning and the step where the value went wrong.

Failure classification matters because a team that can't tell app bugs from test bugs starts editing tests until they pass, and then the suite stops catching anything.

## Reconcile tests when a requirement changes

Sometimes the product changes on purpose, and a new requirement makes some tests out of date.

The kane-cli maintain reconcile command reads the new version of the requirement and proposes changes to the tests it affects.

Kane CLI saves no reconcile change until you approve, reject or defer it.

## Run the regression suite in CI

In a CI pipeline, Kane CLI runs with the headless and agent flags, reads credentials from pipeline secrets, and uses a timeout and a step cap so a stuck run can't hang the build.

Kane CLI exits with zero when the tests pass, one when a test fails, two on an authentication error and three on a timeout.

Because Kane CLI exits with a non-zero code on failure, the pull request check turns red on its own, and the CI log includes the evidence link.

The same Kane CLI setup works in GitHub Actions, GitLab CI, Jenkins and Bitbucket Pipelines, with only the secret syntax changing.

## QA findings become permanent regression tests

Your Playwright, Selenium or Cypress suite covers the baseline, and the QA team finds the edge cases that automation hasn't covered yet.

When QA finds that an expired coupon still applies a discount, the engineer writes that check as one Kane CLI test in natural language and commits it.

From that commit onward, the expired coupon test runs in CI on every pull request, so the bug QA found once can't come back.

## Run the suite in parallel and on the grid

When the regression suite grows, Kane CLI can run tests in parallel, with each run in its own Chrome and the batch finishing in the time of the slowest test.

Four parallel runs is a good starting point on a laptop, and bigger suites can go to the HyperExecute grid with the same tests, the same evidence and the same verdict.

The same regression approach covers mobile apps too, because Kane CLI runs Android emulator and iOS simulator tests with the same test.md format.

## Close (face full screen)

A regression suite has one job, which is to catch what broke without failing on changes that broke nothing.

Kane CLI tests survive UI changes without edits, label real bugs with failure classification, and run in your pipeline with an exit code and an evidence link.

Try Kane CLI on the flow that breaks most often, and the commands to install it are in the description.
