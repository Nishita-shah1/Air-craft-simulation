## 2025-02-18 - [Deferred Asset Conversion]
**Learning:** Storing large Base64 strings in React state causes significant memory overhead and can slow down the UI.
**Action:** Store `File` objects in state and use `URL.createObjectURL` for previews. Only convert to Base64 immediately before API transmission.
