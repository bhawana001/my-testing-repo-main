---
assurance:
  id: t-10
  base: sha256:9d64ef5298bc1c047644d5f7719e3cd1e4ee28381c50f2370b71d5055ea11328
---
# Each selected product advances to About you

> With each source-named selected product, Account type advances to About you.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and reach the Open Account wizard's Account type step.

## Step 2 @verifies ac-18, ac-19, ac-20, ac-22

For each of High-Yield Savings, Everyday Savings, and Money Market, start from the Account type step, select that product and continue; then assert About you is current, Account type has a completion check, the primary button reads "Continue →", and "← Back" is available.
