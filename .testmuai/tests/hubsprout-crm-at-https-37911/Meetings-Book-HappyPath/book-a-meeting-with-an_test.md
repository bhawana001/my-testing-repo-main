---
mode: testing
max_steps: 30
timeout: 300
variables: {}
---

# Book a meeting with an existing contact and verify it appears in the meeting list

## Step 1
Book a meeting with an existing contact and verify it appears in the meeting list.

This test verifies the end-to-end happy path for booking a meeting, including creating a prerequisite contact, scheduling the meeting with a title, date, and time, and confirming its appearance on the meetings page.

Create a contact with:
First name: 'Jane'
Last name: 'Doe'
Email: 'jane.doe@example.com'

Navigate to Meetings from the Sales dropdown in the main navigation.
Create a meeting with:
Title: 'Project Kickoff'
Add contact: 'Jane Doe'
Select a valid future date and time using the date and time pickers.
Book the meeting.
Verify that the 'Project Kickoff' meeting associated with 'Jane Doe' is visible in the list of scheduled meetings.
