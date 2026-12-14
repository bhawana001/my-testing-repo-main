---
assurance:
  id: t-21
  base: sha256:e479cf6b6b0c17a9566ecdb0ccea35d9055d1a75d61dace6c620cfb24c3b7d7a
---
# Back from Review returns to Fund it

> Back on Review returns to Fund it.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and continue to Fund it.

## Step 3 @verifies ac-21

Continue from Fund it to Review; then assert Review's primary action reads "Open account".

## Step 4 @verifies ac-40, ac-22

From Review, use "← Back" to return; then assert Fund it is current.
