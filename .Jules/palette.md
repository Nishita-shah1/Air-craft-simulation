## 2024-05-22 - [Form Association]
**Learning:** File inputs in custom components (`AssetUploader`) lacked explicit `id` and `htmlFor` association, making the label click target smaller and failing accessibility checks.
**Action:** Always add `id` to inputs and `htmlFor` to corresponding labels, even in componentized forms.
