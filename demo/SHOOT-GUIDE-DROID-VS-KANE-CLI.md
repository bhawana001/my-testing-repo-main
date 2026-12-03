# Shoot steps: Droid builds, Kane CLI verifies (60 to 90 sec video)

**Note:** yeh video Factory ke **Droid** ke baare mein hai (jo text tumne paste kiya woh Droid ka hai), Devin ka nahi. Title mein "Droid" likhna.

**Kahani:** Droid ek checkout feature banata hai aur khud bolta hai "kaam ho gaya". Phir ek alag droid, `kane-verifier`, jiska kaam sirf Kane CLI se check karna hai, web aur Android dono pe check karta hai. Web pe Kane CLI bug pakadta hai, Droid fix karta hai, dobara check, sab pass. Mobile wala hissa sabse zyada time lega, kyunki Droid ke paas native mobile testing nahi hai.

**Fair rehna:** Droid ka apna check jo bhi bole, wahi dikhao. Agar Droid khud bhi bug pakad le aur fix kar de, to bhi theek hai: tab video ka focus "alag tool se check" aur "Android app pe bhi test" hoga.

**Dry run (24 Nov, maine chalaya):**
- Web checkout (ShopKart, port 4400): Kane CLI ne pakda "Successful checkout remains stuck on Processing", **application issue**. Ek run 4 se 5 min.
- Android app (ShopKart on emulator kane_pixel): Kane CLI **passed**, "placed an order for Aurora Wireless Headphones", 42 sec.
- `kane-verifier` ka text ready hai (step 13), tum camera pe file banaogi. Backup copy: `demo/kane-verifier.md`.

---

## A. Recording se pehle (camera band)

1. Gmail, Slack band. Do Not Disturb ON.
2. Droid CLI install karo (ek baar). Terminal mein paste, Enter:
   ```
   curl -fsSL https://app.factory.ai/cli | sh
   ```
   (Agar yeh kaam na kare, docs.factory.com pe "Droid CLI quickstart" page se install command copy karo.)
3. Naya terminal kholo, `droid --version` chalao. Version aana chahiye.
4. Android emulator start karo. Paste, Enter:
   ```
   ~/Library/Android/sdk/emulator/emulator -avd kane_pixel &
   ```
   Emulator window khule aur home screen aa jaaye tak ruko (1 se 2 min).
5. ShopKart app saaf karo. Paste, Enter:
   ```
   ~/Library/Android/sdk/platform-tools/adb shell pm clear com.shopkart.demo
   ```
6. VS Code mein `flaky-demo` folder kholo. Terminal 1 mein paste, Enter:
   ```
   npm run dev -- -p 4400
   ```
   "Ready" aane tak ruko. Terminal 1 ko ab chhoona nahi.
7. Chrome mein kholo: `http://localhost:4400/shop-clone-app`. ShopKart dikhe.
8. Ready-made kane-verifier file hatao, taaki camera pe tum khud banao. Terminal 2 kholo (+), paste, Enter:
   ```
   rm ~/flaky-demo/.factory/droids/kane-verifier.md
   ```
   (Tension mat lo, poora text neeche step 13 mein hai, aur ek copy `demo/kane-verifier.md` mein bhi hai.)
9. Droid ek baar chala ke login check karo (camera band, email dikhta hai). Terminal 2 mein:
   ```
   cd ~/flaky-demo && droid
   ```
   Login ho jaaye to `/quit` likho, Enter. Droid band.
10. Layout: left VS Code (editor + terminal), right Chrome, emulator window chhoti side mein. Font bada.
11. Recording start.

---

## A2. kane-verifier banao, camera pe (20 sec)

12. VS Code ke left file list mein `.factory` folder > `droids` folder pe right click > **New File**. Naam likho `kane-verifier.md`, Enter.
13. Yeh poora text paste karo, Cmd + S se save:

```
---
name: kane-verifier
description: Independent checker. Tests the app with Kane CLI and reports pass or fail with evidence. Never edits code.
model: inherit
tools: ["Execute", "Read"]
---

You are kane-verifier. Your only job is to check if the app really works, using Kane CLI. You never edit code or tests.

How to check:
1. Run each check with Kane CLI, one at a time, and always add --agent.
   For the website:
   kane-cli run "<what the user does and what must be true at the end>" --url <url> --agent --headless --timeout 300 --max-steps 30
   For the Android app (ShopKart on the kane_pixel emulator):
   kane-cli run "<what the user does>" --target emulator --device-name kane_pixel --os-version 15 --app /Users/bhawana/my-testing-repo-main/mobile/shopkart-android/dist/ShopKart-1.0.0.apk --agent --timeout 400 --max-steps 30
2. Read the last "run_end" line of the output.
3. For each check, report PASS or FAIL and the one-line summary. For a failure, also report if it is an application issue or a test issue, and the bug title.
4. Add the test_url of every run as the evidence link.
5. Keep the report short: one row per check, then one line on what needs fixing.
```

14. File ko upar se neeche dheere scroll karo, 5 sec. Viewer ko yeh 3 cheezein dikhni chahiye (VO mein main bataungi):
    - `tools: ["Execute", "Read"]`: kane-verifier commands chala sakta hai aur files padh sakta hai, lekin **Edit nahi hai**, to woh code badal hi nahi sakta.
    - "You never edit code or tests": iska kaam sirf check karna hai.
    - Do `kane-cli run` lines: ek website ke liye, ek Android app ke liye.
15. Terminal 2 mein paste, Enter:
    ```
    cd ~/flaky-demo && droid
    ```
16. Droid mein `/droids` likho, Enter. List mein **kane-verifier** dikhe. 3 sec ruko, phir Esc.

## B. Droid feature banata hai (15 sec)

17. Droid mein yeh paste karo, Enter:

```
Add an optional "Order note" text field to the ShopKart checkout page in app/shop-clone-app/checkout/page.js (max 200 characters), and show the note on the order confirmation screen after payment. Keep the existing style.
```

18. Droid permission maange to approve karo. Droid code likhe, bas dekho. Khatam hone tak record karo.

## C. Droid ka apna check (10 sec)

19. Droid mein paste karo, Enter:

```
Check your own work: does checkout now work end to end with an order note? Tell me if it's done.
```

20. Droid jo bhi bole ("done", "works", ya koi issue), us jawab pe 3 sec ruko. Kuch edit mat karna, jo aaye wahi sahi.

## D. Alag checker: kane-verifier (sabse important)

21. Droid mein paste karo, Enter:

```
Use the subagent kane-verifier to check two things, one at a time:
1. Web: open http://localhost:4400/shop-clone-app, add the first product to the cart, go to checkout, fill in the shipping and payment details, type "Leave at the door" as the order note, click Pay, and verify the order confirmation appears with that note.
2. Android: in the ShopKart app on the emulator, open the Aurora Wireless Headphones product, tap Add to cart, open the cart, tap Place order, and verify Order placed! appears.
Report pass or fail for each, with the evidence link.
```

22. Approve permissions. kane-verifier `kane-cli run` chalayega. Web wala 4 se 5 min. Poora record karo (main fast kar dungi).
23. Web result: **FAIL**, checkout "Processing…" pe atka, application issue. 3 sec ruko.
24. Ab Android check chalega. **Emulator window ko bada karo / focus mein lao.** Kane CLI app kholega, product, Add to cart, cart, Place order, "Order placed!". Poora record karo. Yeh video ka sabse zyada time wala hissa hai.
25. Android result: **PASS**. kane-verifier ki report table pe 5 sec ruko.

## E. Droid fix karta hai, dobara check (15 sec)

26. Droid mein paste karo, Enter:

```
Fix the web checkout failure kane-verifier found, without changing any tests. Then use kane-verifier again to re-run only the web check.
```

27. Approve. Droid fix kare (diff dikhe to 3 sec ruko), phir kane-verifier dobara chalaye. 4 se 5 min record karo.
28. Web result: **PASS**, confirmation pe "Leave at the door" note. 5 sec ruko.

## F. Evidence (10 sec)

29. kane-verifier ki report mein evidence link pe Cmd + click. Browser mein Kane CLI report khule (har step screenshot ke saath). 5 sec scroll karo.
30. Recording stop.

---

## G. Recording ke baad (camera band)

31. Retake karna ho to Droid ke changes hatao aur bug wapas lao (flaky-demo folder mein):
    ```
    git checkout -- app/shop-clone-app && node demo/demo-toggle.mjs paybug
    ```
    Phir step 8 se dobara shuru karo (kane-verifier file hatao, camera pe phir banao).
32. Emulator band kar do. File ka naam mujhe bata do. Main 60 se 90 sec mein edit karungi.

## Dhyan rakhna
- Login screens, email, keys camera pe nahi.
- Droid jab kane-verifier chala raha ho, tum khud terminal mein Kane CLI mat chalana.
- Ek take mein Kane CLI 3 baar chalta hai (web, Android, web dobara), credits lagte hain. 2 se zyada take mat karna.
- Agar `/droids` mein kane-verifier na dikhe: check karo file `.factory/droids/kane-verifier.md` mein save hui hai (Cmd + S), aur Droid `~/flaky-demo` folder se start hua hai. Phir `/quit` karke Droid dobara start karo.
- Paste karte waqt file ki pehli line `---` honi chahiye, upar koi khaali line nahi.
