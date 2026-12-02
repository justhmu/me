import { describe, it, type TestContext } from "node:test";
import coordinateRange from "./coordinateRange";
import rectToSect from "./rectToSect";
import sectToRect from "./sectToRect";

describe("sector and coordinate conversions", () => {
  it("should be mirrored", (t: TestContext) => {
    t.plan(81 * 2);
    for (const i of coordinateRange) {
      for (const j of coordinateRange) {
        const [s, k] = rectToSect(i, j);
        const [ii, jj] = sectToRect(s, k);
        t.assert.strictEqual(i, ii);
        t.assert.strictEqual(j, jj);
      }
    }
  });
});
