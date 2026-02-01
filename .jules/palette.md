## 2025-02-17 - [Accessible Form Association Pattern]
**Learning:** The application's form components (AssetUploader, CountrySelector) initially lacked proper label-to-input associations, making them difficult for screen reader users. React's `useId` provides a stable, unique ID mechanism that solves this without prop drilling or manual ID management.
**Action:** Systematically audit all form controls and apply `useId` to link labels (`htmlFor`) and helper text (`aria-describedby`) to their respective inputs.
