'use client';

import {useState} from 'react';
import RevealImage from './reveal-image';
import {ArrowUpRight, Moon, RotateCw, Salad, Search, Utensils, X} from 'lucide-react';
import {dinnerPage, findDinnerOptions, type DinnerKind} from '../lib/dinner';
import type {Recipe} from '../lib/recipe';
import DinnerWheel from './dinner-wheel';
import DishPhoto from './dish-photo';
import LoadingStatus from './loading-status';
import {useLocale} from './locale-provider';
import './dinner-panel.css';

const filters: {kind: DinnerKind; label: string}[] = [
  {kind: 'all', label: 'Món chính và salad'},
  {kind: 'main', label: 'Món chính'},
  {kind: 'salad', label: 'Salad'},
];

export default function DinnerPanel({recipes, loading, failed, onRetry, onOpen}: {
  recipes: Recipe[];
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
  onOpen: (recipe: Recipe) => void;
}) {
  const {t} = useLocale();
  const [kind, setKind] = useState<DinnerKind>('all');
  const [available, setAvailable] = useState('');
  const [page, setPage] = useState(0);
  const options = findDinnerOptions(recipes, kind, available);
  const {items, hasMore} = dinnerPage(options, page);

  function changeIngredients(value: string) {
    setAvailable(value);
    setPage(0);
  }

  return (
    <div className="dinner-view">
      <header className="dinner-intro">
        <div className="dinner-intro-title">
          <span className="dinner-moon" aria-hidden="true"><Moon size={23}/></span>
          <div>
            <h1>{t('Gợi ý bữa tối')}</h1>
            <p>{t('Chọn từ các công thức bạn đã lưu trong sổ tay.')}</p>
          </div>
        </div>
        <div className="dinner-filters">
          <fieldset className="dinner-kinds">
            <legend>{t('Loại món')}</legend>
            <div className="dinner-options">
              {filters.map(filter => (
                <label key={filter.kind}>
                  <input type="radio" name="dinner-kind" value={filter.kind} checked={kind === filter.kind}
                    onChange={() => {setKind(filter.kind); setPage(0);}}/>
                  <span>{t(filter.label)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="dinner-ingredients">
            <label htmlFor="dinner-ingredients">{t('Nguyên liệu bạn có (không bắt buộc)')}</label>
            <div className="dinner-search">
              <Search size={17} aria-hidden="true"/>
              <input id="dinner-ingredients" value={available} maxLength={240}
                placeholder={t('Ví dụ: cá hồi, khoai tây')}
                onChange={event => changeIngredients(event.target.value)}/>
              {available && <button type="button" aria-label={t('Xóa nguyên liệu đã nhập')}
                onClick={() => changeIngredients('')}><X size={16} aria-hidden="true"/></button>}
            </div>
          </div>
        </div>
      </header>

      {!loading && !failed && options.length > 0 &&
        <DinnerWheel key={`${kind}:${available}`} options={options} onOpen={onOpen}/>}

      <section aria-labelledby="dinner-results-title">
        <div className="dinner-results-heading">
          <h2 id="dinner-results-title">{t('Món có thể nấu tối nay')}</h2>
          {hasMore && !loading && !failed && <button className="dinner-more" type="button"
            onClick={() => setPage(current => current + 1)}>
            <RotateCw size={16} aria-hidden="true"/> {t('Xem gợi ý khác')}
          </button>}
        </div>
        {loading ? <LoadingStatus message="Đang tải thư viện…"/> :
          failed ? <div className="empty"><p>{t('Chưa tải được thư viện')}</p>
            <button className="secondary" onClick={onRetry}>{t('Thử lại')}</button></div> :
          items.length === 0 ? <div className="empty">
            {t(recipes.length
              ? 'Chưa tìm thấy món phù hợp. Hãy đổi loại món hoặc thử nguyên liệu khác.'
              : 'Lưu một món chính hoặc salad để bắt đầu nhận gợi ý bữa tối.')}
          </div> :
          <ul className={`dinner-grid${items.length === 1 ? ' dinner-grid-single' : ''}`}>
            {items.map(({recipe, matches}, index) => (
              <li key={recipe.id} className={index === 0 ? 'dinner-lead' : undefined}>
                <div className="dinner-card">
                  <div className="dinner-photo">
                    {recipe.image ? <DishPhoto src={recipe.image} name={recipe.name}>
                      <RevealImage src={recipe.image} alt="" fill unoptimized
                        sizes={index === 0 ? '(max-width: 950px) 100vw, 55vw' : '(max-width: 950px) 40vw, 20vw'}/>
                    </DishPhoto> :
                      recipe.category === 'Salad' ? <Salad size={38} aria-hidden="true"/> :
                        <Utensils size={38} aria-hidden="true"/>}
                  </div>
                  <button type="button" className="dinner-caption" onClick={() => onOpen(recipe)}
                    aria-label={t('Mở công thức: {0}', recipe.name)}>
                    <span className="dinner-category">{t(recipe.category === 'Salad' ? 'Salad' : 'Món chính')}</span>
                    <span className="dinner-name">{recipe.name}</span>
                    {matches.length > 0 &&
                      <span className="dinner-match">{t('Có sẵn: {0}', matches.join(', '))}</span>}
                    <span className="dinner-open">
                      <span>{t('Xem công thức')}</span> <ArrowUpRight size={17} aria-hidden="true"/>
                    </span>
                  </button>
                </div>
              </li>
            ))}
          </ul>}
      </section>
    </div>
  );
}
