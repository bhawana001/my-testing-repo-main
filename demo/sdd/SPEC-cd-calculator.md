# Spec: CD calculator

Product: Golden Oak Bank website
Page: http://localhost:4321/bank-clone-app/calculators/cd
Status: Approved for build
Version: 1

## Goal

A customer can see how much a Certificate of Deposit (CD) will be worth when it matures, before they open one.

## Requirements

### R1. Choose a term
- The customer can choose a term of 6, 12 or 24 months.
- Each term shows its APY: 6 months is 4.00% APY, 12 months is 4.25% APY, 24 months is 4.50% APY.
- 12 months is selected when the page opens.

### R2. Enter an opening deposit
- The page has an input labelled "Opening deposit" and a button labelled "Calculate".

### R3. Show the value at maturity
- After Calculate, the page shows "Value at maturity" and "Interest earned".
- Value at maturity = deposit × (1 + APY) ^ (months / 12), rounded to the nearest cent.
- Examples:
  - $10,000 for 12 months shows Value at maturity $10,425.00 and Interest earned $425.00.
  - $10,000 for 24 months shows Value at maturity $10,920.25 and Interest earned $920.25.
  - $10,000 for 6 months shows Value at maturity $10,198.04 and Interest earned $198.04.

### R4. Minimum deposit
- The minimum opening deposit is $500.
- If the deposit is below $500, the page shows the error "Minimum deposit is $500" and does not show a result.

## Out of scope
- Opening the CD account itself.
- Early withdrawal penalties.
