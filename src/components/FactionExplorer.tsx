import { useMemo, useState } from 'react';
import { Activity, ArrowUpRight, Bell, CircleDashed, Cog, Eye, Flag, Shield, Users, Wrench } from 'lucide-react';
import { factions } from '../data/content';
import { ArchiveTag } from './SiteLayout';

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'state', label: 'Государство' },
  { id: 'institution', label: 'Вера и институты' },
  { id: 'guild', label: 'Цехи' },
  { id: 'independent', label: 'Независимые' },
  { id: 'community', label: 'Общины и роды' },
  { id: 'transport', label: 'Дорога' },
] as const;

type FilterId = (typeof filters)[number]['id'];

function FactionMark({ id }: { id: string }) {
  const common = { size: 22, strokeWidth: 1.35, 'aria-hidden': true as const };
  if (id === 'wheels') return <Cog {...common} />;
  if (id === 'synod') return <Eye {...common} />;
  if (id === 'tinkers') return <Wrench {...common} />;
  if (id === 'carvers') return <Activity {...common} />;
  if (id === 'baronies') return <Flag {...common} />;
  if (id === 'echo') return <Users {...common} />;
  return <Bell {...common} />;
}

export function FactionExplorer() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selectedId, setSelectedId] = useState(factions[0].id);
  const shown = useMemo(() => filter === 'all' ? factions : factions.filter((faction) => faction.group === filter), [filter]);
  const selected = factions.find((faction) => faction.id === selectedId) ?? factions[0];

  const chooseFilter = (next: FilterId) => {
    setFilter(next);
    const first = next === 'all' ? factions[0] : factions.find((faction) => faction.group === next);
    if (first) setSelectedId(first.id);
  };

  return (
    <section className="faction-explorer" aria-label="Каталог фракций">
      <div className="filter-row" role="group" aria-label="Фильтр фракций">
        {filters.map((item) => (
          <button key={item.id} type="button" className={filter === item.id ? 'is-active' : ''} aria-pressed={filter === item.id} onClick={() => chooseFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="faction-catalog-layout">
        <div className="faction-cards">
          {shown.map((faction, index) => (
            <button
              key={faction.id}
              type="button"
              className={`faction-card faction-${faction.accent} ${selected.id === faction.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(faction.id)}
              aria-pressed={selected.id === faction.id}
            >
              <div className="faction-card-top"><span>АРХИВ {String(index + 1).padStart(2, '0')}</span><ArrowUpRight size={15} /></div>
              <span className="faction-glyph"><FactionMark id={faction.id} /></span>
              <span className="faction-name">{faction.name}</span>
              <span className="faction-kind">{faction.kind}</span>
              <span className="faction-card-bottom"><span>{faction.territory}</span><span className="faction-dot" /></span>
            </button>
          ))}
        </div>

        <aside className={`faction-record faction-${selected.accent}`} aria-live="polite">
          <div className="faction-record-top"><span>ЛИЦЕВАЯ КАРТОЧКА</span><span>№ {String(factions.findIndex((item) => item.id === selected.id) + 1).padStart(2, '0')}</span></div>
          <div className="faction-record-mark"><FactionMark id={selected.id} /><span>ЗНАК ФРАКЦИИ</span></div>
          <h2>{selected.name}</h2>
          <p className="faction-record-kind">{selected.kind} <span>·</span> {selected.territory}</p>
          <div className="faction-record-data">
            <div><span>Знак</span><p>{selected.symbol}</p></div>
            <div><span>Палитра</span><p>{selected.colors}</p></div>
          </div>
          <div className="faction-record-description">
            <p>{selected.belief}</p>
            <p>{selected.playerRole}</p>
          </div>
          <div className="faction-record-note">
            <Shield size={15} strokeWidth={1.5} />
            <span>Пиктограмма в карточке — навигационный знак интерфейса, не официальный символ фракции.</span>
          </div>
          {selected.id === 'baronies' && <ArchiveTag tone="light">ЕДИНОГО ЗНАКА НЕТ</ArchiveTag>}
          {selected.id === 'carvers' && <ArchiveTag tone="light">ФЛАГА НЕТ</ArchiveTag>}
          {selected.id === 'artel' && <ArchiveTag tone="light">НЕ ОБОЗНАЧЕНИЕ СЕТИ МИРА</ArchiveTag>}
          <div className="faction-record-stamp" aria-hidden="true"><CircleDashed size={20} strokeWidth={1} /><span>ОКОВЬЕ<br />700 Л.П.</span></div>
        </aside>
      </div>
    </section>
  );
}
