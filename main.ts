import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "My smart fridge wants Wi-Fi, an account and a firmware update before it will admit the milk is off.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
