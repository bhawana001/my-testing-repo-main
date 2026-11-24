# VO: Mobile App Testing from CLI

Target: 7 to 8 min. Face first, screen later. Tool: Kane CLI 0.10.0. App: ShopKart (mobile/shopkart-android, mobile/shopkart-ios).
First half: Android emulator and iOS simulator. Second half: real devices in the TestMu AI cloud.
Read each block as one take. Leave a 2 second pause between blocks.

---

## Intro (face full screen)

Testing a mobile app with Appium usually means a driver for each platform, plus extra code for scrolls, pop-ups and waits.

In this video, I test a native shopping app on Android and iOS from my terminal with Kane CLI, using tests written in natural language.

The first half of this video runs the tests on an Android emulator and an iOS simulator, and the second half runs the same tests on real devices in the TestMu AI cloud.

## The app and the test

The app in this video is ShopKart, a small shopping app with a product list, a product page, a cart, and a checkout.

The Kane CLI objectives scroll to the Trail Backpack, open it, add it to the cart, and verify that the cart badge shows one item.

The next objectives open the cart, store the cart total, verify that the total is one thousand one hundred and ninety-nine rupees, place the order, and check for the Order placed message.

The Kane CLI objectives have no element IDs, no XPath and no platform-specific code, so the same sentences run on Android and on iOS.

## Check the machine with kane-cli doctor

Before the first Android run, kane-cli doctor with the emulator target checks the Android toolchain on this machine, including adb, Appium and the driver.

Kane CLI manages the Android toolchain for you, so you don't install or update those pieces yourself.

## The first run on an Android emulator

In interactive mode, the mobile command picks the Android emulator and points Kane CLI at the ShopKart APK file on my laptop.

Kane CLI uploads the APK, installs it on the emulator, and starts the run.

The Trail Backpack is the last product in the list, so Kane CLI scrolls down until it appears, without any scroll code in the test.

Kane CLI adds the backpack to the cart, checks the cart badge, and goes through checkout until the Order placed message appears.

If your app asks for permissions or shows system alerts, Kane CLI can grant and accept them for you, and kane-cli config switches that on or off.

## The same objective on an iOS simulator

For the iOS run, the mobile command picks an iPhone 15 simulator on iOS 17 and the ShopKart simulator build, and I type the same objectives.

The iOS simulator boots, ShopKart installs, and Kane CLI runs the same test that just passed on Android.

Local emulator and simulator runs need a Mac with Apple silicon, and the remote flag sends the same emulator and simulator runs to the HyperExecute grid when you're on another machine.

## Tell Kane CLI about your app in a context file

A Kane CLI context file is a markdown file where you describe your app, and Kane CLI reads it on every run.

My context file says that ShopKart prices are in rupees and that delivery is always free, so Kane CLI reads the cart total correctly.

## Evidence for every mobile step

Every Kane CLI mobile run ends with an evidence link that has a video of the run, a screenshot for each step, and the final verdict.

In this failed run, the test expected a different cart total, and the screenshot for that step shows exactly what the cart looked like at that moment.

Kane CLI failure classification labels the failure as an app issue or a test issue and attaches the reasoning, so the team knows whether to fix the app or the test.

You can paste the evidence link into a bug report, and the developer sees the failure without reproducing it.

## Save the test as test.md and replay it

Once a mobile run passes, Kane CLI saves it as a test.md file, which is a markdown file you keep in your repo and review in a pull request like code.

When a test.md file runs again, Kane CLI replays the recorded steps, which is faster and cheaper than working out the flow again.

## Export a mobile test to Python

If your team wants code, Kane CLI exports a mobile test as Python, which gives the team a script it owns, while web tests export to Playwright.

## Real devices in the TestMu AI cloud

Emulators and simulators are fast for daily work, but some bugs only show up on real hardware, like gestures, the keyboard, or performance on older phones.

Kane CLI runs native app tests on real Android and iOS devices in the TestMu AI cloud, from any machine, with no Xcode or Android Studio installed.

The kane-cli devices list command with the remote flag shows every real device available in the cloud, and you don't need to log in to see that list.

## Run ShopKart on a real Android device

To run on a real device, I set the target to android and pass the ShopKart build, which can be an APK or an AAB file, while iOS real devices take an IPA file.

You can name a device, match a pattern like any Pixel phone, set an OS version, or leave both out and let Kane CLI pick a free device.

A live device window opens and shows the real device session as it happens, so I can watch ShopKart run on an actual phone.

Turning the device stream off skips the live window when you don't need to watch the run.

## Evidence names the exact device

The evidence for a real device run records the exact device the cloud allocated, so the report always shows where the result came from.

Real device access depends on your TestMu AI plan, and if your plan doesn't include it, Kane CLI tells you which plan does.

## Close (face full screen)

For mobile testing, I run Android emulators and iOS simulators while I build, because they're fast and free on my laptop.

Before a release, I run the same Kane CLI tests on real devices, because real hardware catches the bugs that emulators miss.

Kane CLI uses one objective format for web and mobile, so the web checkout and the app checkout can be tested from the same terminal.

To start, install Kane CLI with npm, log in, and point it at your build with the app flag, and the commands are in the description.
