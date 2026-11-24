---
mode: testing
max_steps: 30
timeout: 300
variables: {}
---

# Attempt to save a new contact with all required fields empty

## Step 1
Attempt to save a new contact with all required fields empty

Verifies that the system displays validation errors for all required fields when a user tries to save a contact with no information entered.

Create a contact with Email empty and Last Name empty.
Verify that inline error messages appear under both the **Email** and **Last Name** fields.
