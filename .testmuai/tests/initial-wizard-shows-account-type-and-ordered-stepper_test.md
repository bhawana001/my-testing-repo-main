---
assurance:
  id: t-9
  base: sha256:f16eeab97675d7d88ba188a159adf4e9c57c5d85883452c190c67b455537d707
---
# Initial wizard shows Account type and ordered stepper

> First visit opens Account type and shows the ordered four-step sequence and current step.

## Step 1 @verifies ac-18, ac-20, ac-23

Open http://localhost:3000/bank-clone-app/open-account in the browser; on the Open Account wizard's initial step, then assert Account type is marked current, the stepper reads Account type → About you → Fund it → Review in order, and the primary action reads "Continue →".
