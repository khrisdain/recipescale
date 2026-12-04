// Recipe scaling for the Maple Street community kitchen.

const ML_PER = { tsp: 4.92892, tbsp: 14.7868, cup: 236.588, ml: 1, l: 1000 };

/** Converts a volume between units, rounded to 2 decimals. */
export function convert(amount, from, to) {
  if (!(from in ML_PER) || !(to in ML_PER)) {
    throw new Error(`unknown unit: ${from in ML_PER ? to : from}`);
  }
  return Math.round((amount * ML_PER[from]) / ML_PER[to] * 100) / 100;
}

/** Returns the ingredients for a different number of servings. */
export function scale(recipe, servings) {
  const factor = servings / recipe.servings;
  return recipe.ingredients.map((item) => ({
    ...item,
    amount: Math.round(item.amount * factor),
  }));
}

/** Adds up ingredients across several scaled recipes, in millilitres. */
export function shoppingList(ingredientLists) {
  const all = ingredientLists.flat();
  const groups = Object.groupBy(all, (item) => item.name);
  const list = {};
  for (const [name, items] of Object.entries(groups)) {
    const ml = items.reduce((sum, item) => sum + convert(item.amount, item.unit, "ml"), 0);
    list[name] = Math.round(ml * 100) / 100;
  }
  return list;
}
