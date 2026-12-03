# Kane CLI Use Cases: Runnable Objectives

One copy-paste command per use case, grouped by category. Each objective runs against the clone apps in this repo.

Every command below has the full URL written in (`https://my-testing-repo-main.vercel.app`), so you can paste any one on its own. To run against your machine instead, run `npm run dev` and swap that part of the URL for `http://localhost:3000`.

Every app accepts `?reset=true`, which puts it back to its seed data so reruns give the same result.

**Test data used below**

| App | Path | Data |
|---|---|---|
| ShopKart (store) | `/shop-clone-app` | Product: "Wireless Gaming Headset 7.1", $79.99. Card that succeeds: `4242 4242 4242 4242`. Card that is declined: `4000 0000 0000 0002` |
| Crestline Bank | `/chase-clone-app` | User: `priya.nair`, password: `Bank2026!`, one-time code: `483921` |
| StreamFlix | `/stream-clone-app` | Signup at `/signup`, playback calls `POST /api/stream/play` |
| Jiira | `/jira-clone-app` | `/create`, `/board` |
| Store APIs | `/api/shop/*` | `products` (GET), `cart`, `pay`, `orders`, `login` (POST) |

---

## 1. UI testing

Real Chrome and real clicks. You describe what the user does, and Kane CLI navigates, fills in fields, clicks, and checks the result.

### 1.1 Observe the traffic a UI flow fires
*Automated bug discovery: see the network calls a click makes, and catch a request that fails even though the screen looks fine.*

```bash
kane-cli run "Search for 'headset' and open 'Wireless Gaming Headset 7.1'. Click 'Add to Cart', and in the same step check the network activity: verify a POST request to /api/shop/cart was sent and returned status 201. List every other request made during that click with its method, URL and status. Count a 3xx that ends in a 2xx as a success. Report any request that returned 4xx or 5xx, even if the page still shows the item as added. Finally, verify the cart count in the header went up by 1." \
  --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" --max-steps 40
```

### 1.2 Robustness of a critical form
*Autoheal and smart waiting: try empty fields, bad formats, boundary values and double submits.*

```bash
kane-cli run "On the StreamFlix signup form: (1) Submit with every field empty. Verify an error is shown and the page stays on signup. (2) Enter 'bhawana.at.test' as the email and submit. Verify the message 'Enter a valid email address.' is shown. (3) Enter a 1-character password and a 200-character name, submit, and record what the form does with each. (4) Fill in every field with valid values (email 'qa+{{run}}@example.com'). Click the submit button twice quickly, then verify exactly one account is created and no duplicate confirmation or error appears." \
  --url "https://my-testing-repo-main.vercel.app/stream-clone-app/signup?reset=true" \
  --variables '{"run":{"value":"001"}}' --max-steps 50
```

### 1.3 Login and session check
*Custom profiles and stateful flows: log in once, save the session, and skip login on later runs.*

```bash
# Run 1: log in and keep the browser profile
kane-cli run "Type 'priya.nair' into Username and 'Bank2026!' into Password, then click 'Sign in'. Verify the two-step verification banner appears. Type '483921' into 'One-time code' and click 'Verify and sign in'. Verify the dashboard greets Priya and shows 'Total Checking ••••8841' at '\$4,210.55'." \
  --url "https://my-testing-repo-main.vercel.app/chase-clone-app?reset=true" \
  --chrome-profile ~/.kane-profiles/crestline --name crestline-login

# Run 2: reuse the saved session, no login steps
kane-cli run "Verify the dashboard loads without asking for a username, password or one-time code, and shows 'Premier Savings ••••2290' at '\$18,740.12'." \
  --url "https://my-testing-repo-main.vercel.app/chase-clone-app/dashboard" \
  --chrome-profile ~/.kane-profiles/crestline
```

### 1.4 Checkout journey
*Shareable evidence links: go from cart to order confirmation. Each run leaves a video and step trace.*

```bash
kane-cli run "Search for 'headset', open 'Wireless Gaming Headset 7.1' and verify the price is \$79.99. Click 'Add to Cart', go to the cart and proceed to checkout. Pay with card 4242 4242 4242 4242, expiry 12/30, CVC 123. Verify an order confirmation appears with an order number. Then open 'Your Orders' and verify that order number is listed with the headset." \
  --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" --max-steps 50 --agent
```

### 1.5 Customer issue reproduction
*Autoheal and shareable evidence links: replay a customer's bug report step by step.*

```bash
kane-cli run "Reproduce this customer report: 'I paid with my card, it got declined, and the page just spun forever. I could not try another card.' Steps: add 'Wireless Gaming Headset 7.1' to the cart and go to checkout. Pay with card 4000 0000 0000 0002, expiry 12/30, CVC 123. Verify a clear decline message is shown within 5 seconds, that the Pay button can be clicked again, and that no order confirmation appears. If the page keeps showing 'Processing…' or the button stays disabled, report the bug as reproduced." \
  --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" --bug-detection continue --max-steps 45
```

---

## 2. End-to-end testing

One test covers both the UI and the API: set data up through the API, act in the browser, and check both sides.

### 2.1 End-to-end (UI and API in one test)
*Actions, assertions and extractions combined in one run.*

```bash
kane-cli run "Open https://my-testing-repo-main.vercel.app/api/shop/products and, from the JSON, record the title and price of the product with id 'sku_headset'. Open https://my-testing-repo-main.vercel.app/shop-clone-app/dp/sku_headset?reset=true and verify the page shows the same title and price you recorded. Click 'Add to Cart', and in the same step verify the POST to /api/shop/cart returned 201 with 'sku_headset' in the request body. Verify the cart page shows the headset at the price recorded from the API." \
  --url "https://my-testing-repo-main.vercel.app/api/shop/products" --max-steps 40
```

### 2.2 Feature acceptance validation
*Plain-English objectives: turn the ticket's acceptance criteria into the objective.*

```bash
kane-cli run "Acceptance criteria for 'Create issue':
AC1: From Create, an issue with summary 'Checkout button misaligned on mobile', type Bug and priority High can be submitted.
AC2: After submitting, the new issue gets a key (for example ABC-123) and opens on its own page showing the summary, type and priority.
AC3: The issue appears on the board in the first column with the same key and summary.
Check each AC in order and report pass or fail for each one." \
  --url "https://my-testing-repo-main.vercel.app/jira-clone-app/create?reset=true" --final-validation on
```

### 2.3 Signup to first value
*Local-first: run the whole new-user path against localhost, with no tunnel.*

```bash
kane-cli run "Sign up as a new StreamFlix user with email 'newuser@example.com' and a valid card, and choose any plan. Verify you land on profile selection or the home page. Pick a profile, open the first title on the home page and click Play. In the same step, verify a POST to /api/stream/play returned 2xx. Verify the watch page shows the player for that title." \
  --url "http://localhost:3000/stream-clone-app/signup?reset=true" --max-steps 50
```

---

## 3. Performance and SLA

Checks how fast things are, not only whether they work.

### 3.1 Response-time and SLA gates
*Assertions on duration.*

```bash
kane-cli run "Add 'Wireless Gaming Headset 7.1' to the cart and go to checkout. Pay with card 4242 4242 4242 4242, expiry 12/30, CVC 123. In the same step as the Pay click, check the network activity: verify the POST to /api/shop/pay returned 201 and record its duration in ms. The SLA is 2000 ms. Fail if the response took longer, and report the measured duration either way." \
  --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" --max-steps 40 --headless --agent
```

### 3.2 Page-load budget
*Measured in a real browser.*

```bash
kane-cli run "Wait for the ShopKart home page to finish loading, then click the search box once. Read the performance metrics once each: LCP, FCP, TTFB, CLS and INP. If a metric is unavailable, record 'not available' and move on. Budget: LCP under 2500 ms, TTFB under 800 ms, CLS under 0.1. Pass only if all three are within budget, and report every value you read." \
  --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" --max-steps 25
```

> Only Core Web Vitals are exposed. Asking for "load time" or "DOMContentLoaded" makes the run loop.

---

## 4. Regression and test suites

Turn a description into test coverage, then keep running it.

### 4.1 Generate a test suite from a description
*Plain-English objectives.*

```bash
kane-cli generate "Hubsprout CRM at https://my-testing-repo-main.vercel.app/hubspot-clone-app. Users can add a contact, move a deal between pipeline stages, enrol a contact in an email sequence and book a meeting. Cover the happy paths, required-field validation and the empty states." \
  --scenario-limit 5 --per-scenario-limit 3
# then save the request to disk as runnable *_test.md files:
kane-cli generate --save --req <request-id> --out tests/hubspot
```

### 4.2 Save it and re-run as regression
*Autoheal: a saved flow keeps working when a button moves.*

```bash
# Saved flows are the *_test.md files in tests/
kane-cli testmd run tests/amazon/one-click-checkout_test.md
```

### 4.3 Replayable regression suite
*Shareable evidence links: replay the whole suite as one execution, sealed in one evidence pack.*

```bash
kane-cli testrun run \
  tests/amazon/search-to-product_test.md \
  tests/amazon/one-click-checkout_test.md \
  tests/chase/login-2fa_test.md \
  tests/netflix/signup-plan_test.md
```

---

## 5. CI/CD

Runs in a pipeline with no display. Headless, with structured output and standard exit codes, so a broken flow fails the build.

### 5.1 Pre-commit UI verification
*Local-first: check against localhost before the commit goes in.*

```bash
# .git/hooks/pre-commit  (chmod +x)
#!/bin/sh
kane-cli run "Search for 'headset', open 'Wireless Gaming Headset 7.1' and verify 'Add to Cart' and 'Buy Now' are both visible." \
  --url "http://localhost:3000/shop-clone-app?reset=true" \
  --headless --agent --max-steps 20 > /dev/null || {
  echo "Kane CLI: smoke flow failed, commit blocked"; exit 1; }
```

### 5.2 Gate a deploy on green
*Agent mode with exit codes.*

```bash
kane-cli testmd run tests/chase/login-2fa_test.md --headless --agent \
  && echo "green: deploying" && ./deploy.sh \
  || { echo "red: deploy stopped"; exit 1; }
```

### 5.3 Fail the build on a broken flow
*Headless CLI in GitHub Actions. GitLab CI, Jenkins and Bitbucket use the same command.*

```yaml
# .github/workflows/kane.yml
name: kane-e2e
on: [push, pull_request]
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm i -g @testmuai/kane-cli
      - name: Critical flows
        env:
          LT_USERNAME: ${{ secrets.LT_USERNAME }}
          LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
        run: |
          kane-cli testrun run tests/amazon/one-click-checkout_test.md tests/chase/login-2fa_test.md \
            --username "$LT_USERNAME" --access-key "$LT_ACCESS_KEY"
        # a failing assertion exits non-zero, so this job fails and so does the build
```

> Check the npm package name and whether `testrun run` accepts `--headless` and the auth flags on your installed version (`kane-cli testrun run --help`).

---

## 6. Security

Check who can get in and what they can reach, in a real browser.

### 6.1 Auth and access-control verification
*Secure, parameterized flows.*

```bash
kane-cli run "Use a fresh session with no login. (1) Open https://my-testing-repo-main.vercel.app/chase-clone-app/dashboard directly. Verify you are sent to the sign-in page and no account balance is shown. (2) On sign-in, enter '{{user}}' with password 'wrong-pass' and verify the message 'We couldn't verify that username and password.' is shown. (3) Enter '{{user}}' and '{{pass}}' and, at the one-time code step, enter '000000'. Verify you are not signed in. (4) Enter the correct code '{{otp}}' and verify the dashboard loads." \
  --url "https://my-testing-repo-main.vercel.app/chase-clone-app?reset=true" \
  --variables '{"user":{"value":"priya.nair"},"pass":{"value":"Bank2026!","secret":true},"otp":{"value":"483921","secret":true}}'
```

> Step (1) should fail today. The Crestline dashboard has no auth guard, so this is a real finding to show.

### 6.2 Role-based access checks
*Assertions per role.* The clone apps have no roles, so point this at an app that does. Run it once per role:

```bash
for role in admin member guest; do
kane-cli run "Log in as {{${role}_user}} / {{${role}_pass}}. Open {{app_url}}/admin/users, {{app_url}}/billing and {{app_url}}/settings/security. Expected access: admin=all three; member=billing only; guest=none. For every page the role should not reach, verify an 'access denied' page or a redirect is shown and no page data is visible. Report each page as allowed or blocked." \
  --variables-file .testmuai/variables/roles.json --headless --agent
done
```

### 6.3 Session and token handling
*Custom profiles and stateful flows.*

```bash
kane-cli run "Log in as {{user}} / {{pass}} and verify the dashboard loads. Log out. Press the browser Back button and verify the dashboard does not render account data. Reload and verify you are still logged out. Then open {{app_url}}/dashboard directly and verify you are sent to the login page. Finally, check document.cookie and localStorage for this origin only (ignore other domains) and verify no session token remains." \
  --variables-file .testmuai/variables/session.json
```

---

## 7. DevOps

Watch critical flows in production and run them across browsers. The same flows scale from local to cloud.

### 7.1 Production synthetic monitoring
*Recurring runs: pass or fail against production on a schedule.*

```yaml
# .github/workflows/synthetic.yml
on:
  schedule: [{ cron: "*/30 * * * *" }]   # every 30 minutes
jobs:
  prod-checkout:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm i -g @testmuai/kane-cli
      - run: |
          kane-cli run "Search for 'headset', add 'Wireless Gaming Headset 7.1' to the cart, check out with card 4242 4242 4242 4242, and verify an order number is shown." \
            --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" \
            --headless --agent --username "${{ secrets.LT_USERNAME }}" --access-key "${{ secrets.LT_ACCESS_KEY }}"
```

### 7.2 Cross-browser grid execution
*Multi-OS browser cloud: one flow across browsers and operating systems.*

```bash
for cap in "Chrome:Windows 11" "MicrosoftEdge:Windows 10" "pw-webkit:macOS Sonoma" "pw-firefox:macOS Ventura"; do
  browser="${cap%%:*}"; os="${cap#*:}"
  caps=$(jq -nc --arg b "$browser" --arg o "$os" --arg u "$LT_USERNAME" --arg k "$LT_ACCESS_KEY" \
    '{browserName:$b, browserVersion:"latest", "LT:Options":{platform:$o, build:"kane-cross-browser", name:"checkout-\($b)", user:$u, accessKey:$k}}')
  kane-cli run "Search for 'headset', open 'Wireless Gaming Headset 7.1', add it to the cart and verify the cart shows it at \$79.99." \
    --url "https://my-testing-repo-main.vercel.app/shop-clone-app?reset=true" \
    --ws-endpoint "wss://cdp.lambdatest.com/playwright?capabilities=$(jq -rn --arg c "$caps" '$c|@uri')" \
    --agent &
done; wait
```

### 7.3 Scheduled smart runs
*Recurring runs with nobody watching.*

```bash
# crontab -e    (weekdays at 07:00: the full suite, results appended to a log)
0 7 * * 1-5 cd ~/my-testing-repo-main && kane-cli testrun run tests/amazon/*_test.md tests/chase/*_test.md >> .testmuai/nightly.log 2>&1
```

---

## 8. Kane CLI with coding agents

The coding agent writes the code, and Kane CLI checks that it works in a real browser.

### 8.1 Install as an agent skill
*Agent-native setup.*

```bash
kane-cli install claude-code      # or: codex / gemini
kane-cli login --oauth
```

### 8.2 AI-built feature validation
*Agent integration. Prompt for the coding agent:*

```text
Add a "Save for later" button to the ShopKart cart page. When you're done, verify it with
kane-cli run "Add 'Wireless Gaming Headset 7.1' to the cart, open the cart, click 'Save for later' on it, and verify it moves to a 'Saved for later' section and the cart subtotal becomes $0.00" --url http://localhost:3000/shop-clone-app?reset=true --headless --agent
Only say it's done once run_end reports passed.
```

### 8.3 Coding agent validation loop
*Agent mode with NDJSON: build, verify, fix, repeat.*

```bash
kane-cli run "Open 'Wireless Gaming Headset 7.1' and verify the price is \$79.99 and 'Buy Now' is enabled." \
  --url "http://localhost:3000/shop-clone-app?reset=true" --headless --agent \
  | tail -n 1 | jq '{status, one_liner, reason}'
# the agent reads run_end.status: "passed" means move on; anything else, fix and rerun
```

### 8.4 Prompt-driven UI iteration
*Autoheal and shareable evidence links: rerun the same saved flow after each UI change.*

```bash
# after every "make the buy box more compact" style prompt:
kane-cli testmd run tests/amazon/search-to-product_test.md --headless --agent | tail -n 1 | jq .status
```

### 8.5 Parallel checks via sub-agents
*Parallel execution: total time is the slowest flow, not the sum of all of them.*

```text
Spawn 4 sub-agents, one per flow, each running a single kane-cli command with --headless --agent
on the cloud grid (--ws-endpoint), and report a pass/fail table:
1. tests/amazon/one-click-checkout_test.md
2. tests/chase/login-2fa_test.md
3. tests/netflix/signup-plan_test.md
4. tests/amazon/order-tracking_test.md
```

> To run in parallel locally, give each run its own `--chrome-profile`. Don't run two `testmd run` jobs in parallel from the same folder. Use the grid instead.

### 8.6 Attach proof to the PR
*Shareable evidence links.*

```bash
kane-cli testmd run tests/amazon/one-click-checkout_test.md --headless --agent > run.ndjson
gh pr comment --body "$(printf 'Kane CLI: **%s**\n\n%s\n\nEvidence: %s' \
  "$(tail -n1 run.ndjson | jq -r .status)" \
  "$(tail -n1 run.ndjson | jq -r .one_liner)" \
  "$(grep -oE 'https://[^"]*' run.ndjson | grep -iE 'test|session|video' | tail -n1)")"
```
