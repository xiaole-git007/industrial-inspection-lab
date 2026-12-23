const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const decide = vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "../src/rules.js"), "utf8") + "\ndecide",
);
const states = ["OK", "NG", "REVIEW", "MISSING", "INVALID"];
let count = 0;
for (const x of states)
  for (const y of states)
    for (const z of states) {
      const triple = [x, y, z];
      const expected =
        triple.join() === "OK,OK,OK"
          ? "OK"
          : triple.indexOf("NG") >= 0
            ? "NG"
            : "REVIEW";
      assert.equal(decide(triple), expected);
      count++;
    }
assert.equal(decide([]), "REVIEW");
assert.equal(decide(["OK", "OK"]), "REVIEW");
console.log(count + " station combinations and two incomplete inputs passed");
