import { mkdirSync, writeFileSync } from "node:fs";

const setup: string = "My smart fridge missed the spoiled milk";
const snap: string = "yet reported the midnight cheesecake to my insurer.";
const line: string = setup + " " + snap;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
