# VO: Mobile App Testing from CLI · edit: ~/Downloads/Mobile testing kane cli EDITED.mp4 (videos/mobile-cli-edit) · 3:46 · Read each block as one take.
This is a guide in my own voice, so every block says what I do and why. Pace is about 145 words per minute, and each block uses no more than about 90% of its time. The recording shows Android only, and the intro and close say the same test runs on iOS.

---
## Intro (face, before 0:00, outside the recording)

Mobile app testing can run straight from your terminal, and in this video, I'll show you how I do it with Kane CLI.

I write my tests as objectives in natural language, so I don't write any code for scrolling, tapping or waiting.

I'll run my test on an Android emulator on my laptop first, and then on a real Android phone in the TestMu AI cloud.

I'm using Android today, but the same Kane CLI test also runs on iOS, on an iPhone simulator or on a real iPhone.

---

## 0:00–0:07 · Card "Android emulator", emulator boots into ShopKart

First, let me show you ShopKart, the shopping app I built for this demo.

## 0:07–0:22 · kane-cli TUI, /config, note on Auto Grant Permissions

I open Kane CLI in my terminal and pick the Android emulator. I've also turned on auto grant permissions, so if ShopKart asks for a permission, Android allows it right away.

## 0:22–0:43 · App under test, objective 1 runs, note on the scroll to Trail Backpack

Kane CLI asks which app to test, so I point it at the ShopKart APK. My first objective asks Kane CLI to scroll down and open the Trail Backpack, which is the last product, so Kane CLI keeps scrolling until it finds it.

## 0:43–0:55 · Objective 2 passes, note on the cart badge

Next, I ask Kane CLI to tap Add to cart and check that the cart badge shows one, and that step passes.

## 0:55–1:08 · Objective 3 passes, note on cart_total

Then I open the cart and ask Kane CLI to save the total as cart total and check that it's one thousand one hundred ninety-nine rupees.

## 1:08–1:17 · Objective 4 passes, note on "Order placed!"

My last objective places the order, and Kane CLI confirms the Order placed screen with an order ID.

## 1:17–1:35 · Card "When a check fails", second pass, note on the failed 1,099 check

Now I want to show you what a failure looks like, so I run the cart check again and tell Kane CLI the total should be one thousand and ninety-nine rupees, which I know is wrong.

## 1:35–1:54 · /summary with the failure reason, evidence viewer, note on the RCA "Automation bug"

Kane CLI fails that step, and the summary tells me why the total didn't match. When I open the evidence page, I can replay every step, and failure classification calls this an automation bug, because the mistake is in my test.

## 1:54–2:08 · Card "Real Android device", new session, note on "Real Android device (96 devices)"

For the second part, I start a new session and switch Kane CLI to a real Android device, and I get a list of ninety-six phones in the TestMu AI cloud.

## 2:08–2:23 · Galaxy Note20 Ultra 5G picked, the whole checkout typed as one objective

I pick a Galaxy Note 20 Ultra and give Kane CLI the same APK, and this time I type the whole checkout as one long objective.

## 2:23–2:34 · APK upload and device connection, dashboard shows the queued test (sped up)

Kane CLI uploads the APK, and the App Automation dashboard shows my test waiting in the queue for the Galaxy phone.

## 2:34–3:01 · Note on the live device window, the flow runs on the phone

Once the phone connects, a live window opens, and I can watch my test running on an actual Galaxy phone. Kane CLI scrolls ShopKart to the Trail Backpack, adds it to the cart, opens the cart and reads the total of one thousand one hundred ninety-nine rupees. Then Kane CLI places the order, just like it did on the emulator.

## 3:01–3:08 · Note on "Passed, 10 steps" and the Order placed screen

All ten steps of my checkout pass on the real phone.

## 3:08–3:17 · App Automation dashboard, note on command durations

On the dashboard, I can also see every command from the session and how long each one took.

## 3:17–3:30 · Saving the run, notes on the test.md path and the share link

When the run finishes, Kane CLI saves it as a test dot md file in my project and gives me a share link I can send to my team.

## 3:30–3:36 · Evidence report, note on "Passed" on Android 11

The evidence report confirms that my test passed on Android eleven.

## 3:36–3:46 · Dashboard inspector, note on Order placed, Order ID and Amount paid

In the inspector, I can check the final screen myself, with Order placed, the order ID and the amount paid.

---

## Close (face, after 3:46, outside the recording)

I tested ShopKart with Kane CLI on an Android emulator on my laptop and on a real Galaxy phone in the TestMu AI cloud, using the same natural language objectives.

I use the emulator while I'm building because it's quick, and I switch to real phones before a release because real hardware catches bugs an emulator can miss.

I ran this demo on Android, but Kane CLI runs the same ShopKart test on iOS too, on an iPhone simulator on a Mac or on a real iPhone in the TestMu AI cloud.

Kane CLI works the same way for web apps, so I can test my website and my mobile app from one terminal.

If you want to try it, install Kane CLI with npm, log in and point it at your app, and I've put all the commands in the description.
