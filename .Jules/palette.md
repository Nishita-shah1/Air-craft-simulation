## 2026-01-11 - Asset Upload Interaction
**Learning:** Users lack confidence when file inputs don't offer a clear way to "undo" or remove a selection, leading to hesitation or page refreshes.
**Action:** Always pair file inputs with a clear "Remove" or "Clear" action and ensure the input label is programmatically associated for screen readers. Using `URL.createObjectURL` improves performance over Base64 for previews.
