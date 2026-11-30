export type Ingredient={name:string;amount:string;unit:string;toTaste?:boolean};
export type Nutrition = Partial<Record<'energy' | 'protein' | 'carbs' | 'fat' | 'fiber', string>> & {energyEstimated?: boolean};
export type Recipe={id:string;name:string;category:string;date:string;base:string;notes:string;image:string;source:string;raw:string;steps:string[];ingredients:Ingredient[];reviewed:boolean;analysisNotes?:string;imageGenerated?:boolean;nutrition?:Nutrition};
export function updateRecipe(recipe: Recipe, changes: Partial<Recipe>): Recipe {
  if (recipe.nutrition?.energyEstimated &&
    (changes.ingredients !== undefined || (changes.base !== undefined && changes.base !== recipe.base))) {
    return {...recipe, nutrition: {...recipe.nutrition, energy: '', energyEstimated: false}, ...changes};
  }
  return {...recipe, ...changes};
}
export const categories=['Món hằng ngày','Bánh','Sốt','Salad'];
export function blank(category='Món hằng ngày'):Recipe{return {id:crypto.randomUUID(),name:'',category,date:new Date().toLocaleDateString('en-CA'),base:'',notes:'',image:'',source:'',raw:'',steps:[''],ingredients:[],reviewed:false};}
export function splitSteps(raw:string){const lines=raw.split(/\n+/).map(s=>s.trim()).filter(Boolean);const marker=lines.findIndex(s=>/^(cách làm|cách nấu|thực hiện|hướng dẫn|gör så här|tillagning|instructions|method)\s*:?$/i.test(s));const body=marker>=0?lines.slice(marker+1):lines;return body.map(s=>s.replace(/^(?:bước\s*\d+|steg\s*\d+|step\s*\d+|\d+[.)])\s*[:.\-]?\s*/i,'')).filter(Boolean);}
export function scaleIngredients(recipe: Recipe, servings: number) {
  const originalServings = Number(recipe.base);
  if (!Number.isFinite(originalServings) || originalServings <= 0 ||
    !Number.isSafeInteger(servings) || servings <= 0) return null;

  return recipe.ingredients.map(ingredient => {
    const amount = Number(ingredient.amount);
    const total = amount * (servings / originalServings);
    return {
      ...ingredient,
      total: ingredient.amount.trim() && amount >= 0 && Number.isFinite(total) ? total : null,
    };
  });
}
