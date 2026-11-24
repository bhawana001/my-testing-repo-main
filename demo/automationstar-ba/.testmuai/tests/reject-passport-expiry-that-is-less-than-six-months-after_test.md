---
assurance:
  id: t-3
  base: sha256:6b98f797eeec6dea563bbead1785e1e0ee3f4a87bc6fd19e1fadd4d412392a2e
---
# Reject passport expiry that is less than six months after the last flight

> Prove that passport validation blocks check-in when a chosen passenger's passport expires too soon after the trip and shows the required error message.

## Step 1

Open https://my-testing-repo-main.vercel.app/ba-clone-app/travel/olcilandingpageauthreq/public/en_in in the Britannic Airways online check-in site.

## Step 2 @verifies ac-23, ac-11

On the landing page, look up booking QX7K4P with last name Sharma, then assert the BX142 New Delhi → London booking is shown and online check-in can proceed for it.

## Step 3 @verifies ac-15

On the passenger-selection step for booking QX7K4P, leave every passenger unselected and then choose one passenger for check-in, then assert Continue is disabled before selection and becomes available after one passenger is chosen.

## Step 4 @verifies ac-16, ac-17, ac-18

On the passenger passport-details step for the chosen passenger, enter passport number AB12CD34, nationality India, and passport expiry date 15 Oct 2026, then assert the passport number, nationality, and passport-expiry inputs are completed so the passport-validity rule can be evaluated.

## Step 5 @verifies ac-1

Continue from the passport-details step with the 15 Oct 2026 expiry date, then assert the page shows "Your passport must be valid for at least 6 months after your trip".
