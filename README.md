# Soy-Honey Brown-Butter Egg Toast

Entry for the make.fun competition **The Midnight Toast Recipe Contest** (`u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`).

## Overview

A 5-minute, single-skillet midnight toast built strictly on **1 slice of bread** and **4 ordinary pantry staples** (`salted butter`, `egg`, `soy sauce`, `honey`) with zero hidden fats or seasonings:

- **1 slice of bread**: thick slice of sourdough or white bread, coated on both sides in nutty brown butter and toasted golden and crackling.
- **Lacy-crisp molten egg**: fried undisturbed in the remaining tablespoon of butter (no flipping) with hot butter spooned over the white for set whites, lacy edges, and a molten yolk.
- **Finishing touch**: off the heat, soy sauce and honey are swirled straight into the hot residual brown butter so it foams into a glossy, salty-sweet umami glaze spooned sizzling over the yolk and crust.

## Running Locally

Requires Node.js 22.18+ (native TypeScript execution, zero external dependencies):

```bash
MAKEFUN_OUTPUT_DIR=/tmp/toast-out node main.ts
cat /tmp/toast-out/entry.txt
```

By default, `main.ts` writes `/output/entry.txt` (overridable via `MAKEFUN_OUTPUT_DIR`) and verifies that the output is deterministic UTF-8 text of 1 to 600 characters.

## License

MIT — see [LICENSE](./LICENSE).
