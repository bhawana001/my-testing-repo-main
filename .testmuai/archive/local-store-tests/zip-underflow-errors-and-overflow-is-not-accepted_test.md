---
assurance:
  id: t-16
  base: sha256:26685d4e643ee342298be1f5cb85fdd7978352f8b3a955f3e81b69c4d3ee8671
---
# ZIP underflow errors and overflow is not accepted

> A four-digit ZIP causes a ZIP validation error, while six digits are not accepted as an unmodified ZIP.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-34

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, phone {{identity_phone}}, SSN last four {{identity_ssn_last_four}}, and ZIP 1234; attempt Continue, then assert a ZIP validation error appears beneath ZIP.

## Step 3 @verifies ac-35

On About you, replace ZIP with 123456 and attempt Continue; then assert the unmodified six-digit ZIP is not accepted as the ZIP value, whether the field limits entry to five digits or rejects the invalid value.
