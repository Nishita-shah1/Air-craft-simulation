## 2026-01-21 - [Optimized Image Upload Handling]
**Learning:** Storing Base64 strings in React state for image previews causes double memory consumption (Base64 string + DOM element) and unnecessary re-renders.
**Action:** Use `URL.createObjectURL(file)` for previews and store the raw `File` object in state. Only convert to Base64 at the moment of API submission.
