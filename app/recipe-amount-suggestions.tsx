'use client';

import {useState} from 'react';
import {missingAmountTargets, type AmountSuggestion} from '../lib/ingredient-amounts';
import type {Ingredient, Recipe} from '../lib/recipe';
import LoadingStatus from './loading-status';
import {useLocale} from './locale-provider';

const basisLabels = {
  source: 'Tìm thấy định lượng trong công thức',
  estimate: 'Lượng khởi đầu do AI đề xuất',
  to_taste: 'Nêm vừa ăn. Nhập lượng đã dùng nếu bạn có cân.',
  unknown: 'Chưa đủ thông tin để đề xuất lượng.',
};

type EditableSuggestion = AmountSuggestion & {amount: string; toTaste: boolean};

export default function RecipeAmountSuggestions({recipe, disabled, onBusy, onApply}: {
  recipe: Recipe;
  disabled: boolean;
  onBusy: (busy: boolean) => void;
  onApply: (ingredients: Ingredient[]) => void;
}) {
  const {t} = useLocale();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{request: string; items: EditableSuggestion[]; imageSkipped: boolean}>();
  const request = JSON.stringify({
    name: recipe.name,
    base: recipe.base,
    ingredients: recipe.ingredients,
    source: recipe.source,
    context: [recipe.raw.slice(0, 12000), recipe.steps.join('\n').slice(0, 10000), recipe.notes.slice(0, 1900)].join('\n\n'),
  });
  const targets = missingAmountTargets(recipe.ingredients);
  const preview = result?.request === request ? result : undefined;
  const items = preview?.items ?? [];
  const valid = ({amount}: EditableSuggestion) => amount.trim() && Number.isFinite(Number(amount)) &&
    Number(amount) >= 0 && Number(amount) <= 1000000000;
  const canApply = items.some(item => valid(item) || item.toTaste || item.part > 0) &&
    items.every(item => !item.amount.trim() || valid(item));

  async function suggest() {
    setError('');
    setResult(undefined);
    setBusy(true);
    onBusy(true);
    try {
      const response = await fetch('/api/recipes/suggest-amounts', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: request,
      });
      const result = await response.json() as {items: AmountSuggestion[]; imageSkipped?: boolean; error?: string};
      if (!response.ok) throw new Error(result.error || 'Chưa thể gợi ý lượng còn thiếu. Vui lòng thử lại.');
      setResult({request, imageSkipped: Boolean(result.imageSkipped),
        items: result.items.map(item => ({...item, toTaste: item.basis === 'to_taste',
          amount: item.grams === null ? '' : String(item.grams)}))});
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
      onBusy(false);
    }
  }

  function apply() {
    if (!canApply) return;
    const groups = new Map<number, EditableSuggestion[]>();
    for (const item of items) {
      const group = groups.get(item.index) ?? [];
      group.push(item);
      groups.set(item.index, group);
    }
    onApply(recipe.ingredients.flatMap((ingredient, index) => {
      const group = groups.get(index);
      if (!group || (group.length === 1 && !valid(group[0]) && !group[0].toTaste)) return [ingredient];
      return group.map(item => ({
        name: item.name, amount: valid(item) ? String(Number(item.amount)) : '', unit: 'g',
        ...(!valid(item) && item.toTaste ? {toTaste: true} : {}),
      }));
    }));
    setResult(undefined);
  }

  return targets.length > 0 && <div className="nutrition-amount-suggestions">
    <button className="secondary" type="button" disabled={disabled || busy || recipe.ingredients.length > 40}
      onClick={suggest}>{t('Gợi ý lượng còn thiếu')}</button>
    <p className="fine">{t(recipe.ingredients.length > 40
      ? 'Cần từ 1 đến 40 nguyên liệu để gợi ý định lượng.'
      : 'Gửi công thức và ảnh gốc nếu có đến OpenRouter. Mỗi lượt dùng credit.')}</p>
    {busy && <LoadingStatus message="Đang gợi ý định lượng…"/>}
    {error && <p role="alert">{t(error)}</p>}
    {preview && <div className="nutrition-estimate-result">
      <p>{t('Kiểm tra lượng cho mẻ gốc. Bạn có thể sửa hoặc xóa mỗi số trước khi áp dụng.')}</p>
      {preview.imageSkipped && <p className="fine">{t('Không đọc được ảnh gốc. Gợi ý dựa trên nội dung công thức đã nhập.')}</p>}
      <ul className="nutrition-estimate-list">
        {items.map((item, position) => <li key={`${item.index}-${item.part}`}>
          <label>
            {item.name} (g)
            <input type="number" min="0" max="1000000000" step="any" inputMode="decimal" value={item.amount}
              placeholder={item.toTaste ? t('Nêm vừa ăn') : undefined}
              onChange={event => {
                const amount = event.target.value;
                setResult(previous => previous && {...previous,
                  items: previous.items.map((row, i) => i === position ? {...row, amount} : row)});
              }}/>
          </label>
          <span>{t(basisLabels[item.basis])}</span>
          {item.basis === 'to_taste' && !item.amount.trim() && <label className="checkbox">
            <input type="checkbox" checked={item.toTaste} onChange={event => {
              const toTaste = event.target.checked;
              setResult(previous => previous && {...previous,
                items: previous.items.map((row, i) => i === position ? {...row, toTaste} : row)});
            }}/> {t('Giữ ghi chú nêm vừa ăn')}
          </label>}
        </li>)}
      </ul>
      {items.some(item => item.part > 0) && <p className="fine">
        {t('Khi áp dụng, muối và tiêu trong cùng một dòng sẽ được tách riêng.')}</p>}
      <button className="primary" type="button" disabled={!canApply || disabled || busy} onClick={apply}>
        {t('Áp dụng vào công thức')}
      </button>
    </div>}
  </div>;
}
