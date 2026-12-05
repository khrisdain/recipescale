import { test } from "node:test";
import assert from "node:assert/strict";
import { convert, scale, shoppingList } from "../src/index.js";

const soup = {
  servings: 4,
  ingredients: [
    { name: "stock", amount: 4, unit: "cup" },
    { name: "olive oil", amount: 2, unit: "tbsp" },
  ],
};

test("three teaspoons make a tablespoon", () => {
  assert.equal(convert(3, "tsp", "tbsp"), 1);
});

test("doubling a recipe doubles every amount", () => {
  assert.deepEqual(scale(soup, 8).map((i) => i.amount), [8, 4]);
});

test("shopping list adds the same ingredient across recipes", () => {
  const list = shoppingList([
    [{ name: "olive oil", amount: 2, unit: "tbsp" }],
    [{ name: "olive oil", amount: 1, unit: "tbsp" }],
  ]);
  assert.equal(list["olive oil"], 44.36);
});

test("scaling keeps fractions of a teaspoon", () => {
  const bread = { servings: 4, ingredients: [{ name: "salt", amount: 0.5, unit: "tsp"}] };
  assert.equal(scale(bread, 6)[0].amount, 0.75);
});

test("scaling down keeps two decimals", () => {
  assert.equal(scale(soup, 3)[1].amount, 1.5);
});
