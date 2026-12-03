---
assurance:
  id: t-18
  base: sha256:be10d6caf7c54fe26f36a4f71613eaaf4205653709abc32d8aeb5903dbccbcb6
---
# Fund it navigation reaches Review's Open account action

> After valid identity, Continue from Fund it reaches Review, exposing the Open account primary action without assuming funding requirements or a post-submit result.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and continue to Fund it.

## Step 3 @verifies ac-37, ac-21, ac-18, ac-19

From the Fund it step, continue to Review; then assert Review is current, completed earlier steps have checks, and its primary action reads "Open account".
