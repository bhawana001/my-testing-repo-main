---
assurance:
  id: t-4
  base: sha256:329f7d83f8b1bc9940b5ee4ea5838d7496a761fbf0b264f245c7018ad004f520
---
# Block check-in before the opening window and show the exact opening time

> Prove that a booking outside the opening window cannot start online check-in and instead shows the flight, date, and exact opening time.

## Step 1

Open https://my-testing-repo-main.vercel.app/ba-clone-app/travel/olcilandingpageauthreq/public/en_in in the Britannic Airways online check-in site.

## Step 2 @verifies ac-23, ac-12, ac-13

On the landing page, look up booking LM2R9D with last name Patel, then assert the page shows "Check-in for BX138 on Tue 20 Oct 2026 isn't open yet. It opens 24 hours before departure, at 02:20 on Mon 19 Oct 2026." and no control to start online check-in is available for that booking.
