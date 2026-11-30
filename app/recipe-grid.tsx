'use client';

import {useEffect, useRef} from 'react';
import {BookOpen, CalendarDays, Check, Croissant, Salad, Utensils} from 'lucide-react';
import {recipeDateLabel} from '../lib/locale';
import {categories, type Recipe} from '../lib/recipe';
import DishPhoto from './dish-photo';
import {useLocale} from './locale-provider';
import RevealImage from './reveal-image';

export const recipeBatchSize = 9;

export default function RecipeGrid({recipes, visibleCount, onMore, onOpen}: {
  recipes: Recipe[];
  visibleCount: number;
  onMore: () => void;
  onOpen: (recipe: Recipe) => void;
}) {
  const {locale, t} = useLocale();
  const nextBatch = useRef<HTMLDivElement>(null);
  const hasMore = recipes.length > visibleCount;

  useEffect(() => {
    const target = nextBatch.current;
    if (!hasMore || !target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      onMore();
    }, {rootMargin: '0px 0px 180px 0px'});

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, onMore]);

  return <>
    <div className="cards" id="recipe-cards">
      {recipes.slice(0, visibleCount).map(recipe => (
        <article className="recipe-card" key={recipe.id}>
          {recipe.image ? (
            <DishPhoto src={recipe.image} name={recipe.name}>
              <RevealImage src={recipe.image} alt="" width={500} height={340} loading="lazy" unoptimized/>
            </DishPhoto>
          ) : (
            <div className={'card-placeholder cat-' + categories.indexOf(recipe.category)}>
              {recipe.category === 'Bánh' ? <Croissant size={42}/> :
                recipe.category === 'Salad' ? <Salad size={42}/> : <Utensils size={42}/>}
              <span>{t('Chưa có ảnh thành phẩm')}</span>
            </div>
          )}
          <button type="button" className="card-content" onClick={() => onOpen(recipe)}
            aria-label={t('Mở công thức: {0}', recipe.name)}>
            <span className="eyebrow">{t(recipe.category)}</span>
            <span className="card-title">{recipe.name}</span>
            <span className="card-meta">
              <span>{recipe.steps.filter(Boolean).length} {t('bước')}</span>
              <span>{recipe.base ? recipe.base + ' ' + t('suất gốc') : t('Chưa định lượng')}</span>
            </span>
            <span className="card-bottom">
              <span className={recipe.reviewed ? 'recipe-status reviewed' : 'recipe-status'}>
                {recipe.reviewed ? <Check size={13}/> : <BookOpen size={13}/>}
                {t(recipe.reviewed ? 'Đã kiểm tra' : 'Bản nháp')}
              </span>
              <span className="recipe-date"><CalendarDays size={13}/>{recipeDateLabel(recipe.date, locale)}</span>
            </span>
          </button>
        </article>
      ))}
    </div>
    {hasMore && <div ref={nextBatch} className="recipe-grid-more">
      <button type="button" className="secondary" aria-controls="recipe-cards" onClick={onMore}>
        {t('Tải thêm công thức')}
      </button>
    </div>}
  </>;
}
