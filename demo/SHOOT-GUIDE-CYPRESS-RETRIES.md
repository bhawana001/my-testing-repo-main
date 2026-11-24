# Shoot steps: Cypress test retries for flaky tests

Bas upar se neeche, ek ek step karti jao. Cypress install ho chuka hai aur maine sab chala ke check kar liya hai (19 Nov).
Har result pe 3 sec ruko.

**Retries kya hain:** test fail hua, to Cypress usi test ko apne aap dobara chalata hai. Agar dobara pass ho gaya, test pass, aur Cypress output mein dikhata hai ki pehli attempt fail hui thi.
**Yahan flaky kyun hai:** wahi "Today's rates" page. Rates 0.3 se 7 second mein aate hain, Cypress default 4 second wait karta hai.
**Video ki kahani:** flaky test dikhao, retries on karo (poore project ke liye, phir sirf ek test ke liye), output mein "Attempt 1 of 3" dikhao, aur end mein bolo: retries sirf bandage hai, asli fix bhi dikhao.

Dry run result: bina retries 4 mein se 2 fail. Retries ke saath 3/3 pass, ek run mein "(Attempt 1 of 3)" dikha. Fixed test 3/3 pass.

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
   cd cypress-demo
   ```
6. Check karo Cypress chalta hai. Paste, Enter:
   ```
   npx cypress verify
   ```
   "Verified Cypress!" aana chahiye. Agar `bad option: --no-sandbox` jaisa error aaye, pehle yeh chalao, phir dobara verify:
   ```
   unset ELECTRON_RUN_AS_NODE
   ```
7. `clear`, Enter. Layout: left VS Code, right Chrome (`http://localhost:4400/bank-clone-app/rates` khula). Terminal font bada.
8. Recording start.

---

## B. Flaky Cypress test

9. Chrome mein rates page pe Cmd + R 2 se 3 baar. Loading time har baar alag. 3 sec ruko.
10. VS Code left side: `cypress-demo` > `cypress` > `e2e` > `rates.cy.js` kholo. 3 sec ruko.
11. Terminal 2. Paste, Enter:
    ```
    npx cypress run --spec cypress/e2e/rates.cy.js
    ```
12. Result pe 3 sec ruko.
13. Upar arrow, Enter. 3 se 4 baar chalao jab tak ek **passing** aur ek **failing** dono dikh jayein. Fail wale mein `Timed out retrying after 4000ms` pe 3 sec ruko.

## C. Poore project ke liye retries

14. VS Code mein `cypress-demo` > `cypress.config.js` kholo.
15. `module.exports = defineConfig({` ke theek neeche nayi line pe yeh paste karo:
    ```
      retries: { runMode: 2, openMode: 0 },
    ```
16. Cmd + S. Is line pe 3 sec ruko. (`runMode: 2` matlab `cypress run` mein fail hone pe 2 baar aur try. `openMode: 0` matlab Cypress app mein khud chalate waqt retry nahi.)
17. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx cypress run --spec cypress/e2e/rates.cy.js
    ```
18. 3 se 4 baar chalao (upar arrow, Enter). Jab output mein **(Attempt 1 of 3)** dikhe aur neeche phir bhi **1 passing**, wahan 5 sec ruko. Yahi retry hai: pehli attempt fail, doosri pass.

## D. Sirf ek test ke liye retries

19. `rates.cy.js` kholo.
20. Is line ko:
    ```
      it("shows the High-Yield Savings rate", () => {
    ```
    badal ke yeh karo:
    ```
      it("shows the High-Yield Savings rate", { retries: 3 }, () => {
    ```
21. Cmd + S. `{ retries: 3 }` pe 3 sec ruko. (Yeh sirf is test ke liye config ko override karta hai.)
22. Terminal 2: `clear`, Enter. Upar arrow se wahi run command, Enter. 3 sec ruko.

## E. Retries bandage hai, asli fix

23. `cypress` > `e2e` > `rates-fixed.cy.js` kholo.
24. `cy.intercept` aur `cy.wait("@rates")` wali lines pe 3 sec ruko (pehle rates request ka wait, phir check).
25. Terminal 2: `clear`, Enter. Paste, Enter:
    ```
    npx cypress run --spec cypress/e2e/rates-fixed.cy.js
    ```
26. **1 passing**, bina kisi Attempt ke. Upar arrow, Enter, 2 baar aur. Har baar pass. 5 sec ruko.
27. Recording stop.

---

## F. Recording ke baad

28. Terminal 1 mein Ctrl + C.
29. Retake karna ho to step 15 aur 20 wali lines wapas hata do (Cmd + Z), file save.
30. File ka naam mujhe bata do.

## Dhyan rakhna
- Port 4400 hi rakhna, `cypress.config.js` mein baseUrl usi pe hai.
- Agar koi run "Timed out waiting for the browser to connect" pe atak jaaye, Ctrl + C dabao aur us command ke end mein ` --browser chrome` jod ke dobara chalao. Baaki sab same.
- Step 18 mein agar 4 runs mein bhi "Attempt" na dikhe (sab pehli baar mein pass), 2 se 3 baar aur chala lo. Flaky hai, kabhi kabhi hi aata hai.
