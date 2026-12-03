---
assurance:
  id: t-14
  base: sha256:f81cfd8de4080cc0cef0c32c22b500cd4a37aa9029c867540cf5baf9a50602ce
---
# Nine-digit phone displays inline validation

> Submitting a nine-digit phone with otherwise valid identity values is rejected on About you.

## Step 1

Open http://localhost:3000/bank-clone-app/open-account in the browser and continue from Account type to About you.

## Step 2 @verifies ac-30, ac-31

On About you, fill first name {{identity_first_name}}, last name {{identity_last_name}}, street {{identity_street_address}}, city {{identity_city}}, state {{identity_state}}, email {{identity_email}}, SSN last four {{identity_ssn_last_four}}, ZIP {{identity_zip}}, and phone 202555014; attempt Continue, then assert About you remains current with an inline error beneath phone.
