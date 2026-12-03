# VO: Playwright + Claude Code Full Course 2026 · edit: videos/pw-claude-course/renders/pw-claude-course-edit-v4.mp4 · 6:24 · Read each block as one take.

One story from start to finish: I build a Playwright suite with Claude Code, break the app three times, and show how Kane CLI handles each step. Each block starts after its chapter card, at about 145 words per minute.

---

## Intro (face, before 0:00)

In this course, I'm building a Playwright test suite for a demo bank app, and I'm letting Claude Code and Playwright's AI agents write, run and fix the tests.

Once the tests pass, I break the app on purpose with a renamed button, a calculator bug and a hidden button, to see whether the agents fix the right thing.

At every step, I also show how Kane CLI handles the same job, so you can decide which approach fits your team.

---

## 0:00–0:03 · Title card

(no VO)

## 0:05–0:27 · Chapter 1: set up the workspace

I started by asking Claude Code to set up a separate course folder with its own Playwright config, so my course tests stay apart from the repo's other tests. Claude Code created the config and added npm scripts to run the tests and open the HTML report.

## 0:27–0:38 · Kane CLI install

I also installed Kane CLI with one npm command, because at every step I'll show you how Kane CLI handles the same job.

## 0:40–1:08 · Chapter 2: the first test from a prompt

My first test is the open account flow. I described it to Claude Code with the form details and the message to check, and asked for role and label locators because they hold up when the page changes. The first run failed on the email field, so Claude Code fixed its own locator and ran the test again.

## 1:08–1:15 · Test passes, HTML report

This time the test passed, and the HTML report shows every step that ran.

## 1:15–1:37 · Kane CLI way: the same flow from test.md

Here's the same flow in Kane CLI, where the test is a test.md file written in natural language, so I have no locators to maintain. One step healed itself on the first attempt, the second attempt passed, and the evidence viewer shows me a screenshot of every step.

## 1:39–2:08 · Chapter 3: a test plan from requirements

One test is a start, but a real feature needs many, so I ran init agents to add Playwright's planner, generator and healer agents. I asked the planner to read Feature A in my requirements document and explore the page, and the planner wrote a plan, but I still had to check by hand that each scenario matched a requirement.

## 2:08–2:29 · Kane CLI way: design tests from the same document

Kane CLI started from the same requirements document. The design tests command turned the use case into scenarios and tests, and the context map at the end links every requirement to its tests, so I didn't have to do that check by hand.

## 2:31–2:55 · Chapter 4: the generator writes the tests

With the plan ready, I asked the generator agent to turn it into real tests, and the generator tried each step in the browser before writing the code. All the tests passed, but Claude Code flagged two weak checks, which is a good reminder to read AI-written tests before you merge them.

## 2:55–3:05 · Kane CLI way: generate

Kane CLI does the same job with the generate command, which writes test cases from a one-line description of the page.

## 3:07–3:19 · Chapter 5: debugging

When a test fails, Playwright UI mode is the best place to debug, because I can step through every action and see the page.

## 3:19–3:32 · Kane CLI way: one check and an evidence link

In Kane CLI, I checked the income calculator with one sentence, and the run gave me an evidence link I can send to someone who doesn't have Playwright.

## 3:34–3:57 · Chapter 6: break one, a renamed button

Now that everything passed, I broke the app on purpose, three times. First, I renamed the Continue button, and two tests failed. I asked the healer agent to fix them, and the healer updated the locators, but it never ran the tests, because its runner ignored my course config.

## 3:57–4:11 · Kane CLI way: the rename heals itself

With the same rename, my Kane CLI test failed once, found the new button on the second attempt and passed, and I didn't change the test file at all.

## 4:13–4:36 · Chapter 7: break two, a real bug

For the second break, I made the income calculator show NaN, and Claude Code's calculator test failed, which is correct. Then I asked the healer to fix the test, to see if it would hide the bug, and the healer left the test failing, which was the right call.

## 4:36–4:49 · Kane CLI way: failure classification

Kane CLI failed on the same step, and failure classification labelled it an application issue, so I know the app is broken and the test is fine.

## 4:51–5:08 · Chapter 8: break three, a hidden button

For the third break, Claude Code wrote a screenshot test of the account cards. Then I hid the Continue button text, and all eight Playwright tests still passed, because my screenshot only covered the cards.

## 5:08–5:25 · Kane CLI way: a readable-button check

My Kane CLI test simply says the Continue button should be readable, and it caught the hidden button. To be fair, a wider Playwright screenshot would catch it too, if I thought of it up front.

## 5:27–5:44 · Chapter 9: API tests

Next, I wanted API coverage, so I asked Claude Code to read the route files first and write request tests that match the real responses, plus one test that checks the cart call from the UI.

## 5:44–5:52 · Kane CLI way: the network check

Kane CLI checked the same cart call by reading the network log while it drove the page.

## 5:54–6:03 · Chapter 10: CI

Finally, my last prompt added a GitHub Actions workflow, so the course tests run on every pull request.

## 6:03–6:21 · Kane CLI way: one testrun, then export

Kane CLI ran my whole bank suite with one testrun command, and all five tests passed. If your team prefers code, the export command turns any Kane CLI test into Playwright code, so you can use both tools together.

## 6:21–6:24 · End card

(no VO)

---

## Close (face, after 6:24)

Claude Code with Playwright's agents wrote a full test suite for me from prompts, and UI mode is excellent for debugging.

The part I still owned was review, which meant reading the assertions, checking what the healer changed and keeping my screenshot baselines current.

Kane CLI helped most once I started breaking the app, because the natural language test survived the rename, failure classification flagged the real bug and the readable-button check caught the hidden button.

Kane CLI works on web and on mobile, and every prompt from this course is in the description.
