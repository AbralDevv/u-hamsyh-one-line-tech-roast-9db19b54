import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "My smart fridge reported my midnight cheesecake to my insurer.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
