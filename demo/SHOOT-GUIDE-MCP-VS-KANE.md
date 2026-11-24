# शूट गाइड — Playwright MCP vs Kane CLI (टर्मिनल में, हाथ से)

बायाँ टर्मिनल = **Playwright MCP** (तुम खुद एक-एक command टाइप करोगे, कोई AI नहीं)
दायाँ टर्मिनल = **Kane CLI** (एक command, बाकी Kane करता है)
ऐप = Golden Oak Bank (`/bank-clone-app`)

> Playwright MCP वाले सारे commands 2026-10-09 को चला कर जाँचे गए हैं।
> Kane वाले commands इस गाइड के लिए नहीं चलाए गए — शूट से पहले एक बार ज़रूर चला लो (भाग 0, स्टेप 6)।

---

## भाग 0 — तैयारी (कैमरा बंद)

**1. Port 3000 खाली करो।** अभी port 3000 पर तुम्हारा WhatsApp bridge (hermes) चल रहा है,
बैंक ऐप नहीं। Kane के test files में `localhost:3000` लिखा है, इसलिए शूट के समय bridge बंद कर दो।

**2. ऐप चालू करो** (टर्मिनल 3, इसे कैमरे पर नहीं दिखाना):
```bash
cd ~/my-testing-repo-main
npm run dev
```
ब्राउज़र में खोल कर देखो: http://localhost:3000/bank-clone-app/open-account

**3. सारे bugs बंद करो** (हर round से पहले यही टर्मिनल 3 इस्तेमाल करना है):
```bash
node demo/demo-toggle.mjs reset
node demo/demo-toggle.mjs status      # दिखना चाहिए: "Baseline — all breaks OFF"
```

**4. बायाँ टर्मिनल — Playwright MCP चालू करो:**
```bash
cd ~/my-testing-repo-main
node demo/pw-mcp.mjs --isolated
```
दिखेगा: `Connected to Playwright MCP — 25 tools.` और फिर `mcp>` prompt.
Chrome window पहली command पर खुलेगी। (`--isolated` ज़रूरी है, वरना VS Code वाले Playwright से टकराएगा।)

**5. दायाँ टर्मिनल — Kane CLI:**
```bash
cd ~/my-testing-repo-main/.testmuai/tests
kane-cli balance            # credits नोट कर लो
```

**6. Kane का dry-run (ज़रूरी):** Round 1, 2, 3, 4 के Kane commands एक बार कैमरा बंद में चला कर देखो
कि pass/fail वही आता है जो इस गाइड में लिखा है। जो अलग आए, वो कैमरे पर claim मत करना।

**स्क्रीन लेआउट:** बाएँ आधे में MCP टर्मिनल, दाएँ आधे में Kane टर्मिनल। Chrome window ऊपर/बीच में,
जब ज़रूरत हो तब दिखाना।

> **refs (e50, e67…) के बारे में:** MCP हर element को एक नंबर देता है। नीचे लिखे refs dry-run से लिए हैं।
> अगर कभी `Ref e67 not found` आए, तो `snapshot` या `find text=Continue` चलाओ और नया ref देख लो।

---

## Round 1 — Happy path: account खोलना

**क्या दिखाना है:** एक ही काम — High-Yield Savings account, Alex Rivera, $500 — दोनों tools से।

### बायाँ (Playwright MCP) — एक-एक करके टाइप करो

| # | टाइप करो | स्क्रीन पर क्या दिखाना है |
|---|---|---|
| 1 | `tools` | 25 tools की list — "ये MCP के औज़ार हैं" |
| 2 | `navigate url=http://localhost:3000/bank-clone-app/open-account` | Chrome में पेज खुला, टर्मिनल में `await page.goto(...)` |
| 3 | `snapshot` | लंबा accessibility tree — scroll कर के दिखाओ कितना बड़ा है। `button "4.34% High-Yield Savings…" [ref=e50]` पर रुको |
| 4 | `click target=e50` | High-Yield card select हुआ |
| 5 | `click target=e67` | "Continue →" — About you फ़ॉर्म खुला |
| 6 | नीचे वाला `fill_form` command paste करो | सारे 10 fields भर गए |
| 7 | `click target=e67` | Fund it पेज |
| 8 | `type target=e165 text=500` | deposit 500 |
| 9 | `click target=e67` | Review पेज |
| 10 | `click target=e195` | terms checkbox ✓ |
| 11 | `click target=e197` | "Open account" दबा |
| 12 | `find text=all set` | `You're all set, Alex!` — **ये तुम्हें खुद पढ़ कर तय करना है कि pass हुआ** |

Step 6 का command (एक ही line में paste करो):
```
fill_form fields=[{"name":"First name","type":"textbox","target":"e128","value":"Alex"},{"name":"Last name","type":"textbox","target":"e131","value":"Rivera"},{"name":"Email","type":"textbox","target":"e134","value":"alex@example.com"},{"name":"Date of birth","type":"textbox","target":"e137","value":"1990-05-14"},{"name":"Phone","type":"textbox","target":"e140","value":"(555) 123-4567"},{"name":"SSN","type":"textbox","target":"e143","value":"1234"},{"name":"Street","type":"textbox","target":"e147","value":"123 Market St"},{"name":"City","type":"textbox","target":"e151","value":"San Francisco"},{"name":"State","type":"textbox","target":"e155","value":"CA"},{"name":"ZIP","type":"textbox","target":"e158","value":"94103"}]
```

### दायाँ (Kane CLI) — एक command

```bash
cat open-account_test.md                 # पहले test दिखाओ: सादी अंग्रेज़ी, कोई ref/locator नहीं
kane-cli testmd run open-account_test.md
```
**दिखाना है:** Kane खुद Chrome चला रहा है, हर step का status, आख़िर में pass।

**बोलना है:** "MCP के साथ मैंने 12 commands दिए और हर ref खुद ढूँढा। Kane को सिर्फ़ बताया *क्या* करना है।"

---

## Round 2 — UI बदल गई (बटन का नाम बदला)

**कैमरा बंद, टर्मिनल 3:**
```bash
node demo/demo-toggle.mjs autoheal
```
अब "Continue →" का नाम "Next step →" है और "Open account" का नाम "Submit application"।

### बायाँ (MCP)
Round 1 के step 2 से 5 दोबारा चलाओ, फिर:
```
find text=Next step
```
**दिखाना है:** Round 1 में MCP ने जो code बनाया था — `getByRole('button', { name: 'Continue →' })` —
वो अब नहीं चलेगा। अब नया code `getByRole('button', { name: 'Next step →' })` बनता है।
जो script तुमने Round 1 से save की होती, उसे हाथ से ठीक करना पड़ता।

### दायाँ (Kane)
```bash
kane-cli testmd run open-account_test.md
```
**दिखाना है:** test file में **कोई बदलाव नहीं**, फिर भी pass (dry-run में पक्का कर लेना)।

**ईमानदारी से बोलना:** "Playwright MCP भी ठीक कर सकता है — पर उसके लिए किसी (इंसान या AI) को
दोबारा पेज पढ़ कर code बदलना पड़ता है। Kane में test वैसा का वैसा रहा।"

**कैमरा बंद:** `node demo/demo-toggle.mjs reset`

---

## Round 3 — बटन दिख ही नहीं रहे (सबसे ज़रूरी शॉट)

**कैमरा बंद, टर्मिनल 3:**
```bash
node demo/demo-toggle.mjs visual
```
बटन का रंग background जैसा कर दिया है। HTML वैसा ही है, सिर्फ़ रंग बदला।

### बायाँ (MCP)
```
navigate url=http://localhost:3000/bank-clone-app/open-account
click target=e50
find text=Continue
take_screenshot filename=invisible.png
```
**दिखाना है (money shot):**
1. `find` कहता है `button "Continue →" [ref=e67]` — मतलब MCP के हिसाब से बटन **मौजूद है, सब ठीक है**।
2. अब Chrome window दिखाओ — नीचे दाएँ Continue बटन लगभग **गायब** है, ऊपर "Open Account" बटन भी।
MCP पेज को accessibility tree से पढ़ता है, उसमें रंग होता ही नहीं।

### दायाँ (Kane)
```bash
kane-cli testmd run open-account_test.md --assertion-mode visual
```
**दिखाना है:** Kane स्क्रीन को देख कर जाँचता है, इसलिए बटन न दिखने पर fail होना चाहिए।
⚠ ये claim सिर्फ़ तभी करना जब dry-run में सच में fail आया हो।

**ईमानदारी से बोलना:** "अगर मैं खुद screenshot देखूँ तो पकड़ लूँगा — पर MCP का अपना जवाब 'बटन है' ही था।"

**कैमरा बंद:** `node demo/demo-toggle.mjs reset`

---

## Round 4 — Calculator का logic bug

**कैमरा बंद, टर्मिनल 3:**
```bash
node demo/demo-toggle.mjs bug
```

### बायाँ (MCP)
```
navigate url=http://localhost:3000/bank-clone-app/calculators
type target=e39 text=85000
find text=Gross income
```
**दिखाना है:** `Gross income` के आगे `$NaN`। MCP बस जो पेज पर है वो लौटा देता है —
ये गलत है, ये तुम्हें खुद पढ़ कर समझना पड़ता है।

### दायाँ (Kane)
```bash
cat gross-income_test.md
kane-cli testmd run gross-income_test.md
```
**दिखाना है:** test fail, और Kane बताता है कौन सा step fail हुआ और क्यों (expected $85,000.00, मिला $NaN)।
⚠ Kane का output जो सच में कहे वही बोलना — dry-run में देख लेना।

**कैमरा बंद:** `node demo/demo-toggle.mjs reset`

---

## Round 5 — Report और share link (CI)

### बायाँ (MCP)
कुछ चलाने को नहीं है। **बोलना है:** "MCP का कोई report नहीं है। CI में चलाने के लिए अलग से
Playwright test लिखना और चलाना पड़ता है।"

### दायाँ (Kane)
```bash
kane-cli testrun run gross-income_test.md hysa-apy_test.md continue-step_test.md \
  open-account_test.md calculators-header-link-navigates-to-open-account_test.md
```
**दिखाना है:**
1. पाँचों tests एक साथ, सब pass (reset के बाद)।
2. Evidence pack खोलो:
   ```bash
   ls ../evidence/                                   # सबसे नई .evidence फ़ाइल
   kane-cli evidence serve ../evidence/<वो-फ़ाइल>.evidence
   ```
   जो `viewer` link आए वो ब्राउज़र में खोलो — screenshots, steps, सब।
3. Output में `share_url` वाला link — 7 दिन चलता है, login नहीं चाहिए।

---

## आख़िर में (कैमरा बंद)

```bash
node demo/demo-toggle.mjs reset          # टर्मिनल 3
kane-cli balance                         # दायाँ — शुरुआत से कितने credits गए, नोट करो
```
बाएँ टर्मिनल में `exit` टाइप करो। फिर WhatsApp bridge वापस चालू कर देना।

**मत बोलना:** "Kane सस्ता है" — जब तक नापे हुए नंबर ये साबित न करें।
**बोल सकते हो:** जो Round 2, 3 और 5 में स्क्रीन पर साफ़ दिखा।

---

## Cheat sheet

| काम | बायाँ (MCP) | दायाँ (Kane) |
|---|---|---|
| शुरू | `node demo/pw-mcp.mjs --isolated` | `cd .testmuai/tests` |
| पेज खोलो | `navigate url=…` | test file में लिखा है |
| पेज पढ़ो | `snapshot` / `find text=…` | खुद करता है |
| क्लिक | `click target=eNN` | खुद करता है |
| टाइप | `type target=eNN text=…` | खुद करता है |
| screenshot | `take_screenshot filename=x.png` | evidence pack में अपने आप |
| test चलाओ | — | `kane-cli testmd run <file>` |
| सब tests | — | `kane-cli testrun run <files…>` |
| bug on/off | `node demo/demo-toggle.mjs autoheal \| visual \| bug \| reset` | वही |
