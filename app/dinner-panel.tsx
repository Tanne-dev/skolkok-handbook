'use client';

import {useState} from 'react';
import Image from 'next/image';
import {Moon, RotateCw, Salad, Utensils} from 'lucide-react';
import {dinnerPage, findDinnerOptions, type DinnerKind} from '../lib/dinner';
import type {Recipe} from '../lib/recipe';
import LoadingStatus from './loading-status';
import {useLocale} from './locale-provider';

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
  const {items, hasMore} = dinnerPage(findDinnerOptions(recipes, kind, available), page);

  return (
    <>
      <div className="heading">
        <div>
          <h1>{t('Gợi ý bữa tối')}</h1>
          <p>{t('Chọn từ các công thức bạn đã lưu trong sổ tay.')}</p>
        </div>
      </div>
      <section className="panel">
        <div className="section-title"><h2>{t('Tối nay bạn muốn ăn gì?')}</h2><Moon size={20} aria-hidden="true"/></div>
        <div className="two">
          <label>
            {t('Loại món')}
            <select value={kind} onChange={event => {setKind(event.target.value as DinnerKind); setPage(0);}}>
              <option value="all">{t('Món chính và salad')}</option>
              <option value="main">{t('Món chính')}</option>
              <option value="salad">{t('Salad')}</option>
            </select>
          </label>
          <label>
            {t('Nguyên liệu bạn có (không bắt buộc)')}
            <input value={available} maxLength={240} placeholder={t('Ví dụ: cá hồi, khoai tây')}
              onChange={event => {setAvailable(event.target.value); setPage(0);}}/>
          </label>
        </div>
      </section>
      {loading ? <LoadingStatus message="Đang tải thư viện…"/> :
        failed ? <div className="empty"><p>{t('Chưa tải được thư viện')}</p><button className="secondary" onClick={onRetry}>{t('Thử lại')}</button></div> :
        items.length === 0 ? <div className="empty">
          {t(recipes.length
            ? 'Chưa tìm thấy món phù hợp. Hãy đổi loại món hoặc thử nguyên liệu khác.'
            : 'Lưu một món chính hoặc salad để bắt đầu nhận gợi ý bữa tối.')}
        </div> : <>
          <div className="section-title">
            <h2>{t('Món có thể nấu tối nay')}</h2>
            {hasMore && <button className="secondary" onClick={()=>setPage(current=>current+1)}>
              <RotateCw size={16} aria-hidden="true"/> {t('Xem gợi ý khác')}
            </button>}
          </div>
          <div className="cards">
            {items.map(({recipe, matches}) => (
              <button className="recipe-card dinner-card" key={recipe.id} onClick={()=>onOpen(recipe)}>
                {recipe.image ? <Image src={recipe.image} alt="" width={400} height={240} unoptimized/> :
                  <div className="card-placeholder">{recipe.category==='Salad'?<Salad size={36}/>:<Utensils size={36}/>}</div>}
                <div className="card-content">
                  <span className="eyebrow">{t(recipe.category)}</span>
                  <h2>{recipe.name}</h2>
                  {matches.length>0 && <span className="fine">
                    {t('Có sẵn: {0}', matches.join(', '))}
                  </span>}
                  {recipe.image && recipe.imageGenerated && <span className="fine">{t('Ảnh minh họa AI')}</span>}
                </div>
              </button>
            ))}
          </div>
        </>}
    </>
  );
}
