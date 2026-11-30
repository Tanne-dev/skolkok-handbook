import type {Recipe} from './recipe';

export type PortionPlan = {dinner: string; lunchboxes: string};

export function portionCount(input: string) {
  const count = Number(input);
  return input.trim() && Number.isSafeInteger(count) && count >= 0 ? count : null;
}

export function plannedServings(plan: PortionPlan) {
  const dinner = portionCount(plan.dinner);
  const lunchboxes = portionCount(plan.lunchboxes);
  if (!dinner || lunchboxes === null) return null;
  const total = dinner + lunchboxes;
  return Number.isSafeInteger(total) ? total : null;
}

function storageKey(ownerId: string, recipeId: string) {
  return `skolkok:portions:${ownerId}:${recipeId}`;
}

export function readPortionPlan(ownerId: string, recipe: Recipe): PortionPlan {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(ownerId, recipe.id)) ?? 'null');
    if (typeof saved?.dinner === 'string' && typeof saved?.lunchboxes === 'string') return saved;
    for (const mode of ['shopping', 'cook']) {
      const legacy = JSON.parse(localStorage.getItem(`skolkok:activity:${ownerId}:${recipe.id}:${mode}`) ?? 'null');
      if (typeof legacy?.portions === 'string' && portionCount(legacy.portions)) {
        const plan = {dinner: legacy.portions, lunchboxes: '0'};
        savePortionPlan(ownerId, recipe.id, plan);
        return plan;
      }
    }
  } catch {
    // The recipe's original servings are available without browser storage.
  }
  return {dinner: portionCount(recipe.base) ? recipe.base : '', lunchboxes: '0'};
}

export function savePortionPlan(ownerId: string, recipeId: string, plan: PortionPlan) {
  try {
    localStorage.setItem(storageKey(ownerId, recipeId), JSON.stringify(plan));
  } catch {
    // The active plan remains usable when storage is disabled.
  }
}
