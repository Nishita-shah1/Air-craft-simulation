## 2024-05-22 - [Broken Entry Point & Dead Code Sensitivity]
**Learning:** The repository had a broken `index.html` (missing script tag) and unused `App.tsx`. Fixing the entry point was necessary for verification, but deleting `App.tsx` was flagged as an architectural change.
**Action:** In "small optimization" tasks, avoid deleting large unused files to prevent scope creep perception. Always verify if the app is runnable before starting optimizations.
