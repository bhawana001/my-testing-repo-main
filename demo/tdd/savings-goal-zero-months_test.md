---
mode: testing
max_steps: 30
target: chrome
---

# Session: savings-goal-zero-months

## Step 1
Go to http://localhost:4321/bank-clone-app/calculators/savings-goal, enter 12000 as the Goal amount and 0 as the Months to reach goal, click Calculate, and assert an error message says Enter at least 1 month
