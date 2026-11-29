'use client';

import {useState} from 'react';
import {intlLocale} from '../lib/locale';
import {scaleIngredients, type Recipe} from '../lib/recipe';
import {useLocale} from './locale-provider';

export default function PortionCalculator({recipes, selected, onSelect}: {
  recipes: Recipe[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  const {locale, t} = useLocale();
  const [portions, setPortions] = useState('');
  const recipe = recipes.find(item => item.id === selected);
  const result = recipe ? scaleIngredients(recipe, Number(portions)) : null;
  const number = new Intl.NumberFormat(intlLocale(locale), {maximumFractionDigits: 2});

  return (
    <>
      <div className="heading">
        <div><h1>{t('Tính nguyên liệu')}</h1><p>{t('Tính lượng nguyên liệu theo số suất bạn muốn nấu.')}</p></div>
      </div>
      <div className="editor-grid">
        <section className="panel">
          <label>
            {t('Món cần chuẩn bị')}
            <select value={selected} onChange={event => onSelect(event.target.value)}>
              <option value="">{t('Chọn một món đã lưu')}</option>
              {recipes.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
            </select>
          </label>
          {recipe?.base && <p className="muted">{t('Công thức gốc: {0} suất', recipe.base)}</p>}
          <label>
            {t('Số suất cần nấu')}
            <input type="number" min="1" step="1" value={portions} onChange={event => setPortions(event.target.value)}/>
          </label>
        </section>
        <section className="panel calculation">
          <h2>{t('DANH SÁCH CHUẨN BỊ')}</h2>
          {!recipe ? <p className="muted">{t('Chọn công thức để xem nguyên liệu.')}</p> :
            !recipe.base || Number(recipe.base) <= 0 ? <p>{t('Cần nhập số suất gốc trong công thức.')}</p> :
            !result ? <p>{t('Nhập số suất bạn muốn nấu.')}</p> :
            !result.length ? <p>{t('Chưa có nguyên liệu trong công thức.')}</p> :
            result.map((ingredient, index) => <div className="ingredient-read" key={index}>
              <span>{ingredient.name || t('Nguyên liệu chưa đặt tên')}</span>
              <strong>{ingredient.total === null ? t('Chưa có định lượng') :
                number.format(ingredient.total) + ' ' + t(ingredient.unit)}</strong>
            </div>)}
          <p className="fine">{t('Thời gian nấu không tự thay đổi khi đổi số suất.')}</p>
        </section>
      </div>
    </>
  );
}
