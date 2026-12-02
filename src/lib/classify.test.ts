import assert from "node:assert";
import { describe, it } from "node:test";
import classify from "./classify";

describe("classify", () => {
  it("should compose strings", () => {
    assert(classify("a", "b", "c") === "a b c");
  });
  it("should compose arrays", () => {
    assert(classify(["a", "b"], ["c"], []) === "a b c");
  });
  it("should compose POJOs", () => {
    assert(
      classify({ a: true }, { b: true, d: false }, { c: true }) === "a b c",
    );
    assert(
      classify(
        { a: true, c: false },
        { b: true, d: true },
        { c: true, d: false },
      ) === "a b c",
      "later POJO should win",
    );
  });
  it("should compose mixed args", () => {
    assert(classify("a b", { b: false }, ["b", "c"]));
  });
});
