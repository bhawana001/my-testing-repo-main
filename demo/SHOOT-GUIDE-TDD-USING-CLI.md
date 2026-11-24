# Shoot guide: Test Driven Development using CLI

Length 5 se 7 min. Pehle screen record karo, VO baad mein (recording bhejo, main recording ke hisaab se VO likhungi).
Tools: Claude Code + Kane CLI 0.10.0. App: Golden Oak Bank (`/bank-clone-app`), port 4321.

---

## Pehle samjho: TDD hota kya hai

**Test Driven Development (TDD)** ka matlab: **code likhne se pehle test likho.**

Normal tarika: feature banao → phir test likho (ya bhool jao).
TDD tarika, teen step ka loop:

1. **Red:** jo feature chahiye, uska test pehle likho aur chalao. Feature abhi bana hi nahi, toh test **fail** hoga. Yeh fail hona sahi hai: test ab "spec" hai, yani feature kaisa hona chahiye uska likha hua proof.
2. **Green:** ab sirf utna code likho jitna test pass karne ke liye chahiye. Test **pass**.
3. **Refactor:** code saaf karo (naam, structure, duplicate hatao). Test dobara chalao, abhi bhi pass hona chahiye. Isse pata chalta hai cleanup ne kuch toda nahi.

Phir agla requirement → naya test → red → green → refactor. Yahi loop chalta rehta hai.

**"Using CLI" ka matlab is video mein:**
- Test **Kane CLI** mein likha hai, ek `_test.md` file mein, natural language mein. Koi locator, koi Playwright code nahi.
- Code **Claude Code** likhta hai, terminal se.
- Red aur green dono terminal mein dikhte hain (`kane-cli testmd run`), aur browser mein evidence.
- Claude Code khud bhi `kane-cli` chala ke check kar sakta hai ki test pass hua ya nahi, toh AI agent ka "done" ab test se prove hota hai, uske kehne se nahi.

**Video ki kahani (ek line mein):** "Mujhe bank app mein ek naya Savings goal calculator chahiye. Main pehle Kane CLI mein test likhti hoon, woh fail hota hai, phir Claude Code feature banata hai jab tak test pass na ho, phir ek edge case ka test, phir cleanup, aur end mein saare tests ek command se."

**Naya feature (abhi app mein nahi hai, check kar liya):** Savings goal calculator, page `/bank-clone-app/calculators/savings-goal`.
- Goal amount aur months daalo, Calculate dabao.
- Result: "Monthly savings needed: $500.00" (12000 / 24).
- 0 months daalo to error: "Enter at least 1 month".
- Paisa round **up** hota hai taaki goal pura ho: 1000 / 3 = **$333.34** (333.33 nahi). Yeh test dekhne layak hai, kyunki AI aksar normal rounding karta hai aur test pakad leta hai.

---

## Part 0: Taiyari (camera band)

```bash
cd ~/my-testing-repo-main
git checkout -b demo/tdd-savings-goal
node demo/demo-toggle.mjs reset
npm run dev -- -p 4321            # alag terminal
ls demo/tdd                        # teeno test files pehle se bane hain
```

- Browser mein `http://localhost:4321/bank-clone-app/calculators/savings-goal` kholo: **404** aana chahiye (feature abhi nahi hai). Yahi chahiye.
- Terminal: dark theme, font 20 se 22, `clear`.
- Layout: left Claude Code / terminal, right Chrome. Do Not Disturb on, Gmail aur Slack band.
- Dry run (camera band): pura flow ek baar chala lo. Phir `git stash -u` ya `git checkout .` + `rm -rf app/bank-clone-app/calculators/savings-goal` (demo/tdd ki test files mat hatana) se wapas zero pe aao, aur `.testmuai/tests/output-savings-goal*` folders bhi delete karo, taaki camera pe pehla run fresh ho.

---

## Part 1: Red, pehla test (feature se pehle)

| ID | Screen pe |
|---|---|
| T1-1 | Browser mein savings-goal URL, **404** dikhe. 2 sec ruko |
| T1-2 | Editor mein `demo/tdd/savings-goal_test.md` kholo (pehle se bani hai). File poori dikhe |
| T1-3 | Terminal: `kane-cli testmd run demo/tdd/savings-goal_test.md`. Chrome khule, page na mile, **FAILED** |
| T1-4 | End pe `y` (View evidence). Failed step ka screenshot aur failure classification dikhao. Jo label aaye wahi rakhna (shayad "Application issue", kyunki page hai hi nahi) |

**`demo/tdd/savings-goal_test.md`:**
```
---
mode: testing
max_steps: 30
target: chrome
---

# Session: savings-goal

## Step 1
Go to http://localhost:4321/bank-clone-app/calculators/savings-goal, enter 12000 as the Goal amount and 24 as the Months to reach goal, click Calculate, and assert the result shows Monthly savings needed: $500.00
```
> Ek step mein ek hi verify, aur verify end mein. (Verify ke baad koi action likha to Kane CLI use chhod deta hai.)

---

## Part 2: Green, Claude Code feature banata hai

| ID | Screen pe |
|---|---|
| T2-1 | `claude` kholo. **Prompt 1** paste karo |
| T2-2 | Claude Code page banata hai, phir khud `kane-cli testmd run ... --agent --headless` chalata hai. Agar fail ho to fix karke dobara chalata hai. PASSED tak record karo (wait main speed up kar dungi) |
| T2-3 | Browser mein page refresh: calculator dikhe. Haath se 12000 aur 24 daalo, Calculate, $500.00 |
| T2-4 | Terminal (Claude ke bahar): `kane-cli testmd run demo/tdd/savings-goal_test.md`. Is baar Chrome mein flow chale, **PASSED**. `y` se evidence |

**Prompt 1:**
```
We're doing test-driven development. The spec for a new Savings goal calculator is the Kane CLI test in demo/tdd/savings-goal_test.md, and it fails right now because the page doesn't exist.

Build the page at app/bank-clone-app/calculators/savings-goal/page.js so that test passes. Match the style of the existing calculators page. Write only what the test needs, nothing extra.

When you're done, run:
kane-cli testmd run demo/tdd/savings-goal_test.md --agent --headless
If it fails, read the failure, fix the code and run it again until it passes. Don't edit the test file.
```

---

## Part 3: Red again, do naye requirements

| ID | Screen pe |
|---|---|
| T3-1 | Editor mein `savings-goal-zero-months_test.md` aur `savings-goal-rounding_test.md` kholo (pehle se bani hain). Dono dikhao |
| T3-2 | Terminal: `kane-cli testrun run demo/tdd/savings-goal_test.md demo/tdd/savings-goal-zero-months_test.md demo/tdd/savings-goal-rounding_test.md`. Result: pehla PASS, naye do **FAIL** (ya jo bhi aaye, sach dikhao) |
| T3-3 | Fail wale ka evidence: rounding wale mein $333.33 dikh raha hai jabki test $333.34 maangta hai. Yeh shot zoom ke liye important hai |

**`demo/tdd/savings-goal-zero-months_test.md`:**
```
---
mode: testing
max_steps: 30
target: chrome
---

# Session: savings-goal-zero-months

## Step 1
Go to http://localhost:4321/bank-clone-app/calculators/savings-goal, enter 12000 as the Goal amount and 0 as the Months to reach goal, click Calculate, and assert an error message says Enter at least 1 month
```

**`demo/tdd/savings-goal-rounding_test.md`:**
```
---
mode: testing
max_steps: 30
target: chrome
---

# Session: savings-goal-rounding

## Step 1
Go to http://localhost:4321/bank-clone-app/calculators/savings-goal, enter 1000 as the Goal amount and 3 as the Months to reach goal, click Calculate, and assert the result shows Monthly savings needed: $333.34
```
> Agar Claude Code ne Part 2 mein khud hi 0 months ka error ya round-up bana diya ho aur yeh test pass ho jaye, koi baat nahi. Recording waise hi bhej do, main VO mein bolungi ki test ne confirm kiya.

---

## Part 4: Green again

| ID | Screen pe |
|---|---|
| T4-1 | Claude Code mein **Prompt 2** |
| T4-2 | Claude code badalta hai, teeno test `testrun` se chalata hai, sab PASSED tak record |

**Prompt 2:**
```
Two new Kane CLI tests in demo/tdd fail: savings-goal-zero-months_test.md and savings-goal-rounding_test.md. Make them pass without breaking savings-goal_test.md. Round the monthly amount up to the next cent so the goal is always reached. Don't edit the tests.

Then run all three:
kane-cli testrun run demo/tdd/savings-goal_test.md demo/tdd/savings-goal-zero-months_test.md demo/tdd/savings-goal-rounding_test.md --agent --headless
Fix and rerun until all three pass.
```

---

## Part 5: Refactor, tests safety net hain

| ID | Screen pe |
|---|---|
| T5-1 | Claude Code mein **Prompt 3** |
| T5-2 | Claude Code calculation ko alag function mein nikaalta hai, `git diff` dikhao (page.js aur lib.js) |
| T5-3 | Claude Code teeno tests dobara chalata hai, sab PASSED |

**Prompt 3:**
```
All three tests pass. Refactor without changing behavior: move the savings calculation into a pure function called monthlySavings in app/bank-clone-app/lib.js and use it from the page. Then rerun all three Kane CLI tests with testrun (--agent --headless) and show me git diff.
```

---

## Part 6: Lock it in

| ID | Screen pe |
|---|---|
| T6-1 | Terminal (Claude ke bahar): wahi `kane-cli testrun run ...` teeno files, **bina** `--agent`, taaki summary table aaye. 3 passed |
| T6-2 | `ls demo/tdd` aur `git status`: teen test files + feature code, ek saath commit hone ke liye ready. **Commit mat karna** jab tak main na bolun, sirf dikhana hai |
| T6-3 | (Optional, 10 sec) `kane-cli testmd export demo/tdd/savings-goal_test.md --language javascript`, generated Playwright code thoda scroll |

---

## Shoot ke baad (camera band)
```bash
git checkout mobile-shopkart     # ya jo branch pe kaam chal raha tha
```
`demo/tdd-savings-goal` branch rehne do, delete mat karna.

## Dena kaise hai
1. Har shot alag file `~/Downloads/tdd-raw/T1-3.mov`, ya ek lambi recording isi order mein.
2. Shot ke shuru mein 2 sec idle, result pe 3 sec ruko.
3. Jo shot alag hua (koi test pehli baar mein pass ho gaya, label alag aaya), uski ek line likh dena. Main VO usi hisaab se likhungi.

## Avoid
- Do Kane CLI runs ek saath mat chalana (Claude Code jab test chala raha ho tab tum terminal mein mat chalana).
- Test file ko green karne ke liye edit mat karna. TDD mein test spec hai, code badalta hai.
- Access key, email, inbox screen pe nahi.
