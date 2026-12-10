import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { conceptArt, type ConceptArtwork } from '../data/content';

type ConceptGalleryProps = {
  items?: ConceptArtwork[];
  archiveLabel?: string;
  ariaLabel?: string;
  className?: string;
};

export function ConceptGallery({
  items = conceptArt,
  archiveLabel = 'КОНЦЕПТ-АРТ · НЕ ИГРОВОЙ СКРИНШОТ',
  ariaLabel = 'Галерея концепт-арта',
  className = '',
}: ConceptGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      openerRef.current?.focus();
      return;
    }
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((index) => index === null ? null : (index + 1) % items.length);
      if (event.key === 'ArrowLeft') setActiveIndex((index) => index === null ? null : (index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.classList.add('lightbox-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('lightbox-open');
    };
  }, [activeIndex, items]);

  const active = activeIndex === null ? null : items[activeIndex];

  return (
    <>
      <div className={`concept-gallery ${className}`.trim()} role="group" aria-label={ariaLabel}>
        {items.map((piece, index) => (
          <button
            className={`concept-tile concept-tile-${index + 1}`}
            key={piece.src}
            type="button"
            onClick={(event) => { openerRef.current = event.currentTarget; setActiveIndex(index); }}
            aria-label={`Открыть изображение: ${piece.title}`}
          >
            <img src={piece.src} alt={piece.alt ?? piece.title} loading="lazy" />
            <span className="concept-tile-overlay"><span>{piece.caption}</span><strong>{piece.title}</strong><Expand size={17} aria-hidden="true" /></span>
          </button>
        ))}
      </div>

      {active && (
        <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
          <section className="lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
            <div className="lightbox-topline"><span>{archiveLabel}</span><span>{String((activeIndex ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span></div>
            <button className="lightbox-close" ref={closeRef} type="button" onClick={() => setActiveIndex(null)} aria-label="Закрыть изображение"><X size={21} /></button>
            <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => setActiveIndex((index) => index === null ? null : (index - 1 + items.length) % items.length)} aria-label="Предыдущее изображение"><ArrowLeft size={20} /></button>
            <figure>
              <img src={active.src} alt={active.alt ?? active.title} />
              <figcaption><span>{active.caption}</span><h2 id="lightbox-title">{active.title}</h2></figcaption>
            </figure>
            <button className="lightbox-arrow lightbox-next" type="button" onClick={() => setActiveIndex((index) => index === null ? null : (index + 1) % items.length)} aria-label="Следующее изображение"><ArrowRight size={20} /></button>
            <p className="lightbox-hint">Клавиши ← → для навигации · Esc для закрытия</p>
          </section>
        </div>
      )}
    </>
  );
}
