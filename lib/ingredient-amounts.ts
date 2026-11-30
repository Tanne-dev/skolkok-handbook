import type {Ingredient} from './recipe';

const saltNames = ['salt', 'havssalt', 'bordssalt', 'muối', 'muối ăn'];
const pepperNames = ['svartpeppar', 'peppar', 'tiêu', 'tiêu đen'];
const normalize = (name: string) => name.trim().toLowerCase();

export function isPlainSalt(name: string) {
  return saltNames.includes(normalize(name));
}

export function isPepper(name: string) {
  return pepperNames.includes(normalize(name));
}

export function missingAmountTargets(ingredients: Ingredient[]) {
  return ingredients.flatMap(({name, amount, toTaste}, index) => {
    if (!name.trim() || amount.trim() || toTaste) return [];
    const parts = name.split(/\s*(?:\/|,|\s+(?:och|và|&|and)\s+)\s*/i).map(part => part.trim());
    const separateSeasonings = parts.length === 2 && parts.some(isPlainSalt) &&
      parts.some(isPepper);
    return (separateSeasonings ? parts : [name]).map((name, part) => ({index, part, name}));
  });
}

export type AmountSuggestion = ReturnType<typeof missingAmountTargets>[number] & {
  grams: number | null;
  basis: 'source' | 'estimate' | 'to_taste' | 'unknown';
};
