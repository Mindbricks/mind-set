// The authoring shorthand forms: `mindset validate` reads them the way a
// compiler's expand step does (lib/expand.generated.mjs), checks the canonical
// shape, reports each one as a note and never changes the file.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, describe, test } from 'node:test';
import { formatProblem, loadSchema, validateBlueprint } from '../lib/validate.mjs';
import {
  FIXTURES,
  PKG_DIR,
  cleanup,
  findRealSchema,
  makeHome,
  makePackage,
  readJson,
  run,
  tempDir,
} from './helpers.mjs';

after(cleanup);

const schemaPath = findRealSchema();
const skip = schemaPath ? false : 'no openappl.json (corpus) or patterns.json (repo) reachable';
const schema = schemaPath ? loadSchema(readJson(schemaPath)) : null;

const TODO = path.join(FIXTURES, 'valid', 'todo.json');
const OBJ = 'task';
const PROPS = '$.services[0].dataObjects[0].properties';
const APIS = '$.services[0].businessLogic';

/** todo.json with `props` appended to its first data object and `apis` to its first service. */
function todoWith({ props = [], apis = [] } = {}) {
  const bp = readJson(TODO);
  const svc = bp.services[0];
  assert.equal(svc.dataObjects[0].objectSettings.basicSettings.name, OBJ);
  svc.dataObjects[0].properties.push(...props);
  svc.businessLogic.push(...apis);
  return bp;
}

const base = schema ? readJson(TODO) : null;
const nProps = base ? base.services[0].dataObjects[0].properties.length : 0;
const nApis = base ? base.services[0].businessLogic.length : 0;

const crud = (crudType, extra = {}) => ({
  basics: { apiOptions: { crudType, dataObjectName: OBJ, ...extra } },
});

function check(bp) {
  const before = JSON.stringify(bp);
  const res = validateBlueprint(schema, bp);
  assert.equal(JSON.stringify(bp), before, 'the input is never changed');
  return res;
}

const noteAt = (res, p) => res.notes.find((n) => n.path === p);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

describe('shorthand forms in validateBlueprint', { skip }, () => {
  test('S1: a crud api of crudType + dataObjectName, for every crudType', () => {
    const types = { get: 'getTask', create: 'createTask', update: 'updateTask', delete: 'deleteTask', list: 'listTasks' };
    const res = check(todoWith({ apis: Object.keys(types).map((t) => crud(t)) }));
    assert.deepEqual(res.errors.map(formatProblem), []);
    assert.equal(res.notes.length, 5);
    Object.values(types).forEach((name, i) => {
      const n = noteAt(res, `${APIS}[${nApis + i}]`);
      assert.ok(n, `a note for ${name}`);
      assert.equal(n.level, 'note');
      assert.equal(n.rule, 'shorthand');
      assert.match(n.message, /^crud api is read as /);
      assert.match(n.message, new RegExp(`"name":"${name}"`));
      assert.match(n.message, /"controllers":\{"restSettings":\{\}\}/);
    });
  });

  test('S1: an authored name wins; an api with controllers is not a shorthand', () => {
    const res = check(
      todoWith({
        apis: [
          crud('list', { name: 'listAllTasks' }),
          { ...crud('get', { name: 'fetchTask' }), controllers: { restSettings: { hasRestController: true } } },
        ],
      }),
    );
    assert.deepEqual(res.errors.map(formatProblem), []);
    assert.equal(res.notes.length, 1);
    assert.match(res.notes[0].message, /"name":"listAllTasks"/);
  });

  test('S1: without a name and outside the shorthand shape it is still required', () => {
    const res = check(todoWith({ apis: [{ ...crud('get'), extra: 1 }] }));
    assert.equal(res.notes.length, 0);
    assert.deepEqual(
      res.errors.map((e) => `${e.path} ${e.rule}`),
      [`${APIS}[${nApis}].extra unknown-property`, `${APIS}[${nApis}].basics.apiOptions.name required`],
    );
  });

  test('S2 string form: type, required, array', () => {
    const res = check(todoWith({ props: ['dueDate:Date', 'title2!', 'labels:String[]', 'count:Integer!'] }));
    assert.deepEqual(res.errors.map(formatProblem), []);
    const became = res.notes.map((n) => JSON.parse(n.message.replace(/^.* is read as /, '')));
    assert.deepEqual(became, [
      { basicSettings: { name: 'dueDate', type: 'Date', isRequired: false } },
      { basicSettings: { name: 'title2', type: 'String', isRequired: true } },
      { basicSettings: { name: 'labels', type: 'String', isRequired: false, isArray: true } },
      { basicSettings: { name: 'count', type: 'Integer', isRequired: true } },
    ]);
    assert.equal(res.notes[0].path, `${PROPS}[${nProps}]`);
    assert.match(res.notes[0].message, /^property string form "dueDate:Date" is read as /);
  });

  test('S2 object short form: name, type, required move into basicSettings', () => {
    const res = check(todoWith({ props: [{ name: 'score', type: 'Integer', required: true }] }));
    assert.deepEqual(res.errors.map(formatProblem), []);
    assert.equal(res.notes.length, 1);
    assert.match(res.notes[0].message, /^property short form is read as /);
    assert.deepEqual(JSON.parse(res.notes[0].message.replace(/^.* is read as /, '')), {
      basicSettings: { name: 'score', type: 'Integer', isRequired: true },
    });
  });

  test('S3 ref: local object, the auth user, required and optional', () => {
    const res = check(
      todoWith({
        props: ['parentId:ref(task)!', { name: 'reviewerId', ref: 'auth:user' }],
      }),
    );
    assert.deepEqual(res.errors.map(formatProblem), []);
    const [req, opt] = res.notes.map((n) => JSON.parse(n.message.replace(/^.* is read as /, '')));
    assert.deepEqual(req.basicSettings, { name: 'parentId', type: 'ID', isRequired: true });
    assert.deepEqual(req.relationSettings, {
      onDeleteAction: 'doDelete',
      relationIsRequired: true,
      relationTargetObject: 'task',
      relationTargetKey: 'id',
      relationName: 'parent',
    });
    assert.deepEqual(opt.basicSettings, { name: 'reviewerId', type: 'ID' });
    assert.equal(opt.relationSettings.relationTargetObject, 'auth:user');
    assert.equal(opt.relationSettings.onDeleteAction, 'setNull');
    assert.equal(opt.relationSettings.relationName, 'reviewer');
    assert.match(res.notes[0].message, /^property string form \+ ref "parentId:ref\(task\)!"/);
    assert.match(res.notes[1].message, /^property short form \+ ref is read as /);
  });

  test('a grammar miss stays a string and fails as before', () => {
    const res = check(todoWith({ props: ['price:Money'] }));
    assert.equal(res.notes.length, 0);
    assert.deepEqual(
      res.errors.map((e) => `${e.path} ${e.rule}`),
      [`${PROPS}[${nProps}] type`],
    );
    assert.match(res.errors[0].message, /must be a DataProperty object, got a string \("price:Money"\)/);
  });

  test('S2 grammar edges: `!` before `[]`, no blanks, a type after every colon', () => {
    for (const s of ['a:', ':String', 'a[]!', 'a:ID[]!', ' a', 'a :String', 'a:string', 'a:ref()']) {
      const res = check(todoWith({ props: [s] }));
      assert.equal(res.notes.length, 0, s);
      assert.deepEqual(res.errors.map((e) => `${e.path} ${e.rule}`), [`${PROPS}[${nProps}] type`], s);
    }
    const res = check(todoWith({ props: ['a![]', 'b:Integer![]'] }));
    assert.deepEqual(res.errors.map(formatProblem), []);
    assert.deepEqual(
      res.notes.map((n) => JSON.parse(n.message.replace(/^.* is read as /, '')).basicSettings),
      [
        { name: 'a', type: 'String', isRequired: true, isArray: true },
        { name: 'b', type: 'Integer', isRequired: true, isArray: true },
      ],
    );
  });

  test('S3: an authored relationSettings key wins; an authored relationTargetObject leaves ref unread', () => {
    const wins = check(
      todoWith({ props: [{ name: 'parentId', ref: 'task', relationSettings: { onDeleteAction: 'doNothing' } }] }),
    );
    assert.deepEqual(wins.errors.map(formatProblem), []);
    const rel = JSON.parse(wins.notes[0].message.replace(/^.* is read as /, '')).relationSettings;
    assert.equal(rel.onDeleteAction, 'doNothing');
    assert.equal(rel.relationTargetObject, 'task');
    const unread = check(
      todoWith({
        props: [{ name: 'parentId', type: 'ID', ref: 'task', relationSettings: { relationTargetObject: 'task' } }],
      }),
    );
    assert.ok(unread.errors.some((e) => e.path === `${PROPS}[${nProps}].ref` && e.rule === 'unknown-property'));
  });

  test('a parameter isRequired is not a shorthand: validate asks for required', () => {
    const param = { name: 'title', type: 'String', isRequired: true, httpLocation: 'body' };
    const res = check(todoWith({ apis: [{ ...crud('create'), parameters: { requestParameters: [param] } }] }));
    assert.equal(res.notes.length, 1);
    assert.deepEqual(
      res.errors.map((e) => `${e.path} ${e.rule}`),
      [`${APIS}[${nApis}].parameters.requestParameters[0].isRequired unknown-property`],
    );
  });

  test('a real error after shorthand items keeps its path in the file', () => {
    const res = check(
      todoWith({
        props: [
          'dueDate:Date',
          { name: 'score', type: 'Integer' },
          { basicSettings: { name: 'bad', type: 'Strng' } },
          'ownerRef:ref(task)',
        ],
        apis: [crud('get'), { basics: { apiOptions: { crudType: 'get', dataObjectName: OBJ, name: 'x' } }, bogus: true }],
      }),
    );
    assert.deepEqual(
      res.notes.map((n) => n.path),
      [`${PROPS}[${nProps}]`, `${PROPS}[${nProps + 1}]`, `${PROPS}[${nProps + 3}]`, `${APIS}[${nApis}]`],
    );
    assert.deepEqual(
      res.errors.map((e) => `${e.path} ${e.rule}`),
      [`${PROPS}[${nProps + 2}].basicSettings.type enum`, `${APIS}[${nApis + 1}].bogus unknown-property`],
    );
  });

  test('a fragment (--root Service) reads its shorthand forms too', () => {
    const svc = todoWith({ props: ['dueDate:Date'], apis: [crud('list')] }).services[0];
    const res = validateBlueprint(schema, svc, 'Service');
    assert.deepEqual(res.errors.map(formatProblem), []);
    assert.deepEqual(
      res.notes.map((n) => n.path),
      [`$.dataObjects[0].properties[${nProps}]`, `$.businessLogic[${nApis}]`],
    );
  });

  test('a blueprint without shorthand forms has no notes', () => {
    for (const f of ['todo.json', 'blog.json', 'shop.json']) {
      assert.deepEqual(validateBlueprint(schema, readJson(path.join(FIXTURES, 'valid', f))).notes, []);
    }
  });

  test('the expand bundle is one self-contained module', () => {
    const code = fs.readFileSync(path.join(PKG_DIR, 'lib', 'expand.generated.mjs'), 'utf8');
    assert.doesNotMatch(code, /^\s*import\s/m);
    assert.doesNotMatch(code, /\brequire\(/);
  });
});

describe('mindset validate with shorthand forms (command line)', { skip }, () => {
  const pkg = makePackage('0.1.0');
  const home = makeHome();

  test('prints a NOTE per form, exits 0 and leaves the file as it was', () => {
    const dir = tempDir();
    const file = path.join(dir, 'short.json');
    const text = `${JSON.stringify(todoWith({ props: ['dueDate:Date'], apis: [crud('get')] }), null, 2)}\n`;
    fs.writeFileSync(file, text);
    const res = run(pkg, home, ['validate', '--schema', schemaPath, file]);
    assert.equal(res.code, 0, res.stdout + res.stderr);
    assert.match(res.stdout, new RegExp(`^NOTE ${esc(`${PROPS}[${nProps}]`)} shorthand property string form "dueDate:Date" is read as `, 'm'));
    assert.match(res.stdout, new RegExp(`^NOTE ${esc(`${APIS}[${nApis}]`)} shorthand crud api is read as .*"name":"getTask"`, 'm'));
    assert.match(res.stdout, /short\.json: 0 errors, 0 warnings, 2 notes \(shorthand read; the file is unchanged\)/);
    assert.equal(fs.readFileSync(file, 'utf8'), text);
  });

  test('--json carries the notes next to the problems', () => {
    const dir = tempDir();
    const file = path.join(dir, 'short.json');
    fs.writeFileSync(file, JSON.stringify(todoWith({ props: ['dueDate:Date', 'price:Money'] })));
    const res = run(pkg, home, ['validate', '--schema', schemaPath, '--json', file]);
    assert.equal(res.code, 1, res.stdout + res.stderr);
    const [r] = JSON.parse(res.stdout).results;
    assert.equal(r.errors, 1);
    assert.equal(r.notes, 1);
    assert.equal(r.shorthand[0].level, 'note');
    assert.equal(r.shorthand[0].path, `${PROPS}[${nProps}]`);
    assert.deepEqual(r.shorthand[0].rules, ['shorthand.property.string']);
    assert.equal(r.problems.length, 1);
    assert.equal(r.problems[0].path, `${PROPS}[${nProps + 1}]`);
  });
});
