import type {Ingredient} from './recipe';

export type EnergyRow = {
  ingredient: string;
  food: string | null;
  grams: number | null;
  kcal: number | null;
  approximateWeight: boolean;
  unweighedPepper?: boolean;
};

export type EnergyEstimate = {
  perPortion: number | null;
  excludingPepper?: number | null;
  rows: EnergyRow[];
};

export function ingredientWeight(ingredient: Ingredient, estimatedGrams: number | null) {
  if (!ingredient.amount.trim()) return null;
  const amount = Number(ingredient.amount);
  if (!Number.isFinite(amount) || amount < 0) return null;
  if (amount === 0) return 0;
  if (ingredient.unit === 'g') return amount;
  if (ingredient.unit === 'kg') return amount * 1000;
  return estimatedGrams && Number.isFinite(estimatedGrams) && estimatedGrams > 0 ? estimatedGrams : null;
}

export function energyPerPortion(rows: EnergyRow[], servings: number): number | null {
  if (!rows.length || !Number.isFinite(servings) || servings <= 0 ||
    rows.some(row => row.kcal === null)) return null;
  const result = rows.reduce((total, row) => total + (row.kcal ?? 0), 0) / servings;
  return Number.isFinite(result) ? Math.round(result) : null;
}
