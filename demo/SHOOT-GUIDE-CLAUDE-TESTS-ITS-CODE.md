# Shoot guide: How to make Claude Code test its own code before you merge

Long-form video (15–20 min). Tum Claude Code se ek chhota app banwaogi, aur har feature ke baad
**Claude Code khud Kane CLI call karega** real browser mein check karne ke liye. Tum sirf prompts paste karogi.
Har part ek alag **type of testing** dikhata hai.

**Ek line ka message:** "Claude Code ne code likha. Kane CLI ne real browser mein prove kiya ki woh chalta hai. Tab merge hua."

---

## Kya banana hai: **Splitwyse** (Splitwise clone, repo ka naya eval app)

Kyun yeh app: Splitwise jaisa clone, repo mein app #51 banega. Chhota hai (Claude 2–3 prompts mein bana dega), par isme har type ka test fit hota hai:

| Feature | Kaunsa testing type dikhega |
|---|---|
| Log in with email + OTP | Human-in-the-loop (Kane OTP ke liye ruk ke tumse poochta hai) |
| Add people, add expense | Functional / happy path |
| "Who owes whom" balances | Logic / math (rounding bugs yahin aate hain) |
| Amount field validation | Negative testing (empty, minus, text) |
| Data reload ke baad bhi rahe | Storage / persistence (localStorage) |
| Page health | Console errors + network + performance (Core Web Vitals) |
| Redesign | Visual check (button dikh raha hai ya nahi) |
| Refactor | Regression suite (saare tests ek run mein) + PR proof |

---

## Part 0: Taiyari (camera band)

App **isi repo mein** banega (`my-testing-repo-main`), baaki 50 clone apps jaisa:
`app/splitwise-clone-app/`, brand naam **Splitwyse** (fictional, jaise Buddypay, Slaick).

```bash
cd ~/my-testing-repo-main
git checkout -b feat/splitwise-clone        # alag branch, taaki end mein "merge" dikha sako

# Kane CLI latest + login
npm install -g @testmuai/kane-cli@latest
kane-cli login
kane-cli balance                            # credits note karo

# Kane ka skill Claude Code mein (isse Claude ko pata chalta hai Kane kaise call karna hai)
kane-cli install skill

# Port 3000 pe WhatsApp bridge hai, isliye app 4321 pe chalegi:
npm run dev -- -p 4321                      # alag terminal, camera pe nahi

claude                                      # Claude Code isi repo mein kholo
```
Check: http://localhost:4321/venmo-clone-app khulna chahiye (matlab repo chal raha hai).

> Kane runs **ek ke baad ek**, parallel nahi. Agar Claude do runs ek saath chalaye, bolo "run them one at a time".

---

## Part 1: Rule set karo (intro ke baad pehla shot)

**Yeh sabse important shot hai.** Isse video ka title sach hota hai. Repo mein abhi `CLAUDE.md` nahi hai, Claude bana dega.

**Prompt 1 (paste karo):**
```
Create a CLAUDE.md at the repo root with this rule:

## Definition of done
- The dev server runs on http://localhost:4321.
- After every feature, verify it in a real browser with kane-cli before saying it is done:
  kane-cli run "<objective>" --url http://localhost:4321/<page> --agent
- Read the final run_end line. If it failed, fix the code and run kane-cli again.
- Never tell me a feature works unless kane-cli passed. Paste the share link in your summary.
- Run kane-cli runs one at a time, never in parallel.
```

**Bolna hai:** "Ab Claude ka 'done' ka matlab hai: Kane ne real browser mein pass kiya."

---

## Part 2: Build + happy path (functional testing)

**Prompt 2:**
```
Add a new clone app to this repo, built exactly like the existing ones (look at
app/venmo-clone-app and app/clones/kit first):
- Path app/splitwise-clone-app, brand "Splitwyse" (a Splitwise clone), layout.js imports
  ../clones/kit/kit.css, shared.js holds BRAND, seed data and the maths, state via createStore
  with ?reset=true support, stable data-testid attributes.
- Features: a group "Goa Trip"; add people; add an expense (description, amount, who paid,
  split equally between selected people); expense list; a Balances panel that says who owes
  whom, e.g. "Bob owes Alice $25.00".
- Register it in lib/clone-map.json like the other entities.
Then verify with kane-cli on http://localhost:4321/splitwise-clone-app?reset=true: add Alice
and Bob, add "Dinner" $50 paid by Alice split between both, and check the balance says
Bob owes Alice $25.00.
```

**Dikhana hai:** Claude pehle venmo app padhta hai (repo conventions follow karta hai) → code likhta hai →
khud `kane-cli run …` chalata hai → PASSED → share link.
Claude ne kaunsi command chalayi, woh terminal mein zoom karo. Yahi "Claude test karta hai" ka proof hai.

---

## Part 3: Logic test (math, rounding)

**Prompt 3:**
```
Now test the tricky math with kane-cli: add Alice, Bob and Carol, add "Taxi" $100 paid by Alice
split between all three. Each share is $33.33 or $33.34. Verify the balances add up to exactly
$100.00 owed in total and nobody's balance shows more than 2 decimal places.
```

**Kya ho sakta hai:** 3-way split mein rounding bug aam hai ($33.33 × 3 = $99.99).
- Agar Kane FAIL kare → **best shot**: Claude bug padhta hai, fix karta hai, Kane dobara chalata hai, PASSED.
- Agar pass ho jaaye → bhi theek, bolo "math sahi hai, aur ab yeh proof mere paas hai".
> Fake bug mat banao camera pe. Jo hua wahi dikhao.

---

## Part 4: Negative testing (form validation)

**Prompt 4:**
```
Add validation to the expense form: amount must be a positive number, description is required.
Then use kane-cli to try to submit: an empty amount, -20, and "abc". Verify each one shows an
error message and no expense is added to the list.
```

**Dikhana hai:** Kane galat inputs daal ke check karta hai ki app inko reject karta hai.
**Bolna hai:** "Happy path toh sab test karte hain. Galat input wala path users sabse pehle todte hain."

---

## Part 5: Storage / persistence

**Prompt 5:**
```
Save people and expenses in localStorage so they survive a page reload.
Verify with kane-cli: add Alice, Bob and one expense, reload the page, and check the same
people, expense and balance are still shown. Also check localStorage contains the saved expense.
```

**Dikhana hai:** reload ke baad data wahi hai. Kane localStorage bhi padhta hai (devtools check).

---

## Part 6: Console, network, performance (page health)

**Prompt 6 (wording exact rakho, warna false-fail hota hai):**
```
Run a health check with kane-cli on http://localhost:4321/splitwise-clone-app:
- Console: pass if the page's own JavaScript throws zero uncaught exceptions. Missing-resource
  404s and deprecation warnings are reported but do not fail the check.
- Network: all requests succeed; a 3xx that ends in a 2xx counts as success.
- Performance: click "Add expense" once first, then read LCP, CLS and INP once each.
  If a metric is unavailable, record "not available" and move on.
```

**Dikhana hai:** ek hi run mein console + network + Core Web Vitals. Evidence report mein dikhao.

---

## Part 7: Login with OTP (human-in-the-loop)

**Prompt 7:**
```
Add a sign-in screen to Splitwyse: enter email, click "Send code", then enter a 6-digit code.
Deliver the code through the repo's simulated /inbox, the same way the other clone apps send
OTPs (never show it on the sign-in page).
Then verify login with kane-cli in interactive mode (not --agent) so Kane asks me for the code.
```

**Dikhana hai:** Kane OTP pe ruk ke **tumse** code maangta hai. Tum dusre tab mein `/inbox` khol ke code dekhti ho, terminal mein type karti ho, Kane aage badhta hai.
**Bolna hai:** "Real apps mein OTP, CAPTCHA, MFA hote hain. Kane wahan rukta hai, test chhodta nahi."
> Dry-run zaroor karo. Agar Claude ise --agent mode mein chala de, toh Ask prompt nahi aayega. Tab tum khud right terminal mein `kane-cli run "…" --url http://localhost:4321` chalao.

---

## Part 8: Visual change (kya user ko dikh raha hai?)

**Prompt 8:**
```
Redesign the app with a dark theme. After the redesign, verify with kane-cli that the
"Add expense" button and the Balances panel are clearly visible to a user, with readable text
that stands out from the background.
```

**Dikhana hai:** redesign ke baad Kane screen dekh ke check karta hai ki text readable hai.
Dark theme mein contrast bug aam hai. Agar Kane pakde, Claude fix kare, dobara PASSED.

---

## Part 9: Tests save karo + regression before merge (climax)

**Prompt 9:**
```
Save the flows we verified (happy path, 3-way split, validation, reload, login) as kane-cli
test files in tests/splitwise/, one *_test.md per flow like the other entities in tests/,
with one verify at the end of each step. Use http://localhost:4321/splitwise-clone-app?reset=true
as the start URL so every run starts from the seed data.
```

Phir:

**Prompt 10:**
```
Refactor the balance calculation into its own module and add a "Settle up" button that clears
what Bob owes Alice. Then run the whole regression suite with
kane-cli testrun run tests/splitwise/*_test.md
and tell me what passed and failed, with the share links, before I merge.
```

**Dikhana hai:** refactor ke baad saare tests ek run mein. Agar kuch toota, Claude fix kare, suite dobara green.
**Climax line:** "Yeh PR ab merge ho sakta hai, kyunki har flow real browser mein pass hua, aur proof link PR mein hai."

**End shot (merge):** Claude se bolo:
```
Commit this on feat/splitwise-clone, push it, and open a PR to main with the Kane share links
in the description.
```
PR page pe share links dikhao. Phir merge button. Yahi title ka payoff hai.

---

## Part 10: CI mein bhi (sirf dikhana, run karna zaroori nahi)

**Prompt 11:**
```
Add a GitHub Actions workflow that starts the app and runs kane-cli testrun on every pull request,
using LT_USERNAME and LT_ACCESS_KEY secrets, so the PR fails if any test fails.
```
Workflow file camera pe dikhao. **Bolna hai:** "Local pe Claude test karta hai, CI mein har PR pe wahi tests."

---

## Video structure (approx timings)

| Time | Part |
|---|---|
| 0:00–1:30 | Hook + problem: "AI code likhta hai, par check kaun karta hai?" |
| 1:30–3:00 | Part 0 + 1: setup + CLAUDE.md rule |
| 3:00–6:00 | Part 2: build + first Kane run |
| 6:00–8:00 | Part 3: math / rounding |
| 8:00–9:30 | Part 4: negative tests |
| 9:30–11:00 | Part 5: storage |
| 11:00–12:30 | Part 6: console / network / performance |
| 12:30–14:00 | Part 7: OTP |
| 14:00–15:30 | Part 8: visual |
| 15:30–18:30 | Part 9: regression + merge |
| 18:30–19:30 | Part 10 CI + close |

Long Kane runs ko edit mein 4× kar denge (pichle videos jaisa), aur har part ke pehle card.

---

## Recording tips

- **Screen layout:** left = Claude Code terminal, right = Chrome jo Kane chalata hai. Prompts mein "show me the browser" likha hai taaki headed chale.
- **Har part ke baad** evidence/share link ek baar kholo (2–3 sec kaafi hai).
- **Credits:** shuru aur end mein `kane-cli balance`. "Sasta hai" tab hi bolna jab number dikhe.
- **Kuch fail ho toh cut mat karo.** Claude ka fail → fix → re-run hi is video ka asli point hai.
- **Claude bina Kane chalaye "done" bole** toh bolo: "You didn't run kane-cli. Follow CLAUDE.md." Yeh bhi achha shot hai.

## Avoid

- Parallel Kane runs (local pe ek ke baad ek).
- Mobile widths (Kane CLI desktop pe 800px se neeche nahi jaata).
- Repo ke baaki 50 apps ko chhedna (Claude sirf `app/splitwise-clone-app`, `lib/clone-map.json`, `tests/splitwise/` aur `CLAUDE.md` badle).
- Camera pe khud bug daalna aur bolna ki Claude ne galti ki. Agar demo ke liye bug daalna hai, saaf bolo "maine bug daala".
