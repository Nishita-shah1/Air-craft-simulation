## 2024-05-23 - [Lazy Base64 Encoding]
**Learning:** Storing large Base64 strings in React state for image previews causes UI freezes and memory bloat. `FileReader.readAsDataURL` on the main thread is blocking for large files.
**Action:** Use `URL.createObjectURL(file)` for instant previews and store the raw `File` object in state. Defer Base64 conversion until the moment the data is actually needed (e.g., API submission). Always revoke object URLs in `useEffect` cleanup.
