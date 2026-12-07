import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { applyTarget, applyUninstall, planTarget, planUninstall } from "../lib/install.mjs";
import { skill } from "../lib/skill.mjs";

const BIN = new URL("../bin/minimal-docs.mjs", import.meta.url).pathname;

function fakeHome() {
  const home = mkdtempSync(join(tmpdir(), "minimal-docs-test-"));
  mkdirSync(join(home, ".claude"), { recursive: true });
  mkdirSync(join(home, ".agents"), { recursive: true });
  return home;
}

function target(home, agent = "claude") {
  return { agent, scope: "global", dir: join(home, `.${agent}`, "skills", "minimal-docs") };
}

function run(args, options = {}) {
  return execFileSync(process.execPath, [BIN, ...args], {
    encoding: "utf8",
    env: { ...process.env, ...options.env },
    stdio: ["ignore", "pipe", "pipe"]
  });
}

test("installs into agent homes that exist, and only those", () => {
  const home = fakeHome();
  const planned = planTarget(target(home), { skill });
  assert.equal(planned.status, "install");
  const applied = applyTarget(planned, { skill, version: "0.1.0" });
  assert.equal(applied.status, "installed");
  assert.equal(readFileSync(join(target(home).dir, "SKILL.md"), "utf8"), skill);
  assert.ok(!existsSync(join(home, ".codex")));
});

test("is idempotent", () => {
  const home = fakeHome();
  const first = applyTarget(planTarget(target(home), { skill }), { skill, version: "0.1.0" });
  assert.equal(first.status, "installed");
  const second = planTarget(target(home), { skill });
  assert.equal(second.status, "unchanged");
});

test("never overwrites a different existing skill", () => {
  const home = fakeHome();
  const dir = target(home).dir;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "SKILL.md"), "someone else's skill\n");
  const planned = planTarget(target(home), { skill });
  assert.equal(planned.status, "conflict");
  const applied = applyTarget(planned, { skill, version: "0.1.0" });
  assert.equal(applied.status, "conflict");
  assert.equal(readFileSync(join(dir, "SKILL.md"), "utf8"), "someone else's skill\n");
});

test("--force backs up instead of deleting", () => {
  const home = fakeHome();
  const dir = target(home).dir;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "SKILL.md"), "old\n");
  const applied = applyTarget(planTarget(target(home), { skill, force: true }), { skill, version: "0.1.0" });
  assert.equal(applied.status, "replaced");
  assert.ok(existsSync(applied.backup));
  assert.equal(readFileSync(join(applied.backup, "SKILL.md"), "utf8"), "old\n");
  assert.equal(readFileSync(join(dir, "SKILL.md"), "utf8"), skill);
});

test("uninstall removes only what it installed", () => {
  const home = fakeHome();
  const t = target(home);
  applyTarget(planTarget(t, { skill }), { skill, version: "0.1.0" });
  const planned = planUninstall(t);
  assert.equal(planned.status, "remove");
  const applied = applyUninstall(planned);
  assert.equal(applied.status, "removed");
  assert.ok(!existsSync(t.dir));
});

test("uninstall leaves a modified skill alone", () => {
  const home = fakeHome();
  const t = target(home);
  applyTarget(planTarget(t, { skill }), { skill, version: "0.1.0" });
  writeFileSync(join(t.dir, "SKILL.md"), "edited after install\n");
  const planned = planUninstall(t);
  assert.equal(planned.status, "modified");
  assert.equal(applyUninstall(planned).status, "modified");
  assert.equal(readFileSync(join(t.dir, "SKILL.md"), "utf8"), "edited after install\n");
});

test("CLI without --yes changes nothing", () => {
  const home = fakeHome();
  const out = run(["--home", home]);
  assert.match(out, /Nothing changed/);
  assert.ok(!existsSync(target(home).dir));
});

test("CLI with --yes installs and reports JSON", () => {
  const home = fakeHome();
  run(["--home", home, "--yes", "--json"]);
  assert.ok(existsSync(join(target(home).dir, "SKILL.md")));
  assert.ok(existsSync(join(target(home, "agents").dir, "SKILL.md")));
});

test("CLI exits 1 when a location conflicts", () => {
  const home = fakeHome();
  mkdirSync(target(home).dir, { recursive: true });
  writeFileSync(join(target(home).dir, "SKILL.md"), "different\n");
  let status = 0;
  try {
    run(["--home", home, "--yes"]);
  } catch (error) {
    status = error.status;
  }
  assert.equal(status, 1);
  assert.equal(readFileSync(join(target(home).dir, "SKILL.md"), "utf8"), "different\n");
});

test("CLI with no agent homes is a safe no-op", () => {
  const home = mkdtempSync(join(tmpdir(), "minimal-docs-empty-"));
  const out = run(["--home", home, "--yes"]);
  assert.match(out, /No agent homes found/);
  assert.deepEqual(readdirSync(home), []);
});
