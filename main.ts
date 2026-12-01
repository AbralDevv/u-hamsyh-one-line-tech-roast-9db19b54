import { mkdirSync, writeFileSync } from "node:fs";

const line: string = "ChatGPT backed its answer with a study, and the study cited ChatGPT.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
