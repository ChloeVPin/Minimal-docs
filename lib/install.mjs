import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { join } from "node:path";

export const MANIFEST = ".minimal-docs.json";
export const NAME = "minimal-docs";

export function sha256(text) {
  return createHash("sha256").update(text).digest("hex");
}

export function readManifest(dir) {
  const path = join(dir, MANIFEST);
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}

function atomicWrite(path, content) {
  const tmp = `${path}.tmp-${process.pid}`;
  writeFileSync(tmp, content);
  renameSync(tmp, path);
}

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

/**
 * Decide what would happen to one target. Never touches the disk.
 *
 * install    nothing is there
 * unchanged  our skill is already there, byte for byte
 * update     our skill is there from another version, and nobody edited it
 * modified   we wrote it, and it was edited since
 * missing    we wrote it, and SKILL.md was deleted since
 * conflict   something is there that we did not write
 * replace    any of the last three, but the caller asked to back it up and replace it
 */
export function planTarget(target, { skill, force = false }) {
  const manifest = readManifest(target.dir);
  const skillPath = join(target.dir, "SKILL.md");
  const blocked = (status) => ({ ...target, status: force ? "replace" : status });

  if (!existsSync(target.dir)) return { ...target, status: "install" };
  if (!manifest) return blocked("conflict");
  if (!existsSync(skillPath)) return blocked("missing");

  const current = sha256(readFileSync(skillPath, "utf8"));
  if (current !== manifest.files?.["SKILL.md"]) return blocked("modified");
  if (current === sha256(skill)) return { ...target, status: "unchanged" };
  return { ...target, status: "update", from: manifest.version };
}

/**
 * Apply one planned target. An update rewrites only the files we wrote. With
 * --force, an existing folder is renamed to a sibling backup before anything
 * is written, never deleted.
 */
export function applyTarget(planned, { skill, version }) {
  if (!["install", "update", "replace"].includes(planned.status)) return planned;

  let status = planned.status === "update" ? "updated" : "installed";
  if (planned.status === "replace") {
    planned.backup = `${planned.dir}.bak-${stamp()}`;
    renameSync(planned.dir, planned.backup);
    status = "replaced";
  }

  mkdirSync(planned.dir, { recursive: true });
  atomicWrite(join(planned.dir, "SKILL.md"), skill);
  const manifest = {
    name: NAME,
    version,
    installedAt: new Date().toISOString(),
    files: { "SKILL.md": sha256(skill) }
  };
  atomicWrite(join(planned.dir, MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`);
  return { ...planned, status };
}

/**
 * Uninstall only ever removes files it recorded and that still match what it
 * wrote. A modified skill, or a folder it did not create, is left alone.
 */
export function planUninstall(target) {
  const manifest = readManifest(target.dir);
  const skillPath = join(target.dir, "SKILL.md");
  const exists = existsSync(skillPath);

  if (!manifest) return { ...target, status: exists ? "foreign" : "absent" };
  if (!exists) return { ...target, status: "missing" };
  if (manifest.files?.["SKILL.md"] !== sha256(readFileSync(skillPath, "utf8"))) {
    return { ...target, status: "modified" };
  }
  return { ...target, status: "remove" };
}

export function applyUninstall(planned) {
  if (planned.status !== "remove") return planned;
  rmSync(join(planned.dir, "SKILL.md"));
  rmSync(join(planned.dir, MANIFEST));
  if (existsSync(planned.dir) && readdirSync(planned.dir).length === 0) {
    rmSync(planned.dir, { recursive: true });
  }
  return { ...planned, status: "removed" };
}
