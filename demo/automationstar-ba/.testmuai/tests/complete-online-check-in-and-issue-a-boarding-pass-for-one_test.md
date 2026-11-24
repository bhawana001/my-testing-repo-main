---
assurance:
  id: t-1
  base: sha256:0a378b1c6dd00f5868b9e8a2eedefbfd1d25506fb2b13919f48ce83fcc07350d
---
# Complete online check-in and issue a boarding pass for one passenger

> Prove the main in-window path from matching booking lookup through passenger selection, passport entry, free seat assignment, dangerous-goods confirmation, and boarding-pass display for a selected passenger.

## Step 1

Open https://my-testing-repo-main.vercel.app/ba-clone-app/travel/olcilandingpageauthreq/public/en_in?reset=true in the Britannic Airways online check-in site.

## Step 2 @verifies ac-23, ac-24, ac-11

On the landing page, look up booking QX7K4P first with last name Sharma, store the returned booking identity as canonical_booking, return to the landing page, and look up QX7K4P again with last name sHaRmA, then assert the same BX142 New Delhi → London booking is shown and online check-in can proceed for it.

## Step 3

On the passenger-selection step for booking QX7K4P, store the chosen passenger's current check-in status as baseline_checkin_status.

## Step 4 @verifies ac-15

Still on the passenger-selection step, leave every passenger unselected and then choose one passenger for check-in, then assert Continue is disabled before selection and becomes available after one passenger is chosen.

## Step 5 @verifies ac-16, ac-17, ac-18, ac-19

On the passport step, type "Z1234567" into "Passport number", select "Indian" in "Nationality", set "Expiry date" to 2031-08-15, click "Continue to seats", then assert the heading "Choose your seats" is shown.

## Step 6 @verifies ac-22, ac-4

Before choosing any seat, assert the seat map shows rows 30 through 41 and the "Continue" button is disabled.

## Step 7 @verifies ac-21, ac-4

Click seat "33K", then assert the passenger button reads "Ananya: 33K", no payment or price prompt appears, and the "Continue" button is enabled.

## Step 8 @verifies ac-5, ac-6

Click "Continue". On the "Dangerous goods" step, before ticking the declaration, assert the "Check in" button is disabled.

## Step 9 @verifies ac-5, ac-6

Tick "I confirm that no one in my party is carrying dangerous goods", then assert the "Check in" button is enabled.

## Step 10 @verifies ac-7, ac-8, ac-28

Click "Check in", then assert the page says "You're checked in for BX142" and the boarding pass for Ms Ananya Sharma shows seat "33K", gate "14" and boarding time "01:50".
