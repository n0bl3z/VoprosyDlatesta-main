// node tests/fsrs-parity.test.mjs — formulas in app.js must match py-fsrs (FSRS-6, default parameters).
// Expected [S, D] after each review were produced by py-fsrs Scheduler(learning_steps=(), relearning_steps=(), enable_fuzzing=False).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const src = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const block = src.slice(src.indexOf("const FSRS_PARAMS"), src.indexOf("// Насколько вырастет"));
// GUESS_P = 0 switches off our multiple-choice correction, leaving plain FSRS
const { nextMemory, DAY } = new Function(block.replace("const GUESS_P = 0.2", "const GUESS_P = 0") + ";return { nextMemory, DAY }")();

// [days since first review, grade, expected S, expected D]
const cases = [[[0,"good",2.3065,2.1181],[2,"good",10.9643,2.1112],[7,"good",30.1332,2.1043]],[[0,"good",2.3065,2.1181],[3,"again",0.6369,7.3945],[4,"good",2.4466,7.3823]],[[0,"again",0.212,6.4133],[0.05,"good",0.2467,6.4021],[1,"hard",0.2467,7.5968]],[[0,"hard",1.2931,5.1122],[5,"good",10.1294,5.1023]]];

for (const seq of cases) {
  let mem;
  for (const [day, grade, S, D] of seq) {
    mem = nextMemory(mem, grade, Date.UTC(2026, 0, 1) + day * DAY, { p: 0.5, d: 5.5 });
    assert.ok(Math.abs(mem.S - S) < 1e-3 * Math.max(1, S) && Math.abs(mem.D - D) < 1e-3, JSON.stringify({ seq, day, grade, mem, S, D }));
  }
}
console.log("FSRS parity OK");
