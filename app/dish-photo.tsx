'use client';

import {useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import RevealImage from './reveal-image';
import {Maximize, Minus, Plus, X, ZoomIn} from 'lucide-react';
import {useLocale} from './locale-provider';
import './dish-photo.css';

export default function DishPhoto({src, name, children}: {
  src: string;
  name: string;
  children: ReactNode;
}) {
  const {t} = useLocale();
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const nextScroll = useRef<{left: number; top: number} | null>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  useLayoutEffect(() => {
    if (nextScroll.current) {
      viewport.current?.scrollTo(nextScroll.current);
      nextScroll.current = null;
    }
  }, [zoom]);

  function changeZoom(next: number) {
    const frame = viewport.current;
    if (!frame || next === zoom) return;
    const ratio = next / zoom;
    const x = frame.clientWidth / 2;
    const y = frame.clientHeight / 2;
    nextScroll.current = {left: (frame.scrollLeft + x) * ratio - x, top: (frame.scrollTop + y) * ratio - y};
    setZoom(next);
  }

  function close() {
    dialog.current?.close();
  }

  function fit() {
    setZoom(1);
    viewport.current?.scrollTo(0, 0);
  }

  return (
    <>
      <button type="button" className="dish-photo-trigger" aria-haspopup="dialog"
        aria-label={t('Phóng to ảnh món {0}', name)}
        onClick={() => {setZoom(1); setOpen(true);}}>
        {children}
        <span className="dish-photo-hint" aria-hidden="true"><ZoomIn size={17}/></span>
      </button>
      {open && <dialog ref={dialog} className="dish-viewer" aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={event => {if (event.target === event.currentTarget) close();}}>
        <div className="dish-viewer-shell">
          <div className="dish-viewer-header">
            <h2 id={titleId}>{name}</h2>
            <button type="button" onClick={close} aria-label={t('Đóng ảnh')} autoFocus><X size={22}/></button>
          </div>
          <div ref={viewport} className="dish-viewer-viewport" tabIndex={0} aria-label={t('Ảnh thành phẩm')}>
            <div className="dish-viewer-stage" style={{width: `${zoom * 100}%`, height: `${zoom * 100}%`}}>
              <RevealImage src={src} alt={name} fill unoptimized sizes="100vw"/>
            </div>
          </div>
          <div className="dish-viewer-tools">
            <button type="button" aria-label={t('Thu nhỏ')} disabled={zoom <= 1}
              onClick={() => changeZoom(Math.max(1, zoom - .5))}><Minus size={19}/></button>
            <output aria-live="polite">{zoom * 100}%</output>
            <button type="button" aria-label={t('Phóng to')} disabled={zoom >= 3}
              onClick={() => changeZoom(Math.min(3, zoom + .5))}><Plus size={19}/></button>
            <button type="button" aria-label={t('Ảnh vừa màn hình')} onClick={fit}><Maximize size={17}/></button>
          </div>
        </div>
      </dialog>}
    </>
  );
}
