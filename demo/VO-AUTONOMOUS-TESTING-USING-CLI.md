# VO: Autonomous Testing using CLI

Target: 6 to 7 min. Face first, screen later. Tool: Kane CLI 0.10.0. App: Golden Oak Bank + PRD-bank-savings.md, then a Claude Code coupon demo on ShopKart.
Read each block as one take. Leave a 2 second pause between blocks.

---

## Intro (face full screen)

In autonomous testing, an agent learns the app, designs the tests, runs them, and reports what's proven, without anyone writing each step.

In this video, I show three ways to do autonomous testing from the terminal with Kane CLI.

The first is an exploration agent that maps an app on its own, the second is the assurance loop that turns requirements into tests, and the third is a coding agent that tests its own feature before handing it to me.

I'll also show the points where a person still makes the decision, because autonomous testing still needs someone to approve what matters.

## Exploration maps the app first

Kane CLI exploration starts with the kane-cli explore command, where I pick the project, give it the app's URL, and start a run.

The Kane CLI exploration agent moves through the app on its own, finds flows like sign up, account opening and the calculators, and flags anything that breaks or behaves unexpectedly.

The kane-cli explore view command shows the map as it grows, where each node is a screen and each line is a way to get from one screen to another.

Exploration helps most on an app with thin test coverage, because you learn which flows exist and which ones are already broken before anyone writes a test.

## The assurance loop has five stages

What the exploration agent finds goes into the Kane CLI assurance loop, next to your specs and user stories.

In the first stage, called ingest, kane-cli context ingest reads the requirements document, which here is the PRD for the bank's savings accounts.

In the second stage, Kane CLI extracts each requirement as a promise the product makes and tracks which line of the document it came from.

Before Kane CLI writes any test, I review each extracted requirement and approve, edit or reject it.

In the third stage, kane-cli design tests writes acceptance criteria, scenarios, and one natural language test for each scenario, along with the variables each test needs.

In the fourth stage, Kane CLI runs the designed tests on web or mobile, recording every step as evidence.

In the fifth stage, kane-cli cover reports how many promises are proven, lists the gaps instead of averaging them away, and gives a ship or no ship answer.

## Tests should come from the requirement

A test designed from the requirement checks what the feature is supposed to do, while a test written from the code checks what the code already does.

That difference matters most when an AI wrote the code, because when one agent writes both the feature and its tests, the tests tend to agree with the bug.

## Reconcile keeps tests in step with the requirements

When the PRD changes, kane-cli maintain reconcile with the plan flag previews which tests have drifted, without editing anything.

Without the plan flag, kane-cli maintain reconcile proposes each change and waits for you to approve, reject or defer it, and nothing is saved without your verdict.

## A coding agent tests its own work

The third kind of autonomous testing is a coding agent that checks its own work on web and mobile before handing it off.

I installed the Kane CLI skill into Claude Code, so Claude Code knows how to call Kane CLI.

Then I asked Claude Code to add a coupon field to the checkout page and verify the feature with Kane CLI.

Claude Code builds the coupon feature and calls Kane CLI in agent mode, which prints the run as NDJSON, one JSON object per line, with the result on the last line.

The first Kane CLI run fails, because the discount is applied but the order total never updates.

Claude Code reads the Kane CLI result, opens the screenshot from the failing step, fixes the total calculation, and runs Kane CLI again.

The second Kane CLI run passes, and Claude Code adds the evidence link to the pull request.

The reviewer sees a recording of the coupon working, instead of relying on the agent's own report.

Claude Code only needs the Kane CLI exit code and the last line of output, where zero means passed and one means failed, so any agent or script can react without reading a page of text.

## Sub-agents split the checks

For bigger changes, Claude Code splits the checks across sub-agents, so one runs the web test, one runs the Android emulator test and one runs the iOS simulator test, each with its own Kane CLI run.

The results from every sub-agent come back together in one report.

## A person still makes the decisions

Kane CLI explores, designs, runs and reports on its own, but you approve the requirements it extracts, you approve the reconcile changes, and you decide whether to ship.

## Close (face full screen)

With Kane CLI, exploration learns the app, the assurance loop turns requirements into tests and a ship decision, and a coding agent checks its own work with evidence before you review it.

To try Kane CLI, install it with npm, and if you use a coding agent, point it at the Kane CLI agents.md file so the agent can run the checks for you.
