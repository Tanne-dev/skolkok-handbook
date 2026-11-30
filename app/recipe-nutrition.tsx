'use client';

import {intlLocale} from '../lib/locale';
import type {Ingredient, Nutrition, Recipe} from '../lib/recipe';
import RecipeEnergy from './recipe-energy';
import {useLocale} from './locale-provider';

const nutrients = [
  {key: 'energy', label: 'Năng lượng', unit: 'kcal'},
  {key: 'protein', label: 'Chất đạm', unit: 'g'},
  {key: 'carbs', label: 'Carbohydrate', unit: 'g'},
  {key: 'fat', label: 'Chất béo', unit: 'g'},
  {key: 'fiber', label: 'Chất xơ', unit: 'g'},
] as const;

export default function RecipeNutrition({value, onChange, estimateRecipe, onIngredientsChange}: {
  value?: Nutrition;
  onChange?: (value: Nutrition) => void;
  estimateRecipe?: Recipe;
  onIngredientsChange?: (ingredients: Ingredient[]) => void;
}) {
  const {locale, t} = useLocale();
  const displayed = nutrients.filter(({key}) => value?.[key] !== undefined && value[key] !== '');
  const number = new Intl.NumberFormat(intlLocale(locale), {maximumSignificantDigits: 6});

  return <section className="panel recipe-nutrition" aria-label={t('Dinh dưỡng mỗi suất')}>
    <h2>{t('Dinh dưỡng mỗi suất')}</h2>
    {onChange ? <>
      <p className="muted">{t('Nhập số liệu bạn có cho một suất. Có thể để trống mục chưa biết.')}</p>
      <div className="nutrition-fields">
        {nutrients.map(({key, label, unit}) => <label key={key}>{t(label)} ({unit})
          <input type="number" min="0" step="any" inputMode="decimal" value={value?.[key] ?? ''}
            onChange={event => onChange({...value, [key]: event.target.value, ...(key === 'energy' ? {energyEstimated: false} : {})})}/>
        </label>)}
      </div>
      {estimateRecipe && <RecipeEnergy recipe={estimateRecipe} onIngredientsChange={onIngredientsChange}
        onApply={energy => onChange({...value, energy, energyEstimated: true})}/>}
    </> : displayed.length ? (
      <dl className="nutrition-values">
        {displayed.map(({key, label, unit}) => <div key={key}>
          <dt>{t(label)}</dt><dd>{number.format(Number(value?.[key]))} {unit}</dd>
        </div>)}
      </dl>
    ) : <p className="muted">{t('Chưa có số liệu dinh dưỡng. Bấm Chỉnh sửa để bổ sung.')}</p>}
    {value?.energy && value.energyEstimated && <p className="fine">{t('Nguồn của kcal ước tính')}{' '}<a href="https://www.livsmedelsverket.se/om-oss/psidata/livsmedelsdatabasen/" target="_blank" rel="noreferrer">Livsmedelsverket</a>
    </p>}
  </section>;
}
