import { prediction } from "./src/prediction.ts";
import { writePrediction } from "./src/output.ts";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

writePrediction(outputDirectory, prediction);
