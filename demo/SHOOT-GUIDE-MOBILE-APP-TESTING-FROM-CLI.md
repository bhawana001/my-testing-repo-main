# Shoot guide: Mobile App Testing from CLI (TUI mode)

Script: `demo/VO-MOBILE-APP-TESTING-FROM-CLI.md` (7 to 8 min). Face pehle, screen baad mein.
App: **ShopKart** (`mobile/`). Pehla half emulator + simulator, doosra half real devices.
Zyada tar shots **TUI mode** mein hain (`kane-cli` bina arguments). Sirf `devices list`, remote run aur export CLI command hain, kyunki woh TUI ke andar nahi hote.

Har shot ka ID VO ke section se match karta hai (`M4-2` = VO ka section 4, shot 2).
- Har shot alag file: `~/Downloads/mobile-raw/M4-2.mov`. Ek lambi recording bhi chalegi, bas shots isi order mein karo.
- Shot ke shuru mein 2 sec idle, end mein result pe 3 sec ruko.
- Main 2x tak speed up karungi aur boot / upload ka wait kaat dungi.

---

## ShopKart app: kya hai (objectives isi pe bane hain)

- **Home:** upar search box + cart icon (badge ke saath), neeche 8 products ki list. **Trail Backpack 30L (₹1,199)** sabse last hai, scroll karna padta hai.
- **Product page:** naam, price, **Add to cart**, **Go to cart**. Add ke baad button "Add another (1 in cart)" ho jaata hai.
- **Cart:** item, − / + stepper, "Items: 1", "Delivery: FREE", **Total: ₹1,199**, **Place order**.
- **Order placed:** "Order placed!", "Order ID: SK…", "Amount paid: ₹1,199", **Continue shopping**.
- Koi login nahi, koi permission dialog nahi.

## Objectives (TUI mein ek ek karke type karo)

`₹` type karna mushkil hai, isliye objectives mein sirf number likha hai.

```
1. Scroll down the Home list until Trail Backpack 30L is visible and open it
2. Tap Add to cart and verify the cart badge at the top shows 1
3. Open the cart, store the total as 'cart_total' and verify the total shows 1,199
4. Tap Place order and verify Order placed! is shown with an Order ID
```

**Ek line wala objective** (CLI shots ke liye: remote run aur auto-pick real device):
```
Scroll down the Home list until Trail Backpack 30L is visible and open it, tap Add to cart, verify the cart badge shows 1, open the cart, store the total as 'cart_total', verify the total shows 1,199, tap Place order and verify Order placed! is shown
```

**Fail wala objective** (M7-2, objectives 1 aur 2 ke baad):
```
Open the cart and verify the total shows 1,099
```

---

## Part 0: Taiyari (camera band)

```bash
cd ~/my-testing-repo-main/mobile        # TUI hamesha yahin se kholna: context.md aur test.md isi folder mein bante hain
kane-cli install skill                  # skill update pending (0.0.15 -> 0.1.4)
export PROMPT='$ '; clear               # dark theme, font 20-22pt
```

**Context file** `~/my-testing-repo-main/mobile/.testmuai/context.md` (M6 mein camera pe type karogi, abhi mat banana):
```
- ShopKart prices are in rupees, for example ₹1,199.
- Delivery is always FREE, so the cart total equals the item price times quantity.
- Trail Backpack 30L is the last product on Home, below the fold.
```

**iOS simulator: abhi ready nahi hai.** Mac pe sirf Command Line Tools hain, full Xcode nahi.
```bash
# App Store se Xcode install karo, phir:
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
kane-cli doctor --target simulator --install
kane-cli devices list --target simulator      # "iPhone 15" iOS 17 hona chahiye
```
Xcode nahi daalna to M5 skip karo aur bata do. Main VO ki iOS lines M5-3 (remote) pe chala dungi.

**Remote plugin (ek baar):**
```bash
kane-cli plugin install remote-execution
kane-cli plugin doctor
```

**Real device: sirf Android.** iOS real device ke liye `.ipa` chahiye, jo Apple Developer account ke bina nahi banta.

**Dry run (camera band):** TUI kholo, M4 wala flow ek baar poora chalao. Koi objective fail ho to output mujhe bhejo, main objective badal dungi.

**Layout:** terminal left, emulator / simulator / device window right. Do Not Disturb on, Gmail aur Slack band.

---

## Pehla half: emulator aur simulator

### VO 1: Intro
Face full screen.

### VO 2: The app and the test
**M2-1 setup (camera band):**
```bash
SDK=~/Library/Android/sdk
$SDK/emulator/emulator -avd kane_pixel &
$SDK/platform-tools/adb wait-for-device
$SDK/platform-tools/adb install -r ~/my-testing-repo-main/mobile/shopkart-android/dist/ShopKart-1.0.0.apk
$SDK/platform-tools/adb shell pm clear com.shopkart.demo
$SDK/platform-tools/adb shell monkey -p com.shopkart.demo 1
```

| ID | Screen pe |
|---|---|
| M2-1 | App tour, mouse se dheere: Home list neeche scroll, Trail Backpack 30L pe tap, product page pe 2 sec, Add to cart, cart icon, cart mein Total ₹1,199. **Place order mat dabana.** |

**Baad mein (camera band):** `$SDK/platform-tools/adb shell pm clear com.shopkart.demo` aur emulator band kar do. TUI M4 mein khud boot karega.

Objectives wala text main screen pe graphic se dikhaungi, uske liye recording nahi chahiye.

### VO 3: Check the machine with kane-cli doctor
| ID | Screen pe |
|---|---|
| M3-1 | `clear` phir `kane-cli doctor --target emulator`. adb, Appium, driver ke ✓ |

### VO 4: The first run on an Android emulator (TUI)
| ID | Screen pe |
|---|---|
| M4-1 | `kane-cli` (TUI khulega). Type `/mobile`. Picker mein: **Emulator**, **kane_pixel · Android 15**, app = `shopkart-android/dist/ShopKart-1.0.0.apk`. Emulator boot aur APK upload/install dikhe |
| M4-2 | Objective 1 type karo, Enter. Emulator pe list scroll ho kar Trail Backpack 30L khule. Step pass |
| M4-3 | Objective 2. Add to cart, badge pe 1, pass |
| M4-4 | Objective 3. Cart khule, `cart_total` store ho, 1,199 verify, pass |
| M4-5 | Objective 4. "Order placed!" aur Order ID, pass |
| M4-6 | `/config` (ya TUI band karke `kane-cli config show`). `auto_grant_permissions: true` aur `auto_accept_alerts: true` dikhen |

> `/mobile` picker mein app path ka option na mile, to TUI band karke yeh chalao, phir `kane-cli` dobara kholo:
> ```bash
> kane-cli config set-target emulator
> kane-cli config set-device-name kane_pixel
> kane-cli config set-os-version 15
> kane-cli config set-app ~/my-testing-repo-main/mobile/shopkart-android/dist/ShopKart-1.0.0.apk
> ```

### VO 5: The same objectives on an iOS simulator (TUI, Xcode ke baad)
| ID | Screen pe |
|---|---|
| M5-1 | Naya TUI session. `/mobile` → **Simulator**, **iPhone 15 · iOS 17**, app = `shopkart-ios/dist/ShopKart-simulator.zip` |
| M5-2 | Wahi objectives 1 se 4, ek ek karke. Simulator pe same flow, sab pass |
| M5-3 | Remote (CLI): TUI band karo, phir `kane-cli run "<ek line wala objective>" --target emulator --app shopkart-android/dist/ShopKart-1.0.0.apk --os-version 15 --remote`. Terminal mein job ID aur progress, phir browser mein HyperExecute dashboard pe woh job |

### VO 6: Context file
| ID | Screen pe |
|---|---|
| M6-1 | Editor mein `mobile/.testmuai/context.md` banao aur upar wali 3 lines type karo |

### VO 7: Evidence for every mobile step
| ID | Screen pe |
|---|---|
| M7-1 | M4 wale session ke end pe `y` (View evidence). Video chalao, har step ka screenshot scroll karo, verdict dikhao |
| M7-2 | Naya TUI session (emulator, same app). Objective 1, objective 2, phir **fail wala objective**. FAILED aaye |
| M7-3 | `y` (View evidence). Failed step ka screenshot (cart mein 1,199 dikh raha hai), failure classification aur reasoning. Jo label aaye wahi rakhna |
| M7-4 | Share link copy karke ek GitHub issue mein paste |

### VO 8: test.md replay (TUI)
| ID | Screen pe |
|---|---|
| M8-1 | Editor mein `mobile/.testmuai/tests/` kholo. M4 wala session `<date-time>_test.md` hoga. Frontmatter (`target: emulator`, `app:`, `os_version`) aur Step 1 se 4 dikhen |
| M8-2 | TUI mein `/testmd` → woh file chuno → run. Replay fast chale, pass |

### VO 9: Python export
| ID | Screen pe |
|---|---|
| M9-1 | `kane-cli testmd export .testmuai/tests/<file>_test.md --language python`, phir generated `test.py` editor mein scroll (`output-<file>/appium-python-code/test.py`) |

---

## Doosra half: real devices

### VO 10: Real devices in the TestMu AI cloud (CLI)
| ID | Screen pe |
|---|---|
| M10-1 | Camera band: `kane-cli logout`. Camera pe: `kane-cli devices list --remote --target android`. Lambi Pixel / Galaxy list scroll ho. Logout hote hue bhi list aati hai, VO yahi bolta hai |
| M10-2 | `kane-cli devices list --remote --target ios`, end mein `total` line |
| M10-3 | Camera band: `kane-cli login` |

### VO 11: ShopKart on a real Android device (TUI)
| ID | Screen pe |
|---|---|
| M11-1 | `kane-cli` → `/mobile` → **Real device · Android**, **Pixel 9 · Android 15**, app = `shopkart-android/dist/ShopKart-1.0.0.aab`. AAB upload dikhe |
| M11-2 | Objectives 1 se 4. Live device window khule aur ShopKart asli Pixel pe chale, sab pass |
| M11-3 | Auto-pick (CLI): `kane-cli run "<ek line wala objective>" --target android --app shopkart-android/dist/ShopKart-1.0.0.aab --os-version 15`. Device name nahi diya, Kane CLI khud free device chunega. Terminal mein chuna hua device dikhe |
| M11-4 | Stream off: `kane-cli config set-device-stream off`, phir M11-3 wala command dobara. Koi window na khule, terminal mein pass. Baad mein `kane-cli config set-device-stream on` |

> `/mobile` mein real device option na dikhe, to TUI band karke: `kane-cli config set-target android`, `set-device-name "Pixel 9"`, `set-os-version 15`, `set-app <aab path>`, phir `kane-cli`.
> Plan wala error aaye to screenshot bhej do.

### VO 12: Evidence names the exact device
| ID | Screen pe |
|---|---|
| M12-1 | M11-2 ke end pe `y`. Evidence page pe device name aur OS version wala hissa |

### VO 13: Close
Face full screen.

---

## Shoot ke baad (camera band)
```bash
kane-cli config set-target desktop       # warna agla web run bhi mobile pe jayega
```

## Dena kaise hai
1. Saari files `~/Downloads/mobile-raw/` mein, shot ID ke naam se.
2. Jo shot nahi hua ya alag hua (iOS skip, real device pe plan error), uski ek line likh dena.

## Avoid
- Do Kane CLI runs ek saath local pe mat chalana.
- Access key, email, inbox screen pe nahi.
- iOS real device ki koshish mat karna, `.ipa` nahi hai.
