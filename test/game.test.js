const test = require("node:test");
const assert = require("node:assert");
const game = require("../server/game");

test("actionForStep alternates write, draw, guess, draw, guess", () => {
  assert.deepStrictEqual(
    [0, 1, 2, 3, 4].map(game.actionForStep),
    ["write", "draw", "guess", "draw", "guess"]
  );
});

test("each player touches each book once, starting with their own", () => {
  const n = 4;
  for (let i = 0; i < n; i++) {
    const seen = [0, 1, 2, 3].map((step) => game.bookForPlayer(i, step, n));
    assert.deepStrictEqual([...seen].sort(), [0, 1, 2, 3]);
    assert.strictEqual(seen[0], i);
  }
});

test("shuffle keeps the same elements in a new array", () => {
  const original = [1, 2, 3];
  const result = game.shuffle(original);
  assert.deepStrictEqual([...result].sort(), [1, 2, 3]);
  assert.notStrictEqual(result, original);
  assert.deepStrictEqual(original, [1, 2, 3]);
});

test("generateCode returns 4 letters not already used", () => {
  const code = game.generateCode(new Set(["AAAA"]));
  assert.match(code, /^[A-Z]{4}$/);
  assert.notStrictEqual(code, "AAAA");
});

test("placeholder depends on the step action", () => {
  assert.strictEqual(game.placeholder("draw"), "");
  assert.strictEqual(game.placeholder("write"), "(pas de réponse)");
  assert.strictEqual(game.placeholder("guess"), "(pas de réponse)");
});
