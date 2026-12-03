# VO: End to End Testing from CLI

Target: 5 to 6 min. Face first, screen later. Tool: Kane CLI 0.10.0. App: ShopKart (shop-clone-app).
Read each block as one take. Leave a 2 second pause between blocks.

---

## Intro (face full screen)

An end to end test follows one user through your whole app, from logging in and searching to adding to the cart, checking out and seeing the confirmation.

End to end tests catch the bugs users actually hit, but they're also the hardest tests to write and the first ones to break.

In this video, I write a full checkout test from my terminal with Kane CLI and cover variables, secrets, one-time passwords, network checks, and how to save the test and run it again.

## Install Kane CLI and log in

One npm command installs Kane CLI, and Kane CLI bundles its own runtime, so the Node version on your machine doesn't matter.

Kane CLI needs Google Chrome installed, and it launches Chrome on its own when a run starts.

The kane-cli login command opens the browser for a one-time sign-in, and kane-cli whoami confirms which account is active.

## The first end to end run

The checkout objective logs in with the email and password, verifies the dashboard loads, searches for a wireless mouse, adds it to the cart, and stores the cart total as cart total.

The same objective then places the order and verifies that the confirmation message appears.

A Kane CLI objective has three kinds of instructions, which are actions like click and fill, assertions that check the page, and extractions that save a value.

If any assertion in a Kane CLI objective fails, the whole run fails, which is how a natural language prompt becomes a test.

In the browser, Kane CLI finds each element from its label and context, the way a person would, without any selectors in the test.

The checkout run passes, and the stored cart total appears in the final result, so a script or a coding agent can use the value.

## Credentials stay out of the test

The email and password for the checkout test come from a variables file, and the password is marked secret.

A secret Kane CLI variable never appears in the objective, the logs or the evidence, and the variables file stays out of version control.

When the base URL is a variable too, the same checkout test runs on dev, staging and production by changing one value.

## A context file describes your app

A Kane CLI context file is a markdown file where you describe your app, and Kane CLI reads it on every run.

My context file says the orders page loads slowly, and that basket and cart mean the same page in this app.

## The Ask tool handles one-time passwords

Some steps need a person, like the one-time password this app sends at login.

When Kane CLI reaches the one-time password step, the Ask tool pauses the run and asks me in the terminal, and the run continues after I type the code.

In headless and agent mode nobody is there to answer, so the Ask tool is off, and CI runs should use a test account that skips the one-time password.

A custom Chrome profile is another option, because Kane CLI can start a run inside a saved profile that's already logged in.

## Checks below the page

End to end testing covers more than the screen, so this run also asks Kane CLI to verify that the cart request returned a two hundred status.

With that network check in the test, a failed cart API call fails the test even when the UI still shows the old cart.

Kane CLI bug discovery also reports unexpected behavior it notices during the run, and here it flagged a console error on the product page.

## Multi-tab and pop-up flows

Real checkouts open new tabs and pop-ups, like a payment window or the terms page in a new tab.

Kane CLI keeps one browser for the whole run, so new tabs, pop-ups and the logged-in state all carry from step to step.

## Evidence you can share

Every Kane CLI run ends with an evidence link that has a video of the run, a screenshot for each step, and the final verdict.

I paste the evidence link into the pull request, so the reviewer sees the checkout working instead of taking my word for it.

## Save it, replay it, export it

Once the checkout run passes, Kane CLI saves it as a test.md file, which is a markdown file reviewed in a pull request like code.

When the test.md file runs again, Kane CLI replays the recorded steps, which keeps reruns fast.

If the UI changes, like a renamed button, Kane CLI finds the element again and the checkout test still passes.

If your team wants code, Kane CLI exports the checkout test to Playwright, so the team gets a Playwright spec it owns.

## The same flow on mobile

If you have an app as well as a site, the same Kane CLI objective format runs on Android emulators and iOS simulators.

With Kane CLI, the web checkout and the app checkout can both be tested from one terminal.

## Close (face full screen)

End to end tests follow real users, and Kane CLI makes them quicker to write and easier to keep running.

Write the checkout journey as a Kane CLI objective, keep secrets in variables, save it as test.md, and run it on every pull request.

Install Kane CLI with npm and try it on your checkout or signup flow first, and the commands are in the description.
