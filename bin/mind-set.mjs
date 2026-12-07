#!/usr/bin/env node
// mind-set: install the OpenAPPL blueprint skills for coding agents, check a
// blueprint against openappl.json, check the design documents and their
// coverage in the blueprint. Zero dependencies, Node >= 18.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  chooseAgents,
  corpusSchemaPath,
  doctor,
  install,
  readManifest,
  resolveContext,
  uninstall,
  update,
} from '../lib/install.mjs';
import { PIPELINE_IN_CORPUS, runDesignCheck, runSpecCoverage } from '../lib/checks-cli.mjs';
import { blueprintSecretWarnings } from '../lib/secrets.mjs';
import { SEMANTIC_NOTE, formatProblem, loadSchema, validateBlueprint } from '../lib/validate.mjs';

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));

const out = (line) => process.stdout.write(`${line}\n`);
const err = (line) => process.stderr.write(`${line}\n`);

const HELP = `mindset ${pkg.version}: OpenAPPL blueprint skills for coding agents (mind-set is an alias)

Usage:
  mindset install [--claude] [--codex] [--force] [--keep-installed] [--dry-run]
  mindset update [--claude] [--codex] [--force] [--dry-run]
  mindset uninstall [--dry-run]
  mindset validate <blueprint.json>... [--schema <openappl.json>] [--root <Class>] [--json]
  mindset design-check <docName> [<draft.md>] [--dir <design>] [--roster <file>] [--pipeline <file>] [--json]
  mindset spec-coverage [<blueprint.json>] [--dir <design>] [--ledger <file>] [--json]
  mindset spec-coverage --declare <docName> --reason "<why>" --by "<who>"
  mindset doctor [--compiler-version <x.y.z>]
  mindset --version | --help

install    copies the document corpus to ~/.mind-set/<version>/ (linked as
           ~/.mind-set/current) and writes the skills to every detected agent:
           Claude Code (~/.claude/skills) and Codex (~/.agents/skills).
           --claude / --codex pick the agents (and install even when the agent
           is not detected). A skill folder that mind-set did not write is never
           replaced unless --force is given (the old folder is backed up).
           --keep-installed adds the skills for the chosen agents against the
           corpus version already installed: no corpus is copied, the link and
           the version in installed.json stay (a package built on mind-set uses it
           to add an agent). Since 0.6.0.
update     install for this package version (and every agent installed before),
           then delete older corpus versions.
uninstall  removes only what install recorded in ~/.mind-set/installed.json.
validate   structural check of a blueprint against openappl.json (the installed
           corpus copy, this package's copy, or --schema). Prints one line per
           problem, "ERROR <json.path> <rule> <message>", and exits 1 on errors.
           The authoring shorthand forms (a crud api of only crudType and
           dataObjectName, a property as "<name>[:<Type>][!][[]]" or as
           { name, type, required }, a property with ref) are read the way a
           compiler reads them and checked in their canonical shape; each one is
           a "NOTE <json.path> shorthand ..." line, never an error. The file is
           not changed. Since 0.6.1.
           --root validates a fragment (for example --root Service). A string
           in a credential field that is not "$ENV:<NAME>" or a placeholder,
           and any credential-shaped value, is a warning (never an error).
design-check
           structural check of one design document (default design/<docName>.md)
           against the design pipeline of the corpus: the document name, the
           required sections, the microservice-definitions roster and event
           table, the interview Status and Coverage Ledger, the test-plan
           target. Prints "ERROR|WARN <rule> <code> <message>" per finding and
           exits 2 on any finding (0 = none); secret-shaped literals are warned
           about and never change the exit code.
spec-coverage
           every document in design/ must have produced its artifact in the
           blueprint (default blueprint.json), or carry a recorded decline in
           design/spec-ledger.json (--declare writes one). Exits 1 on a gap,
           0 when covered. The frontend document is reported NOT_CHECKED: the
           frontend is not part of the blueprint.
doctor     lists the detected agents, the installed skills, the corpus version
           and its OpenAPPL version. It compares that OpenAPPL version with the
           compiler's (--compiler-version, else the one a compiler client last
           wrote to ~/.mind-set/compiler.json) and exits 1 when the corpus is
           older.

Environment: HOME is where the agents live; MIND_SET_HOME moves ~/.mind-set.`;

function parseArgs(argv) {
  const flags = {};
  const positional = [];
  const valued = new Set(['schema', 'root', 'dir', 'roster', 'pipeline', 'ledger', 'declare', 'reason', 'by', 'compilerVersion']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--') {
      positional.push(...argv.slice(i + 1));
      break;
    }
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      const name = (eq === -1 ? a.slice(2) : a.slice(2, eq)).replace(/-([a-z])/g, (_, c) =>
        c.toUpperCase(),
      );
      if (eq !== -1) flags[name] = a.slice(eq + 1);
      else if (valued.has(name)) {
        if (i + 1 >= argv.length) throw new Error(`--${name} needs a value`);
        flags[name] = argv[++i];
      } else flags[name] = true;
    } else if (a === '-h') flags.help = true;
    else if (a === '-v') flags.version = true;
    else positional.push(a);
  }
  return { flags, positional };
}

const KNOWN_FLAGS = {
  install: ['claude', 'codex', 'force', 'keepInstalled', 'dryRun'],
  update: ['claude', 'codex', 'force', 'dryRun'],
  uninstall: ['dryRun'],
  validate: ['schema', 'root', 'json'],
  'design-check': ['dir', 'roster', 'pipeline', 'json'],
  'spec-coverage': ['dir', 'ledger', 'declare', 'reason', 'by', 'json'],
  doctor: ['compilerVersion'],
};

/** The corpus folders to look in: the installed one, ~/.mind-set/current, this package's. */
function corpusDirs(ctx) {
  const manifest = readManifest(ctx);
  return [manifest?.corpus, path.join(ctx.dataDir, 'current'), path.join(pkgRoot, 'corpus')].filter(Boolean);
}

function findSchema(ctx, flags) {
  if (flags.schema) return path.resolve(String(flags.schema));
  for (const dir of corpusDirs(ctx)) {
    const p = corpusSchemaPath(dir);
    if (p) return p;
  }
  return null;
}

function findPipeline(ctx, flags) {
  if (flags.pipeline) return path.resolve(String(flags.pipeline));
  for (const dir of corpusDirs(ctx)) {
    const p = path.join(dir, PIPELINE_IN_CORPUS);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function runValidate(ctx, files, flags) {
  if (files.length === 0) {
    err('error: validate needs at least one blueprint file');
    return 2;
  }
  const schemaPath = findSchema(ctx, flags);
  if (!schemaPath) {
    err('error: no openappl.json found; run "mindset install" or pass --schema <path>');
    return 2;
  }
  let schema;
  try {
    schema = loadSchema(JSON.parse(fs.readFileSync(schemaPath, 'utf8')));
  } catch (e) {
    err(`error: cannot read the schema ${schemaPath}: ${e.message}`);
    return 2;
  }
  const root = flags.root ? String(flags.root) : undefined;
  const results = [];
  for (const file of files) {
    let blueprint;
    let problems;
    let notes = [];
    try {
      blueprint = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      const rule = e.code ? 'file' : 'json-parse';
      problems = [{ level: 'error', path: '$', rule, message: e.message }];
    }
    if (!problems) {
      const res = validateBlueprint(schema, blueprint, root);
      notes = res.notes;
      problems = [...res.problems, ...blueprintSecretWarnings(blueprint)];
    }
    results.push({
      file,
      errors: problems.filter((p) => p.level === 'error').length,
      warnings: problems.filter((p) => p.level === 'warning').length,
      notes: notes.length,
      problems,
      shorthand: notes,
    });
  }
  const failed = results.some((r) => r.errors > 0);
  if (flags.json) {
    out(
      JSON.stringify(
        {
          schema: schemaPath,
          openapplVersion: schema.version,
          valid: !failed,
          results,
          note: SEMANTIC_NOTE,
        },
        null,
        2,
      ),
    );
  } else {
    out(`schema: ${schemaPath} (OpenAPPL ${schema.version ?? 'unknown'})`);
    for (const r of results) {
      if (results.length > 1) out(`# ${r.file}`);
      for (const n of r.shorthand) out(formatProblem(n));
      for (const p of r.problems) out(formatProblem(p));
      const noted = r.notes ? `, ${r.notes} note${r.notes === 1 ? '' : 's'} (shorthand read; the file is unchanged)` : '';
      out(
        `${r.file}: ${r.errors} error${r.errors === 1 ? '' : 's'}, ${r.warnings} warning${r.warnings === 1 ? '' : 's'}${noted}`,
      );
    }
    out(`note: ${SEMANTIC_NOTE}`);
  }
  return failed ? 1 : 0;
}

async function main(argv) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (e) {
    err(`error: ${e.message}`);
    return 2;
  }
  const { flags, positional } = parsed;
  if (flags.version) {
    out(pkg.version);
    return 0;
  }
  const command = positional[0];
  if (flags.help || !command || command === 'help') {
    out(HELP);
    return command || flags.help ? 0 : 2;
  }
  if (!KNOWN_FLAGS[command]) {
    err(`error: unknown command "${command}" (see mindset --help)`);
    return 2;
  }
  const unknown = Object.keys(flags).filter((f) => !KNOWN_FLAGS[command].includes(f));
  if (unknown.length) {
    err(`error: unknown option for ${command}: ${unknown.map((f) => `--${f}`).join(', ')}`);
    return 2;
  }
  const ctx = resolveContext({ pkgRoot, version: pkg.version, out, dryRun: flags.dryRun === true });
  switch (command) {
    case 'install':
      return install(ctx, chooseAgents(ctx, flags), {
        force: flags.force === true,
        keepInstalled: flags.keepInstalled === true,
      });
    case 'update':
      return update(ctx, chooseAgents(ctx, flags, { includeManifest: true }), {
        force: flags.force === true,
      });
    case 'uninstall':
      return uninstall(ctx);
    case 'doctor':
      return doctor(ctx, { compilerVersion: flags.compilerVersion });
    case 'validate':
      return runValidate(ctx, positional.slice(1), flags);
    case 'design-check':
      return runDesignCheck({ out, err }, positional.slice(1), flags, findPipeline(ctx, flags));
    case 'spec-coverage':
      return runSpecCoverage({ out, err }, positional.slice(1), flags);
    default:
      return 2;
  }
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (e) => {
    err(`error: ${e && e.stack ? e.stack : String(e)}`);
    process.exitCode = 2;
  },
);
