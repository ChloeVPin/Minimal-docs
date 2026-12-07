import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const SKILL = "minimal-docs";

/**
 * Agent homes that exist on this machine. We never create an agent's home
 * just to install into it, and we never touch an agent that isn't there.
 */
export function globalTargets(home = homedir()) {
  const targets = [];
  const add = (agent, base) => {
    if (existsSync(base)) {
      targets.push({ agent, scope: "global", dir: join(base, "skills", SKILL) });
    }
  };
  add("agents", join(home, ".agents"));
  add("claude", join(home, ".claude"));
  add("codex", join(home, ".codex"));
  add("opencode", join(home, ".config", "opencode"));
  return targets;
}

/**
 * Project-local skills. Only .agents is created on request; other agent
 * folders are used only when the project already has them.
 */
export function projectTargets(cwd = process.cwd()) {
  const targets = [
    { agent: "agents", scope: "project", dir: join(cwd, ".agents", "skills", SKILL) }
  ];
  if (existsSync(join(cwd, ".claude"))) {
    targets.push({ agent: "claude", scope: "project", dir: join(cwd, ".claude", "skills", SKILL) });
  }
  return targets;
}

export function targetsFor({ home = homedir(), cwd = process.cwd(), scope = "global" } = {}) {
  return scope === "project" ? projectTargets(cwd) : globalTargets(home);
}
