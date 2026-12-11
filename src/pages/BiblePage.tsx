import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpenText,
  CircleHelp,
  Compass,
  ExternalLink,
  MapPin,
  Search,
  ShieldAlert,
  TrainFront,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FactionExplorer } from '../components/FactionExplorer';
import { MapExplorer } from '../components/MapExplorer';
import { Timeline } from '../components/Timeline';
import { ArchiveTag, PageHero, Reveal, SEO } from '../components/SiteLayout';
import { eras, factions, provinces } from '../data/content';
import {
  archiveStatus,
  continentFacts,
  factionRelationHeaders,
  factionRelationRows,
  glossary,
  legacyLayers,
  legacyResources,
  openQuestions,
  provinceDossiers,
  readingGuide,
  resonanceStates,
  seasonalPlan,
  socialFacts,
  sourceUrl,
  type ArchiveStatus,
} from '../data/worldBible';

const pageSections = [
  { id: 'introduction', label: 'О мире' },
  { id: 'cosmology', label: 'Небо и Резонанс' },
  { id: 'chronology', label: 'Эпохи' },
  { id: 'geography', label: 'Два континента' },
  { id: 'inheritance', label: 'Наследие' },
  { id: 'life', label: 'Повседневность' },
  { id: 'factions', label: 'Фракции' },
  { id: 'transport', label: 'Пути и транспорт' },
  { id: 'season-plan', label: 'Сезонная арка' },
  { id: 'glossary', label: 'Словарь' },
  { id: 'open-questions', label: 'Открытые вопросы' },
];

const sourceRecords = [
  { file: '00_INDEX.md', title: 'Оглавление и правила чтения пакета', kind: 'Индекс' },
  { file: '01_vision.md', title: 'Видение проекта', kind: 'Опорный документ' },
  { file: '02_world_bible.md', title: 'Библия мира', kind: 'Канон мира' },
  { file: '06_biomes_and_zones.md', title: 'Биомы и зоны', kind: 'География' },
  { file: '08_open_questions.md', title: 'Реестр решений и открытых вопросов', kind: 'Статусы' },
  { file: '11_narrative_design.md', title: 'Нарративный дизайн', kind: 'Сценарный план' },
  { file: '12_bestiary.md', title: 'Бестиарий', kind: 'Экология' },
  { file: '17_settlements_and_cities.md', title: 'Города и поселения', kind: 'Поселения' },
  { file: '21_eternal_train.md', title: 'Вечный Состав', kind: 'Поезд-город' },
  { file: '22_transport.md', title: 'Транспорт Оковья', kind: 'Транспорт' },
  { file: '24_cradle_provinces.md', title: 'Провинции Колыбели', kind: 'Проектная география' },
  { file: '41_open_world_plan.md', title: 'План открытого мира', kind: 'Решения и производство' },
];

type SearchRecord = {
  title: string;
  kind: string;
  summary: string;
  href: string;
  status?: ArchiveStatus;
  terms?: string;
  provinceId?: string;
};

const archiveSearchRecords: SearchRecord[] = [
  ...provinceDossiers.map((province) => {
    const name = provinces.find((item) => item.id === province.id)?.name ?? province.id;
    return {
      title: `${province.id} · ${name}`,
      kind: 'Провинция',
      summary: province.summary,
      href: `#region-${province.id}`,
      status: province.status,
      terms: province.searchTerms,
      provinceId: province.id,
    };
  }),
  ...eras.map((era) => ({
    title: era.name,
    kind: 'Эпоха',
    summary: `${era.years} · ${era.description}`,
    href: '#chronology',
    status: 'canon' as const,
  })),
  ...factions.map((faction) => ({
    title: faction.name,
    kind: 'Фракция',
    summary: `${faction.territory} · ${faction.belief}`,
    href: '#factions',
    status: 'canon' as const,
  })),
  ...legacyLayers.map((layer) => ({
    title: layer.name,
    kind: 'Наследие Ковчега',
    summary: `${layer.type} · ${layer.description}`,
    href: '#inheritance',
    status: layer.name === 'Шов' ? 'mixed' as const : 'canon' as const,
  })),
  ...legacyResources.map((resource) => ({
    title: resource.name,
    kind: 'Ресурс Наследия',
    summary: `${resource.kind} · ${resource.role}`,
    href: '#inheritance',
    status: 'canon' as const,
  })),
  ...resonanceStates.map((state) => ({
    title: state.name,
    kind: 'Состояние Резонанса',
    summary: `${state.description} ${state.signal}`,
    href: '#inheritance',
    status: 'canon' as const,
  })),
  { title: 'Падение Ковчега · 0 л.П.', kind: 'Опорное событие', summary: 'Начало лет Пепла и календарного счёта.', href: '#chronology', status: 'canon' as const },
  { title: 'Рельсовый Договор · 690 л.П.', kind: 'Опорное событие', summary: 'Закрепил статус-кво после большой войны.', href: '#chronology', status: 'canon' as const },
  ...glossary.map((entry) => ({
    title: entry.term,
    kind: 'Словарь',
    summary: entry.definition,
    href: '#glossary',
    status: 'canon' as const,
  })),
  ...seasonalPlan.map((season) => ({
    title: `${season.id} · ${season.title}`,
    kind: 'Сезонный план',
    summary: season.summary,
    href: '#season-plan',
    status: 'plan' as const,
  })),
  ...openQuestions.map((question) => ({
    title: question.title,
    kind: 'Открытый вопрос',
    summary: question.text,
    href: '#open-questions',
    status: 'open' as const,
  })),
  ...socialFacts.map((fact) => ({
    title: fact.title,
    kind: 'Быт Оковья',
    summary: fact.text,
    href: '#life',
    status: 'canon' as const,
  })),
];

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
}

function StatusStamp({ status }: { status: ArchiveStatus }) {
  const item = archiveStatus[status];
  return (
    <span className={`bible-status bible-status-${status}`} title={item.note}>
      {item.shortLabel}
    </span>
  );
}

function SourceLinks({ sources }: { sources: { file: string; label: string }[] }) {
  return (
    <div className="bible-source-links">
      <span>ИСТОЧНИК</span>
      {sources.map((source) => (
        <a key={`${source.file}-${source.label}`} href={sourceUrl(source.file)} target="_blank" rel="noreferrer">
          {source.label}<ExternalLink size={12} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

type ProvinceTarget = { continent: 'west' | 'east'; id: string } | null;

function ProvinceArchive({ regionTarget }: { regionTarget: ProvinceTarget }) {
  const [continent, setContinent] = useState<'west' | 'east'>('west');
  const [status, setStatus] = useState<'all' | 'canon' | 'names' | 'mixed'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!regionTarget) return;
    const province = provinces.find((item) => item.id === regionTarget.id);
    if (!province) return;
    setContinent(regionTarget.continent);
    setStatus('all');
    setQuery(province.name);
  }, [regionTarget]);
  const normalizedQuery = normalizeSearch(query);
  const visibleProvinces = useMemo(() => {
    return provinceDossiers.filter((record) => {
      const mapData = provinces.find((province) => province.id === record.id);
      if (!mapData || mapData.continent !== continent) return false;
      if (status !== 'all' && record.status !== status) return false;
      const searchText = normalizeSearch([
        mapData.name,
        record.id,
        record.landscape,
        record.summary,
        record.detail,
        record.searchTerms,
        ...record.anchors,
      ].join(' '));
      return !normalizedQuery || searchText.includes(normalizedQuery);
    });
  }, [continent, normalizedQuery, status]);

  const currentFacts = continentFacts[continent];
  const statusFilters: { value: typeof status; label: string }[] = [
    { value: 'all', label: 'Все статусы' },
    { value: 'canon', label: 'Канон' },
    { value: 'names', label: 'Имена утверждены' },
    { value: 'mixed', label: 'Есть открытые детали' },
  ];

  return (
    <section className="bible-province-archive" id="province-atlas" aria-labelledby="province-archive-title">
      <div className="bible-province-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-index">АТЛАС / 21 ПРОВИНЦИЯ</span><span>ПОИМЁННЫЙ РЕЕСТР</span></div>
          <h3 id="province-archive-title">Имена и границы знания.</h3>
          <p>Открой провинцию, чтобы прочитать свод и увидеть, где заканчивается канон и начинается проектная трактовка.</p>
        </div>
        <span className="bible-result-count" aria-live="polite">{String(visibleProvinces.length).padStart(2, '0')} / 21</span>
      </div>

      <div className="bible-province-controls">
        <div className="bible-continent-tabs" role="tablist" aria-label="Фильтр континента">
          {(['west', 'east'] as const).map((key) => (
            <button key={key} type="button" role="tab" aria-selected={continent === key} aria-controls="province-records" onClick={() => setContinent(key)}>
              <span>{key === 'west' ? 'ЗАПАД' : 'ВОСТОК'}</span>
              <strong>{continentFacts[key].name}</strong>
              <small>{key === 'west' ? '6 записей' : '15 записей'}</small>
            </button>
          ))}
        </div>

        <div className="bible-province-filter-row">
          <div className="bible-status-filters" role="group" aria-label="Фильтр по статусу документа">
            {statusFilters.map((item) => (
              <button key={item.value} type="button" className={status === item.value ? 'is-active' : ''} aria-pressed={status === item.value} onClick={() => setStatus(item.value)}>
                {item.label}
              </button>
            ))}
          </div>
          <label className="bible-province-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Поиск провинций</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти провинцию, место или термин" />
            {query && <button type="button" aria-label="Очистить поиск по провинциям" onClick={() => setQuery('')}><X size={14} /></button>}
          </label>
        </div>
      </div>

      <div className="bible-continent-summary">
        <span>{currentFacts.count}</span>
        <p>{currentFacts.description}</p>
      </div>

      <div className="bible-province-grid" id="province-records" role="tabpanel" aria-live="polite">
        {visibleProvinces.map((record) => {
          const province = provinces.find((item) => item.id === record.id);
          if (!province) return null;
          return (
            <article className="bible-province-card" id={`region-${record.id}`} key={record.id}>
              <div className="bible-province-card-top">
                <span className="bible-province-code">{record.id}</span>
                <StatusStamp status={record.status} />
              </div>
              <h4>{province.name}</h4>
              <span className="bible-province-landscape">{record.landscape}</span>
              <p className="bible-province-summary">{record.summary}</p>
              <p className="bible-province-detail">{record.detail}</p>
              <div className="bible-province-status-note"><strong>ГРАНИЦА ПОДТВЕРЖДЁННОГО</strong><p>{record.statusNote}</p></div>
              <div className="bible-province-anchors" aria-label="Упомянутые места">
                {record.anchors.map((anchor) => <span key={anchor}>{anchor}</span>)}
              </div>
              <SourceLinks sources={record.sources} />
              <Link className="bible-map-link" to={`/mir?continent=${province.continent}&province=${province.id}#karta`}>
                <MapPin size={14} /> Показать на схеме <ArrowUpRight size={14} />
              </Link>
            </article>
          );
        })}
        {visibleProvinces.length === 0 && (
          <div className="bible-no-results">
            <Search size={21} />
            <strong>В архиве нет совпадений.</strong>
            <span>Смени континент, статус записи или поисковый запрос.</span>
          </div>
        )}
      </div>
      <p className="bible-map-caveat"><ShieldAlert size={15} /> Карту и центры маркеров следует читать как демонстрационную схему: точные пропорции и границы провинций остаются вопросом Q13.</p>
    </section>
  );
}

function BibleSearch({ onOpenProvince }: { onOpenProvince: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const normalizedQuery = normalizeSearch(query);
  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    return archiveSearchRecords.filter((record) => normalizeSearch(`${record.title} ${record.kind} ${record.summary} ${record.terms ?? ''}`).includes(normalizedQuery)).slice(0, 8);
  }, [normalizedQuery]);

  return (
    <div className="bible-search-module">
      <label className="bible-search-field">
        <Search size={19} aria-hidden="true" />
        <span className="sr-only">Поиск по полной летописи</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по летописи: Око, Жила, 690, Синод…" />
        {query && <button type="button" aria-label="Очистить поиск по летописи" onClick={() => setQuery('')}><X size={16} /></button>}
      </label>
      {query ? (
        <div className="bible-search-results" aria-live="polite">
          <div className="bible-search-results-head"><span>ПОИСК ПО АРХИВУ</span><span>{results.length ? `${results.length} совпадений` : 'совпадений нет'}</span></div>
          {results.map((result) => (
            <Link
              className="bible-search-result"
              to={result.href}
              key={`${result.kind}-${result.title}`}
              onClick={() => {
                if (result.provinceId) onOpenProvince(result.provinceId);
                setQuery('');
              }}
            >
              <span className="bible-search-result-kind">{result.kind}</span>
              <strong>{result.title}</strong>
              <small>{result.summary}</small>
              {result.status && <StatusStamp status={result.status} />}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
          {results.length === 0 && <p className="bible-search-empty">Попробуй другое имя, провинцию, эпоху или термин из словаря.</p>}
        </div>
      ) : (
        <p className="bible-search-hint"><span>БЫСТРЫЙ УКАЗАТЕЛЬ</span> Имена, эпохи, фракции, Наследие и открытые вопросы.</p>
      )}
    </div>
  );
}

function ResonanceNotebook() {
  const [activeId, setActiveId] = useState(resonanceStates[0].id);
  const activeState = resonanceStates.find((state) => state.id === activeId) ?? resonanceStates[0];
  return (
    <div className="bible-resonance-module">
      <div className="bible-resonance-tabs" role="tablist" aria-label="Состояния Резонанса">
        {resonanceStates.map((state) => (
          <button key={state.id} type="button" role="tab" aria-selected={activeId === state.id} aria-controls="bible-resonance-panel" onClick={() => setActiveId(state.id)}>
            <span>{state.mark}</span>{state.name}
          </button>
        ))}
      </div>
      <div className="bible-resonance-record" id="bible-resonance-panel" role="tabpanel" aria-live="polite" key={activeState.id}>
        <div className="bible-resonance-number">{activeState.mark}</div>
        <div><span>СОСТОЯНИЕ ЗОНЫ</span><h4>{activeState.name}</h4><p>{activeState.description}</p><small>{activeState.signal}</small></div>
        <ArchiveTag tone="light">РЕЗОНАНС · НЕ МАГИЯ</ArchiveTag>
      </div>
    </div>
  );
}

function SearchableProvinceStatus({ status }: { status: ArchiveStatus }) {
  return <span className={`bible-status-dot bible-status-dot-${status}`} aria-label={archiveStatus[status].label} title={archiveStatus[status].label} />;
}

export function BiblePage() {
  const [regionTarget, setRegionTarget] = useState<{ continent: 'west' | 'east'; id: string } | null>(null);

  const openProvinceFromSearch = (id: string) => {
    const province = provinces.find((item) => item.id === id);
    if (!province) return;
    setRegionTarget({ continent: province.continent, id });
  };

  return (
    <>
      <SEO
        title="Библия мира · Полная летопись Оковья"
        description="Подробная летопись Оковья: космология, эпохи, 21 провинция, Наследие Ковчега, фракции и открытые вопросы с пометками статуса и ссылками на источники HOE_U."
      />
      <PageHero
        index="07"
        eyebrow="БИБЛИЯ МИРА · АТЛАС · ЛЕТОПИСЬ"
        title="Полная летопись Оковья"
        description="Один архив для чтения и исследования мира: от Падения Ковчега до открытых вопросов, которые документация намеренно не закрывает."
        image="/images/world-map.webp"
        imageAlt="Стилизованная схема двух континентов из внутреннего пакета HOE_U; не финальная карта и не точная география"
        note="СВОД ПО ДОКУМЕНТАМ HOE_U · БЕЗ ВЫДУМАННОГО КАНОНА"
      />

      <section className="bible-reading-intro section-pad section-paper" id="bible-intro">
        <div className="shell">
          <div className="bible-intro-grid">
            <Reveal className="bible-intro-copy">
              <div className="eyebrow"><span className="eyebrow-index">КАК ЧИТАТЬ</span><span>АРХИВ С РАЗНЫМИ УРОВНЯМИ ДОСТОВЕРНОСТИ</span></div>
              <h2>Запись — не всегда канон.</h2>
              <p>В пакете HOE_U рядом существуют свод мира, датированные решения владельца, региональные предложения, художественные референсы и нерешённые вопросы. Здесь они разведены по статусам; план не выдан за свершившееся событие, а пробел — за ответ.</p>
              <div className="bible-version-note"><BookOpenText size={16} /><span>Исходный индекс пакета: v0.7 · пре-продакшн · 2026-12. Эта страница — редакционный свод, а не замена первичных документов.</span></div>
            </Reveal>
            <Reveal delay={100}>
              <BibleSearch onOpenProvince={openProvinceFromSearch} />
            </Reveal>
          </div>
          <div className="bible-status-legend" aria-label="Условные обозначения статусов">
            {readingGuide.map((item) => (
              <div className="bible-status-legend-item" key={item.status}>
                <StatusStamp status={item.status} />
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="bible-source-priority-note">
            <StatusStamp status="open" />
            <p>В исходных файлах есть и расхождение в порядке приоритета: <code>00_INDEX.md</code> называет <code>01_vision.md</code> высшей инстанцией, а вступление <code>02_world_bible.md</code> задаёт порядок «этот документ → 01 → остальное». Страница не придумывает новую иерархию: явно датированные решения из <code>08_open_questions.md</code> указаны отдельно, а неразрешённые противоречия сохранены как открытые.</p>
          </div>
        </div>
      </section>

      <div className="bible-reader shell">
        <aside className="bible-toc" aria-label="Оглавление полной летописи">
          <div className="bible-toc-label"><BookOpenText size={16} /><span>ОГЛАВЛЕНИЕ</span></div>
          <nav>
            {pageSections.map((section, index) => (
              <a key={section.id} href={`#${section.id}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>{section.label}
              </a>
            ))}
          </nav>
          <a className="bible-toc-source" href={sourceUrl('02_world_bible.md')} target="_blank" rel="noreferrer">
            ИСХОДНАЯ БИБЛИЯ <ExternalLink size={13} />
          </a>
        </aside>

        <div className="bible-chapters">
          <section className="bible-chapter bible-chapter-dark" id="introduction">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">01 / МИР</span><span className="bible-chapter-kicker">ОТ ПАДЕНИЯ ДО НАСТОЯЩЕГО</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Небо упало —<br />мир пророс.</h2>
            <div className="bible-lead-columns">
              <p>Мир называется Оковье. Около семи веков назад с орбиты упал Ковчег — корабль-семя неизвестной цивилизации. Он не просто сгорел: его наследие проросло в землю. Пепел обшивки лёг на поля и реки; Осколки вошли в грунт, а под поверхностью разошлись чёрные нервные Жилы.</p>
              <p>Люди не поняли устройство Ковчега, но научились приручать его остатки. Средневековые государства сменились ремеслом пара и латуни, лицензиями Синода, имплантами Жестянщиков и железными дорогами. В настоящем времени свода — 700-й год Пепла: Ковчег под озером Око перестал «дышать» ровно, а Резонанс усиливается.</p>
            </div>
            <div className="bible-fact-strip">
              <div><span>МИР</span><strong>Оковье</strong><small>два континента</small></div>
              <div><span>СЧЁТ ЛЕТ</span><strong>700 л.П.</strong><small>от Падения</small></div>
              <div><span>ДОГОВОР</span><strong>690 л.П.</strong><small>Рельсовый</small></div>
              <div><span>ЛУННЫЙ РИТМ</span><strong>11 дней</strong><small>цикл Мельницы</small></div>
            </div>
            <p className="bible-chapter-footnote"><CircleHelp size={15} /> «Около семи веков» — пересказ масштаба истории; точка отсчёта календаря — 0 л.П., а настоящее свода обозначено как 700 л.П.</p>
          </section>

          <section className="bible-chapter bible-chapter-paper" id="cosmology">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">02 / КОСМОЛОГИЯ</span><span className="bible-chapter-kicker">ОДНО НЕБО · НЕСКОЛЬКО ТОЛКОВАНИЙ</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Свет, Мельница<br />и Венец обломков.</h2>
            <div className="bible-cosmos-grid">
              <article><span>01 · СВЕТИЛО</span><h3>Одна звезда</h3><p>Канон называет её жёлтым карликом. Более подробная астрофизика мира в этих документах не установлена.</p></article>
              <article><span>02 · ЛУНА</span><h3>Мельница</h3><p>Большая луна описана как захваченное осколочное тело. Известный цикл — 11 дней; длина года и число циклов в нём не утверждены.</p></article>
              <article><span>03 · ОРБИТА</span><h3>Венец</h3><p>Кольцо обломков Ковчега пересекает ночное небо. С ним связаны метеоритные «капли» — источник мёртвой руды.</p></article>
              <article><span>04 · НЕИЗВЕСТНЫЕ</span><h3>Садовники</h3><p>Создатели Ковчега сеяли живые миры. Их мотив, облик и нынешнее состояние намеренно неизвестны; как игровая раса они не появляются.</p></article>
            </div>
            <div className="bible-cosmos-caveat">
              <StatusStamp status="open" />
              <p>Год из 33 циклов Мельницы (363 дня) упомянут в Q14 только как предложение. Не переносим его в календарь Оковья как подтверждённое правило.</p>
            </div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §2' }, { file: '08_open_questions.md', label: '08 · Q14' }]} />
          </section>

          <section className="bible-chapter bible-chapter-dark" id="chronology">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">03 / ХРОНОЛОГИЯ</span><span className="bible-chapter-kicker">ЛЕТА ПЕПЛА · л.П.</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Пять эпох.<br />И только две опорные даты.</h2>
            <p className="bible-chapter-intro">Календарь отсчитывается от Падения. Границы эпох заданы; непрерывной летописи на каждый год документация не даёт. Выбери эпоху, чтобы раскрыть её краткую запись.</p>
            <div className="bible-timeline-wrap"><Timeline /></div>
            <div className="bible-date-records">
              <article><span>0 л.П. · НАЧАЛО СЧЁТА</span><h3>Падение Ковчега</h3><p>Катастрофа становится нулевой отметкой календаря и началом эпохи Пепла.</p></article>
              <article><span>690 л.П. · ЗА ДЕСЯТЬ ЛЕТ ДО УКАЗАННОГО НАСТОЯЩЕГО</span><h3>Рельсовый Договор</h3><p>После большой войны договор закрепляет статус-кво. Конфликты переходят в экспедиции, тарифы и саботаж.</p></article>
              <article className="bible-date-record-now"><span>700 л.П. · НАСТОЯЩЕЕ СВОДА</span><h3>Колёсный век</h3><p>Это временная точка описания мира, а не отдельное датированное происшествие.</p></article>
            </div>
            <div className="bible-reading-link-row"><Link className="text-link" to="/istoriya">Открыть отдельную хронологию <ArrowUpRight size={15} /></Link></div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §3, §8' }, { file: '11_narrative_design.md', label: '11 · сезонный скелет' }]} />
          </section>

          <section className="bible-chapter bible-chapter-paper" id="geography">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">04 / ГЕОГРАФИЯ</span><span className="bible-chapter-kicker">ЗАПАД И ВОСТОК НЕ ОДНО И ТО ЖЕ</span></div>
              <StatusStamp status="mixed" />
            </div>
            <h2>Дикобережье<br />и Колыбель.</h2>
            <div className="bible-continent-leads">
              {(['west', 'east'] as const).map((key) => (
                <article key={key} className={`bible-continent-lead bible-continent-${key}`}>
                  <span>{key === 'west' ? 'ЗАПАДНЫЙ КОНТИНЕНТ' : 'ВОСТОЧНЫЙ КОНТИНЕНТ'}</span>
                  <h3>{continentFacts[key].name}</h3>
                  <strong>{continentFacts[key].count}</strong>
                  <p>{continentFacts[key].description}</p>
                </article>
              ))}
            </div>
            <p className="bible-chapter-intro">На схеме показаны центры маркеров, а не полигоны. Для каждого региона ниже отдельно указано, что закреплено в своде, что утверждено только как имя и что остаётся предложением.</p>
            <div className="bible-map-embed"><MapExplorer /></div>
            <ProvinceArchive regionTarget={regionTarget} />
            <div className="bible-discrepancy-note">
              <StatusStamp status="open" />
              <p>Документ 02 и актуальные названия используют W01–W06 и E01–E15. При этом Q13 в реестре 08 продолжает повторять старую формулировку о 7/13 провинциях и отмечает несоответствие пропорций карты масштабу. Здесь оставлены видимыми и рабочий список, и нерешённая сверка.</p>
            </div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §4' }, { file: '24_cradle_provinces.md', label: '24 · провинции Колыбели' }, { file: '08_open_questions.md', label: '08 · Q13' }]} />
          </section>

          <section className="bible-chapter bible-chapter-dark" id="inheritance">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">05 / НАСЛЕДИЕ</span><span className="bible-chapter-kicker">ПЯТЬ СЛОЁВ ВЛИЯНИЯ КОВЧЕГА</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Не артефакт рядом<br />с миром — его корни.</h2>
            <p className="bible-chapter-intro">Свод описывает Наследие как часть географии, экономики, ремесла, погоды и веры. Чужая технология не объяснена до конца; люди обращаются с ней эмпирически.</p>

            <div className="bible-layer-heading"><span>СЛОЙ 01</span><h3>География · следы прорастания</h3></div>
            <div className="bible-legacy-grid">
              {legacyLayers.map((layer) => (
                <article className="bible-legacy-card" key={layer.name}>
                  <div><span>{layer.number}</span><span>{layer.type}</span></div>
                  <h4>{layer.name}</h4>
                  <p>{layer.description}</p>
                  {layer.name === 'Шов' && <StatusStamp status="mixed" />}
                </article>
              ))}
            </div>

            <div className="bible-layer-heading"><span>СЛОЙ 02</span><h3>Экономика · материалы и допуски</h3></div>
            <div className="bible-resource-table" role="list">
              {legacyResources.map((resource, index) => (
                <article className="bible-resource-row" role="listitem" key={resource.name}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><small>{resource.kind}</small><h4>{resource.name}</h4></div>
                  <p>{resource.role}</p>
                </article>
              ))}
            </div>

            <div className="bible-layer-heading"><span>СЛОЙ 03</span><h3>Ремесло · латунь и живая ткань</h3></div>
            <div className="bible-equipment-note">
              <TrainFront size={22} strokeWidth={1.25} />
              <div><p>Базовая вещь описана как человеческий материал — сталь, латунь, дерево — и возможный слот Жилы, который влияет на свойства инструмента. Живая часть изнашивается и может отказать во время Тревоги. Это описание системного дизайна, не обещание готового игрового предмета.</p><small>Снаряжение и импланты разделены отдельным решением; число слотов менялось между ранним текстом и более поздней записью D24.</small></div>
              <StatusStamp status="mixed" />
            </div>

            <div className="bible-layer-heading"><span>СЛОЙ 04</span><h3>Резонанс · погода мира</h3></div>
            <p className="bible-copy">Резонанс — локальная деформация физики вокруг Жил, а не магия. Состояние зоны влияет на звук, фауну, добычу и устройства; проявления различаются по биомам.</p>
            <ResonanceNotebook />
            <div className="bible-resonance-examples">
              <span>ПРИМЕРЫ АНОМАЛЬНОЙ ФИЗИКИ ИЗ СВОДА</span>
              <div><span>Малые массы теряют привычный вес</span><span>Металл «помнит» прикосновения</span><span>Образы проходят по «мёртвым» нервам</span><span>Вода у Осколков может течь против уклона</span></div>
            </div>
            <div className="bible-resonance-footnote"><StatusStamp status="mixed" /><p>В журнале решений D17 дополнительно зафиксировано игровое расписание Резонанс-погоды. Это настройка симуляции мира, а не календарное правило для общества Оковья.</p></div>
            <details className="bible-resonance-timing">
              <summary>Открыть игровое расписание D17 · 2026-12-08</summary>
              <p>Игровые сутки — 2 часа: день 70 минут, ночь 50. В дневной период базовое состояние — Покой; Тревога назначена с 23:00 до 03:00 игрового времени. На 11-й день цикла прилив повышает состояние зоны на ступень с 18:00 до 06:00; в этом расписании Явь наступает раз в 22 часа.</p>
              <small>Это датированное решение о системе, не основание придумывать длину года: Q14 оставляет число циклов Мельницы в году открытым.</small>
            </details>

            <div className="bible-layer-heading"><span>СЛОЙ 05</span><h3>Вера · несколько несовместимых правд</h3></div>
            <div className="bible-belief-note"><CircleHelp size={18} /><p>Синод, Жестянщики, Резчики, Держава и Эхо-братства объясняют Наследие по-разному. Ни одна из этих версий не объявлена авторской истиной канона.</p></div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §2, §5' }, { file: '04_gameplay_systems.md', label: '04 · игровые системы' }, { file: '08_open_questions.md', label: '08 · D17, D23–D24, Q4, Q14' }]} />
          </section>

          <section className="bible-chapter bible-chapter-paper" id="life">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">06 / ПОВСЕДНЕВНОСТЬ</span><span className="bible-chapter-kicker">ОБЩЕСТВО ВОКРУГ НАСЛЕДИЯ</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Век Пепла —<br />не только битвы.</h2>
            <p className="bible-chapter-intro">Свод мира описывает бытовые опоры, которые помогают строить истории людей, а не только фракций и великих событий.</p>
            <div className="bible-social-grid">
              {socialFacts.map((fact, index) => (
                <article key={fact.title}>
                  <span>0{index + 1} / СВОД МИРА</span>
                  <h3>{fact.title}</h3>
                  <p>{fact.text}</p>
                </article>
              ))}
            </div>
            <div className="bible-fauna-note">
              <div><span>ЖИЗНЬ В ЗОНАХ</span><StatusStamp status="canon" /></div>
              <p>Правило бестиария: фауна остаётся местной, но меняется под давлением Жил и Резонанса — не «чужие звери», появившиеся из ниоткуда. В своде названы олень-латунник, звонари, медведь-грибник и стог. Это описания видов в документации, а не заявление о готовом игровом контенте.</p>
              <Link className="text-link" to="/priroda#art-ref">К природе и предварительным DEMO-листам <ArrowUpRight size={15} /></Link>
            </div>
            <div className="bible-player-role">
              <span>РОЛЬ ИГРОКА · НАРРАТИВНЫЙ ПРИНЦИП</span>
              <p>Игрок — резонатор на контракте, не избранная и не спаситель мира. Это правило повествовательного дизайна, а не новая запись хронологии.</p>
              <StatusStamp status="plan" />
            </div>
            <div className="bible-treaty-note">
              <span>ПОСЛЕ БОЛЬШОЙ ВОЙНЫ</span>
              <h3>Договор удерживает статус-кво.</h3>
              <p>Рельсовый Договор заключён в 690 л.П. По своду, открытые войны сменяются экспедициями, тарифами и саботажем. Главные точки напряжения — Переправа, Капище Углей, Шов и Око.</p>
              <Link className="text-link" to="/istoriya">К хронологии и опорным датам <ArrowUpRight size={15} /></Link>
            </div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §7–8' }, { file: '11_narrative_design.md', label: '11 · принципы нарратива' }]} />
          </section>

          <section className="bible-chapter bible-chapter-dark" id="factions">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">07 / ФРАКЦИИ</span><span className="bible-chapter-kicker">СЕМЬ СИЛ · НЕТ ЕДИНОЙ ПРАВДЫ</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Власть, ремесло<br />и спор о Наследии.</h2>
            <p className="bible-chapter-intro">Карточки сохраняют документальные формулировки. Взгляды на Ковчег и Жилы принадлежат самим фракциям — они не подтверждают устройство мира.</p>
            <div className="bible-faction-explorer"><FactionExplorer /></div>
            <div className="bible-faction-principles">
              <article><span>01</span><p>Держава Колёс властвует на востоке; Вольные Баронства и вольные города сохраняют самостоятельность на западе.</p></article>
              <article><span>02</span><p>Синод одновременно надзирает за использованием Жил и сам продаёт лицензии на это использование.</p></article>
              <article><span>03</span><p>Эхо-братства — разные общины сросшихся, а не единая безличная «злая секта».</p></article>
              <article><span>04</span><p>Вечный Состав — отдельная дорожная артель вокруг уникального поезда-города, не обозначение всех рельсов Оковья.</p></article>
            </div>
            <div className="bible-relation-matrix">
              <div className="bible-relation-heading"><div><span>02 · §6.8 / СТАРТОВАЯ МАТРИЦА</span><h3>Союзы и трения.</h3></div><StatusStamp status="proposal" /></div>
              <p>Это исходная схема отношений для шести фракций, а не исчерпывающий реестр всех союзов и не описание уже сыгранных событий. «Вечный Состав» в таблицу не включён.</p>
              <div className="bible-relation-table-wrap" role="region" aria-label="Стартовая матрица отношений фракций" tabIndex={0}>
                <table className="bible-relation-table">
                  <thead><tr><th scope="col">СТОРОНА</th>{factionRelationHeaders.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                  <tbody>{factionRelationRows.map((row) => (
                    <tr key={row.name}><th scope="row">{row.name}</th>{row.values.map((value, index) => <td key={`${row.name}-${factionRelationHeaders[index]}`}>{value}</td>)}</tr>
                  ))}</tbody>
                </table>
              </div>
              <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §6.8' }]} />
            </div>
            <div className="bible-reading-link-row"><Link className="text-link" to="/fraktsii">Открыть отдельный архив фракций <ArrowUpRight size={15} /></Link></div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §6' }, { file: '25_faction_symbols.md', label: '25 · символика' }]} />
          </section>

          <section className="bible-chapter bible-chapter-paper" id="transport">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">08 / ПУТИ И ТРАНСПОРТ</span><span className="bible-chapter-kicker">СЕТЬ · ПОЕЗД-ГОРОД · ПЕРЕПРАВА</span></div>
              <StatusStamp status="mixed" />
            </div>
            <h2>Три разных<br />транспортных истории.</h2>
            <div className="bible-transport-grid">
              <article><span>ВОСТОК · КОЛЫБЕЛЬ</span><h3>Железнодорожная сеть</h3><p>Сеть связывает провинции Державы Колёс. Рабочий атлас перечисляет линии и узлы, но часть трасс и конкретных станций имеет статус предложения.</p><SourceLinks sources={[{ file: '28_cradle_rail_network.md', label: '28 · рабочая схема' }]} /></article>
              <article><span>ЗАПАД · ДИКОБЕРЕЖЬЕ</span><h3>Вечный Состав</h3><p>Уникальный движущийся поезд-город и дорожная артель: паровоз, тендер, служебные и жилые вагоны. Он не является обычной железнодорожной системой всего мира.</p><SourceLinks sources={[{ file: '21_eternal_train.md', label: '21 · планировка поезда' }]} /></article>
              <article><span>ПРОЛИВ ПЕПЛА</span><h3>Переправа</h3><p>По своду это единственный легальный путь между континентами: паромные станции и рельсовый дюкер на древних Жилах-мостах. Паром Пристань—Полукружье заходит на таможенный остров.</p><SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §4.3' }, { file: '22_transport.md', label: '22 · §4' }]} /></article>
              <article><span>ВНЕ РЕЛЬС</span><h3>Земля, вода, воздух и Жилы</h3><p>Документы также описывают животных, паровые машины, лодки, пульс-сани и воздушный транспорт. Это отдельные проектные системы с ограничениями Резонанса, не безусловно доступные маршруты.</p><SourceLinks sources={[{ file: '22_transport.md', label: '22 · каталог' }, { file: '43_personal_transport.md', label: '43 · личный транспорт' }, { file: '44_air_transport.md', label: '44 · воздух' }]} /></article>
            </div>
            <div className="bible-crossing-note"><ArrowDownRight size={17} /><p>Дикобережье и Колыбель остаются разными по устройству и политике. Не переносим сеть восточных дорог на запад и не называем её «Вечным Составом».</p></div>
            <div className="bible-reading-link-row"><Link className="text-link" to="/transport">Исследовать транспортный архив <ArrowUpRight size={15} /></Link></div>
          </section>

          <section className="bible-chapter bible-chapter-dark" id="season-plan">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">09 / СЕЗОННАЯ АРКА</span><span className="bible-chapter-kicker">«САДОВНИК» · СЦЕНАРНЫЙ СКЕЛЕТ</span></div>
              <StatusStamp status="plan" />
            </div>
            <h2>План истории,<br />не календарь выхода.</h2>
            <p className="bible-chapter-intro">Свод и нарративный документ содержат последовательность S1–S5+. Это сюжетный план: здесь нет обещания дат, заявления о состоявшемся релизе или подтверждения, что перечисленные события уже произошли.</p>
            <div className="bible-season-list">
              {seasonalPlan.map((season, index) => (
                <details className="bible-season-record" key={season.id} open={index === 0}>
                  <summary>
                    <span className="bible-season-id">{season.id}</span>
                    <span className="bible-season-title"><small>СЕЗОННЫЙ НАБРОСОК</small><strong>{season.title}</strong></span>
                    <span className="bible-season-summary">{season.summary}</span>
                    <StatusStamp status={season.status} />
                    <span className="bible-season-toggle" aria-hidden="true">+</span>
                  </summary>
                  <ul>{season.beats.map((beat) => <li key={beat}>{beat}</li>)}</ul>
                  {season.id === 'S4' && <p className="bible-season-caveat"><ShieldAlert size={15} /> В нарративной проработке есть формулировка «садовник-жнец», но свод мира намеренно не утверждает облик Садовников. Здесь сохранено только наличие плана сцены без боя; визуальная форма остаётся открытой.</p>}
                </details>
              ))}
            </div>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §5.5, §11' }, { file: '11_narrative_design.md', label: '11 · §3, §8' }, { file: '08_open_questions.md', label: '08 · Q4' }]} />
          </section>

          <section className="bible-chapter bible-chapter-paper" id="glossary">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">10 / СЛОВАРЬ</span><span className="bible-chapter-kicker">ТЕРМИНЫ ОКОВЬЯ</span></div>
              <StatusStamp status="canon" />
            </div>
            <h2>Слова, которыми<br />описан мир.</h2>
            <div className="bible-glossary-grid">
              {glossary.map((entry, index) => (
                <article className="bible-glossary-entry" id={`term-${index}`} key={entry.term}>
                  <div><h3>{entry.term}</h3><SearchableProvinceStatus status="canon" /></div>
                  <p>{entry.definition}</p>
                </article>
              ))}
            </div>
            <p className="bible-glossary-note"><CircleHelp size={15} /> Значение термина «Тлен» и его игровые последствия раскрываются в отдельной системе; эта летопись не подменяет документ геймплея.</p>
            <SourceLinks sources={[{ file: '02_world_bible.md', label: '02 · §10' }, { file: '04_gameplay_systems.md', label: '04 · Тлен и импланты' }]} />
          </section>

          <section className="bible-chapter bible-chapter-dark" id="open-questions">
            <div className="bible-chapter-head">
              <div><span className="bible-chapter-index">11 / РЕЕСТР РАСХОЖДЕНИЙ</span><span className="bible-chapter-kicker">ЧЕСТНЫЕ ПРОБЕЛЫ</span></div>
              <StatusStamp status="open" />
            </div>
            <h2>Неизвестное<br />остаётся неизвестным.</h2>
            <p className="bible-chapter-intro">Открытый вопрос — часть состояния документации, а не приглашение дописать ответ от себя. Ниже собраны вопросы, влияющие на мировую летопись; полный реестр включает также технические и продуктовые решения.</p>
            <p className="bible-open-register-link"><a href={sourceUrl('08_open_questions.md')} target="_blank" rel="noreferrer">Полный реестр Q1–Q14 и журнал D1–D27 <ExternalLink size={13} /></a></p>
            <div className="bible-open-question-list">
              {openQuestions.map((question, index) => (
                <article className="bible-open-question" id={`question-${question.id}`} key={question.id}>
                  <span className="bible-open-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="bible-open-copy"><h3>{question.title}</h3><p>{question.text}</p><a href={sourceUrl(question.source)} target="_blank" rel="noreferrer">Открыть {question.source} <ExternalLink size={13} /></a></div>
                  <StatusStamp status="open" />
                </article>
              ))}
            </div>
            <div className="bible-open-principles">
              <div><CircleHelp size={19} /><p>Облик, мотив и судьба Садовников намеренно не раскрыты.</p></div>
              <div><CircleHelp size={19} /><p>Количество циклов Мельницы в году не утверждено.</p></div>
              <div><CircleHelp size={19} /><p>Предварительный арт не становится каноном только потому, что помещён в галерею.</p></div>
            </div>
            <div className="bible-source-index">
              <div><span>ПЕРВОИСТОЧНИКИ</span><h3>Проверяй запись в исходном документе.</h3><p>Свод составлен из файлов HOE_U. Если появится обновление, именно первичные документы и новые решения владельца должны определить новую редакцию летописи.</p></div>
              <div className="bible-source-index-grid">
                {sourceRecords.map((source) => (
                  <a key={source.file} href={sourceUrl(source.file)} target="_blank" rel="noreferrer">
                    <span>{source.kind}</span><strong>{source.title}</strong><small>{source.file}</small><ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="bible-closing-row">
              <span>ОКОВЬЕ / АРХИВ HOE</span>
              <Link className="button button-primary" to="/mir">Вернуться к карте <Compass size={15} /></Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
