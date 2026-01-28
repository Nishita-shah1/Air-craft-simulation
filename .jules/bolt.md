# Bolt's Journal

## 2026-01-28 - Image Optimization
**Learning:** Storing large image files as Base64 strings in React state causes performance issues and memory duplication.
**Action:** Use `URL.createObjectURL` for previews and pass `File` objects around, converting to Base64 only at the last moment before API calls.
