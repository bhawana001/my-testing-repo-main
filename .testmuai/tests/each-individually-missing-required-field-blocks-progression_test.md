---
assurance:
  id: t-12
  base: sha256:260ad4080b268aab71f1ef551fb0ad9161314b08fb41e2f16f1def4286be11eb
---
# Each individually missing required field blocks progression

> Each of first name, last name, street address, city, and state, omitted individually from otherwise valid identity details, blocks advancement and shows an inline field error.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-26, ac-27

On the About you step, for each of first name, last name, street address, city, and state in turn, leave only that field empty while filling the others from {{identity_first_name}}, {{identity_last_name}}, {{identity_street_address}}, {{identity_city}}, {{identity_state}}, and use {{identity_email}}, {{identity_phone}}, {{identity_ssn_last_four}}, {{identity_zip}} for the remaining contact fields; attempt Continue for each omission, then assert About you remains current and an inline error appears beneath that omitted field each time.
