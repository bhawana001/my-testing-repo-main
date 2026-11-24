---
mode: testing
max_steps: 30
timeout: 300
variables: {}
---

# Attempt to save a new contact with a missing Email address

## Step 1
Attempt to save a new contact with a missing Email address

Verifies that the system prevents contact creation and displays an inline validation error when the 'Email' field is left empty.

Create a contact from **Contacts** with the **Email** field empty and **Last Name** 'Doe'.
Verify that an inline error message appears directly under the **Email** field.
