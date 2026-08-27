import assert from "node:assert/strict";
import test from "node:test";
import { convertUnit } from "../src/conversions.js";

test("convertit les pieds en mètres", () => {
  assert.equal(convertUnit({ category: "length", from: "ft", to: "m", value: 10 }), 3.048);
});

test("convertit les litres en gallons américains", () => {
  const result = convertUnit({ category: "volume", from: "l", to: "gal", value: 10 });
  assert.ok(Math.abs(result - 2.641720524) < 1e-10);
});

test("refuse les valeurs non numériques", () => {
  assert.throws(
    () => convertUnit({ category: "length", from: "ft", to: "m", value: "abc" }),
    /nombre valide/,
  );
});
