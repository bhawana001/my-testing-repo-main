# Shoot steps: GitHub Actions + Playwright + AI

Bas upar se neeche, ek ek step karti jao. Sab setup ho chuka hai aur GitHub pe test bhi ho chuka hai.
Har result pe 3 sec ruko. Kuch galat ho jaye to recording mat roko, wahi step dobara kar lo, main edit mein kaat dungi.

---

## A. Recording se pehle (camera band)

1. Gmail, Slack band karo. Do Not Disturb ON karo.
2. VS Code kholo. Menu > File > Open Folder > `ci-demo` (home folder mein hai) > Open.
3. VS Code mein terminal kholo (Ctrl + `). Yeh **Terminal 1** hai.
4. Terminal 1 mein yeh paste karo, Enter:
   ```
   npm run dev -- -p 4321
   ```
5. "Ready" likha aane tak ruko. Terminal 1 ko ab chhoona nahi, poore shoot mein chalta rahe.
6. Terminal panel mein **+** dabao. Naya terminal khulega. Yeh **Terminal 2** hai. Ab saare commands isi mein.
7. Terminal 2 mein `clear` likho, Enter.
8. Chrome kholo. Ek tab mein yeh kholo: `https://github.com/bhawana001/my-testing-repo-main`
9. Screen aise set karo: left mein VS Code, right mein Chrome.
10. Terminal font bada karo (Cmd + `+` do teen baar).
11. Recording start karo.

---

## B. Tests abhi sirf mere laptop pe hain

12. VS Code left side mein `course` > `tests` > `calculator.spec.js` pe click karo. 3 sec ruko.
13. Terminal 2 pe click karo. Yeh paste karo, Enter:
    ```
    BASE_URL=http://localhost:4321 npm run course:test
    ```
14. Ruko jab tak **10 passed** na aa jaye. 3 sec ruko.
15. `clear` likho, Enter.
16. Yeh paste karo, Enter (Kane CLI wala test):
    ```
    kane-cli run "Enter 85000 as the Annual income and assert the Gross income in the estimate shows \$85,000" --url http://localhost:4321/bank-clone-app/calculators
    ```
17. Chrome ka ek naya window khud khulega aur form bharega. Kuch mat chhoona.
18. Terminal mein **PASSED** aane tak ruko. 3 sec ruko.
19. Agar Kane CLI kuch poochhe (jaise "View evidence?"), to `n` dabao.
20. `clear` likho, Enter.
21. Yeh likho, Enter:
    ```
    ls .github/workflows
    ```
22. 2 sec ruko (yahan koi test pipeline nahi hai, bas yahi dikhana hai).

---

## C. Claude Code pipeline banata hai

23. `clear` likho, Enter.
24. `claude` likho, Enter. Claude Code khulega.
25. Yeh poora text copy karke Claude Code mein paste karo, Enter:

```
I want every pull request to main to run my tests in GitHub Actions. Write .github/workflows/ci.yml with two jobs that run in parallel on ubuntu-latest, each with a 20 minute timeout.

Both jobs: checkout, Node 20 with npm cache, npm ci, npm run build, then start the app with "npm run start -- -p 4321" in the background and wait up to 60 seconds until http://localhost:4321/bank-clone-app/open-account answers.

Job "playwright": install Chromium with its dependencies, run npm run course:test with BASE_URL=http://localhost:4321, and upload course/playwright-report as an artifact even when tests fail.

Job "kane-cli": install Kane CLI with npm install -g @testmuai/kane-cli, then run these two checks as separate steps, using the LT_USERNAME and LT_ACCESS_KEY repo secrets:
kane-cli run "Enter 85000 as the Annual income and assert the Gross income in the estimate shows \$85,000" --url http://localhost:4321/bank-clone-app/calculators --username "$LT_USERNAME" --access-key "$LT_ACCESS_KEY" --agent --headless --timeout 240 --max-steps 20
kane-cli run "Assert High-Yield Savings is listed with 4.34% APY" --url http://localhost:4321/bank-clone-app/open-account --username "$LT_USERNAME" --access-key "$LT_ACCESS_KEY" --agent --headless --timeout 240 --max-steps 20

Keep it short, one comment per step. Don't commit or push, I'll do that.
```

26. Claude file banane ki permission maange to **Yes** dabao.
27. Claude ka kaam khatam hone tak ruko.
28. VS Code left side mein `.github` > `workflows` > `ci.yml` pe click karo.
29. File ko dheere dheere neeche scroll karo, upar se end tak. Kane CLI wali lines pe 2 sec ruko.
30. Claude Code se bahar aao: `/exit` likho, Enter. (Ya Ctrl + C do baar.)

---

## D. PR banao, CI green

31. `clear` likho, Enter.
32. Yeh paste karo, Enter:
    ```
    git add .github/workflows/ci.yml && git commit -m "ci: run Playwright and Kane CLI on every PR"
    ```
33. Yeh paste karo, Enter:
    ```
    git push
    ```
33a. (Camera ke bahar bhi chalega) Yeh paste karo, Enter, taaki `gh` tumhare bhawana001 account se chale:
    ```
    unset GITHUB_TOKEN && gh auth switch --user bhawana001
    ```
34. Yeh paste karo, Enter:
    ```
    gh pr create --base main --title "CI: Playwright and Kane CLI on every PR" --body "Runs the Playwright suite and Kane CLI checks on every pull request."
    ```
35. Terminal mein ek link aayega (github.com/.../pull/...). Us link pe Cmd + click karo. Chrome mein PR khulega.
36. PR page pe neeche scroll karo jahan checks hain. Do checks dikhenge: **playwright** aur **kane-cli**, peele (chal rahe hain). 3 sec ruko.
37. **kane-cli** ke saamne **Details** pe click karo.
38. Left side mein steps chalte dikhenge. Bas dekhti raho. 3 se 4 min lagenge, poora record karo (main fast kar dungi).
39. Jab "Tax calculator" step pe green tick aa jaye, us step pe click karke kholo. 3 sec ruko.
40. Browser ke back button se PR page pe wapas aao.
41. Dono checks green aur **All checks have passed** dikhe. 3 sec ruko.
    (Vercel ka koi aur check bhi dikhe to ignore karo.)

---

## E. Galat change daalo, CI red

42. VS Code mein left side se `app` > `bank-clone-app` > `calculators` > `page.js` kholo.
43. Cmd + G dabao, `79` likho, Enter. Line 79 pe pahunch jaogi.
44. Wahan yeh 3 lines hain:
    ```
        const gross = demo.bug
          ? Number("$" + income)
          : Number(income) || 0;
    ```
45. In teeno lines ko mouse se select karo aur delete karo.
46. Unki jagah yeh ek line paste karo:
    ```
        const gross = Number("$" + income);
    ```
47. Cmd + S se save karo.
48. Terminal 2 pe click karo. `clear`, Enter.
49. Yeh paste karo, Enter:
    ```
    git commit -m "refactor: simplify gross income" app/bank-clone-app/calculators/page.js
    ```
50. Yeh paste karo, Enter:
    ```
    git push
    ```
51. Chrome mein PR page pe jao, refresh karo (Cmd + R).
52. Checks phir peele ho jayenge. Ruko (3 se 4 min). Dono **red X** ho jayenge. 3 sec ruko.
53. **playwright** ke saamne **Details** pe click karo.
54. Red step "Run npm run course:test" pe click karke kholo.
55. Neeche scroll karo jab tak yeh dikhe: `Expected substring: "$85,000"` aur `Received string: "Gross income$NaN"`. 3 sec ruko.
56. Back button se PR page pe wapas aao.
57. **kane-cli** ke saamne **Details** pe click karo.
58. Red step "Tax calculator" pe click karke kholo.
59. Cmd + F dabao, `bug_title` likho, Enter. Yeh line highlight hogi: **Tax calculator renders Gross income as NaN**. 3 sec ruko.
60. Usi line ke paas `application_issue` aur `not converting the entered annual income into a number` bhi hai. Mouse se un pe halka sa ruko, 3 sec.
61. Esc dabao.
    (Browser mein calculator page khud mat kholna. Bug CI ne pakda, yahi dikhana hai.)

---

## F. Claude Code fix karta hai, CI green

62. Terminal 2 pe click karo. `clear`, Enter.
63. `claude` likho, Enter.
64. Yeh poora text copy karke paste karo, Enter:

```
CI failed on my open pull request for this branch.

Use the gh CLI to read the failed logs from both jobs. The Kane CLI job explains what it saw, so use that diagnosis together with the Playwright failure to find the cause in the app code. Fix the code and don't change any tests.

Verify locally against http://localhost:4321, one at a time:
kane-cli run "Enter 85000 as the Annual income and assert the Gross income in the estimate shows \$85,000" --url http://localhost:4321/bank-clone-app/calculators --agent --headless
BASE_URL=http://localhost:4321 npx playwright test --config course/playwright.config.js calculator

When both pass, commit with a clear message and push, then tell me in two lines what broke and what you fixed.
```

65. Claude jab bhi permission maange (gh, kane-cli, file edit, git push), **Yes** dabao.
66. Bas dekhti raho. Claude logs padhega, `page.js` theek karega, Kane CLI chalayega (PASSED), Playwright chalayega (passed), phir push karega.
67. Claude ka last 2 line wala summary aaye to 3 sec ruko.
68. Chrome mein PR page pe jao, refresh karo (Cmd + R).
69. Checks phir peele. Ruko 3 se 4 min.
70. Dono green aur **All checks have passed**. 5 sec ruko.
71. Recording stop karo.

---

## G. Recording ke baad

72. Recording file `~/Downloads` mein rakh do aur mujhe naam bata do.
73. Kuch alag hua ho (koi step fail, Claude ne kuch aur kiya) to ek line mein likh dena.
74. PR ko **merge mat karna**. Cleanup main kar dungi.

## Dhyan rakhna
- GitHub ka Settings ya Secrets page kabhi mat kholna.
- Jab Claude Kane CLI chala raha ho, tum terminal mein Kane CLI mat chalana.
- Kuch bhi atke to mujhe screenshot bhej do, main bata dungi.
