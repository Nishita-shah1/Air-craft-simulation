## 2025-05-20 - [Memory Optimization]
**Learning:** Large media assets (images/videos) should be stored in state as `File` objects and converted to Base64 only when required for API transmission, avoiding duplication in React state.
**Action:** Use `URL.createObjectURL` for image previews and revoke them in `useEffect` cleanup.
