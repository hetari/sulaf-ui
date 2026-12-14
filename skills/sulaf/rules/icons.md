# Icons

- The CLI rewrites Lucide icons to the `iconLibrary` in `components.json`. Do not replace them by hand.
- `lucide`, `tabler` and `phosphor` work. `hugeicons` does not with `shadcn-vue` 2.8.2.
- To switch libraries, change `iconLibrary` and add every installed Sulaf item again with `--overwrite`. It replaces local changes, so ask first and commit them, then restore them from the diff. Do not use `migrate icons`: it does not change `.vue` files.
