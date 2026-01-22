## 2025-02-24 - [Synchronous Base64 Conversion]
**Learning:** Storing large image files as Base64 strings in React state causes performance issues and increased memory usage. Converting images to Base64 synchronously on the main thread blocks UI interactions.
**Action:** Use `URL.createObjectURL` for image previews to keep memory footprint low and avoid blocking the main thread. Store `File` objects in state and only convert to Base64 immediately before API transmission.
