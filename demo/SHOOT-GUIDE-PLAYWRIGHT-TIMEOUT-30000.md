# Shoot steps: Fixing the Playwright "Timeout 30000ms exceeded" error

Bas upar se neeche, ek ek step karti jao. Sab ready hai aur maine chala ke check kar liya hai (19 Nov).
Har result pe 3 sec ruko. Har failing test 30 second leta hai, poora wait record karo, main fast kar dungi.

**Yeh error kya hai:** Playwright har test ko 30 second deta hai. Test 30 sec mein khatam nahi hua, to woh ruk jaata hai aur bolta hai `Test timeout of 30000ms exceeded`. (Kuch commands aur purane versions mein yahi `Timeout 30000ms exceeded` likha aata hai, matlab same.) 30000 ms = 30 second.
**Teen common wajah, teeno is video mein:**
1. Locator galat hai, element page pe hai hi nahi, Playwright dhoondhta rehta hai.
2. Page sach mein 30 sec se slow hai.
3. `networkidle` ka wait, par page baar baar network call karta hai, to "idle" kabhi hota hi nahi.

Har wajah ke liye: fail dikhao, error padho, fix dikhao, pass dikhao.

Dry run result: teeno failing tests ne `Test timeout of 30000ms exceeded` diya, teeno fixed tests pass.

---

## A. Recording se pehle (camera band)

1. Gmail, Slack band. Do Not Disturb ON.
2. VS Code mein File > Open Folder > `flaky-demo` > Open.
3. Terminal kholo (Ctrl + `). **Terminal 1**. Paste, Enter:
   ```
   npm run dev -- -p 4400
   ```
4. "Ready" aane tak ruko. Terminal 1 ko ab chhoona nahi.
5. Terminal panel mein **+**. **Terminal 2**. Paste, Enter:
   ```
   cd flaky
   ```
6. Chrome mein kholo: `http://localhost:4400/bank-clone-app/rates?delay=300`
7. Layout: left VS Code, right Chrome. Terminal font bada.
8. Recording start.

---

## B. Timeout kahan set hai

9. VS Code left side: `flaky` > `playwright.config.js` kholo.
10. `timeout: 30000` wali line pe 3 sec ruko. (Yahi 30 second hai.)

## C. Wajah 1: galat locator

11. `tests` > `timeout-locator.spec.js` kholo. "View CD details" link pe click wali line pe 3 sec ruko.
12. Chrome mein rates page dikhao. "View CD details" naam ka koi link nahi hai. 3 sec ruko.
13. Terminal 2 pe click. Paste, Enter:
    ```
    npx playwright test timeout-locator.spec.js
    ```
14. 30 sec ruko. Error aayega: `locator.click: Test timeout of 30000ms exceeded` aur `waiting for getByRole('link', { name: 'View CD details' })`. 3 sec ruko.
15. `tests` > `timeout-locator-fixed.spec.js` kholo. Ab test woh cheez dhoondhta hai jo page pe sach mein hai ("12-month CD"). 3 sec ruko.
16. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test timeout-locator-fixed.spec.js
    ```
17. **1 passed**. 3 sec ruko.

## D. Wajah 2: page sach mein slow hai

18. Chrome mein kholo: `http://localhost:4400/bank-clone-app/rates?delay=35000`. "Loading today's rates…" 35 sec tak rahega. 5 sec dikhao, bas.
19. `tests` > `timeout-slow.spec.js` kholo. 3 sec ruko.
20. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test timeout-slow.spec.js
    ```
21. 30 sec ruko. Error: `Test timeout of 30000ms exceeded` aur `waiting for getByRole('cell', { name: '4.34%' })`. 3 sec ruko.
22. `tests` > `timeout-slow-fixed.spec.js` kholo. `test.setTimeout(60000)` line pe 3 sec ruko (sirf is slow test ko 60 sec diye, baaki sab 30 pe hi).
23. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test timeout-slow-fixed.spec.js
    ```
24. Lagbhag 36 sec mein **1 passed**. 3 sec ruko.

## E. Wajah 3: networkidle jo kabhi aata hi nahi

25. Chrome mein kholo: `http://localhost:4400/bank-clone-app/rates?delay=300`. Neeche "Checked for new rates N times" ka number lagataar badhta dikhe. 5 sec ruko.
26. `tests` > `timeout-networkidle.spec.js` kholo. `waitForLoadState("networkidle")` line pe 3 sec ruko.
27. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test timeout-networkidle.spec.js
    ```
28. 30 sec ruko. Error: `page.waitForLoadState: Test timeout of 30000ms exceeded`. 3 sec ruko.
29. `tests` > `timeout-networkidle-fixed.spec.js` kholo. networkidle wali line hata di, ab seedha 4.34% ka wait. 3 sec ruko.
30. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test timeout-networkidle-fixed.spec.js
    ```
31. **1 passed**, 2 se 3 sec mein. 3 sec ruko.

## F. Saare fix ek saath

32. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx playwright test fixed
    ```
33. **4 passed** (teeno timeout fix + flaky wala fix). 5 sec ruko.
34. Recording stop.

---

## G. Recording ke baad

35. Terminal 1 mein Ctrl + C.
36. File ka naam mujhe bata do.

## Dhyan rakhna
- `playwright.config.js` mein `timeout: 30000` ko badha ke "fix" mat dikhana. Woh asli wajah chhupa deta hai. Sirf step 22 jaisa, ek slow test ko zyada time.
- Port 4400 hi rakhna.
