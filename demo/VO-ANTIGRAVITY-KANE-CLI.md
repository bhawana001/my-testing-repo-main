# VO: Kane CLI inside Google Antigravity

Recording: the Antigravity screen recording (shoot guide: demo/SHOOT-GUIDE-ANTIGRAVITY-KANE-CLI.md). Target: about 2 minutes.
Read each block as one take and keep talking until the block ends. The video will be exactly as long as your voice, so there are no pauses to fill. If you stumble, repeat the sentence and keep going.
The "Screen" line is for the edit only. Don't read it.

---

## 1. Intro (face)
Screen: face full screen

TestMu AI is now live inside Google Antigravity, and I've been waiting to try this one.

Antigravity's agent is great at writing code, but until now it had no easy way to check that the app it built actually works in a browser.

With the TestMu AI plugin, the Antigravity agent can now run Kane CLI, so it can test my app for me and show me the proof.

## 2. Installing the plugin
Screen: Customizations, Marketplace, TestMu AI card, Skills tab with /kanecli-skill

Getting the TestMu AI plugin is really simple, because it's right there in the Antigravity Marketplace.

I searched for TestMu AI, clicked Add, and signed in once with my TestMu AI account.

The plugin adds a Kane CLI skill to Antigravity, so the agent knows how to run Kane CLI tests on its own.

## 3. Asking the agent to test my app
Screen: the prompt in the agent panel, ShopKart in Chrome

This is ShopKart, a shopping app I built, and I want to know if checkout really works.

So I just asked the Antigravity agent, in normal words, to test whether my shopping app is working.

I told the agent to use Kane CLI to add a product to the cart, check out, pay, and confirm that the order goes through, and to fix the code if anything fails.

## 4. Kane CLI runs the checkout
Screen: agent runs kane-cli run, steps streaming

The agent started Kane CLI by itself, and Kane CLI opened a real browser and went through the whole checkout.

Kane CLI added the first product, filled in the shipping and payment details, and clicked Pay, just like a customer would.

## 5. The bug Kane CLI found
Screen: failed result, "stuck on Processing", application issue

The Kane CLI test failed, and that's exactly the kind of bug I want to catch before a customer does.

Kane CLI reported that the payment went through, but the checkout page stayed stuck on Processing and never showed the order confirmation.

Kane CLI also marked this as an application issue, so the agent knew the bug was in my app and not in the test.

## 6. The agent fixes the code
Screen: agent opens checkout/page.js, the diff

The agent opened my checkout page and found the cause: the order receipt was saved, but the page never switched to the confirmation screen.

The agent fixed that in a few lines, without touching the test.

## 7. Kane CLI proves the fix
Screen: second kane-cli run, passed, summary, evidence link

Then the agent ran the exact same Kane CLI test again, and this time the checkout went all the way to the order confirmation.

The Kane CLI test passed, and I got an evidence link with every step of the run, so I can see what was checked instead of just trusting the agent.

## 8. What else you can do with the plugin (face or graphics)
Screen: face, or a list card that builds one item at a time

What I showed you is just one flow, and the TestMu AI plugin can do a lot more inside Antigravity.

You can ask the agent to run Kane CLI tests on any web flow, like login, sign up or search, and Kane CLI also tests mobile apps on iOS simulators and Android emulators.

You can ask why your last automation build failed, and the agent pulls the console and network logs from TestMu AI and explains the failure.

You can ask the agent to summarize the visual differences in your latest SmartUI build, so you don't have to compare screenshots by hand.

You can run an accessibility audit on your site and get the WCAG issues listed by severity, right inside Antigravity.

You can ask the agent to create a HyperExecute YAML file for your project, so your tests are ready to run in parallel in the cloud.

You can also work with your test cases and test runs in Test Manager straight from the agent chat.

And if you're building AI agents, the plugin includes a Rook skill that tests those agents against your own rules.

## 9. Close (face)
Screen: face full screen

So my agent can now write the code, test it with Kane CLI, fix what's broken, and show me the proof, all inside Antigravity.

To try it, open the Antigravity Marketplace, search for TestMu AI, click Add, and ask your agent to test your app.
