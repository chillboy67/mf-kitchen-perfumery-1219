import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beginner DIY perfume recipe: coffee-vanilla heart, white florals, pear-pink pepper top, patchouli-cedar base.
const entry = `Kitchen Perfumery: Inspired-By Black Opium (10 g batch, ~18% perfume oil)
Weigh into a clean glass vial: coffee CO2 extract 0.45 g, vanillin (10% in ethanol) 0.35 g, ethyl vanillin 0.10 g, jasmine absolute (10%) 0.30 g, orange blossom absolute (10%) 0.20 g, pear ester (ethyl 2,4-decadienoate, 10%) 0.08 g, pink pepper CO2 0.07 g, patchouli oil 0.15 g, cedarwood oil (Atlas) 0.10 g. Top up with perfumer's alcohol (or 190-proof ethanol) to 10.00 g total.
Method: add alcohol last, cap, shake gently 30 seconds, then rest in a cool dark cupboard. Macerate 2 weeks, shaking every few days; coffee and vanilla round out first, florals lift by week two. Cure 1 more week after any tweak.
To use: spray lightly; coffee-vanilla warmth leads, white florals bloom, pear and pink pepper sparkle on top, patchouli-cedar lingers. Patch-test on inner elbow for 24 hours; avoid broken skin, eyes, and flames. DIY only—never sell or claim it is the original.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry + "\n");
