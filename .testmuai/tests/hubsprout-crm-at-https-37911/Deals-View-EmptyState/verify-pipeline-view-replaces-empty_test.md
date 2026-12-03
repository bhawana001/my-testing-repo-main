---
mode: testing
max_steps: 30
timeout: 300
variables: {}
---

# Verify pipeline view replaces empty state after first deal is created

## Step 1
Verify pipeline view replaces empty state after first deal is created.

This test ensures that after a user creates their first deal, the empty state on the deals page is replaced by the standard pipeline view showing the new deal.

Log in to the application as a new user.
Navigate to the 'Deals' page and create a new deal from the empty state.
Fill in all required fields for a new deal (e.g., Deal Name: 'First Company Deal', Stage: 'Appointment Scheduled').
Submit the form.
Observe the Deals page content.
Verify the deal pipeline board is now displayed.
Verify the newly created deal is visible in the correct stage.
