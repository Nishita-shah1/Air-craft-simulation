## 2026-01-25 - Base64 State Bottleneck
**Learning:** Storing large image files as Base64 strings in React state causes significant memory overhead (~33% increase) and UI blocking during synchronous conversion on the main thread.
**Action:** Store `File` objects in state, use `URL.createObjectURL` for instant, low-memory previews, and defer Base64 conversion to the submission handler (just-in-time processing).
