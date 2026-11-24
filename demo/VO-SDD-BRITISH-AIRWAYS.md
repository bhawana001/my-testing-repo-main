# VO: Spec Driven Development using CLI (Britannic Airways check-in)

Recording: ~/Downloads/"Kane CLI using British Airways.mp4" (3:51 raw, no audio). Target edit: about 4 to 5 min.
Read each block as one take, with a 2 second pause between blocks. The edit will be cut to your voice.
The "Screen" line says which part of the recording each block covers (raw time), for the edit only. Don't read it.
The airline in the recording is Britannic Airways, a demo site I built for testing, so the VO never says British Airways.

---

## Intro (face full screen)

Spec driven development means the spec comes first, and everything else, including the tests, comes from that spec.

A spec is a document that says exactly what a feature must do, with its rules, its numbers and its error messages.

When tests are designed from the spec, every test is linked to the requirement it checks, so I can always answer which requirements are proven and which ones aren't.

In this video, I give Kane CLI the spec for an airline's online check-in, and Kane CLI turns it into tests, runs them and reports coverage, all from my terminal.

---

## 1. The spec
Screen: raw 0:00 to 0:10 (ba-checkin-requirements.md)

This is the spec for online check-in on Britannic Airways, a demo airline site I built for testing.

The spec lists numbered requirements, such as finding a booking with a six-character reference and a last name, the check-in window, passport rules and seat selection.

## 2. Kane CLI reads the spec
Screen: raw 0:10 to 0:30 (kane-cli context ingest, 2 use-cases)

I ran kane-cli context ingest on the spec, and Kane CLI read it and proposed two use-cases.

The first use-case is checking in passengers online, and the second is viewing mobile boarding passes, and each one is tied to the lines of the spec it came from.

## 3. A second source, without duplicates
Screen: raw 0:30 to 0:50 (ingest support-faq.md, dedupe)

Specs aren't the only source of rules, so I also gave Kane CLI the customer support FAQ for check-in.

Kane CLI noticed that the FAQ describes the same check-in journey, so it confirmed the existing use-case instead of creating a duplicate.

## 4. I approve what matters
Screen: raw 0:50 to 1:00 (kane-cli context review, context list shows trusted)

Nothing Kane CLI proposes is trusted until I review it, so I used kane-cli context review to approve the use-cases I want.

The list now shows those use-cases as trusted, which means a person has signed off on them.

## 5. Acceptance criteria from the spec
Screen: raw 1:00 to 1:20 (kane-cli design tests --use-case uc-1 --max 4, 27 ACs)

Then I ran kane-cli design tests on the check-in use-case and asked for at most four tests.

Kane CLI first wrote twenty-seven acceptance criteria, each one a single rule from the spec, like the passport having to be valid for six months after the last flight.

## 6. Scenarios, and the gaps it admits to
Screen: raw 1:20 to 1:55 (4 scenarios, gaps)

Next, Kane CLI picked four scenarios that matter most: a complete check-in, a passport that expires too soon, a seat that must be unique, and a check-in that's too early.

Because I limited the design to four tests, Kane CLI listed the rules it couldn't fit as gaps, so the missing coverage stays visible instead of being hidden.

## 7. One test per scenario, linked to the spec
Screen: raw 1:55 to 2:28 (4 tests with "verifies N ACs", answered booking reference, review --approve, design explain t-1)

Kane CLI then wrote one natural language test for each scenario, and each test says which acceptance criteria it verifies.

When Kane CLI needed a real booking reference for the seat test, it asked me, and I gave it the booking reference from my demo data.

I approved the designed tests, and kane-cli design explain shows why the first test exists and which criteria it covers.

## 8. The test runs on the site
Screen: raw 2:30 to 2:52 (testmd run, check-in, seat 33K, dangerous goods, boarding pass, PASSED)

Then I ran the full check-in test with kane-cli testmd run.

Kane CLI found the booking, chose the passenger, entered the passport details, picked a free seat, confirmed the dangerous goods declaration and checked in.

The test passed with all ten steps, and the page showed the boarding pass for the passenger.

## 9. Evidence for every step
Screen: raw 2:55 to 3:03 (evidence viewer)

The Kane CLI evidence viewer shows every step of that run with a screenshot, so anyone on my team can see what was checked without running it again.

## 10. Coverage against the spec
Screen: raw 3:05 to 3:28 (Coverage tab, 61%, 17 of 28 ACs, Partial, gaps)

The coverage view answers the question that matters in spec driven development, which is how much of the spec is proven.

After this one run, seventeen of the twenty-eight acceptance criteria are verified, so the use-case is marked as partial, and the gaps list shows exactly what's still left to test.

## 11. The map from spec to tests
Screen: raw 3:30 to 3:51 (kane-cli context view graph)

Finally, kane-cli context view draws the whole map, from the spec and the FAQ, to the use-cases, the acceptance criteria and the tests.

If the spec changes, I can follow these links to see which tests are affected.

---

## Close (face full screen)

With spec driven development, the spec is the source of truth, and Kane CLI turns it into tests that stay linked to every requirement.

I reviewed and approved each step, Kane CLI designed and ran the tests, and the coverage view told me exactly what's proven and what's still a gap.

Kane CLI works the same way for web apps and mobile apps, so one spec can drive testing on both.

To try it, install Kane CLI with npm, point kane-cli context ingest at your own spec, and the commands are in the description.
