'use client';

import {useState} from 'react';
import {Calculator} from 'lucide-react';
import type {EnergyEstimate} from '../lib/energy-estimate';
import {intlLocale} from '../lib/locale';
import type {Ingredient, Recipe} from '../lib/recipe';
import LoadingStatus from './loading-status';
import RecipeAmountSuggestions from './recipe-amount-suggestions';
import {useLocale} from './locale-provider';

export default function RecipeEnergy({recipe, onApply, onIngredientsChange}: {
  recipe: Recipe;
  onApply: (energy: string) => void;
  onIngredientsChange?: (ingredients: Ingredient[]) => void;
}) {
  const {locale, t} = useLocale();
  const [busy, setBusy] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const [amountsApplied, setAmountsApplied] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<{request: string; estimate: EnergyEstimate}>();
  const request = JSON.stringify({base: recipe.base, ingredients: recipe.ingredients});
  const estimate = preview?.request === request ? preview.estimate : undefined;
  const number = new Intl.NumberFormat(intlLocale(locale), {maximumFractionDigits: 1});

  async function estimateEnergy() {
    if (busy || suggesting) return;
    setAmountsApplied(false);
    setError('');
    setPreview(undefined);
    setBusy(true);
    try {
      const response = await fetch('/api/recipes/estimate-energy', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: request,
      });
      const result = await response.json() as EnergyEstimate & {error?: string};
      if (!response.ok) throw new Error(result.error || 'Chưa thể ước tính kcal.');
      setPreview({request, estimate: result});
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="nutrition-estimator">
    <button className="secondary" type="button" disabled={busy || suggesting} onClick={estimateEnergy}>
      <Calculator size={19} aria-hidden="true"/> {t('Ước tính kcal bằng AI')}
    </button>
    <p className="fine">{t('Gửi tên và định lượng nguyên liệu đến OpenRouter khi bấm nút. Mỗi lượt dùng credit.')}</p>
    {busy && <LoadingStatus message="Đang ước tính kcal…"/>}
    {error && <p role="alert">{t(error)}</p>}
    {amountsApplied && <p role="status">{t('Đã cập nhật nguyên liệu trong bản nháp. Bạn có thể tính lại kcal rồi lưu công thức.')}</p>}
    {estimate && <div className="nutrition-estimate-result">
      <p role="status">{estimate.perPortion === null
        ? (estimate.excludingPepper != null
          ? t('Ước tính {0} kcal mỗi suất, chưa tính tiêu.', number.format(estimate.excludingPepper))
          : t('Chưa đủ dữ liệu để tính kcal cho cả món. Kiểm tra các nguyên liệu bên dưới.'))
        : t('Ước tính {0} kcal mỗi suất', number.format(estimate.perPortion))}</p>
      <details open={estimate.perPortion === null || undefined}>
        <summary>{t('Xem cách tính theo nguyên liệu')}</summary>
        <ul className="nutrition-estimate-list">
          {estimate.rows.map((row, index) => <li key={index}>
            <strong>{row.ingredient || t('Nguyên liệu chưa đặt tên')}</strong>
            <span>{row.kcal === null ? t(row.grams === null ? 'Chưa có khối lượng để tính kcal' : 'Chưa tìm được dữ liệu kcal phù hợp') :
              <>{row.food && <>{row.food} · </>}{row.grams !== null && <>{row.approximateWeight ? '≈ ' : ''}{number.format(row.grams)} g · </>}{number.format(row.kcal)} kcal</>}</span>
          </li>)}
        </ul>
      </details>
      <p className="fine">{t('Dữ liệu dinh dưỡng từ')}{' '}
        <a href="https://www.livsmedelsverket.se/om-oss/psidata/livsmedelsdatabasen/" target="_blank" rel="noreferrer">Livsmedelsverket</a>.
      </p>
      {estimate.perPortion !== null && <button className="primary" type="button" onClick={() => {
        if (estimate.perPortion !== null) onApply(String(estimate.perPortion));
        setPreview(undefined);
      }}>{t('Dùng kcal ước tính')}</button>}
    </div>}
    {onIngredientsChange && <RecipeAmountSuggestions recipe={recipe} disabled={busy} onBusy={setSuggesting}
      onApply={ingredients => {
        onIngredientsChange(ingredients);
        setError('');
        setPreview(undefined);
        setAmountsApplied(true);
      }}/>}
  </div>;
}
