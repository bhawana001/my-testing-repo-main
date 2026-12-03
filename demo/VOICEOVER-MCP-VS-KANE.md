# Voiceover: Playwright MCP vs Kane CLI

Face-cam script, kept general. The screen recording is cut in later as b-roll.

---

## Intro



A lot of teams are giving their AI agents a browser now, and two ways of doing that keep coming up. One is Playwright MCP, Microsoft's MCP server for Playwright. The other is Kane CLI. Both drive a real browser, but they work very differently, so I ran them side by side to see where each one fits.

## How each one works

Playwright MCP gives your agent a set of browser tools: navigate, click, type, take a snapshot. The agent reads the page through the accessibility tree, picks an element, and calls a tool on it, one step at a time. Deciding whether the result is right is still up to you or the agent.

With Kane CLI you write what you want tested in Natural language , and Kane works out the steps in the browser on its own. And at the end you get a clear pass or fail.

## Writing a test

With MCP, every action is a separate call, and every call points at a specific element on the page. That's fine when you're exploring. But if you want a test you'll run again next week, you end up turning all of that into Playwright code and maintaining it.

With Kane CLI, the test is a simple markdown file with context ingested that reads like the steps you'd give a new tester. Anyone on the team can open it and understand what it checks. Detalied traceability

## When the UI changes

And today UIs change all the time with AIs coding it. A button gets renamed, a form gets a new field, something moves.

A script built on specific locators breaks when that happens. Playwright MCP can help you fix it, but somebody, you or an agent, has to look at the page again and update the code.

Kane CLI tests describe what you're trying to do, so a renamed button usually doesn't need any edit. You run the same file again and when it replays it heals the flow itself.

## Bugs the DOM can't show you

This one surprised me most. MCP sees the page through the accessibility tree, and that tree has no idea what anything looks like. If a button turns the same colour as the background, MCP still reports it as there and working.

Kane CLI can check what's actually visible on the screen, so it can catch problems a real user would hit, even when the HTML looks perfectly fine.

## Results you can share

Playwright MCP doesn't give you a test report, and it isn't built for CI. To run something in a pipeline, you still write and run a separate Playwright test.

Kane CLI runs the same test files locally and in CI, returns a pass or fail with a proper exit code, and saves evidence for every step. You get a share link you can drop into a PR or a bug report.

## Close

So, after running both: Playwright MCP is a good fit when you or your agent want to explore a page and work out what's on it.

For tests you run every day, ones that keep working when the UI shifts and leave proof behind, I'd use Kane CLI.

Kane CLI is free to start. It's one npm install, and the link is below.
