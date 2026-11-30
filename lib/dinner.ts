import type {Recipe} from './recipe';

export type DinnerKind = 'all' | 'main' | 'salad';
export type DinnerOption = {recipe: Recipe; matches: string[]};
const suggestionsPerPage = 3;

function normalize(text: string) {
  return text.toLowerCase().normalize('NFC')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const beefQueries = new Set(['nöt', 'nött', 'nötkött', 'thịt bò']);
const beefIngredients = [
  'nötkött', 'nötfärs', 'nötköttfärs', 'nötstek', 'nötfilé', 'nötbog', 'nötinnanlår',
  'högrev', 'entrecote', 'entrecôte', 'lövbiff', 'ryggbiff', 'rostbiff', 'flankstek',
  'oxfilé', 'oxbringa', 'oxkind', 'brisket', 'thịt bò',
];

function matchesIngredient(term: string, ingredient: string) {
  const searchableTerms = term === 'nötkött' ? beefIngredients : [term];
  return searchableTerms.some(candidate => ingredient.includes(' ' + candidate + ' '));
}

export function findDinnerOptions(recipes: Recipe[], kind: DinnerKind, available: string): DinnerOption[] {
  const terms = new Map<string, string>();
  for (const part of available.split(/[,;\n]/)) {
    const label = part.trim();
    const normalized = normalize(label);
    const key = beefQueries.has(normalized) ? 'nötkött' : normalized;
    if (key && !terms.has(key)) terms.set(key, label);
  }

  return recipes
    .filter(recipe => (kind !== 'salad' && recipe.category === 'Món hằng ngày') ||
      (kind !== 'main' && recipe.category === 'Salad'))
    .map(recipe => {
      const ingredients = recipe.ingredients.map(ingredient => ' ' + normalize(ingredient.name) + ' ');
      const matches = [...terms].filter(([term]) =>
        ingredients.some(ingredient => matchesIngredient(term, ingredient)))
        .map(([, label]) => label);
      return {recipe, matches};
    })
    .filter(option => !terms.size || option.matches.length > 0)
    .sort((a, b) => b.matches.length - a.matches.length || Number(b.recipe.reviewed) - Number(a.recipe.reviewed));
}

export function dinnerPage<T>(options: T[], page: number) {
  const count = Math.max(1, Math.ceil(options.length / suggestionsPerPage));
  const start = (page % count) * suggestionsPerPage;
  return {items: options.slice(start, start + suggestionsPerPage), hasMore: count > 1};
}

export function pickDinnerOption(options: DinnerOption[], previousId?: string) {
  const eligible = options.length > 1 ? options.filter(({recipe}) => recipe.id !== previousId) : options;
  return eligible[Math.floor(Math.random() * eligible.length)];
}
