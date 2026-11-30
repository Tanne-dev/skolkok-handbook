'use client';

import {useEffect, useRef, useState} from 'react';
import RevealImage from './reveal-image';
import {ArrowUpRight, ChefHat, Shuffle, Utensils} from 'lucide-react';
import {pickDinnerOption, type DinnerOption} from '../lib/dinner';
import type {Recipe} from '../lib/recipe';
import DinnerFireworks from './dinner-fireworks';
import DishPhoto from './dish-photo';
import {useLocale} from './locale-provider';
import './dinner-wheel.css';

const spinDuration = 1800;

export default function DinnerWheel({options, onOpen}: {
  options: DinnerOption[];
  onOpen: (recipe: Recipe) => void;
}) {
  const {t} = useLocale();
  const [turn, setTurn] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [winner, setWinner] = useState<DinnerOption>();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function spin() {
    if (timer.current !== null) return;
    const selected = pickDinnerOption(options, winner?.recipe.id);
    if (!selected) return;

    setCelebrating(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWinner(selected);
      return;
    }

    setWinner(undefined);
    setSpinning(true);
    setTurn(current => current + 4 * 360 + (1 + Math.floor(Math.random() * 7)) * 45);
    timer.current = setTimeout(() => {
      timer.current = null;
      setSpinning(false);
      setWinner(selected);
      setCelebrating(true);
    }, spinDuration);
  }

  return (
    <section className="dinner-wheel-panel" aria-labelledby="dinner-wheel-title">
      {celebrating && <DinnerFireworks onFinished={() => setCelebrating(false)}/>}
      <div className="dinner-wheel-graphic" aria-hidden="true">
        <span className="dinner-wheel-pointer"/>
        <div className="dinner-wheel-disc" style={{
          transform: `rotate(${turn}deg)`,
          transitionDuration: `${spinDuration}ms`,
        }}>
          <span className="dinner-wheel-rim"/>
        </div>
        <span className="dinner-wheel-hub"><Utensils size={24}/></span>
      </div>

      <div className="dinner-wheel-content">
        <h2 id="dinner-wheel-title">{t('Vòng quay bữa tối')}</h2>
        <p className="dinner-wheel-announcement" role="status">
          {spinning ? t('Đang quay…') : winner ? t('Tối nay ăn: {0}', winner.recipe.name) : ''}
        </p>

        {winner ? (
          <div className="dinner-wheel-winner">
            <div className="dinner-wheel-thumb">
              {winner.recipe.image
                ? <DishPhoto src={winner.recipe.image} name={winner.recipe.name}>
                    <RevealImage src={winner.recipe.image} alt="" width={96} height={96} unoptimized/>
                  </DishPhoto>
                : <ChefHat size={22} aria-hidden="true"/>}
            </div>
            <button className="dinner-wheel-selection" type="button" onClick={() => onOpen(winner.recipe)}>
              <span>{t('Tối nay ăn')}</span>
              <strong>{winner.recipe.name}</strong>
              <span>{t('Xem công thức')} <ArrowUpRight size={14} aria-hidden="true"/></span>
            </button>
          </div>
        ) : <p>{t('Để vòng quay chọn giúp bạn một món.')}</p>}

        <button type="button" className="dinner-wheel-spin" onClick={spin} aria-disabled={spinning}>
          <Shuffle size={17} aria-hidden="true"/>
          {t(spinning ? 'Đang quay…' : winner ? 'Quay món khác' : 'Quay chọn món')}
        </button>
      </div>
    </section>
  );
}
