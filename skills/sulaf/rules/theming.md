# Theming and RTL

- Items use the standard shadcn tokens. Change colours in the project's CSS variables, not in the component.
- Items use logical utilities, so `migrate rtl` is not needed.
- For right to left, set `dir="rtl"` on `<html>` and wrap the app in Reka UI's `<ConfigProvider dir="rtl">`.
