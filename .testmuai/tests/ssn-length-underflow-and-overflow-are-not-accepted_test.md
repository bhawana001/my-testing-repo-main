---
assurance:
  id: t-15
  base: sha256:6ddcdf0e4166094918e5d338fc1255462477684cf44552bbb3b327afe1ec0749
---
# SSN length underflow and overflow are not accepted

> A three-digit SSN is invalid, while entering five digits does not leave a five-digit SSN accepted as-is.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-32

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, ZIP {{identity_zip}}, and SSN last digits 123; attempt Continue, then assert About you remains current.

## Step 3 @verifies ac-33

On About you, replace the SSN with 12345 and attempt Continue; then assert the five-digit SSN is not accepted as the unchanged entered SSN value, whether the field limits entry to four digits or the invalid field blocks advancement.
