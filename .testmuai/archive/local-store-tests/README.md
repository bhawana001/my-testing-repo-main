# Tests designed from the old local store

These 21 tests were designed from `PRD-bank-savings.md` in this repo's local `.context/` store.
The store was removed when the repo was linked to the Test Manager project `my-testing-repo-main`
(see `.testmuai/assurance.json`), because a folder cannot hold both. Their `assurance:` ids (t-1 to
t-21) belong to that old store, so they are kept here, outside `.testmuai/tests/`, where they
cannot collide with the project's own test ids.

The store itself is in git history: `git show 5d5f77b:.context/derived/index.json`.
