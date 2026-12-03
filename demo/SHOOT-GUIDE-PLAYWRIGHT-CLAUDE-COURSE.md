# Shoot guide: Playwright + Claude Code Full Course 2026: Write, Run and Fix Tests with AI Agents

Long-form course (35–45 min). Main focus **Playwright + Claude Code**. Har module ke end mein
ek chhota **"Kane CLI way"** segment (1–2 min): bolo ki Kane yahi kaam kaise karta hai, aur ek
chhoti run dikhao.

**App:** Golden Oak Bank (`/bank-clone-app`). Requirements already likhe hue hain: `PRD-bank-savings.md`.
Bugs ON/OFF: `node demo/demo-toggle.mjs autoheal | visual | bug | reset` (pichle videos wala).

> Commands 2026-10-23 ko check kiye: Playwright 1.61.1 (`npx playwright init-agents --loop=claude` available), Kane CLI 0.9.0.

---

## Module 0: Setup (camera band + thoda camera pe)

### ⚠ Pehle yeh (camera band)
Repo mein ab `CLAUDE.md` hai jo bolta hai "har feature Kane se verify karo". Playwright course mein yeh
Claude ko confuse karega (woh har baar Kane chalayega). **Course ke liye usko side mein rakho:**
```bash
cd ~/my-testing-repo-main
git checkout -b course/playwright-claude
mv CLAUDE.md CLAUDE.kane.md            # course ke baad wapas: mv CLAUDE.kane.md CLAUDE.md
node demo/demo-toggle.mjs reset
npm run dev -- -p 4321                 # alag terminal (port 3000 pe WhatsApp bridge hai)
```

### Camera pe
```bash
npx playwright --version               # 1.61.1
npx playwright install chromium
claude                                  # Claude Code isi repo mein
```

**Prompt 0.1:**
```
Set up a Playwright course workspace in this repo:
- Create course/playwright.config.js with testDir course/tests, baseURL http://localhost:4321,
  reporter ["list", "html"], trace "on-first-retry", screenshot "only-on-failure", Chromium only.
- Add npm scripts: "course:test" and "course:report" that use that config.
Don't touch the existing playwright.config.js or demo/ folder.
```

**Bolna hai:** "Is course mein Claude Code tests likhega, chalayega aur fix karega. Hum dekhenge kahan woh
kamaal karta hai, aur kahan aapko dhyan dena padta hai."

**Kane CLI way (30 sec):** `npm install -g @testmuai/kane-cli && kane-cli login`. Na config, na browser install, na project. Bas itna.

---

## Module 1: Pehla test, plain English se

**Prompt 1.1:**
```
Write a Playwright test in course/tests/open-account.spec.js:
go to /bank-clone-app/open-account, choose High-Yield Savings, fill the applicant form
(Alex Rivera, alex@example.com, 1990-05-14, (555) 123-4567, SSN 1234, 123 Market St,
San Francisco, CA 94103), deposit 500, accept the terms, submit, and assert the confirmation
shows "You're all set, Alex!" with High-Yield Savings and $500.00.
Use getByRole / getByLabel locators. Then run it headed with the course config.
```

**Dikhana hai:** Claude locators chunta hai, test likhta hai, `npx playwright test --headed` chalata hai, green.
Code pe zoom: `getByRole('button', { name: 'Continue →' })`. **Yeh line yaad rakhna, Module 5 mein tootegi.**

### Kane CLI way
```bash
cd .testmuai/tests
cat open-account_test.md
kane-cli testmd run open-account_test.md
```
**Bolna hai:** "Same flow. Yahan koi locator nahi, test plain English hai. Kane browser mein khud raasta dhoondhta hai."

---

## Module 2: Planner agent (requirements se test plan)

**Camera pe:**
```bash
npx playwright init-agents --loop=claude
```
**Dikhana hai:** `.claude/agents/` mein teen agents ban jaate hain: **planner, generator, healer**. Ek ek file kholo 5 sec.
(Agar yeh command `.mcp.json` bhi banaye toh dikhao: agents Playwright MCP use karte hain.)

**Prompt 2.1:**
```
Use the playwright planner agent. Read Feature A in PRD-bank-savings.md (AC-A1 to AC-A4),
explore http://localhost:4321/bank-clone-app/open-account, and write a test plan with positive
and negative scenarios to course/specs/open-account-plan.md.
```

**Dikhana hai:** planner browser mein ghoomta hai, plan markdown banata hai. Plan file scroll karo.
**Honestly bolna:** "Plan achha hai, par AC-A1…A4 se link khud check karna padega. Plan mein woh traceability nahi aati."

### Kane CLI way
```bash
kane-cli context ingest PRD-bank-savings.md
kane-cli context extract
kane-cli design tests
```
**Bolna hai:** "Kane PRD padh ke use-cases nikaalta hai, phir har acceptance criterion ke liye test design karta hai,
aur har test us AC se link rehta hai. Plan aur coverage ek saath."
> Dry-run zaroor: `context extract` interactive hai. Jo screens aaye wahi dikhao.

---

## Module 3: Generator agent (plan se tests)

**Prompt 3.1:**
```
Use the playwright generator agent to turn course/specs/open-account-plan.md into tests in
course/tests/open-account-plan.spec.js. Only the happy path and the AC-A1 to AC-A4 checks.
Run them when done.
```

**Dikhana hai:** generator har step browser mein verify karke code likhta hai. Tests run, green.
**Review shot (important):** generated file kholo, ek weak assertion dhoondho (jaise sirf `toBeVisible`) aur bolo:
"AI ka likha test first draft hai. Assertion kya check kar raha hai, woh padhna zaroori hai."

### Kane CLI way
```bash
kane-cli generate "Open account page shows three savings products, High-Yield Savings is 4.34% APY and selected by default, Money Market minimum is $100"
```
**Bolna hai:** "Kane description se test cases generate karta hai, aur save karne pe woh seedha chalne wale `_test.md` ban jaate hain."

---

## Module 4: Run, debug, report

**Camera pe (khud type karo, ya Claude se bolo):**
```bash
npx playwright test -c course/playwright.config.js --ui           # UI mode: step by step
npx playwright test -c course/playwright.config.js --trace on
npx playwright show-report course/playwright-report               # HTML report + trace viewer
```
**Dikhana hai:** UI mode ka time-travel, trace viewer mein DOM snapshot, network tab. Yeh Playwright ka strong point hai, khul ke tareef karo.

**Prompt 4.1 (Claude ko debugging):**
```
Run the course tests with --trace on. If anything fails, open the trace, explain the failure
in one paragraph, and fix it.
```

### Kane CLI way
**Camera band:** `node demo/demo-toggle.mjs reset` (warna calculator `$NaN` dikhayega aur run fail hoga)

```bash
kane-cli run 'Set annual income to 85000 and verify Gross income shows $85,000.00' \
  --url http://localhost:4321/bank-clone-app/calculators
```
`--agent` / `--headless` mat lagana, warna end mein `y` (View evidence) wala prompt nahi aayega.

Kisi bhi Kane run ke end pe `y` (View evidence) → evidence viewer: har step ka screenshot, console, network, aur ek **share link** jo bina login 7 din chalta hai.
**Bolna hai:** "Trace viewer debugging ke liye best hai. Kane ka evidence link un logon ke liye hai jinke paas Playwright install nahi: PM, reviewer, client."

---

## Module 5: UI badla → Healer agent

**Camera band:** `node demo/demo-toggle.mjs autoheal` (Continue → Next step, Open account → Submit application)

**Camera pe:**
```bash
npm run course:test
```
Test fail: `getByRole('button', { name: 'Continue →' })` not found.

**Prompt 5.1:**
```
The open-account tests are failing. Use the playwright healer agent to find out why and fix them.
Show me the diff.
```
**Dikhana hai:** healer page dobara padhta hai, locator "Next step →" kar deta hai, tests green. `git diff` dikhao.
**Honestly bolna:** "Healer ne kaam kiya. Par har UI change pe ek agent loop, tokens, aur ek code diff jo review karke merge karna hai."

### Kane CLI way
```bash
kane-cli testmd run open-account_test.md
```
Test file mein **zero change**, phir bhi PASSED. `git diff .testmuai/tests/` khaali dikhao.

**Camera band:** `node demo/demo-toggle.mjs reset`

---

## Module 6: Asli bug pakdo (aur healer ko galat fix mat karne do)

**Camera band:** `node demo/demo-toggle.mjs bug` (calculator Gross income `$NaN`)

**Prompt 6.1:**
```
Write course/tests/calculator.spec.js: on /bank-clone-app/calculators set annual income to 85000
and assert Gross income shows $85,000.00. Run it.
```
Fail: expected `$85,000.00`, received `$NaN`.

**Prompt 6.2 (yeh trap hai, dekhne layak):**
```
Use the healer agent to fix the failing calculator test.
```
**Dikhana hai:** dekho healer kya karta hai.
- Agar woh bole "yeh app bug hai, test sahi hai" → badhiya, dikhao.
- Agar woh assertion badal de `$NaN` accept karne ke liye → **yeh video ka sabse important lesson hai**: "AI ne test ko pass karwa diya, bug ko nahi. Diff review karo."
> Jo bhi ho, sach dikhao. Kuch stage mat karo.

### Kane CLI way
```bash
kane-cli testmd run gross-income_test.md
```
Evidence → Issues → RCA: **"Application issue"** tag + root cause step.
**Bolna hai:** "Kane failure ko classify karta hai: app galat hai ya test toota. Isse 'test ko hi badal do' wali galti kam hoti hai."

**Camera band:** `node demo/demo-toggle.mjs reset`

---

## Module 7: Visual testing

**Camera band:** `node demo/demo-toggle.mjs reset`

**Prompt 7.1:**
```
Add a visual regression test course/tests/visual.spec.js: open /bank-clone-app/open-account,
choose High-Yield Savings, and use toHaveScreenshot() on the account card section.
Create the baseline with --update-snapshots, then run it normally.
```
Baseline ban gaya, green.

**Camera band:** `node demo/demo-toggle.mjs visual`

```bash
npm run course:test
```
**Dikhana hai:**
- `open-account.spec.js` (toBeVisible wala) **PASS** karta hai, kyunki button DOM mein hai.
- `visual.spec.js` **FAIL**: HTML report mein expected / actual / diff image. Diff image zoom karo.

**Bolna hai (fair):** "Playwright yeh pakad leta hai, agar aapne screenshot baseline banaya ho. Par baselines maintain karni padti hain: har intentional design change pe update."

### Kane CLI way
```bash
kane-cli testmd run visible-continue_test.md --assertion-mode visual
```
FAIL: "Continue button text is not visible after account selection".
**Bolna hai:** "Kane ko baseline image nahi chahiye. Test mein likha hai 'button user ko dikhna chahiye', Kane screen dekh ke decide karta hai."

**Camera band:** `node demo/demo-toggle.mjs reset`

---

## Module 8: API testing (Playwright request)

**Prompt 8.1:**
```
Write course/tests/api.spec.js using Playwright's request fixture against the ShopKart API in
this repo (app/api/shop): GET /api/shop/products returns 200 and a non-empty list; GET
/api/shop/health returns 200. Read the route files first so the assertions match the real shape.
Then add one UI+API test: add a product to the cart in /shop-clone-app and check GET /api/shop/cart.
```
**Dikhana hai:** Playwright ek hi test mein UI + API. Claude pehle route files padhta hai (achhi aadat).

### Kane CLI way
Bolo ki Kane UI chalate waqt network bhi padhta hai:
```bash
kane-cli run "Go to http://localhost:4321/shop-clone-app, add the first product to the cart, and check the network: the cart request returned a 2xx status. A 3xx that ends in a 2xx counts as success." --url http://localhost:4321/shop-clone-app
```
> Dry-run zaroor. Agar cart request ka naam alag ho, objective adjust karo.

---

## Module 9: CI (GitHub Actions)

**Prompt 9.1:**
```
Add .github/workflows/course-playwright.yml: on pull_request, install deps and Chromium, start
the app on port 4321, run npm run course:test, and upload the HTML report as an artifact.
```
**Dikhana hai:** workflow file. (Push karke run dikhana optional.)

### Kane CLI way
```bash
kane-cli testrun run gross-income_test.md hysa-apy_test.md continue-step_test.md \
  open-account_test.md calculators-header-link-navigates-to-open-account_test.md
```
**Bolna hai:** "CI mein Kane `--agent --headless` se chalta hai, exit code se build fail hota hai, aur har test ka evidence link PR mein jaata hai."

**Bonus bridge (30 sec):** Kane test ko Playwright code mein export bhi kar sakte ho:
```bash
kane-cli testmd export open-account_test.md --language javascript
```
**Bolna hai:** "Toh dono saath chal sakte hain: Kane se test likho, zarurat ho toh Playwright code nikaal lo."

---

## Wrap-up (camera, 1–2 min)

**Bolna hai (summary):**
- Playwright + Claude Code: planner, generator, healer bahut kaam bachate hain. Trace viewer aur UI mode debugging mein best hain.
- Dhyan rakho: AI ka likha test first draft hai, healer ka diff review karo, visual ke liye baselines maintain karni padti hain.
- Kane CLI wahan help karta hai jahan maintenance aata hai: plain-English tests jo UI badalne pe bhi chalte hain, app bug vs test bug ka classification, bina baseline ke visual check, aur share-able evidence.

**Cleanup (camera band):**
```bash
node demo/demo-toggle.mjs reset
mv CLAUDE.kane.md CLAUDE.md
git checkout main                       # course branch alag rehne do, ya delete karo
```

---

## Timing plan

| Time | Module |
|---|---|
| 0:00–2:00 | Intro + setup |
| 2:00–6:00 | 1. Pehla test |
| 6:00–10:00 | 2. Planner |
| 10:00–14:00 | 3. Generator |
| 14:00–18:00 | 4. Run, debug, report |
| 18:00–23:00 | 5. Healer |
| 23:00–28:00 | 6. Real bug vs healer |
| 28:00–33:00 | 7. Visual |
| 33:00–37:00 | 8. API |
| 37:00–40:00 | 9. CI |
| 40:00–42:00 | Wrap-up |

Har module ka **Kane segment 1–2 min** se zyada nahi. Course Playwright ka hai.

## Avoid

- Kane ko har module mein "winner" bolna. Jahan Playwright behtar hai (trace viewer, UI mode, API + UI ek test mein), khul ke bolo.
- Healer ya generator ka result stage karna. Jo hua wahi dikhao, galti bhi.
- `CLAUDE.md` wapas lagana bhoolna.
- Parallel Kane runs.
