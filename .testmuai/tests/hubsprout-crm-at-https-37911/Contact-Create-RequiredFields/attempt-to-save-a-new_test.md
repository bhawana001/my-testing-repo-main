---
mode: testing
max_steps: 30
timeout: 300
variables: {}
---

# Attempt to save a new contact with a missing Last Name

## Step 1
Attempt to save a new contact with a missing Last Name

Verifies that the system prevents contact creation and displays an inline validation error when the 'Last Name' field is left empty.

Navigate to Contacts and create a contact with Email: 'jane.doe@example.com'.
Leave the **Last Name** field empty.
Verify that an inline error message appears directly under the **Last Name** field.
