import { mkdirSync, writeFileSync } from "node:fs";

// One-line museum placard for the Office Artifacts entry.
// A plain office steel stapler, catalogued as if it were an ancient
// ceremonial relic from the lost court of Halbus.
const LINE: string =
  "Steel stapler, c. 2147 BCE, gift of Registrar Tablu of Halbus. Oaths were sealed by one pin joining two sheets. To revoke an oath, apologize to the staple.";

const OUT_DIR: string = "/output";
const OUT_FILE: string = "/output/entry.txt";
const MAX_LENGTH: number = 180;

if (LINE.length === 0) {
  console.error("error: placard line is empty");
  process.exit(1);
}

if (LINE.length > MAX_LENGTH) {
  console.error(
    `error: placard line is ${LINE.length} characters, max ${MAX_LENGTH}`,
  );
  process.exit(1);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: placard line must be a single line");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
