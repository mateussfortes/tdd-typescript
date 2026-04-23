import { describe, expect, it } from "vitest";
import { sum } from "../classes/sum";

describe("sum", () => {
  it("deve somar dois numeros", () => {
    expect(sum(2, 3)).toBe(5);
  });
});
