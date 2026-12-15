---
assurance:
  id: t-13
  base: sha256:474c1e16ed5557b16e39c828e83358eddd803bfb54406f24cdfd72de9af5fb35
---
# Malformed email displays the specified error

> Submitting notanemail with other identity values valid shows Enter a valid email and stays on About you.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-28, ac-29

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and email notanemail; attempt Continue, then assert "Enter a valid email" appears beneath email and About you remains current.
