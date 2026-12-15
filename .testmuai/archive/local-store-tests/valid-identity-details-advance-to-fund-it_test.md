---
assurance:
  id: t-17
  base: sha256:6c7cb39b891c5433133bc81c78db7d07104a02641605afe950c6f4767e8a7f90
---
# Valid identity details advance to Fund it

> With required names/address/city/state and well-formed email, phone of at least 10 digits, SSN of four digits and ZIP of five digits, Continue advances About you to Fund it.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-36, ac-18, ac-19

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and continue; then assert Fund it is marked current and earlier completed steps have checks.
