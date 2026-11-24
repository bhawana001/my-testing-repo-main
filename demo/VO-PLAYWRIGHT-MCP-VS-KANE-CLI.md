# VO: Playwright MCP vs Kane CLI

Video: videos/pw-mcp-vs-kane/renders/pw-mcp-vs-kane-edit.mp4 (6:28, five rounds, no VO yet).
Read each block as one take, with a 2 second pause between blocks. The edit will be cut to your voice.
The "Screen" line is for the edit only. Don't read it.

---

## Intro (face full screen)

Playwright MCP and Kane CLI can both drive a browser for an AI agent, so I wanted to see how they compare on the same app.

I used Golden Oak Bank, a demo banking app I built, and I gave both tools the same five tasks.

Playwright MCP is on the left, Kane CLI is on the right, and I'll tell you what happened in each round.

---

## Round 1: Same task, both tools
Screen: edit 0:00 to 1:17

The first task was to open a High-Yield Savings account and check the confirmation.

Playwright MCP gives the agent about twenty-five browser tools, like click, type and take a snapshot.

To decide what to click, the agent reads a snapshot of the page, which is a long text version of every element with a reference number.

Playwright MCP does the clicking, but it never tells me if the task passed, so the agent or I have to judge that from the snapshot.

On the right, my Kane CLI test is a few lines of natural language that say what to do and what to check.

Kane CLI ran it, checked the confirmation itself and said passed.

It also saved evidence for every step, with screenshots, so I can see exactly what was checked.

## Round 2: The UI changes
Screen: edit 1:17 to 2:23

Next, I renamed the Continue button, which is the kind of small UI change that happens all the time.

While Playwright MCP worked, it also wrote Playwright code, and that code looks for a button named Continue.

After the rename, that code can't find the button anymore, so the old script breaks.

I ran the same Kane CLI test file without changing a single line, and it still passed, because Kane CLI found the renamed button on its own.

## Round 3: A bug you can't see
Screen: edit 2:23 to 3:35

In round three, I made the Continue button invisible, so a real user can't see it, but it's still in the page.

Playwright MCP reads the page structure, so as far as it knows, the button is there.

A user looking at the screen can't see it at all.

My Kane CLI test asks for the Continue button to be visible, so Kane CLI checked what's actually on the screen and failed the test, because the button isn't visible.

## Round 4: A logic bug
Screen: edit 3:35 to 5:34

Round four is a logic bug in the tax calculator, where an annual income of eighty-five thousand shows the gross income as dollar NaN.

Playwright MCP returns the text from the page, and that's all it gives me, so finding the cause is still my job.

Kane CLI failed the test and opened a root cause analysis.

It marked this as an application issue, pointed to the step where I typed the income, and explained that the calculator isn't converting the income into a usable number.

## Round 5: One run, all tests
Screen: edit 5:34 to 6:28

For the last round, I ran five saved Kane CLI tests with a single testrun command.

Four tests passed and one failed, and the one that failed is the calculator bug from round four, so Kane CLI caught the regression.

Every test has its own evidence link, so anyone on my team can open it and see what happened.

---

## Close (face full screen)

Playwright MCP is a good way to give an AI agent hands in the browser, but deciding what passed and why something failed is still left to the agent or to me.

Kane CLI gave me natural language tests that check the result themselves, keep passing when the UI changes, and explain failures with a root cause.

Kane CLI works for web apps and mobile apps, and you can install it with npm and try it on your own app today.
