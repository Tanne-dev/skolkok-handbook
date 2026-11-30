'use client';

import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, ListChecks} from 'lucide-react';
import {ingredientAmount} from '../lib/ingredient-display';
import {scaleIngredients, type Recipe} from '../lib/recipe';
import {plannedServings, portionCount, type PortionPlan} from '../lib/portion-plan';
import PortionPlanFields from './portion-plan-fields';
import {useLocale} from './locale-provider';

export type RecipeActivityMode = 'cook' | 'shopping';

type Progress = {index?: number; step?: string; checked?: number[]; list?: string};

function readProgress(key: string): Progress {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

function storeProgress(key: string, progress: Progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // The activity remains usable when the browser blocks storage.
  }
}

export default function RecipeActivity({recipe, ownerId, mode, plan, onPlanChange, onClose}: {
  recipe: Recipe;
  ownerId: string;
  mode: RecipeActivityMode;
  plan: PortionPlan;
  onPlanChange: (plan: PortionPlan) => void;
  onClose: () => void;
}) {
  const {locale, t} = useLocale();
  const key = `skolkok:activity:${ownerId}:${recipe.id}:${mode}`;
  const [saved] = useState(() => readProgress(key));
  const steps = recipe.steps.filter(step => step.trim());
  const [index, setIndex] = useState(() =>
    typeof saved.index === 'number' && Number.isInteger(saved.index) && saved.index >= 0 &&
      saved.index < steps.length && steps[saved.index] === saved.step ? saved.index : 0);
  const [ingredientsOpen, setIngredientsOpen] = useState(mode === 'shopping');
  const [finished, setFinished] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const total = plannedServings(plan);
  const boxes = portionCount(plan.lunchboxes) ?? 0;
  const scaled = total === null ? null : scaleIngredients(recipe, total);
  const rows = recipe.ingredients.map((ingredient, i) => ({
    ...ingredient,
    quantity: scaled ? scaled[i].total : ingredient.amount.trim() ? Number(ingredient.amount) : null,
  }));
  const listKey = JSON.stringify([scaled ? String(total) : '', recipe.ingredients]);
  const [checklist, setChecklist] = useState(() => ({
    list: saved.list,
    checked: Array.isArray(saved.checked) ? saved.checked : [],
  }));
  const checked = checklist.list === listKey ? checklist.checked : [];
  const canScale = Number(recipe.base) > 0;

  useEffect(() => {
    title.current?.focus();
  }, [index, finished]);

  function move(next: number) {
    setIndex(next);
    storeProgress(key, {index: next, step: steps[next]});
  }

  function tick(position: number) {
    const next = checked.includes(position) ? checked.filter(item => item !== position) : [...checked, position];
    const updates = {list: listKey, checked: next};
    setChecklist(updates);
    storeProgress(key, updates);
  }

  function finish() {
    setFinished(true);
    storeProgress(key, {});
  }

  return (
    <section className="recipe-activity panel" aria-labelledby="recipe-activity-title">
      <div className="activity-header">
        <h2 id="recipe-activity-title" ref={title} tabIndex={-1}>
          {mode === 'shopping' ? t('Danh sách đi chợ') :
            finished ? t('Nấu xong rồi!') : t('Bước {0} / {1}', index + 1, steps.length)}
        </h2>
        <button type="button" className="secondary" onClick={onClose}>{t('Về công thức')}</button>
      </div>

      {mode === 'cook' && (finished ? (
        <>
        <div className="activity-finished">
          <Check size={26} aria-hidden="true"/>
          <span>{t('Chúc bạn ngon miệng!')}</span>
        </div>
        {boxes > 0 && <p className="portion-plan-total">
          {t(boxes === 1 ? 'Chia riêng 1 hộp cơm cho ngày mai.' : 'Chia riêng {0} hộp cơm cho ngày mai.', boxes)}
        </p>}
        </>
      ) : (
        <>
          <p className="activity-step">{steps[index]}</p>
          <div className="activity-controls">
            <button type="button" className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>
              <ArrowLeft size={18} aria-hidden="true"/> {t('Quay lại')}
            </button>
            {index + 1 < steps.length ?
              <button type="button" className="primary" onClick={() => move(index + 1)}>
                {t('Tiếp theo')} <ArrowRight size={18} aria-hidden="true"/>
              </button> :
              <button type="button" className="primary" onClick={finish}>
                <Check size={18} aria-hidden="true"/> {t('Nấu xong')}
              </button>}
          </div>
          <button type="button" className="secondary activity-ingredients-toggle" aria-expanded={ingredientsOpen}
            aria-controls="activity-ingredients" onClick={() => setIngredientsOpen(value => !value)}>
            <ListChecks size={18} aria-hidden="true"/> {t(ingredientsOpen ? 'Ẩn nguyên liệu' : 'Xem nguyên liệu')}
          </button>
        </>
      ))}
      <div id="activity-ingredients" className="activity-ingredients" hidden={!ingredientsOpen || finished}>
        <PortionPlanFields plan={plan} onChange={onPlanChange}/>
        {total === null && <p role="status">{t('Nhập số suất tối và số hộp cơm hợp lệ.')}</p>}
        {!canScale && <p>{t('Nhập số suất gốc trong công thức để tính lượng cho bữa tối và hộp cơm.')}</p>}
        <ul className="activity-list">
          {rows.map((row, i) => {
            const amount = row.quantity === null ? t(row.toTaste ? 'Nêm vừa ăn' : 'Chưa có định lượng') :
              ingredientAmount(row.quantity, row.unit, locale);
            const name = row.name || t('Nguyên liệu chưa đặt tên');
            return <li key={i}>
              {mode === 'shopping' ?
                <label className="activity-item"><input type="checkbox" checked={checked.includes(i)}
                  onChange={() => tick(i)}/><span>{name}</span><strong>{amount}</strong></label> :
                <div className="activity-item"><span>{name}</span><strong>{amount}</strong></div>}
            </li>;
          })}
        </ul>
        {!rows.length && <p>{t('Chưa có nguyên liệu trong công thức.')}</p>}
      </div>
    </section>
  );
}
