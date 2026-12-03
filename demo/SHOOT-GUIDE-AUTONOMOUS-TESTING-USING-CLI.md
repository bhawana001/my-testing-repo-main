# Shoot guide: Autonomous Testing using CLI

Length 6 se 8 min. Video ek mix hai: **GFX** wale hisse main graphics se banaungi (tum sirf bolna), **REC** wale hisse tum screen record karogi. VO end mein, saari videos ke saath.
Tools: Kane CLI 0.10.0 + Claude Code. Apps: Golden Oak Bank (`/bank-clone-app`) aur ShopKart web (`/shop-clone-app`), **port 3000** (purane saved tests isi port pe hain).

---

## Pehle samjho: Autonomous testing hota kya hai

**Normal automation:** insaan har step likhta hai ("is button pe click karo, yeh field bharo, yeh text check karo"). Script wahi karta hai jo likha hai. UI badla to script toot jaati hai, aur jo flow kisi ne likha hi nahi, woh kabhi test nahi hota.

**Autonomous testing:** tum sirf **goal** batate ho, baaki agent khud karta hai:
1. **Khud raasta dhoondhta hai:** "account kholo" bolo, agent page dekh ke steps khud decide karta hai.
2. **Khud app explore karta hai:** bina bataye app ke saare screens aur flows ka map banata hai, aur jo toota hai woh flag karta hai.
3. **Khud theek ho jaata hai (self-healing):** button ka naam badla, test file mein koi change nahi, phir bhi pass.
4. **Khud failure samjhata hai:** fail hua to batata hai app ki galti hai ya test ki (failure classification).
5. **Coding agent ke saath loop:** Claude Code feature banata hai, Kane CLI se khud test karta hai, fail dekh ke khud fix karta hai, phir evidence ke saath tumhe deta hai.

**Insaan ka role kya bachta hai:** goal dena, findings review karna, aur ship karna hai ya nahi, yeh decide karna. Yeh line video mein zaroor aani chahiye.

**Video ki kahani (ek line):** "Pehle samjhati hoon autonomous testing kya hai, phir Kane CLI ko ek goal deti hoon aur woh khud test karta hai, phir woh bina bataye poora app explore karke bug dhoondhta hai, UI badalne pe khud heal hota hai, aur end mein Claude Code ek bug khud pakad ke khud fix karta hai."

---

## Video ka structure (GFX + REC mix)

| # | Kya | Type |
|---|---|---|
| 1 | Intro: script likhna vs goal dena | Face + **GFX** |
| 2 | Kane CLI kaise kaam karta hai: goal → page dekhta hai → step decide → action → check → evidence (loop) | **GFX** |
| 3 | Ek goal, koi steps nahi | **REC** Part A |
| 4 | Exploration: app ka map khud | **GFX** chhota intro + **REC** Part B |
| 5 | Self-healing | **GFX** chhota + **REC** Part C |
| 6 | Coding agent loop: Claude Code + Kane CLI | **GFX** (loop diagram) + **REC** Part D |
| 7 | Insaan kahan decide karta hai | **GFX** |
| 8 | Close | Face |

GFX ke liye tumhe kuch record nahi karna. Bas bolte waqt in points ko cover karna.

---

## Part 0: Taiyari (camera band)

```bash
cd ~/my-testing-repo-main
node demo/demo-toggle.mjs reset
node demo/demo-toggle.mjs paybug       # Part D ke liye checkout ko tootha hua rakho
npm run dev -- -p 3000                 # alag terminal (3000 pe kuch aur chal raha ho to pehle band karo)

# Zaroori: config abhi Android pe set hai (mobile video se). Web pe wapas lao:
kane-cli config set-target desktop
kane-cli config set-assertion-mode dom
kane-cli config set-bug-detection off
kane-cli config show                   # target desktop dikhna chahiye
```

- Browser mein `http://localhost:3000/bank-clone-app` khule, check kar lo.
- Terminal dark theme, font 20 se 22. Layout: left terminal, right Chrome. Do Not Disturb, Gmail aur Slack band.
- **Dry run (camera band):** Part A aur Part B ek baar chala lo (Part B mein credits lagte hain, max 1 dry run). Kuch error aaye to mujhe output bhejo.

---

## Part A: Ek goal, koi steps nahi (REC)

Goal sirf itna: "account kholo aur confirm karo". Kaunsa button, kaunsa field, Kane CLI khud dekhta hai.

| ID | Screen pe |
|---|---|
| A-1 | `clear` phir neeche wala command. Terminal mein Kane CLI apne steps khud likhta dikhe (plan, click, type), Chrome mein form bharta dikhe |
| A-2 | End pe PASSED. `y` (View evidence): har step ka screenshot, jo steps Kane CLI ne **khud** chune |

```bash
kane-cli run "Open a High-Yield Savings account for Alex Rivera (alex@example.com, born 1990-05-14, phone (555) 123-4567, SSN last four 1234, 123 Market St, San Francisco, CA 94103) with a 500 dollar deposit, and verify the confirmation shows High-Yield Savings and \$500.00" \
  --url http://localhost:3000/bank-clone-app/open-account
```

**A-3 (bug detection, same idea):** camera band `node demo/demo-toggle.mjs bug` (calculator NaN bug ON). Phir:

| ID | Screen pe |
|---|---|
| A-3 | Neeche wala command. Goal mein bug ka zikr nahi hai, sirf "estimate check karo". Kane CLI khud dekhe ki Gross income `$NaN` hai aur bug report kare |
| A-4 | `y` se evidence, bug wala step aur uska reason |

```bash
kane-cli run "Enter an annual income of 85000 and check that every figure in the estimate is a valid dollar amount" \
  --url http://localhost:3000/bank-clone-app/calculators --bug-detection continue
```
Baad mein (camera band): `node demo/demo-toggle.mjs reset` phir `node demo/demo-toggle.mjs paybug`.

---

## Part B: Exploration, Kane CLI khud app ka map banata hai (REC)

Koi test nahi, koi goal list nahi. Sirf URL aur "kya explore karna hai". Kane CLI khud screens dhoondhta hai aur map banata hai.

Camera band: `node demo/demo-toggle.mjs bug` (taaki exploration ko ek asli bug mile).

| ID | Screen pe |
|---|---|
| B-1 | Neeche wala command. Setup form / review screen aaye to wahi dikhao aur confirm karo |
| B-2 | Chrome khud bank site pe ghoome: accounts, open account, calculators. Terminal mein progress (screens mile, findings). 1 se 2 min record karo, main speed up karungi |
| B-3 | Doosre terminal mein `kane-cli explore view` → browser mein **live map**: har node ek screen, har line ek raasta. Ek node pe click |
| B-4 | Findings: calculator ka NaN bug flagged dikhe (jo bhi aaye wahi dikhao) |

```bash
kane-cli explore run --url http://localhost:3000/bank-clone-app \
  --local-orchestration --policy read_only --max-leases 25 \
  --prompt "Explore the Golden Oak Bank site: the savings accounts, the open account flow and the calculators. Flag anything broken."
```
- `--policy read_only`: agent kuch save/delete/pay nahi karega, sirf padhega aur ghoomega.
- `--max-leases 25`: kitna kaam kare uski limit, taaki run chhota rahe.
- Project maange to jo default "KaneAI Generated" hai wahi rakho.
- Agar `explore view` exploration na dhoonde: `kane-cli explore list --all` se id lo, phir `kane-cli explore view --exploration-id <id>`.

Baad mein (camera band): `node demo/demo-toggle.mjs reset` phir `node demo/demo-toggle.mjs paybug`.

---

## Part C: Self-healing (REC)

Camera band: `node demo/demo-toggle.mjs autoheal` (Continue button ka naam "Next step" ho jaata hai).

| ID | Screen pe |
|---|---|
| C-1 | Chrome mein open account page: button ab "Next step" hai. 2 sec |
| C-2 | Editor mein `.testmuai/tests/continue-step_test.md`: test abhi bhi "Continue" bolta hai |
| C-3 | `kane-cli testmd run .testmuai/tests/continue-step_test.md`. Kane CLI naya button khud dhoondhe, **PASSED** |
| C-4 | `git diff .testmuai/tests/continue-step_test.md`: khaali, test file mein koi change nahi |

Baad mein (camera band): `node demo/demo-toggle.mjs reset` phir `node demo/demo-toggle.mjs paybug`.

---

## Part D: Coding agent ka loop, Claude Code khud pakadta hai, khud fix karta hai (REC)

ShopKart checkout abhi tootha hua hai (paybug): Pay dabane pe "Processing…" pe atak jaata hai. Tum Claude Code ko sirf itna bataogi ki users complain kar rahe hain.

| ID | Screen pe |
|---|---|
| D-1 | (Optional, 5 sec) Chrome mein `http://localhost:3000/shop-clone-app`, product cart mein, checkout, Pay → "Processing…" pe atka |
| D-2 | `claude` kholo. **Prompt** paste |
| D-3 | Claude Code `kane-cli run ... --agent --headless` chalata hai, FAIL aata hai (stuck on Processing). Claude result padhta hai |
| D-4 | Claude Code checkout code mein wajah dhoondhta hai aur fix karta hai. `git diff` dikhe |
| D-5 | Claude Code Kane CLI dobara chalata hai → PASSED, aur evidence link deta hai |
| D-6 | Tum evidence link browser mein kholo: order placed wala screenshot |

**Prompt:**
```
Customers say the ShopKart checkout at http://localhost:3000/shop-clone-app gets stuck after they click Pay.

Verify it yourself with Kane CLI, don't guess:
kane-cli run "Add the first product to the cart, go to checkout, fill in the shipping and payment details, click Pay and verify the order confirmation appears" --url http://localhost:3000/shop-clone-app --agent --headless

If it fails, read the result, find the cause in app/shop-clone-app/checkout/page.js, fix it, and run the same Kane CLI command again. Repeat until it passes. Then give me a short summary of the bug, the fix, and the Kane CLI evidence link.
```

Baad mein (camera band): `node demo/demo-toggle.mjs reset` aur `node demo/demo-toggle.mjs paybug` (agli take ke liye checkout phir se tootha hua).

---

## Shoot ke baad (camera band)
```bash
node demo/demo-toggle.mjs reset
git checkout app/shop-clone-app/checkout/page.js   # Claude ka fix hatana ho to
```

## Dena kaise hai
1. Har shot alag file `~/Downloads/autonomous-raw/A-1.mov`, ya ek lambi recording isi order mein.
2. Shot ke shuru mein 2 sec idle, result pe 3 sec ruko.
3. Jo alag hua (bug detection ne kuch aur report kiya, exploration ne kya dhoonda, Claude ne kitni baar chalaya), uski ek line likh dena. VO usi hisaab se likhungi.

## Avoid
- Do Kane CLI runs ek saath mat chalana. Exploration chal raha ho to Part A/C mat chalana; Claude Code test chala raha ho to tum terminal mein Kane CLI mat chalana.
- Exploration mein `--policy mutating` mat lagana.
- Access key, email, inbox screen pe nahi.
