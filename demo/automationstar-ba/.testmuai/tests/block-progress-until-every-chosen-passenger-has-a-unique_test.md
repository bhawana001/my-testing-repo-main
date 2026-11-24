---
assurance:
  id: t-2
  base: sha256:588435c4ffeebcc2b273c40e1cbdfaddffd3f044cd11b0e9234b4c90cde64aa1
---
# Block progress until every chosen passenger has a unique available seat

> Prove that taken seats cannot be selected, the same seat cannot be assigned to two passengers on one booking, and progress remains blocked until every chosen passenger has a seat.

## Step 1

Open https://my-testing-repo-main.vercel.app/ba-clone-app/travel/olcilandingpageauthreq/public/en_in in the Britannic Airways online check-in site.

## Step 2 @verifies ac-23, ac-11

On the landing page, look up booking QX7K4P with last name Sharma, then assert the BX142 New Delhi → London booking is shown and online check-in can proceed for it.

## Step 3 @verifies ac-15

On the passenger-selection step for booking QX7K4P, leave every passenger unselected first and then choose two passengers for check-in, then assert Continue is disabled before selection and becomes available after both passengers are chosen.

## Step 4 @verifies ac-16, ac-17, ac-18

On the passport-details steps for the two selected passengers, enter passport numbers AB12CD34 and CD34EF567, nationality India, and passport expiry date 30 Apr 2027 for both passengers, then assert both passengers' passport number, nationality, and passport-expiry inputs accept the entries without validation errors.

## Step 5 @verifies ac-22, ac-21, ac-2

On the Economy seat map, confirm rows 30 through 41 are visible and that no payment or price prompt is shown for seat selection, then attempt to select a seat that the map marks as already taken, and assert that taken seat is not assigned to either selected passenger.

## Step 6 @verifies ac-3, ac-4

Still on the seat map, assign one available seat in rows 30 through 41 to the first selected passenger and then try to assign that same seat to the second selected passenger, then assert the same seat is not assigned to both passengers and Continue remains disabled while the second passenger still has no valid seat.
