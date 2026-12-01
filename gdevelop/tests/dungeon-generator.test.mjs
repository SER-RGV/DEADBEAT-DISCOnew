import test from "node:test";
import assert from "node:assert/strict";
import { generateDungeon, validateDungeon } from "../scripts/dungeon-generator.mjs";

test("same seed and floor produce identical dungeon graphs", () => {
  assert.deepEqual(generateDungeon(482901, 2), generateDungeon(482901, 2));
});
test("different seeds produce different procedural layouts", () => {
  assert.notDeepEqual(generateDungeon(482901, 2), generateDungeon(482902, 2));
});
test("hybrid graph has a connected route, start and boss", () => {
  const plan = generateDungeon(20261201, 0);
  assert.equal(validateDungeon(plan), true);
  assert.equal(plan.nodes.length, 9);
  assert.equal(plan.nodes.filter(n => n.type === "start").length, 1);
  assert.equal(plan.nodes.filter(n => n.type === "boss").length, 1);
  assert.ok(plan.nodes.some(n => n.template === "infernal-arena"));
});
test("invalid dimensions fail with a clear error", () => {
  assert.throws(() => generateDungeon(1, 0, 1, 4), /dimensions/);
  assert.throws(() => generateDungeon(1, 0, 7, 7), /dimensions/);
});
