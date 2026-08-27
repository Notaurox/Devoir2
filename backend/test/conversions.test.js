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

test("convertit les kilomètres en miles", () => {
  const result = convertUnit({ category: "length", from: "km", to: "mi", value: 10 });
  assert.ok(Math.abs(result - 6.213711922) < 1e-10);
});

test("convertit les miles en kilomètres", () => {
  const result = convertUnit({ category: "length", from: "mi", to: "km", value: 1 });
  assert.ok(Math.abs(result - 1.609344) < 1e-6);
});

test("refuse les valeurs non numériques", () => {
  assert.throws(
    () => convertUnit({ category: "length", from: "ft", to: "m", value: "abc" }),
    /nombre valide/,
  );
});
