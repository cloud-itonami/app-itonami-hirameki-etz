// AWAI-4185: a result names its corpus, and nothing is computed for rows that were not named.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";

interface Api {
  actions: () => Iterable<{ name: string; example: string }>;
  run: (name: string, input: string) => { edn: string };
}
const ctx = vm.createContext({ console }) as vm.Context & { itonami: { app: { run: Api } } };
ctx.globalThis = ctx;
vm.runInContext(await readFile(new URL("../dist/domain.js", import.meta.url), "utf8"), ctx);
const api = ctx.itonami.app.run;
const example = (name: string): string => Array.from(api.actions()).find((a) => a.name === name)!.example;
const idOf = (rows: string): string => api.run("identify", rows).edn.match(/[0-9a-f]{64}/)![0];
const withId = (id: string, rows: string): string => rows.replace("{", `{:corpus {:sha256 "${id}"} `);
const analyses = ["analyze", "report"];

test("the id is the SHA-256 of the canonical rows", () => {
  const canonical = '{:fields [{:id "F"}],:patents [{:id "特許",:status :granted}]}';
  assert.equal(
    idOf('{:patents [{:status :granted :id "特許"}] :fields [{:id "F"}]}'),
    createHash("sha256").update(canonical).digest("hex"),
  );
});

test("analysis and report record the id of the corpus", () => {
  for (const name of analyses) {
    const id = idOf(example("identify"));
    assert.ok(example(name).includes(id));
    assert.ok(api.run(name, example(name)).edn.includes(id), name);
  }
});

test("layout and key order keep the id; any changed, added or moved row changes it", () => {
  const rows = '{:fields [{:id "F" :name "x"}] :patents [{:id "P1"} {:id "P2"}]}';
  const id = idOf(rows);
  assert.equal(idOf('{:patents [{:id "P1"},{:id "P2"}]\n ;; note\n :fields [{:name "x" :id "F"}] :ref-year 2030}'), id);
  for (const other of [
    rows.replace('"x"', '"y"'),
    rows.replace(' {:id "P2"}', ""),
    rows.replace('{:id "P1"} {:id "P2"}', '{:id "P2"} {:id "P1"}'),
    rows.replace('"P1"', ":P1"),
  ]) assert.notEqual(idOf(other), id, other);
});

test("a missing id is refused", () => {
  const rows = example("identify");
  for (const name of analyses) {
    for (const input of [rows, rows.replace("{", "{:corpus nil "), rows.replace("{", "{:corpus {} ")]) {
      assert.throws(() => api.run(name, input), /識別子がありません/);
    }
  }
});

test("a malformed id is refused", () => {
  const rows = example("identify");
  const id = idOf(rows);
  for (const name of analyses) {
    for (const bad of ["", id.slice(1), `${id}0`, id.toUpperCase(), `sha256:${id}`, "main"]) {
      assert.throws(() => api.run(name, withId(bad, rows)), /形が正しくありません/, bad);
    }
    assert.throws(() => api.run(name, rows.replace("{", "{:corpus {:sha256 42} ")), /形が正しくありません/);
  }
});

test("rows that differ from the id are refused", () => {
  const input = example("analyze");
  for (const name of analyses) {
    for (const changed of [input.replace("38", "39"), input.replace(":granted", ":expired"), withId("0".repeat(64), example("identify"))]) {
      assert.notEqual(changed, input);
      assert.throws(() => api.run(name, changed), /一致しません/);
    }
  }
});

test("an empty or unreadable corpus gets no id and no result", () => {
  for (const name of ["identify", ...analyses]) {
    for (const input of ["", "{}", "[]", "{:fields [] :patents []}", "{:fields 1}", '{:patents ["P1"]}', '{:fields {:id "F"}}']) {
      assert.throws(() => api.run(name, input), /コーパスがありません/, `${name} ${input}`);
    }
  }
});
