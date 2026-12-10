import { useState } from 'react';
import { ArrowDownRight, Clock3 } from 'lucide-react';
import { eras } from '../data/content';
import { ArchiveTag } from './SiteLayout';

export function Timeline() {
  const [activeId, setActiveId] = useState('wheels');
  const activeEra = eras.find((era) => era.id === activeId) ?? eras[eras.length - 1];

  return (
    <section className="timeline-module" aria-label="Интерактивная хронология Оковья">
      <div className="timeline-track" role="tablist" aria-label="Эпохи Оковья">
        {eras.map((era, index) => (
          <button
            type="button"
            role="tab"
            key={era.id}
            className={`timeline-node ${activeId === era.id ? 'is-active' : ''}`}
            aria-selected={activeId === era.id}
            aria-controls="timeline-detail"
            onClick={() => setActiveId(era.id)}
          >
            <span className="timeline-node-mark"><span>{String(index).padStart(2, '0')}</span></span>
            <span className="timeline-node-era">{era.label}</span>
            <span className="timeline-node-years">{era.years}</span>
            <strong>{era.name}</strong>
          </button>
        ))}
      </div>

      <div className="timeline-detail" id="timeline-detail" role="tabpanel" aria-live="polite" key={activeEra.id}>
        <div className="timeline-detail-icon"><Clock3 size={19} strokeWidth={1.4} /></div>
        <div className="timeline-detail-copy">
          <span>{activeEra.note} <span className="detail-separator">/</span> {activeEra.years}</span>
          <h3>{activeEra.name}</h3>
          <p>{activeEra.description}</p>
        </div>
        <div className="timeline-current">
          <span>СЕЙЧАС</span>
          <strong>700</strong>
          <small>л.П.</small>
        </div>
      </div>

      <div className="timeline-footnotes">
        <div className="timeline-event"><span>0 л.П.</span><p><strong>Падение.</strong> Ковчег падает на Оковье.</p></div>
        <div className="timeline-event"><span>690 л.П.</span><p><strong>Рельсовый Договор.</strong> Закрепляет статус-кво после большой войны.</p></div>
        <ArchiveTag tone="light"><ArrowDownRight size={13} /> ТЕКУЩАЯ ЭПОХА</ArchiveTag>
      </div>
    </section>
  );
}
