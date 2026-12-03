# Shoot guide: Kane CLI full tutorial (screen recordings for sections 3 to 12)

VO already recorded hai (`~/Downloads/kane cli demo VO.mp4`). Is guide mein har VO line ke liye likha hai ki
**screen pe kya chalana hai**, taaki jo tum bol rahi ho wahi screen pe dikhe. Tum run karke raw recording do,
main use us line pe lagaungi.

Har shot ka ek ID hai (`03-02` = section 3, line 2). "Kitna chahiye" = woh VO line kitni lambi hai.

- **REC**: yeh record karna hai.
- **GFX**: main animated graphic hi rakhungi, recording ki zarurat nahi. "Optional" likha ho to record kar sakti ho.
- Recording lambi ho to chalega. Main 2x tak speed up kar sakti hoon aur beech ka wait kaat sakti hoon. Chhoti ho to last frame hold hoga.
- Section 13 (close) aur sections 1, 2 (intro) face full screen hain, unke liye screen recording nahi chahiye.

---

## Part 0: Taiyari (ek baar, camera band)

**Recording settings**
- 16:9, 1920x1080 ya usse bada (Retina full screen theek hai). QuickTime / OBS, 30fps.
- Har shot alag file: `~/Downloads/kane-tutorial-raw/03-02.mov`. Agar ek section ek hi file mein record karo, to shots isi order mein karo aur har shot ke beech 3 second kuch mat karo, main kaat lungi.
- Har shot shuru mein 2 sec idle, end mein result pe 3 sec ruko.
- Do Not Disturb on. Gmail, Slack, WhatsApp tabs band. Bookmarks bar hide.

**Terminal**
```bash
# dark theme, font 20-22pt, window ~110 columns x 30 rows
export PS1='$ '            # zsh: export PROMPT='$ '   (username/path prompt mein na dikhe)
clear
```
- Access key, token, OTP, email inbox kabhi screen pe nahi. Jahan key dikhe, wahan env var use karo (`$LT_ACCESS_KEY`).
- `whoami` mein username dikhta hai. Theek hai to chalne do, warna bata dena, main blur kar dungi.

**App**
```bash
cd ~/my-testing-repo-main
npm run dev -- -p 4321          # alag terminal, camera pe nahi
node demo/demo-toggle.mjs reset # saare demo bugs OFF
kane-cli install skill          # skill update pending hai (0.0.15 -> 0.1.3), pehle hi kar lo
```
Shop demo ke liye `http://localhost:4321/shop-clone-app` (login, cart, checkout, coupon). Assurance ke liye `PRD-bank-savings.md` + bank app.

---

## Section 3: Install and setup (87s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 03-01 | "two ways to install, terminal aur coding agents" | 6s | GFX |
| 03-02 | "a single npm command... bundles its own node runtime" | 9s | REC: fresh terminal, type `npm install -g @testmuai/kane-cli`, install complete hone do, phir `kane-cli --version` |
| 03-03 | "needs Google Chrome... launches on its own when a run starts" | 7s | REC: `kane-cli run "open the homepage and check the title" --url http://localhost:4321/shop-clone-app`. Chrome window apne aap khulna dikhna chahiye |
| 03-04 | "kane-cli login opens your browser... whoami confirms which account" | 10s | REC: `kane-cli login` → browser sign-in page → done → terminal mein `kane-cli whoami` |
| 03-05 | "In CI... username and access key from the dashboard" | 9s | REC: TestMu AI dashboard ka Access Key page (key blur/hide karke), phir terminal: `kane-cli login --username "$LT_USERNAME" --access-key "$LT_ACCESS_KEY"` |
| 03-06 | "second path is coding agents... agents.md file... no custom integration code" | 20s | REC: browser mein agents.md URL kholo, thoda scroll. Phir Claude Code mein prompt: `Read <agents.md URL> and set up kane-cli for this repo`. Claude ka install/setup karna dikhe |
| 03-07 | "install the kane-cli skill into Claude Code or Gemini CLI... Codex... skill file lives in the repo" | 15s | REC: `kane-cli install skill` ka output. Phir GitHub pe skill repo kholo aur skill file dikhao |
| 03-08 | "your agent recognizes any request that needs a browser... calls kane-cli on its own" | 8s | REC: Claude Code mein: `Check that login works on http://localhost:4321/shop-clone-app`. Claude khud `kane-cli run ... --agent` call kare, bas wahi pal chahiye |

## Section 4: Three modes (87s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 04-01 | "three modes... interactive, headless, agent" | 12s | GFX |
| 04-02 | "typing kane-cli with no arguments opens interactive mode... same browser open... account from the first objective still logged in" | 20s | REC: `kane-cli` (no args). Objective 1: `create an account with a new email`. Pass hone do. Objective 2 usi session mein: `open the profile page and check the account email is shown`. Browser dono mein same rahe |
| 04-03 | "verdict, one line summary, link to the full evidence, video and trace" | 11s | REC: 04-02 ke run ka end: verdict + summary + evidence link. Link pe click karke evidence page khulta dikhao |
| 04-04 | "headless mode, no visible browser... agent mode prints NDJSON, one JSON object per line" | 20s | REC: `kane-cli run "add a product to the cart and check the cart count is 1" --url http://localhost:4321/shop-clone-app --headless` (koi browser na khule). Phir wahi command `--headless --agent` ke saath, NDJSON lines scroll hoti dikhen |
| 04-05 | "last line is always run_end... status, summary, extracted values, evidence link... waits for explicit input" | 21s | REC: wahi agent run, `\| tail -1 \| jq` laga ke sirf run_end line, pretty printed. Status, summary, link wale fields saaf dikhen |

## Section 5: Writing objectives (114s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 05-01 | "a natural language prompt built from actions, assertions, extractions" | 23s | GFX (optional REC: editor mein objective type karte hue) |
| 05-02 | "describe the element the way a person would, no selectors... if an assertion fails the whole run fails" | 15s | REC: aisa objective jiska assertion galat ho: `log in and verify the dashboard says Welcome back, Priya`. Run FAILED aaye, failed assertion step dikhe |
| 05-03 | "kane-cli decides each assertion on the live page and verifies it" | 12s | REC: kisi pass run mein assertion step pe ✓ aata hua (interactive mode best hai) |
| 05-04 | "store X as name... logs in, checks the dashboard, adds the product, saves the cart total, confirms the order" | 22s | REC: `kane-cli run "log in with {{email}} and {{password}}, verify the dashboard loads, add Wireless Mouse to the cart, store the cart total as cart_total, place the order and verify the confirmation message" --url http://localhost:4321/shop-clone-app --variables-file vars.json --agent \| tail -1 \| jq`. End mein `cart_total` value dikhni chahiye |
| 05-05 | "email and password from a variable file, password marked secret... stays out of version control" | 11s | REC: `cat vars.json` (format neeche), phir `cat .gitignore` jisme `vars.json` ho |
| 05-06 | "keep each objective under 15 steps and split longer flows" | 12s | GFX (optional REC: `--max-steps 15` wala run) |
| 05-07 | "context file... test environment, a page that loads slowly, names your team uses" | 16s | REC: editor mein `.testmuai/context.md` kholo aur 3 lines type karo (neeche) |

`vars.json` (fake test values hi rakhna):
```json
{
  "email":    { "value": "demo@shopkart.test", "secret": false },
  "password": { "value": "Demo@1234",          "secret": true }
}
```
`.testmuai/context.md`:
```
- Test env runs on http://localhost:4321, use the shop-clone-app.
- The orders page loads slowly, wait for the table before checking it.
- "Basket" and "cart" mean the same page.
```

## Section 6: Mobile apps (154s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 06-01 | "native mobile apps with the same natural language objective" | 8s | REC: Android emulator pe ek run shuru hota hua |
| 06-02 | "point kane-cli at your build with the app flag... uploads the build" | 9s | REC: `kane-cli run "<objective>" --target emulator --app ./app.apk` aur upload progress |
| 06-03 | "pick a simulator by name and OS version, iPhone 15 or iOS 17... objective stays exactly the same" | 10s | REC: wahi objective, `--target simulator --device-name "iPhone 15" --os-version 17`. Simulator boot ho kar run chale |
| 06-04 | "scrolling until an element appears, Android permission dialogs, iOS alerts... evidence for each step" | 24s | REC: aisa app flow jisme scroll + permission popup aaye (Kane khud Allow kare). Phir us run ka evidence page, har step ka screenshot |
| 06-05 | "local emulator run needs a Mac with Apple silicon... remote flag sends it to HyperExecute" | 12s | REC: `kane-cli doctor --target emulator`, phir wahi test remote pe (jaise HyperExecute video mein kiya tha) |
| 06-06 | "mobile flows can be exported as Python automation code" | 8s | REC: `kane-cli testmd export <mobile>_test.md --language python` aur generated `.py` file editor mein |
| 06-07 | "test the web checkout and the app checkout from the same terminal in the same pull request" | 9s | REC: ek terminal ke do tabs: tab 1 web checkout run, tab 2 app checkout run |
| 06-08 | "real Android and iOS devices in the cloud... no Xcode or Android Studio" | 11s | REC: `kane-cli devices list --remote --target android` (list scroll) |
| 06-09 | "devices list with the remote flag shows every real device... don't need to log in to see that list" | 8s | REC: `kane-cli devices list --remote --target ios`, end mein `total` line |
| 06-10 | "set the target to android or ios and pass your build, APK, AAB or IPA" | 12s | REC: `kane-cli run "<objective>" --target android --app ./app.aab --device-name "Pixel 9" --os-version 15` |
| 06-11 | "name a device, match a pattern like any Pixel, or let kane-cli pick a free device" | 10s | REC: wahi run sirf `--os-version 15` ke saath (device name nahi). Kane device pick kare |
| 06-12 | "a live device window opens... no-stream flag skips that window" | 14s | REC: live device window khulti hui, run chalta hua. Phir same command `--no-stream` ke saath, window na khule |
| 06-13 | "evidence records the exact device that ran the test" | 4s | REC: real device run ka evidence page, device name + OS wala hissa |
| 06-14 | "emulators while you build, real devices before release" | 8s | GFX |

## Section 7: Features, resilience, persistence (208s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 07-01 | "every run produces shareable evidence: video, step-by-step trace, final verdict" | 20s | REC: kisi run ka evidence page: video chalao, steps scroll karo, verdict dikhao |
| 07-02 | "paste the evidence link into a pull request or a bug report" | 7s | REC: GitHub PR mein comment box, link paste, Comment |
| 07-03 | "failure classification labels it app issue or test issue, with reasoning" | 12s | REC: `node demo/demo-toggle.mjs bug`, phir woh run jo fail ho. Failure classification + reasoning dikhe |
| 07-04 | "ask tool pauses when only a person can complete a step, like OTP or captcha" | 9s | REC: OTP wala login (Splitwyse app ka OTP login). Kane terminal mein poochhe, tum code type karo, run aage badhe |
| 07-05 | "in headless and agent mode the ask tool is off... use test accounts that skip OTP" | 12s | GFX |
| 07-06 | "Chrome profiles... start already logged in" | 12s | REC: `kane-cli config chrome-profile`, profile select, phir run jo seedha logged-in page se shuru ho |
| 07-07 | "variables keep URLs, credentials, test data out... dev, staging, production by switching one value" | 9s | REC: same command do baar, `--variables '{"base_url":{"value":"http://localhost:4321"}}'` aur phir doosra URL |
| 07-08 | "smart variables... dates, random emails... data-driven runs take a row from a Test Manager dataset" | 10s | REC: Test Manager mein dataset dikhao, phir `kane-cli run "<objective>" --dataset-id <id> --dataset-row <row>` |
| 07-09 | "whether a network request returned the right status... broken API call even when the UI looks fine" | 12s | REC: `kane-cli run "add a product to the cart and verify the cart API request returns status 200" --url ...` |
| 07-10 | "automated bug discovery reports unexpected behavior outside the steps you asked" | 12s | REC: `--bug-detection continue` ke saath run, end mein reported bug |
| 07-11 | "Playwright export turns any kane-cli flow into native Playwright code" | 10s | REC: `kane-cli testmd export <file>_test.md` aur generated Playwright `.spec` editor mein |
| 07-12 | "mobile runs export as Python, moving to code never loses what kane-cli handles" | 11s | REC: Playwright file scroll karo. Python wali file 06-06 se reuse ho jayegi |
| 07-13 | "auto heal finds the right element again when a button is renamed, moved or restyled" | 10s | REC: pehle normal replay pass: `kane-cli testmd run <file>_test.md` |
| 07-14 | "Continue button is now called Next and kane-cli still finds it, test passes" | 10s | REC: `node demo/demo-toggle.mjs autoheal` (off camera), browser mein naya label dikhao, phir wahi replay. Pass + heal wala step dikhe |
| 07-15 | "adaptive healing... can't recover, starts a fresh browser and tries again" | 15s | REC agar ho sake: replay jo fresh browser se retry kare. Na ho to bata dena, purani clip rakhungi |
| 07-16 | "smart waiting: a page that takes two extra seconds is slow, not broken" | 8s | GFX (optional REC: slow page pe run jo wait karke pass ho) |
| 07-17 | "one warm browser serves the whole run, multi-tab, pop-ups, logged-in state... paused or crashed, kane-cli names the exact command to resume" | 24s | REC: multi-tab flow (link naye tab mein khule) ka run `--name checkout_demo` ke saath. Beech mein Ctrl+C. Terminal jo resume command dikhaye, use run karo |

> 07-17: VO mein "kane-cli sessions list" bola hai, woh command 0.10.0 mein nahi hai. Usko record mat karna, main us hisse pe resume wali recording chalaungi.

## Section 8: Exploration and the Assurance Loop (180s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 08-01 | "exploration sends an agent into your app to learn what it does" | 11s | REC: `kane-cli explore` → project picker → `run` setup form fill karo (URL: bank app) → start |
| 08-02 | "moves through your app on its own, maps sign up, search, checkout, flags what breaks" | 26s | REC: `kane-cli explore view`, live graph browser mein badhta hua. Lamba chalne do, main speed up karungi |
| 08-03 | "what exploration finds goes into the Assurance Loop, next to your specs and user stories" | 19s | REC: `kane-cli context list` jisme discovered flows aur PRD ke use-cases saath dikhen |
| 08-04 | "five stages... first, ingest: reads specs, PRDs, user stories, web pages" | 18s | REC: `kane-cli context ingest PRD-bank-savings.md` |
| 08-05 | "second, extract and review: each requirement as a promise, review before anything is written" | 11s | REC: ingest ki chat mein use-cases aate hue, ek approve karo |
| 08-06 | "third, design: a test for each promise as a natural language objective, with variables" | 10s | REC: `kane-cli design tests` us use-case pe, tests bante hue |
| 08-07 | "fourth, run with evidence on web and mobile. fifth, coverage and verdict: promises proven, gaps, ship or no ship" | 18s | REC: tests run, phir `kane-cli cover` ka output (proven / gaps / verdict) |
| 08-08 | "tests written from the requirement instead of from the code the agent just wrote" | 8s | GFX |
| 08-09 | "when the product changes, reconcile with the plan flag previews which tests drifted" | 9s | REC: PRD mein ek line badlo, phir `kane-cli maintain reconcile --plan` |
| 08-10 | "tests saved with test.md, markdown files in your repository, natural language" | 12s | REC: editor mein ek `_test.md` file kholo, scroll |
| 08-11 | "reviewed in a pull request like code, anyone can read it" | 10s | REC: GitHub PR ka "Files changed" tab jisme `_test.md` ka diff |
| 08-12 | "when a test.md runs again, kane-cli replays the recorded steps... calls the AI only when the app changed" | 22s | REC: `kane-cli testmd run <file>_test.md`, fast replay dikhe |

## Section 9: Coding agents (91s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 09-01 | "I asked Claude Code to add a coupon field to checkout and verify it... first run fails, total never updates... fixes and runs again, passes" | 39s | REC (sabse important): `node demo/demo-toggle.mjs paybug` jaisa ek coupon bug set karo (discount lage par total na badle). Claude Code prompt: `Add a coupon field to the checkout page and verify it with kane-cli`. Run fail → Claude result + screenshot padhe → fix → dobara run → pass. Poora record karo, main kaatungi |
| 09-02 | "the agent adds the evidence link to the pull request" | 9s | REC: Claude PR banaye/update kare, GitHub PR mein evidence link dikhe |
| 09-03 | "split the checks across sub-agents, web, Android, iOS" | 14s | REC: Claude Code prompt: `Use three subagents to verify checkout on web, Android emulator and iOS simulator with kane-cli`. Teeno agents chalte dikhen |
| 09-04 | "exit code: 0 passed, 1 failed, 2 auth error, 3 timeout" | 13s | GFX (optional REC: ek pass aur ek fail run ke baad `echo $?`) |
| 09-05 | "the agent reads one final result instead of every page" | 14s | REC: Claude Code ke transcript mein woh pal jab woh sirf run_end line padhta hai |

## Section 10: CI (85s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 10-01 | "the most useful place is your CI pipeline, runs on every pull request" | 11s | REC: GitHub PR, Kane check running (yellow dot) |
| 10-02 | "headless and agent flags, credentials from secrets, a timeout and a step cap" | 11s | REC: `.github/workflows/kane.yml` editor mein, slowly scroll: `--headless --agent`, `secrets.LT_ACCESS_KEY`, `--timeout`, `--max-steps` |
| 10-03 | "exits non-zero on failure, pipeline marks the check red, evidence link in the log" | 11s | REC: failed check (red ✗), Details → log → evidence link click |
| 10-04 | "same setup in GitLab CI, Jenkins, Bitbucket" | 7s | GFX |
| 10-05 | "Playwright, Selenium or Cypress suite covers the baseline, QA covers edge cases" | 7s | GFX |
| 10-06 | "QA finds an expired coupon that still applies... engineer writes it as an objective and commits it as test.md" | 12s | REC: editor mein `expired-coupon_test.md` likho, phir `git add` + `git commit` |
| 10-07 | "from that commit onward the check runs in CI on every pull request" | 10s | REC: next PR mein expired-coupon check green/running |
| 10-08 | "loop between automation and QA... every finding becomes a permanent test" | 12s | GFX |

## Section 11: Scaling (58s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 11-01 | "tests in parallel on your own machine, each run its own Chrome... 4 parallel runs on a laptop, 150 to 300 MB each" | 21s | REC: 4 terminal panes (iTerm split ya tmux), har pane mein alag `kane-cli run` ek saath. 4 Chrome windows tile karke. Optional: Activity Monitor mein Chrome memory |
| 11-02 | "remote flag sends the run to HyperExecute after kane-cli plugin install and a readiness check with doctor" | 12s | REC: `kane-cli plugin install remote-execution`, phir `kane-cli plugin doctor` |
| 11-03 | "same objectives, same evidence, same verdict as local" | 11s | REC: remote run + HyperExecute dashboard pe woh job |
| 11-04 | "share one context store over GitHub, S3 bucket or a shared folder" | 11s | REC: `kane-cli context clone <repo-url>` ka output, ya GFX rakh lo |

## Section 12: Where Kane CLI fits (53s)

| ID | VO bolti hai | Kitna chahiye | Screen pe |
|---|---|---|---|
| 12-01 to 12-04 | Selenium/Cypress/Appium, grids, AI browser agents, AI coding agents, Kane connects them | 53s | GFX (comparison table). Recording nahi chahiye |

---

## Dena kaise hai

1. Saari files ek folder mein: `~/Downloads/kane-tutorial-raw/` (`03-02.mov`, `03-03.mov`...).
2. Jo shot skip kiya ya alag tarike se kiya, uski ek line likh dena (jaise "07-15 nahi hua").
3. Intro (sections 1, 2) ki camera recording bhi saath de do, main ek hi render mein sab jod dungi.

Main har recording ko us line pe lagaungi, speed 1x se 2x ke beech, aur personal data dikhe to blur karungi. Real footage pe zoom nahi karungi.
