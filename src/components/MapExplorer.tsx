import { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { provinces, type Province } from '../data/content';
import { ArchiveTag } from './SiteLayout';

type ContinentFilter = 'west' | 'east';

function provinceDescription(province: Province) {
  return province.summary ?? 'Название провинции зафиксировано в рабочей документации; согласованного публичного описания региона пока нет.';
}

export function MapExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialContinent: ContinentFilter = searchParams.get('continent') === 'east' ? 'east' : 'west';
  const firstProvince = provinces.find((province) => province.continent === initialContinent) ?? provinces[0];
  const [continent, setContinent] = useState<ContinentFilter>(initialContinent);
  const [selectedId, setSelectedId] = useState(firstProvince.id);
  const [query, setQuery] = useState('');
  const visibleProvinces = useMemo(
    () => provinces.filter((province) => province.continent === continent && province.name.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'))),
    [continent, query],
  );
  const selected = provinces.find((province) => province.id === selectedId) ?? provinces[0];

  const selectContinent = (next: ContinentFilter) => {
    setContinent(next);
    setQuery('');
    setSearchParams((current) => {
      const updated = new URLSearchParams(current);
      updated.set('continent', next);
      return updated;
    }, { replace: true });
    const first = provinces.find((province) => province.continent === next);
    if (first) setSelectedId(first.id);
  };

  const chooseProvince = (province: Province) => setSelectedId(province.id);

  return (
    <section className="map-explorer" id="karta" aria-labelledby="map-title">
      <div className="map-section-top">
        <div>
          <div className="eyebrow"><span className="eyebrow-index">01 / АТЛАС</span><span>ИНТЕРАКТИВНАЯ СХЕМА</span></div>
          <h2 id="map-title">Выбери, куда ведёт дорога.</h2>
          <p>Нажми на континент, затем на провинцию — откроется краткая справка из документации мира.</p>
        </div>
        <ArchiveTag tone="red">ДЕМО · ПРИВЯЗКА МАРКЕРОВ</ArchiveTag>
      </div>

      <div className="map-controls" role="tablist" aria-label="Выбрать континент">
        <button type="button" role="tab" aria-selected={continent === 'west'} aria-controls="map-explorer-content" className={continent === 'west' ? 'is-selected' : ''} onClick={() => selectContinent('west')}>
          <span>ЗАПАД</span><strong>Дикобережье</strong><small>6 провинций</small>
        </button>
        <button type="button" role="tab" aria-selected={continent === 'east'} aria-controls="map-explorer-content" className={continent === 'east' ? 'is-selected' : ''} onClick={() => selectContinent('east')}>
          <span>ВОСТОК</span><strong>Колыбель</strong><small>15 провинций</small>
        </button>
      </div>

      <div className="map-explorer-layout" id="map-explorer-content">
        <figure className="atlas-figure">
          <div className="atlas-map" aria-label={`Демонстрационная карта Оковья. Выбран континент: ${continent === 'west' ? 'Дикобережье' : 'Колыбель'}`}>
            <img src="/images/world-map.webp" alt="Стилизация карты двух континентов из внутреннего визуального пакета HOE" loading="lazy" />
            <div className="atlas-wash" aria-hidden="true" />
            {provinces.map((province) => {
              const isVisible = province.continent === continent;
              const isSelected = province.id === selected.id;
              return (
                <button
                  key={province.id}
                  type="button"
                  className={`map-marker ${isVisible ? 'is-in-view' : 'is-muted'} ${isSelected ? 'is-active' : ''}`}
                  style={{ left: `${province.mapX}%`, top: `${province.mapY}%` }}
                  aria-label={`${province.id}: ${province.name}${isVisible ? '' : ', другой континент'}`}
                  aria-pressed={isSelected}
                  title={`${province.id} · ${province.name}`}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => isVisible && chooseProvince(province)}
                >
                  <span className="marker-dot"><span>{province.id.slice(1)}</span></span>
                  <span className="marker-name">{province.name}</span>
                </button>
              );
            })}
            <div className="atlas-stamp" aria-hidden="true"><span>ОКОВЬЕ</span><strong>700</strong><small>Л.П.</small></div>
            <span className="atlas-direction" aria-hidden="true">N ↑</span>
          </div>
          <figcaption>
            <span><MapPin size={13} /> Подложка: казённая карта из пакета HOE_U</span>
            <span>Границы на схеме не кликабельны и не являются точной навигацией.</span>
          </figcaption>
        </figure>

        <aside className="map-detail-panel" aria-live="polite" aria-label="Сведения о выбранной провинции">
          <div className="map-panel-head">
            <span>АРХИВНЫЙ УКАЗАТЕЛЬ</span>
            <span className="document-id">{selected.id}</span>
          </div>
          <div className="map-selected-title">
            <ArchiveTag>{selected.continent === 'west' ? 'ДИКОБЕРЕЖЬЕ' : 'КОЛЫБЕЛЬ'}</ArchiveTag>
            <h3>{selected.name}</h3>
            {selected.biome && <p className="map-biome">{selected.biome}</p>}
          </div>
          <p className="map-selected-copy">{provinceDescription(selected)}</p>
          <div className="map-source-note">
            <span>ДОКУМЕНТАЛЬНЫЙ СТАТУС</span>
            <p>Имя — из списка провинций HOE_U. Положение маркера основано на центре из <code>world_atlas.json</code>; это схема, не точный полигон.</p>
          </div>

          <label className="province-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Поиск провинций</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти провинцию" />
            <span>{visibleProvinces.length.toString().padStart(2, '0')}</span>
          </label>
          <div className="province-list" aria-label="Провинции выбранного континента">
            {visibleProvinces.map((province) => (
              <button key={province.id} type="button" className={selected.id === province.id ? 'is-active' : ''} onClick={() => chooseProvince(province)} aria-pressed={selected.id === province.id}>
                <span className="province-code">{province.id}</span>
                <span>{province.name}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            ))}
            {visibleProvinces.length === 0 && <p className="province-empty">Совпадений нет. Попробуй другой запрос.</p>}
          </div>
        </aside>
      </div>
      <p className="map-footnote">Демонстрационная привязка: карта и маркеры собраны по внутреннему атласу. Окончательные границы, проекция и публичные подписи требуют подтверждения команды.</p>
    </section>
  );
}
