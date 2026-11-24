---
assurance:
  id: t-11
  base: sha256:97121dc2a97407d59a54c399a36684173ae2261d920910ee8421c913843ab57e
---
# Empty About you blocks progression and flags required fields

> All identity fields empty keep the user on About you and show inline validation on required fields.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and reach the Open Account wizard's About you step by continuing with a selected product.

## Step 2 @verifies ac-24, ac-25

On About you, leave every identity and contact field empty and attempt Continue; then assert About you remains current and inline errors appear beneath the first name, last name, street address, city, and state fields.
