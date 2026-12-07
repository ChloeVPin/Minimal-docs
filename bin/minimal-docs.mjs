#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { applyTarget, applyUninstall, planTarget, planUninstall } from "../lib/install.mjs";
import { skill } from "../lib/skill.mjs";
import { targetsFor } from "../lib/targets.mjs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

const USAGE = `minimal-docs ${pkg.version}

A minimal README standard, and the skill that teaches every AI agent to follow it.

Usage
  minimal-docs [install] [options]   Install the skill for every agent on this machine
  minimal-docs uninstall [options]   Remove only what this tool installed
  minimal-docs status [options]      Show what is installed where
  minimal-docs print                Print the skill to stdout

Options
  -y, --yes        Make changes. Without it, a plan is printed and nothing changes
      --dry-run    Print the plan, change nothing
      --json       Machine-readable output
      --force      Back up and replace an existing, different minimal-docs skill
      --project    Use the current project instead of this machine
      --global     Use this machine (default)
      --home DIR   Read agent folders from DIR instead of $HOME (for tests)
  -h, --help       Show this help
  -v, --version    Show the version

Exit codes
  0  Requested work is in place, or a plan was printed
  1  At least one target was skipped, or an error occurred
  2  Usage error
`;

const COMMANDS = new Set(["install", "uninstall", "status", "print", "help"]);

function parse(argv) {
  const flags = { yes: false, dryRun: false, json: false, force: false, scope: "global", home: homedir() };
  let command = "install";
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (COMMANDS.has(arg)) command = arg;
    else if (arg === "--yes" || arg === "-y") flags.yes = true;
    else if (arg === "--dry-run") flags.dryRun = true;
    else if (arg === "--json") flags.json = true;
    else if (arg === "--force") flags.force = true;
    else if (arg === "--project") flags.scope = "project";
    else if (arg === "--global") flags.scope = "global";
    else if (arg === "--home") {
      const value = argv[++i];
      if (!value) throw new Error("--home needs a directory");
      flags.home = value;
    } else if (arg === "--help" || arg === "-h") command = "help";
    else if (arg === "--version" || arg === "-v") command = "version";
    else throw new Error(`unknown argument: ${arg}`);
  }
  return { command, flags };
}

function display(path, home) {
  return home && path.startsWith(home) ? `~${path.slice(home.length)}` : path;
}

function statusMark(status) {
  switch (status) {
    case "installed":
    case "install":
    case "would-install":
      return "+";
    case "unchanged":
      return "=";
    case "replaced":
    case "replace":
    case "would-replace":
      return "~";
    case "removed":
    case "remove":
      return "-";
    case "conflict":
    case "foreign":
    case "modified":
      return "!";
    default:
      return ".";
  }
}

function statusLabel(status) {
  switch (status) {
    case "install":
    case "would-install":
      return "not installed";
    case "unchanged":
      return "already installed";
    case "conflict":
      return "exists and differs, left alone; --force backs it up and replaces it";
    case "replace":
    case "would-replace":
      return "would back up and replace";
    case "replaced":
      return "replaced, previous copy backed up";
    case "foreign":
      return "not installed by this tool, left alone";
    case "modified":
      return "edited since install, left alone";
    case "missing":
      return "manifest found but SKILL.md is gone";
    case "remove":
      return "to be removed";
    case "removed":
      return "removed";
    case "absent":
      return "not installed";
    default:
      return status;
  }
}

function summarize(entries) {
  const count = {};
  for (const entry of entries) count[entry.status] = (count[entry.status] ?? 0) + 1;
  return Object.entries(count)
    .map(([status, n]) => `${n} ${statusLabel(status).split(",")[0]}`)
    .join(", ");
}

function printPlan(entries, { home, title, footer }) {
  console.log(`minimal-docs ${pkg.version}`);
  console.log("");
  if (entries.length === 0) {
    console.log("No agent homes found. Looked for ~/.agents, ~/.claude, ~/.codex, and ~/.config/opencode.");
    return;
  }
  console.log(`${title}:`);
  for (const entry of entries) {
    const suffix = entry.backup ? ` (backup: ${display(entry.backup, home)})` : "";
    console.log(`  ${statusMark(entry.status)} ${display(entry.dir, home)}  ${statusLabel(entry.status)}${suffix}`);
  }
  if (footer) {
    console.log("");
    console.log(footer);
  }
}

function emitJson(payload) {
  process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
}

function targets(flags) {
  return targetsFor({ home: flags.home, cwd: process.cwd(), scope: flags.scope });
}

async function install(flags) {
  const found = targets(flags);
  const planned = found.map((t) => planTarget(t, { skill, force: flags.force }));
  const conflicts = planned.filter((p) => p.status === "conflict");

  const preview = planned.map((p) => ({ ...p, status: p.status === "install" ? "would-install" : p.status === "replace" ? "would-replace" : p.status }));

  if (flags.dryRun || !flags.yes) {
    if (flags.json) {
      emitJson({ ok: conflicts.length === 0, command: "install", dryRun: true, changed: false, targets: preview });
    } else {
      printPlan(preview, {
        home: flags.home,
        title: `Would install the minimal-docs skill in ${preview.length} location${preview.length === 1 ? "" : "s"}`,
        footer: conflicts.length > 0
          ? "Resolve the skipped locations, or pass --force to back them up and replace them. Nothing changed."
          : "Nothing changed. Re-run with --yes to install."
      });
    }
    process.exit(conflicts.length > 0 ? 1 : 0);
  }

  const applied = planned.map((p) => {
    try {
      return applyTarget(p, { skill, version: pkg.version });
    } catch (error) {
      return { ...p, status: "conflict", error: error.message };
    }
  });

  const failed = applied.some((p) => p.status === "conflict" || p.error);
  if (flags.json) {
    emitJson({ ok: !failed, command: "install", dryRun: false, changed: applied.some((p) => p.status === "installed" || p.status === "replaced"), targets: applied });
  } else {
    printPlan(applied, {
      home: flags.home,
      title: `Installed the minimal-docs skill in ${applied.length} location${applied.length === 1 ? "" : "s"}`,
      footer: "No instruction files were touched. Agents pick the skill up from their skills folder."
    });
  }
  process.exit(failed ? 1 : 0);
}

function uninstall(flags) {
  const found = targets(flags);
  const planned = found.map((t) => planUninstall(t));
  const runnable = planned.filter((p) => p.status === "remove");

  if (flags.dryRun || !flags.yes) {
    if (flags.json) {
      emitJson({ ok: true, command: "uninstall", dryRun: true, changed: false, targets: planned });
    } else {
      printPlan(planned, {
        home: flags.home,
        title: `Would remove the minimal-docs skill from ${planned.length} location${planned.length === 1 ? "" : "s"}`,
        footer: "Nothing changed. Re-run with --yes to remove it."
      });
    }
    process.exit(0);
  }

  const applied = planned.map((p) => {
    try {
      return applyUninstall(p);
    } catch (error) {
      return { ...p, error: error.message };
    }
  });

  const incomplete = applied.some((p) => ["foreign", "modified", "missing"].includes(p.status) || p.error);
  if (flags.json) {
    emitJson({ ok: !incomplete, command: "uninstall", dryRun: false, changed: applied.some((p) => p.status === "removed"), targets: applied });
  } else {
    printPlan(applied, {
      home: flags.home,
      title: `Checked the minimal-docs skill in ${applied.length} location${applied.length === 1 ? "" : "s"}`
    });
  }
  process.exit(incomplete ? 1 : 0);
}

function status(flags) {
  const found = targets(flags);
  const planned = found.map((t) => planTarget(t, { skill, force: false }));
  if (flags.json) {
    emitJson({ ok: true, command: "status", targets: planned });
  } else {
    console.log(`minimal-docs ${pkg.version}`);
    console.log("");
    if (planned.length === 0) console.log("No agent homes found.");
    for (const entry of planned) {
      const state = entry.status === "unchanged" ? "installed" : entry.status === "install" ? "not installed" : "exists and differs";
      console.log(`  ${statusMark(entry.status)} ${display(entry.dir, flags.home)}  ${state}`);
    }
  }
  process.exit(0);
}

async function main() {
  let parsed;
  try {
    parsed = parse(process.argv.slice(2));
  } catch (error) {
    console.error(`minimal-docs: ${error.message}`);
    console.error("Run minimal-docs --help for usage.");
    process.exit(2);
  }
  const { command, flags } = parsed;

  switch (command) {
    case "help":
      console.log(USAGE);
      break;
    case "version":
      console.log(pkg.version);
      break;
    case "print":
      process.stdout.write(skill);
      break;
    case "status":
      status(flags);
      break;
    case "uninstall":
      uninstall(flags);
      break;
    default:
      await install(flags);
  }
}

await main();
