'use client';

import {plannedServings, portionCount, type PortionPlan} from '../lib/portion-plan';
import {useLocale} from './locale-provider';

export default function PortionPlanFields({plan, onChange}: {
  plan: PortionPlan;
  onChange: (plan: PortionPlan) => void;
}) {
  const {t} = useLocale();
  const total = plannedServings(plan);
  const boxes = portionCount(plan.lunchboxes);

  return <>
    <div className="portion-plan-fields">
      <label>{t('Suất bữa tối')}
        <input type="number" min="1" step="1" inputMode="numeric" value={plan.dinner}
          onChange={event => onChange({...plan, dinner: event.target.value})}/>
      </label>
      <label>{t('Hộp cơm mang theo')}
        <input type="number" min="0" step="1" inputMode="numeric" value={plan.lunchboxes}
          onChange={event => onChange({...plan, lunchboxes: event.target.value})}/>
      </label>
    </div>
    {total !== null && <p className="portion-plan-total" role="status">
      {boxes === 1 ? t('{0} suất tối + 1 hộp cơm = {1} suất', Number(plan.dinner), total) :
        boxes ? t('{0} suất tối + {1} hộp cơm = {2} suất', Number(plan.dinner), boxes, total) :
        t('Tổng cộng {0} suất', total)}
    </p>}
  </>;
}
