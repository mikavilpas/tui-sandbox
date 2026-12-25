---
"@tui-sandbox/library": patch
---

fix(neovim): neovim not starting when it's installed with bob

The sandbox overrides `$HOME`, which bob's `nvim` proxy needs for finding the active Neovim version. The real Neovim
executable is now used instead.
