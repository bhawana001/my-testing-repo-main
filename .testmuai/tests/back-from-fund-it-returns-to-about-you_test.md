---
assurance:
  id: t-20
  base: sha256:f8578dca24fe764d66b9c02daf0658db7499d91ae1abce3b6fa6c586794ba4ce
---
# Back from Fund it returns to About you

> Back on Fund it returns to About you.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and continue to Fund it.

## Step 3 @verifies ac-39, ac-22

From Fund it, use "← Back" to return; then assert About you is current.
