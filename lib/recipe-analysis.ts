import {z} from 'zod';

export const recipeAnalysisSchema = z.object({
  name: z.string().trim().max(500),
  servings: z.number().int().positive().max(100000).nullable(),
  ingredients: z.array(z.object({
    name: z.string().trim().min(1).max(450),
    amount: z.number().finite().min(0).max(1000000000).nullable(),
    unit: z.enum(['g', 'kg', 'ml', 'l', 'dl', 'cái', 'quả', 'phần']).nullable(),
    original: z.string().trim().max(300),
  })).max(100),
  steps: z.array(z.string().trim().min(1).max(1200)).max(60),
  nutritionNotes: z.string().trim().max(2400),
  checks: z.array(z.string().trim().min(1).max(400)).max(20),
});

export type RecipeAnalysis = z.infer<typeof recipeAnalysisSchema>;

export function analysisIngredients(analysis: RecipeAnalysis) {
  return analysis.ingredients.map(({name, amount, unit, original}) => ({
    name: name + ((amount === null || unit === null) && original ? ` (${original})`.slice(0, 50) : ''),
    amount: amount === null || unit === null ? '' :
      String(unit === 'dl' ? Number((amount * 100).toPrecision(12)) : amount),
    unit: unit === 'dl' ? 'ml' : unit ?? 'g',
  }));
}
