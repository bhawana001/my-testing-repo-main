# Shoot steps: Kane CLI inside Google Antigravity (1 to 2 min video)

**Kahani:** Antigravity ke AI agent ko main normal shabdon mein bolti hoon "mera shopping app test karo". TestMu AI plugin ki wajah se agent Kane CLI chalata hai, Kane CLI asli browser mein checkout karta hai aur bug pakadta hai (Pay ke baad "Processing…" pe atak jaata hai). Agent code fix karta hai, Kane CLI dobara chalata hai, pass.

**Dry run (20 Nov, maine chala ke dekha):** Kane CLI ne bug pakda: "Successful checkout remains stuck on Processing", type **application issue**. Ek run lagbhag 4 se 5 min leta hai, poora record karo, main fast kar dungi.

Sab ready hai: `~/flaky-demo` mein ShopKart ka checkout bug ON hai, Kane CLI install aur login hai.

---

## A. Recording se pehle (camera band)

1. Gmail, Slack band. Do Not Disturb ON.
2. **Antigravity** app kholo.
3. Left sidebar mein **Customizations** pe click (Automations ke neeche).
4. Upar **Marketplace** tab kholo.
5. Search box mein `TestMu AI` likho. Card pe click karo.
6. **Add** dabao.
7. Browser khulega TestMu AI sign-in ke liye. Sign in karo (yeh camera pe nahi, email dikhta hai).
8. Wapas Antigravity mein: **Customizations** > **MCP Servers**. `testmu-ai` ke saamne green / connected dikhna chahiye. "Unauthorized" ho to **Authenticate** dabao.
9. Antigravity mein File > Open Folder > `flaky-demo` (home folder mein) > Open.
10. Antigravity ka terminal kholo. Paste, Enter:
    ```
    npm run dev -- -p 4400
    ```
    (Agar "port already in use" aaye, to app pehle se chal raha hai, theek hai, aage badho.)
11. Chrome mein kholo: `http://localhost:4400/shop-clone-app`. ShopKart dikhe.
12. Layout: left Antigravity (agent panel khula), right Chrome. Font bada.
13. Recording start.

> Agar Marketplace mein TestMu AI na mile: Antigravity terminal mein yeh do commands chalao (camera band), phir step 8:
> ```
> git clone https://github.com/LambdaTest/mcp-server-guide.git ~/mcp-server-guide
> agy plugin install ~/mcp-server-guide/antigravity
> ```

---

## B. Plugin dikhao (15 sec)

14. **Customizations** > **Marketplace** > TestMu AI card kholo. "Added" dikhe. 3 sec ruko.
15. Card pe **Skills** tab: `/kanecli-skill` dikhe. 3 sec ruko.

## C. Agent ko bolo app test kare

16. Agent chat box pe click.
17. Yeh paste karo, Enter:

```
/kanecli-skill Open my shopping app at http://localhost:4400/shop-clone-app and test if it's working. Use Kane CLI to add the first product to the cart, go to checkout, fill in the shipping and payment details, click Pay, and verify the order confirmation appears. If it fails, find the cause in app/shop-clone-app/checkout/page.js, fix it, and run the same Kane CLI test again.
```

18. Agent jab bhi permission maange (terminal command chalana, file edit), **Allow / Accept** dabao.
19. Bas dekhti raho. Agent `kane-cli run ...` chalayega. 4 se 5 min lagenge, poora record karo.
20. Kane CLI ka result aayega: **failed**, checkout "Processing…" pe atka. Agent ke message mein yeh line aaye to 3 sec ruko.

## D. Agent fix karta hai, Kane CLI dobara

21. Agent `checkout/page.js` kholega aur fix karega. Code change (diff) dikhe to 3 sec ruko.
22. Agent wahi Kane CLI test dobara chalayega. Phir 4 se 5 min, record karte raho.
23. Result: **passed**, order confirmation dikha. Agent ka final summary aaye to 5 sec ruko.
24. (Optional) Agent ke message mein evidence / share link ho to us pe click, browser mein Kane CLI ka report 5 sec dikhao.
25. Recording stop.

---

## E. Recording ke baad (camera band)

26. Dobara record karna ho to bug wapas ON karo. Antigravity terminal mein (`flaky-demo` folder mein):
    ```
    node demo/demo-toggle.mjs paybug
    ```
27. File ka naam mujhe bata do. Main 1 se 2 min mein edit karungi.

## Dhyan rakhna
- Sign-in page, email, access key camera pe nahi.
- Agent ke chalte waqt tum terminal mein khud Kane CLI mat chalana.
- Agar agent `/kanecli-skill` na pehchane, prompt se `/kanecli-skill ` hata ke wahi text bhejo, phir bhi woh Kane CLI chalayega kyunki prompt mein likha hai.
- Ek poore take mein Kane CLI do baar chalta hai (fail, phir pass), credits lagte hain. 2 se zyada take mat karna.
