# Shoot steps: Reproducing a flaky Playwright test

Bas upar se neeche, ek ek step karti jao. Sab ready hai aur maine chala ke check kar liya hai (19 Nov).
Har result pe 3 sec ruko. Kuch galat ho to recording mat roko, wahi step dobara kar lo.

**Flaky test kya hota hai:** code same, test same, phir bhi kabhi pass, kabhi fail. Yahan wajah: "Today's rates" page ke rates API se 0.3 se 7 second mein aate hain, aur Playwright ka assertion sirf 5 second wait karta hai. Jab API 5 sec se jaldi aaye, pass. Late aaye, fail.
**Video ki kahani:** flaky test dikhao, 20 baar chala ke flakiness pakdo, phir failure ko jaan bujh ke har baar laao (ab debug kar sakte ho), phir asli fix.

Dry run result: 20 runs mein 3 se 5 fail. On-purpose wala har baar fail. Fixed wala 20/20 pass.

---

## A. Recording se pehle (camera band)

1. Gmail, Slack band karo. Do Not Disturb ON.
2. VS Code mein File > Open Folder > `flaky-demo` (home folder mein) > Open.
3. Terminal kholo (Ctrl + `). Yeh **Terminal 1**. Paste karo, Enter:
   ```
   npm run dev -- -p 4400
   ```
4. "Ready" aane tak ruko. Terminal 1 ko ab chhoona nahi.
5. Terminal panel mein **+** dabao. Yeh **Terminal 2**. Paste karo, Enter:
   ```
   cd flaky
   ```
6. Chrome mein kholo: `http://localhost:4400/bank-clone-app/rates` (ek baar load hone do, pehli baar thoda time lagta hai).
7. Layout: left VS Code, right Chrome. Terminal font bada (Cmd + `+`).
8. Recording start karo.

---

## B. Flaky page dikhao

9. Chrome mein rates page pe Cmd + R dabao. "Loading today's rates…" dikhega, phir table. 3 sec ruko.
10. Cmd + R 3 se 4 baar aur dabao. Har baar loading ka time alag hai (kabhi turant, kabhi 6 sec). Yahi flakiness ki jad hai.

## C. Test dikhao aur chalao

11. VS Code left side: `flaky` > `tests` > `rates.spec.js` kholo. 3 sec ruko (do lines: page kholo, 4.34% dikhna chahiye).
12. Terminal 2 pe click. Paste karo, Enter:
    ```
    npx playwright test rates.spec.js
    ```
13. Result pe 3 sec ruko (pass ya fail, jo bhi aaye).
14. Upar arrow dabao, Enter. Dobara chalao. 3 se 4 baar karo jab tak ek pass aur ek fail dono na dikh jayein.

## D. Flakiness pakdo: 20 baar chalao

15. `clear`, Enter.
16. Paste karo, Enter:
    ```
    npx playwright test rates.spec.js --repeat-each=20
    ```
17. End pe kuch aisa aayega: **5 failed, 15 passed**. 3 sec ruko. (Same test, same code, alag result.)
18. Paste karo, Enter:
    ```
    npx playwright show-report
    ```
19. Browser mein report khulegi. Ek **failed** test pe click karo.
20. Error dikhao: `expect(locator).toBeVisible() failed`, `Timeout: 5000ms`, `element(s) not found`. 3 sec ruko.
21. Neeche screenshot tak scroll karo: page abhi bhi "Loading today's rates…" pe hai. 3 sec ruko.
22. Terminal 2 pe click, Ctrl + C (report band).

## E. Failure jaan bujh ke laao

23. VS Code mein `tests` > `rates-slow-on-purpose.spec.js` kholo.
24. `page.route` wali lines pe 3 sec ruko (yeh API ko 6 second rok deta hai, assertion ke 5 second se zyada).
25. Terminal 2: `clear`, Enter. Paste karo, Enter:
    ```
    npx playwright test rates-slow-on-purpose.spec.js --repeat-each=5
    ```
26. **5 failed**. Har baar fail. 3 sec ruko. Ab bug repeat ho raha hai, isliye debug kar sakte hain.
27. (Optional) Chrome mein kholo: `http://localhost:4400/bank-clone-app/rates?delay=6000`. Loading 6 sec rehti hai. 3 sec ruko.

## F. Asli fix

28. VS Code mein `tests` > `rates-fixed.spec.js` kholo.
29. `waitForResponse` wali line pe 3 sec ruko (pehle rates aane ka wait, phir check).
30. Terminal 2: `clear`, Enter. Paste karo, Enter:
    ```
    npx playwright test rates-fixed.spec.js --repeat-each=20
    ```
31. **20 passed**. 5 sec ruko.
32. Recording stop.

---

## G. Recording ke baad

33. Terminal 1 mein Ctrl + C (app band).
34. File ka naam mujhe bata do.

## Dhyan rakhna
- Port 4400 hi rakhna, tests usi pe set hain.
- Step 17 mein numbers har baar alag aayenge. Jo aaye wahi sahi hai, yahi flaky ka point hai. Agar 0 failed aaye, step 16 dobara chalao.
