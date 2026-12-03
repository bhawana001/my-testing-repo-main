# Shoot guide: Playwright CLI vs Kane CLI (terminal mein, haath se)

Left terminal = **Playwright CLI** (`playwright-cli`, tum khud ek-ek command type karogi, koi AI nahi)
Right terminal = **Kane CLI** (ek command, baaki Kane karta hai)
App = Golden Oak Bank (`/bank-clone-app`). Rounds wahi hain jo MCP video mein the, taaki baad mein
**Playwright MCP vs Playwright CLI vs Kane CLI** ek saath dikha sako.

> Playwright CLI ke saare commands 2026-10-21 ko actually chala ke check kiye gaye hain (`@playwright/cli` 0.1.22).
> Refs (e50, e67…) bhi wahi aaye jo MCP mein aaye the.

---

## Playwright CLI kya hai, aur MCP se kya alag hai

- Same Microsoft Playwright tools, bas **MCP server ki jagah normal terminal command**: `playwright-cli click e50`.
- Har command ke baad browser **khula rehta hai** (background session), isliye refs next command tak valid rehte hain.
- Snapshot **file mein save hota hai** (`.playwright-cli/page-….yml`), terminal mein pura dump nahi aata.
  Yahi CLI ka main point hai: agent ke context mein kam tokens jaate hain.
- Default **headless** hai. Camera pe browser dikhana hai, isliye `open --headed` use karna hai.

## Install (ek baar, already ho chuka hai)

```bash
npm install -g @playwright/cli@latest
playwright-cli --version        # check
playwright-cli --help           # saare commands
```

---

## Part 0: Taiyari (camera band)

**1. Port 3000 free karo.** WhatsApp bridge (hermes) port 3000 pe baith jaata hai, aur `kill` karne pe wapas aa jaata hai:
```bash
launchctl bootout gui/$(id -u)/ai.hermes.gateway
lsof -nP -iTCP:3000 -sTCP:LISTEN        # khaali aana chahiye
```

**2. App chalu karo** (terminal 3, camera pe nahi dikhana):
```bash
cd ~/my-testing-repo-main
npm run dev
```
Browser mein check karo: http://localhost:3000/bank-clone-app/open-account

**3. Saare bugs OFF:**
```bash
node demo/demo-toggle.mjs reset
node demo/demo-toggle.mjs status      # "Baseline — all breaks OFF" aana chahiye
```

**4. Left terminal (Playwright CLI):**
```bash
cd ~/my-testing-repo-main
playwright-cli open --headed http://localhost:3000/bank-clone-app/open-account
```
Chrome window khulegi. Ab har command `playwright-cli …` se start hogi.

**5. Right terminal (Kane CLI):**
```bash
cd ~/my-testing-repo-main/.testmuai/tests
kane-cli balance            # credits note kar lo
```

> **Refs ke baare mein (important):** pehle page pe refs `e50`, `e67` hote hain. Har `goto` ke baad prefix
> lag jaata hai: `f1e50`, phir `f2e50`… Toh kisi bhi `goto` ke baad pehle `playwright-cli find <text>` chalao
> aur jo ref dikhe wahi use karo. "Ref not found" error ka matlab UI change nahi hai, bas ref purana hai.
> Camera pe yeh error aaye toh cut kar dena.

---

## Round 1: Happy path (account kholna)

**Kya dikhana hai:** same kaam, High-Yield Savings, Alex Rivera, $500, dono tools se.

### Left (Playwright CLI): ek-ek karke type karo

| # | Type karo | Screen pe kya dikhana hai |
|---|---|---|
| 1 | `playwright-cli --help` | Commands ki list: "yeh Playwright CLI ke tools hain" |
| 2 | (page already Part 0 mein khula hai) | Chrome mein bank page |
| 3 | `playwright-cli snapshot` | Accessibility tree. `button "4.34% High-Yield Savings…" [ref=e50]` pe ruko |
| 4 | `playwright-cli click e50` | High-Yield card select |
| 5 | `playwright-cli click e67` | "Continue →", About you form khula |
| 6 | neeche wale 10 `fill` commands | Saare fields bhar gaye |
| 7 | `playwright-cli click e67` | Fund it page |
| 8 | `playwright-cli fill e165 500` | Deposit 500 |
| 9 | `playwright-cli click e67` | Review page |
| 10 | `playwright-cli check e195` | Terms checkbox ✓ |
| 11 | `playwright-cli click e197` | "Open account" |
| 12 | `playwright-cli find "all set"` | `You're all set, Alex!`: **pass hua ya nahi, yeh tumhe khud padh ke decide karna hai** |

Step 6 (MCP mein ek `fill_form` tha, CLI mein har field ka alag command hai):
```bash
playwright-cli fill e128 Alex
playwright-cli fill e131 Rivera
playwright-cli fill e134 alex@example.com
playwright-cli fill e137 1990-05-14
playwright-cli fill e140 "(555) 123-4567"
playwright-cli fill e143 1234
playwright-cli fill e147 "123 Market St"
playwright-cli fill e151 "San Francisco"
playwright-cli fill e155 CA
playwright-cli fill e158 94103
```

**Ek extra shot (CLI ka plus point):** `ls .playwright-cli/` chalao. Saare snapshots `.yml` files mein save hue hain,
terminal mein dump nahi hue. Yahi reason hai ki CLI, MCP se kam tokens khata hai.

### Right (Kane CLI): ek command

```bash
cat open-account_test.md                 # pehle test dikhao: plain English, koi ref/locator nahi
kane-cli testmd run open-account_test.md
```
**Dikhana hai:** Kane khud Chrome chala raha hai, har step ka status, end mein PASSED.

**Bolna hai:** "Playwright CLI ke saath maine ~20 commands diye aur har ref khud dhoondha. Kane ko bas bataya *kya* karna hai."

---

## Round 2: UI badal gaya (button ka naam badla)

**Camera ON pe dikhao (MCP video jaisa):** `app/bank-clone-app/open-account/page.js` kholo, line 11–13 pe
labels badlo:
```js
const CONTINUE_LABEL = "Next step →";
const SUBMIT_LABEL = "Submit application";
```
Save karo. (Agar file mein abhi bhi `demo.autoheal ? …` wali lines hain, toh camera band karke
`node demo/demo-toggle.mjs autoheal` use karo. Same result.)

### Left (Playwright CLI)
```bash
playwright-cli goto http://localhost:3000/bank-clone-app/open-account
playwright-cli find "Next step"
```
**Dikhana hai:** Round 1 mein CLI ne jo code print kiya tha, `getByRole('button', { name: 'Continue →' })`,
woh ab kaam nahi karega. Naya button `"Next step →"` hai. Jo script tumne save ki hoti, use haath se theek karna padta.

### Right (Kane)
```bash
kane-cli testmd run open-account_test.md
```
**Dikhana hai:** test file mein **koi change nahi**, phir bhi PASSED. Evidence (`y`) mein step 5 ka screenshot
dikhao jahan "Next step →" click hua.

**Honestly bolna:** "Playwright CLI bhi fix ho sakta hai, par kisi ko (insaan ya AI) page dobara padh ke code
badalna padta hai. Kane mein test file waisi ki waisi rahi."

**Camera band:** `git checkout app/bank-clone-app/open-account/page.js && node demo/demo-toggle.mjs reset`

---

## Round 3: Button dikh hi nahi raha (sabse important shot)

**Camera band:**
```bash
node demo/demo-toggle.mjs visual
```
Button ka colour background jaisa kar diya hai. HTML same hai, sirf colour badla.

### Left (Playwright CLI)
```bash
playwright-cli goto http://localhost:3000/bank-clone-app/open-account
playwright-cli find "High-Yield"        # naya ref dekho, jaise f1e50
playwright-cli click f1e50              # jo ref find mein aaya wahi likho
playwright-cli find Continue
playwright-cli screenshot
```
**Dikhana hai (money shot):**
1. `find` bolta hai `button "Continue →" [ref=f1e67]`, yaani CLI ke hisaab se button **hai, sab theek hai**.
2. Ab Chrome window dikhao: card ke neeche right mein Continue button **gayab** hai.
   CLI bhi page ko accessibility tree se padhta hai, usmein colour hota hi nahi.

### Right (Kane)
Open-account test yahan **pass ho jaata hai** (usmein visibility check hai hi nahi). Isliye yeh test chalao:
```bash
cat visible-continue_test.md
kane-cli testmd run visible-continue_test.md --assertion-mode visual
```
**Dikhana hai:** Kane FAIL karta hai aur report mein likhta hai "Continue button label is invisible after account selection".

**Honestly bolna:** "Agar main khud screenshot dekhun toh pakad loongi, par CLI ka apna jawab 'button hai' hi tha.
Kane bhi tab pakadta hai jab test mein bola ho ki button user ko dikhna chahiye."

**Camera band:** `node demo/demo-toggle.mjs reset`

---

## Round 4: Calculator ka logic bug

**Camera band:**
```bash
node demo/demo-toggle.mjs bug
```

### Left (Playwright CLI)
```bash
playwright-cli goto http://localhost:3000/bank-clone-app/calculators
playwright-cli find "Annual income"     # ref dekho, jaise f2e39
playwright-cli fill f2e39 85000         # jo ref aaya wahi
playwright-cli find "Gross income"
```
**Dikhana hai:** `Gross income` ke aage `$NaN`. CLI bas jo page pe hai woh return karta hai.
Yeh galat hai, yeh tumhe khud padh ke samajhna padta hai.

### Right (Kane)
```bash
cat gross-income_test.md
kane-cli testmd run gross-income_test.md
```
**Dikhana hai:** test FAIL, aur evidence (`y`) mein RCA page: "Tax calculator renders NaN for gross income" + Root Cause step.

**Camera band:** `node demo/demo-toggle.mjs reset`

---

## Round 5: Report aur share link (CI)

### Left (Playwright CLI)
Kuch chalane ko nahi. **Bolna hai:** "Playwright CLI bhi ek exploring tool hai. Iska koi test report nahi aata.
CI mein chalane ke liye alag se Playwright test likhna aur run karna padta hai."

### Right (Kane)
```bash
kane-cli testrun run gross-income_test.md hysa-apy_test.md continue-step_test.md \
  open-account_test.md calculators-header-link-navigates-to-open-account_test.md
```
**Dikhana hai:** paanchon tests ek run mein, evidence links, aur `share_url` (7 din chalta hai, login nahi chahiye).
(Bug ON chhoda toh gross-income fail hoga, baaki 4 green: "4 green, 1 regression" wala shot.)

---

## End mein (camera band)

```bash
playwright-cli close                     # left: browser band
node demo/demo-toggle.mjs reset          # terminal 3
git checkout app/bank-clone-app/open-account/page.js
kane-cli balance                         # right: credits kitne gaye, note karo
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/ai.hermes.gateway.plist   # WhatsApp bridge wapas
```

**Mat bolna:** "Kane sasta hai", jab tak naape hue numbers yeh prove na karein.
**Bol sakti ho:** jo Round 2, 3, 4 aur 5 mein screen pe saaf dikha.

---

## Cheat sheet

| Kaam | Left (Playwright CLI) | Right (Kane) |
|---|---|---|
| Start | `playwright-cli open --headed <url>` | `cd .testmuai/tests` |
| Page kholo | `playwright-cli goto <url>` | test file mein likha hai |
| Page padho | `playwright-cli snapshot` / `playwright-cli find <text>` | khud karta hai |
| Click | `playwright-cli click eNN` | khud karta hai |
| Type | `playwright-cli fill eNN <text>` | khud karta hai |
| Checkbox | `playwright-cli check eNN` | khud karta hai |
| Screenshot | `playwright-cli screenshot` | evidence pack mein apne aap |
| Test chalao | nahi hai | `kane-cli testmd run <file>` |
| Saare tests | nahi hai | `kane-cli testrun run <files…>` |
| Band karo | `playwright-cli close` | — |
| Bug on/off | `node demo/demo-toggle.mjs autoheal \| visual \| bug \| reset` | wahi |

## MCP vs CLI vs Kane (teeno ko jodne ke liye)

| | Playwright MCP | Playwright CLI | Kane CLI |
|---|---|---|---|
| Kaise chalta hai | MCP server, agent tools call karta hai | Terminal commands | Plain English test file |
| Snapshot | Har baar inline (zyada tokens) | File mein save (kam tokens) | Khud padhta hai |
| Refs | Haath se dhoondhne padte | Haath se dhoondhne padte | Nahi chahiye |
| UI change (Round 2) | Code dobara likhna | Code dobara likhna | Same file pass |
| Invisible button (Round 3) | "Button hai" | "Button hai" | Pakadta hai (jab test bole) |
| Logic bug (Round 4) | Text return karta hai | Text return karta hai | Fail + root cause |
| CI report (Round 5) | Nahi | Nahi | testrun + evidence + share link |
