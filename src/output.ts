import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assertValidEntry } from "./gate.ts";

export function writePrediction(outputDirectory: string, prediction: string): void {
  assertValidEntry(prediction);
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, "entry.txt"), prediction, "utf8");
}
