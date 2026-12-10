import { useState } from 'react';
import { ArrowUpRight, CircleDot, Leaf, ShieldAlert, Sparkles } from 'lucide-react';
import { biomes, resources, species } from '../data/content';

type NatureTab = 'biomes' | 'species' | 'resources';
const tabs: { id: NatureTab; label: string; count: string }[] = [
  { id: 'biomes', label: 'Биомы', count: String(biomes.length).padStart(2, '0') },
  { id: 'species', label: 'Существа', count: String(species.length).padStart(2, '0') },
  { id: 'resources', label: 'Наследие и ресурсы', count: String(resources.length).padStart(2, '0') },
];

export function NatureExplorer() {
  const [activeTab, setActiveTab] = useState<NatureTab>('biomes');

  return (
    <section className="nature-explorer" aria-label="Бестиарий и природа Оковья">
      <div className="nature-tabs" role="tablist" aria-label="Разделы бестиария">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls="nature-panel" className={activeTab === tab.id ? 'is-active' : ''} onClick={() => setActiveTab(tab.id)}>
            <span>{tab.label}</span><small>{tab.count}</small>
          </button>
        ))}
      </div>

      <div className="nature-panel" id="nature-panel" role="tabpanel" aria-live="polite" key={activeTab}>
        {activeTab === 'biomes' && (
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
        )}

        {activeTab === 'species' && (
          <>
            <div className="ecology-rule">
              <div className="ecology-rule-icon"><Leaf size={21} strokeWidth={1.4} /></div>
              <div><span>ПРАВИЛО БЕСТИАРИЯ</span><p>Угроза в Оковье — не случайный «монстр». Это местная жизнь, изменённая Жилами, или машина-руина с ролью в среде.</p></div>
            </div>
            <div className="species-grid">
              {species.map((creature, index) => (
                <article className={`species-card ${creature.image ? 'has-art' : ''}`} key={creature.name}>
                  <div className="species-card-art">
                    {creature.image ? <img src={creature.image} alt={creature.imageAlt ?? creature.name} loading="lazy" /> : <div className="species-no-art"><span>АРХИВНЫЙ ЛИСТ</span><ShieldAlert size={23} strokeWidth={1.2} /><small>Иллюстрация вида<br />не опубликована</small></div>}
                    <span className="species-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="species-card-copy">
                    <div className="species-meta"><span>{creature.zone}</span><span>{creature.threat}</span></div>
                    <h3>{creature.name}</h3>
                    <p>{creature.behaviour}</p>
                    <div className="species-role"><Sparkles size={13} /><span>{creature.role}</span></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="catalog-note">Показана выборка из документа 12. Это записи бестиария и арт-направление, а не подтверждение наличия существ в готовой игре.</p>
          </>
        )}

        {activeTab === 'resources' && (
          <div className="resources-layout">
            <div className="resource-intro">
              <span>НАСЛЕДИЕ · НЕ МАГИЯ</span>
              <h3>То, что осталось после Падения.</h3>
              <p>Материалы и допуски связывают ремесло, экономику и Резонанс. Их свойства описаны в библии мира HOE_U.</p>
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
