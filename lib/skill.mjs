import { readFileSync } from "node:fs";

export const skill = readFileSync(new URL("../skills/minimal-docs/SKILL.md", import.meta.url), "utf8");
