import { useState } from 'react';
import { ArrowUpRight, CircleDot } from 'lucide-react';
import { biomes, resources } from '../data/content';

type NatureTab = 'biomes' | 'resources';
const tabs: { id: NatureTab; label: string; count: string }[] = [
  { id: 'biomes', label: 'Биомы', count: String(biomes.length).padStart(2, '0') },
  { id: 'resources', label: 'Наследие и ресурсы', count: String(resources.length).padStart(2, '0') },
];

export function NatureExplorer() {
  const [activeTab, setActiveTab] = useState<NatureTab>('biomes');

  return (
    <section className="nature-explorer" aria-label="Биомы, Наследие и ресурсы Оковья">
      <div className="nature-tabs" role="tablist" aria-label="Разделы природного архива">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="nature-panel"
            className={activeTab === tab.id ? 'is-active' : ''}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span><small>{tab.count}</small>
          </button>
        ))}
      </div>

      <div className="nature-panel" id="nature-panel" role="tabpanel" aria-live="polite" key={activeTab}>
        {activeTab === 'biomes' && (
          <>
            <div className="biome-grid">
              {biomes.map((biome, index) => (
                <article className={`biome-card ${biome.image ? '' : 'biome-card-unpictured'}`} key={biome.id}>
                  {biome.image ? (
                    <div className="biome-image">
                      <img src={biome.image} alt={biome.imageAlt ?? biome.name} loading="lazy" />
                      <span className="biome-image-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="art-direction-label">КОНЦЕПТ-НАПРАВЛЕНИЕ</span>
                    </div>
                  ) : (
                    <div className="biome-art-placeholder">
                      <span>ПАКЕТ Q4</span><strong>Арт<br />ожидает<br />решения</strong><CircleDot size={24} strokeWidth={1} />
                    </div>
                  )}
                  <div className="biome-card-copy">
                    <div className="biome-card-meta"><span>{biome.place}</span><span>{biome.tier}</span></div>
                    <h3>{biome.name}</h3>
                    <p>{biome.description}</p>
                    {biome.artNote && <p className="biome-art-note">{biome.artNote}</p>}
                    <div className="biome-card-bottom"><span>{biome.reference}</span><ArrowUpRight size={15} aria-hidden="true" /></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="catalog-note">Иллюстрации биомов показывают направление, а не игровые скриншоты. Статус географии и названий сверяйте по ссылкам на документацию в Библии мира.</p>
          </>
        )}

        {activeTab === 'resources' && (
          <div className="resources-layout">
            <div className="resource-intro">
              <span>НАСЛЕДИЕ · НЕ МАГИЯ</span>
              <h3>То, что осталось после Падения.</h3>
              <p>Материалы и допуски связывают ремесло, экономику и Резонанс. Здесь — краткий обзор; подробные свойства и статусы сверяются с документами мира HOE_U.</p>
            </div>
            <div className="resource-list">
              {resources.map((resource, index) => (
                <article className="resource-row" key={resource.name}>
                  <span className="resource-number">0{index + 1}</span>
                  <div><span>{resource.category}</span><h4>{resource.name}</h4><p>{resource.description}</p></div>
                  <CircleDot size={16} strokeWidth={1.3} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
