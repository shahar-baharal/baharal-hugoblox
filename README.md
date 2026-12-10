# baharal-hugoblox

The Hugo theme of the Menashe Forge sites, forked from [HugoBlox/kit](https://github.com/HugoBlox/kit) (MIT, `LICENSE.md`). The theme is `modules/blox`. Rules, options and how to ship a change: `MENASHE-FORGE.md`.

How sites use it: as a Hugo module (`github.com/shahar-baharal/baharal-hugoblox/modules/blox`), vendored into each site's `_vendor/`; rolling a change out to the sites: `menashe-forge/docs/THEME-UPDATE.md`.

To refresh the bundled JS libraries in `modules/blox/assets/dist/lib`: `pnpm install && pnpm vendor:libs`.
