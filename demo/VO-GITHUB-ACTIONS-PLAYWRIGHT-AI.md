# VO: GitHub Actions + Playwright + AI, full CI/CD pipeline

Recording: ~/Downloads/"very raw platwright.mp4" (23:45 raw). Target edit: about 6 to 7 min.
Read each block as one take, with a 2 second pause between blocks. The edit will be cut to your voice.
The "Screen" line says which part of the raw recording each block covers. It's for the edit only, so don't read it.

Edit notes (not for reading):
- The red Kane CLI log and Test Manager replay at raw 8:20 to 12:20 are from the dry run that happened before the PR existed. They have the same commit name ("refactor: simplify gross income") and the same failure, so they move into block 8, after the PR goes red. Start from the job page, not the runs list (the list shows the ci/kane-dry-run branch).
- Cut the comments around raw 16:40 to 18:00 (@claude and @kane-cli that didn't reply).
- The "Setup: what you need" and full loop lines were recorded later, as a separate take. Place them right after the intro, before block 1, as a graphics checklist followed by the loop diagram.
- End on the "@claude should I merge?" comment and "Claude Code is working…" at raw 21:30 to 23:30.

---

## Intro (face full screen)

A CI/CD pipeline runs your tests automatically every time the code changes, so a bug gets caught before it reaches your users.

In this video, I build that pipeline for my own app with GitHub Actions, Playwright and AI.

Claude Code writes the pipeline, Playwright runs my coded tests, and Kane CLI runs my tests written in natural language.

By the end, every pull request runs all of these tests on its own, and I'll show you what happens when a bad change gets pushed.

---

## Setup: what you need
Screen: graphics checklist card (one item appears per line), with a short code chip for each command

Before we start, here's everything you need to set this up yourself.

First, your app needs to be in a GitHub repository, because GitHub Actions is what runs the pipeline.

Second, you need Playwright in your project, which you add with npm install, and then npx playwright install to download the browser.

Third, you need Kane CLI, which you install with npm install, global, at testmuai slash kane-cli, and then you log in once with kane-cli login.

Fourth, you need your TestMu AI username and access key, saved as two secrets in your GitHub repository, under Settings, Secrets and variables, Actions, so Kane CLI can log in when it runs on GitHub.

Fifth, you need Claude Code, which writes the workflow file for you in the dot github slash workflows folder.

I also use the GitHub CLI, so I can open pull requests from my terminal, but you can do that on the GitHub website too.

And if you want to tag Claude in your pull requests, install the Claude GitHub app on your repository and add your Anthropic API key as one more secret.

Once it's set up, this is how the full loop works.

I make a change and open a pull request.

GitHub Actions builds my app, starts it, and runs two jobs side by side, one for my Playwright tests and one for my Kane CLI checks.

If both jobs pass, the pull request is safe to merge, and the change can go out to my users.

If something fails, Playwright shows me what broke, and Kane CLI tells me why it broke, with an evidence link for every step.

I fix the code, or I ask Claude to fix it, push again, and the same checks run again until everything is green.

So every change goes through the same loop, and gets checked by both my Playwright tests and my Kane CLI checks before it reaches main.

That's the whole setup, so let's build it.

---

## 1. My Playwright tests, on my laptop
Screen: raw 0:00 to 1:15 (npm run course:test, HTML report, 10 passed)

This is Golden Oak Bank, a demo banking app I built, and these are my Playwright tests for it.

I ran them on my laptop, and the Playwright report shows all ten tests passed.

## 2. My Kane CLI test, on my laptop
Screen: raw 1:15 to 3:45 (kane-cli run in Chrome, then the evidence viewer, 100% passed)

I also have a Kane CLI test for the tax calculator, and it's just one sentence: enter eighty-five thousand as the annual income and check that the gross income shows eighty-five thousand dollars.

Kane CLI opened Chrome, typed the income, read the estimate, and passed.

The Kane CLI evidence viewer shows the run with every step, so I can see exactly what was checked.

The problem is that both of these only run when I remember to run them.

## 3. Claude Code writes the pipeline
Screen: raw 3:45 to 6:30 (Claude Code prompt, ci.yml)

So I asked Claude Code to write a GitHub Actions workflow that runs on every pull request to main.

I asked for two jobs side by side: one that runs my Playwright tests, and one that runs my Kane CLI checks.

Claude Code wrote the workflow file, and the Kane CLI steps in it are the same natural language checks I run on my laptop.

## 4. Claude Code catches a mistake in my prompt
Screen: raw 6:30 to 8:15 (Credentials note, "yes, run both kane checks locally", table with two passed)

When I pasted my prompt, some dollar signs got lost, so the login secrets would have been sent as plain words.

Claude Code noticed that, fixed it in the workflow, and told me what it changed.

Then I asked it to run both Kane CLI checks on my laptop first, and both passed before anything went to GitHub.

## 5. The pull request
Screen: raw 12:20 to 14:00 (git add, commit, push, gh pr create, PR #5)

I committed the workflow, pushed it, and opened a pull request straight from my terminal.

## 6. Both jobs run on GitHub
Screen: raw 14:00 to 16:40 (checks running, playwright job, kane-cli job log)

GitHub started both jobs right away, the Playwright job and the Kane CLI job.

In the Kane CLI job, you can see each step: it opened the calculator, entered eighty-five thousand, and checked the gross income, all on GitHub's machine.

A few minutes later, both checks passed, so this pull request is ready to merge.

## 7. A bad change turns CI red
Screen: raw 18:05 to 19:35 (page.js line 79, commit, push, PR checks red)

Now I want to show you why this pipeline matters, so I pushed a small change that looks like a harmless cleanup of the gross income code.

That change actually breaks the calculator, and I didn't open the app to check it.

The pipeline caught it on its own, and both checks turned red.

## 8. What each tool tells me
Screen: raw 19:35 to 21:05 (Playwright job and report: Expected $85,000, Received $NaN, 9 passed 1 failed), then the moved Kane CLI block from raw 9:20 to 12:20 (bug_title, application issue, Test Manager replay)

The Playwright job says one test failed: it expected eighty-five thousand dollars, but received dollar NaN.

The Playwright report shows the same thing with a screenshot, and that tells me something is wrong, but not why.

The Kane CLI job tells me more, because it marks this as an application issue, with the title tax calculator renders gross income as NaN.

It also explains the cause: the calculator isn't converting the income into a number, so the estimate shows NaN.

Kane CLI's evidence link opens the full run, so I can replay every step it took and see where the result went wrong.

## 9. Asking Claude on the pull request
Screen: raw 21:05 to 23:45 (@claude should I merge?, Claude Code is working…)

Finally, I can bring AI into the pull request itself, so I tagged Claude in a comment and asked whether I should merge.

Claude picked it up and started analyzing the pull request, with both failed checks right there for it to read.

---

## Close (face full screen)

So that's my pipeline: Claude Code wrote it, and on every pull request, GitHub Actions runs my Playwright tests and my Kane CLI checks.

The bad change never reached main, because the pipeline stopped it at the pull request.

What I like most is that when something breaks, Kane CLI tells me what went wrong in plain words, so I know where to fix it right away.

Kane CLI works for web apps and mobile apps, and you can install it with npm and add it to your own pipeline today.
