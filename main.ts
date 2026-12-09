import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ Doorbell screamed intruder, I saved everyone from pizza delivery—minus one star because staff denied my mandatory box interrogation.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
