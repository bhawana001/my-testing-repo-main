# Shoot guide: Spec Driven Development using CLI

Length 5 se 7 min. Pehle screen record karo, VO end mein (saari videos ke saath).
Tools: Claude Code + Kane CLI 0.10.0. App: Golden Oak Bank (`/bank-clone-app`), port 4321.
Spec files ready hain: `demo/sdd/SPEC-cd-calculator.md` (v1) aur `demo/sdd/changes/SPEC-cd-calculator-v2.md` (v2, Part 5 ke liye).

---

## Pehle samjho: Spec Driven Development hota kya hai

**Spec Driven Development (SDD)** ka matlab: **sabse pehle spec likho, aur code aur tests dono us spec se bano.**

- **Spec** = ek document (markdown) jo batata hai feature kya karega: requirements, numbers, error messages, examples. PM, QA aur developer sab isi ko maante hain.
- Spec **source of truth** hai. Code bhi spec se, tests bhi spec se. Spec badla, to tests aur code dono uske peeche update hote hain.

**TDD se fark (pichli video):**
- TDD: pehle ek **test** likho, phir code.
- SDD: pehle **spec** likho. Tests haath se nahi likhte, spec se **design** hote hain, aur har test spec ki kisi requirement se juda rehta hai. Isliye har waqt jawab hota hai: "kaunsi requirement covered hai, kaunsi nahi?"

**Kane CLI ka role ("using CLI"):**
1. `context ingest`: Kane CLI spec padhta hai aur use-cases nikaalta hai (har ek ke saath spec ka exact quote).
2. `design tests`: har use-case se acceptance criteria, scenarios aur ek-ek test.md banata hai. Har test us criterion se tagged.
3. Claude Code spec padh ke feature banata hai, aur Kane CLI ke tests chala ke prove karta hai.
4. `cover`: kaunsi requirement proven hai, kaunsi baaki.
5. Spec badla (v2): `maintain reconcile` batata hai kaunse tests badalne padenge, tum approve karti ho, phir Claude Code code update karta hai.

**Video ki kahani (ek line):** "Mere paas CD calculator ka spec hai. Kane CLI us spec se tests design karta hai, Claude Code usi spec se feature banata hai, tests prove karte hain ki spec poora hua. Phir spec badalta hai, aur dekhte hain tests aur code kaise saath mein update hote hain."

**Feature (abhi app mein nahi hai, check kar liya):** CD calculator, page `/bank-clone-app/calculators/cd`.
- Term 6 / 12 / 24 months, APY 4.00% / 4.25% / 4.50%, default 12.
- $10,000 for 12 months → Value at maturity $10,425.00, Interest earned $425.00.
- $500 se kam → "Minimum deposit is $500".
- **v2 change:** naya 36-month term (4.60%, $10,000 → $11,444.45) aur minimum deposit $1,000.

---

## Part 0: Taiyari (camera band)

```bash
cd ~/my-testing-repo-main
git checkout -b demo/sdd-cd-calculator
node demo/demo-toggle.mjs reset
npm run dev -- -p 4321            # alag terminal
cat demo/sdd/SPEC-cd-calculator.md
```

- Browser mein `http://localhost:4321/bank-clone-app/calculators/cd` kholo: **404** aana chahiye.
- **Saari Kane CLI assurance commands `demo/sdd` folder ke andar se chalani hain.** Wahan apna alag context store (`.context/`) aur tests (`.testmuai/tests/`) banenge, repo ke purane bank tests se mix nahi honge.
- Terminal: dark theme, font 20 se 22. Layout: left terminal / Claude Code, right Chrome / editor. Do Not Disturb, Gmail aur Slack band.
- **Dry run zaroor (camera band):** `context ingest` aur `design tests` chat wale hain, unke sawaal har baar thode alag ho sakte hain. Ek baar poora Part 2 chala ke dekh lo kaunsi screens aati hain. Phir saaf karo:
  ```bash
  cd ~/my-testing-repo-main/demo/sdd && rm -rf .context .testmuai
  cd ~/my-testing-repo-main && rm -rf app/bank-clone-app/calculators/cd
  ```
  (Dry run mein credits lagte hain, do baar se zyada mat chalana.)

---

## Part 1: Spec pehle

| ID | Screen pe |
|---|---|
| S1-1 | Browser mein `/calculators/cd`, **404**. 2 sec |
| S1-2 | Editor mein `demo/sdd/SPEC-cd-calculator.md` kholo, dheere scroll: Goal, R1 se R4, examples, Out of scope |

---

## Part 2: Kane CLI spec se tests design karta hai

| ID | Screen pe |
|---|---|
| S2-1 | `cd ~/my-testing-repo-main/demo/sdd` phir `kane-cli context ingest SPEC-cd-calculator.md`. Yeh spec add karke seedha chat mein jaata hai aur use-cases propose karta hai. Har use-case ke saath spec ka quote dikhe, wahan 2 sec ruko |
| S2-2 | Chat mein use-cases **approve** karo (recommended option). Koi sawaal aaye to spec ke hisaab se jawab do (jaise "12 months is the default, as R1 says") |
| S2-3 | `kane-cli context list`: use-cases list dikhe |
| S2-4 | `kane-cli design tests --use-case uc-1 --max 8` (`--use-case` likhna zaroori hai). Acceptance criteria, scenarios, aur tests bante dikhen. Approve karo |
| S2-5 | Editor mein `demo/sdd/.testmuai/tests/` kholo. Ek test.md kholo: natural language steps, aur assert step pe criterion ka tag (R3 / AC wala). Zoom ke liye 3 sec ruko |
| S2-6 | `kane-cli context view`: browser mein graph khule, spec → use-case → criteria → tests ki lines. Ek test pe click karke dikhao woh kis requirement se aaya |

> `context ingest` chat mein na jaaye to: `kane-cli context extract` chalao.
> Use-case "derived" (approve nahi hua) hone ki wajah se design mana kare to pehle `kane-cli context review` chala ke uc-1 approve karo, phir design wala command.

---

## Part 3: Claude Code wahi spec se feature banata hai

| ID | Screen pe |
|---|---|
| S3-1 | Repo root pe `claude` kholo. **Prompt 1** paste |
| S3-2 | Claude Code spec padhta hai, page banata hai, phir tests ek ek karke chalata hai. Koi fail ho to fix karke dobara. Sab PASSED tak record (wait main speed up kar dungi) |
| S3-3 | Browser refresh: CD calculator dikhe. Haath se 10000, 12 months, Calculate → $10,425.00 |

**Prompt 1:**
```
We're doing spec-driven development. The spec is demo/sdd/SPEC-cd-calculator.md and it is the source of truth.

Build the CD calculator page at app/bank-clone-app/calculators/cd/page.js exactly as the spec says. Match the style of the existing calculators page. Don't add anything the spec doesn't ask for.

Kane CLI already designed tests from this spec in demo/sdd/.testmuai/tests. From inside demo/sdd, run each test once, one at a time (never two at once):
kane-cli testmd run .testmuai/tests/<file>_test.md --agent --headless
If a test fails, check the spec first. Fix the code if the code is wrong. If you think a test doesn't match the spec, stop and tell me instead of editing the test.
```

---

## Part 4: Proof, poora spec covered

| ID | Screen pe |
|---|---|
| S4-1 | Terminal (Claude ke bahar): `cd ~/my-testing-repo-main/demo/sdd` phir `kane-cli testrun run --match '_test.md'`. Sab tests ek ke baad ek, summary table mein sab passed |
| S4-2 | `kane-cli cover`: har use-case / requirement ke saamne proven. Yahan 3 sec ruko |
| S4-3 | (Optional) `kane-cli cover gaps`: agar kuch baaki hai to list. Jo aaye wahi dikhao |

---

## Part 5: Spec badla, tests aur code peeche aate hain

| ID | Screen pe |
|---|---|
| S5-1 | Editor: `changes/SPEC-cd-calculator-v2.md` ka content `SPEC-cd-calculator.md` mein paste karke save (ya terminal: `cp changes/SPEC-cd-calculator-v2.md SPEC-cd-calculator.md`). Phir `git diff SPEC-cd-calculator.md`: 36 months aur $1,000 wali lines highlight |
| S5-2 | `kane-cli context ingest SPEC-cd-calculator.md` (naya version add hota hai). Chat aaye to band karo ya skip |
| S5-3 | `kane-cli maintain reconcile`. Kane CLI batata hai spec mein kya badla aur kaunse tests badlenge (naya 36-month test, minimum deposit wala test $1,000). Har proposal **approve** karo |
| S5-4 | `kane-cli testrun run --match '_test.md'`: naye / badle tests **FAIL** (app abhi purana spec follow kar raha hai). Yeh red dikhana important hai |
| S5-5 | Claude Code mein **Prompt 2**. Claude spec diff padhta hai, code update, tests chalata hai, sab PASSED |
| S5-6 | `kane-cli cover`: phir se sab proven |

**Prompt 2:**
```
The spec demo/sdd/SPEC-cd-calculator.md changed to version 2. Run git diff on it to see what changed, and update the CD calculator page to match. Kane CLI has already updated the tests in demo/sdd/.testmuai/tests for the new spec.

From inside demo/sdd, run every test one at a time with:
kane-cli testmd run .testmuai/tests/<file>_test.md --agent --headless
Fix the code until all of them pass. Don't edit the tests.
```

> `maintain reconcile` kuch propose na kare ya error de to fallback: `kane-cli context list --stale` (kaunse items purane ho gaye), phir `kane-cli design tests --use-case uc-1 --max 8 --force`. Jo bhi screen aaye, sach dikhao aur mujhe ek line likh dena.

---

## Shoot ke baad (camera band)
```bash
cd ~/my-testing-repo-main
git checkout mobile-shopkart     # ya jo branch pe kaam chal raha tha
```
`demo/sdd-cd-calculator` branch delete mat karna. Commit mat karna jab tak main na bolun.

## Dena kaise hai
1. Har shot alag file `~/Downloads/sdd-raw/S2-4.mov`, ya ek lambi recording isi order mein.
2. Shot ke shuru mein 2 sec idle, result pe 3 sec ruko.
3. Jo alag hua (chat ke sawaal, kisi test ka pehli baar fail, reconcile ki screen), uski ek line likh dena. VO usi hisaab se likhungi.

## Avoid
- Do Kane CLI commands ek saath mat chalana. Claude Code jab test chala raha ho, tab tum terminal mein Kane CLI mat chalana. `context` / `design` / `maintain` ek waqt mein ek hi.
- `.context/` folder ke andar kuch haath se edit mat karna.
- Test file ko pass karwane ke liye edit mat karna. Spec badlo, tests Kane CLI badlega.
- Access key, email, inbox screen pe nahi.
